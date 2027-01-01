import { randomUUID } from "node:crypto";
import { Readable } from "node:stream";
import type { Response } from "express";
import { fail, HttpError } from "./http";
import { logger } from "./logger";

/** Supabase private bucket. All file access remains behind the Masar API. */
export const PRIVATE_STORAGE_BUCKET = "masar-private-files";
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const validObjectKey = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

class StorageProviderError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

function config() {
  const rawUrl = process.env.SUPABASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!rawUrl || !secret) fail(503, "storage_unavailable", "Private file storage is not configured for this environment.");
  let url: URL;
  try { url = new URL(rawUrl!); } catch { return fail(503, "storage_unavailable", "Private file storage has an invalid project URL."); }
  if (url.protocol !== "https:" || !url.hostname.endsWith(".supabase.co")
    || url.username || url.password || url.port || url.pathname !== "/" || url.search || url.hash) {
    return fail(503, "storage_unavailable", "Private file storage has an invalid project URL.");
  }
  return { base: url.origin, secret: secret! };
}

function objectUrl(key: string, mode: "upload" | "authenticated") {
  if (!validObjectKey.test(key)) fail(503, "storage_failed", "The stored file reference is invalid.");
  const { base } = config();
  const route = mode === "authenticated" ? "object/authenticated" : "object";
  return `${base}/storage/v1/${route}/${encodeURIComponent(PRIVATE_STORAGE_BUCKET)}/${encodeURIComponent(key)}`;
}

function storageHeaders(secret: string, extra?: Record<string, string>) {
  return { apikey: secret, Authorization: `Bearer ${secret}`, ...extra };
}

async function checkStorageResponse(response: globalThis.Response, operation: string) {
  if (response.ok) return;
  const detail = (await response.text().catch(() => "")).slice(0, 500);
  const message = detail || `Supabase Storage returned HTTP ${response.status}.`;
  logger.error({ operation, providerStatus: response.status, providerMessage: message }, "Supabase private storage request failed");
  throw new StorageProviderError(response.status, message);
}
let privateBucketVerifiedUntil = 0;
let privateBucketCheck: Promise<void> | null = null;
export async function verifyPrivateBucket() {
  const { base, secret } = config();
  if (Date.now() < privateBucketVerifiedUntil) return;
  privateBucketCheck ??= (async () => {
    const response = await fetch(`${base}/storage/v1/bucket/${encodeURIComponent(PRIVATE_STORAGE_BUCKET)}`, {
      headers: storageHeaders(secret),
      signal: AbortSignal.timeout(15_000),
    });
    await checkStorageResponse(response, "bucket check");
    const bucket = await response.json() as { public?: boolean };
    if (bucket.public !== false) {
      fail(503, "storage_bucket_public", "The configured Supabase bucket must be private.");
    }
    privateBucketVerifiedUntil = Date.now() + 60_000;
  })();
  try { await privateBucketCheck; }
  catch (error) {
    if (error instanceof HttpError) throw error;
    throw storageError(error, "bucket check");
  } finally { privateBucketCheck = null; }
}

async function uploadObject(key: string, bytes: Buffer, contentType: string) {
  const { secret } = config();
  const response = await fetch(objectUrl(key, "upload"), {
    method: "POST",
    headers: storageHeaders(secret, { "Content-Type": contentType, "x-upsert": "false" }),
    body: bytes,
    signal: AbortSignal.timeout(30_000),
  });
  await checkStorageResponse(response, "upload");
}

/** Adds a deterministic demo object only when it does not already exist. */
export async function ensureSeedObject(key: string, bytes: Buffer, contentType: string) {
  storageReady();
  await verifyPrivateBucket();
  const { secret } = config();
  const response = await fetch(objectUrl(key, "authenticated"), {
    method: "HEAD",
    headers: storageHeaders(secret),
    signal: AbortSignal.timeout(15_000),
  });
  if (response.ok) return;
  if (response.status !== 404) await checkStorageResponse(response, "seed object check");
  try { await uploadObject(key, bytes, contentType); }
  catch (error) {
    // A concurrent repeat seed may have uploaded the same deterministic object.
    if (error instanceof StorageProviderError && error.status === 409) return;
    throw storageError(error, "seed upload");
  }
}
export function storageReady() {
  config();
}

const KINDS: Record<string, { type: string; magic: number[] }> = {
  pdf: { type: "application/pdf", magic: [0x25, 0x50, 0x44, 0x46] },
  png: { type: "image/png", magic: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] },
  jpg: { type: "image/jpeg", magic: [0xff, 0xd8, 0xff] },
  jpeg: { type: "image/jpeg", magic: [0xff, 0xd8, 0xff] },
  doc: { type: "application/msword", magic: [0xd0, 0xcf, 0x11, 0xe0] },
  docx: { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", magic: [0x50, 0x4b, 0x03, 0x04] },
};
export interface Stored { key: string; name: string; type: string; size: number }

function zipHasEntries(bytes: Buffer, required: string[]) {
  const first = Math.max(0, bytes.length - 65_557);
  let end = -1;
  for (let i = bytes.length - 22; i >= first; i--) {
    if (bytes.readUInt32LE(i) === 0x06054b50) { end = i; break; }
  }
  if (end < 0 || end + 22 > bytes.length) return false;
  const entries = bytes.readUInt16LE(end + 10);
  let offset = bytes.readUInt32LE(end + 16);
  const names = new Set<string>();
  for (let i = 0; i < entries; i++) {
    if (offset + 46 > bytes.length || bytes.readUInt32LE(offset) !== 0x02014b50) return false;
    const nameLength = bytes.readUInt16LE(offset + 28);
    const extraLength = bytes.readUInt16LE(offset + 30);
    const commentLength = bytes.readUInt16LE(offset + 32);
    const nameEnd = offset + 46 + nameLength;
    if (nameEnd > bytes.length) return false;
    names.add(bytes.toString("utf8", offset + 46, nameEnd));
    offset = nameEnd + extraLength + commentLength;
  }
  return required.every((name) => names.has(name));
}

function validContents(ext: string, bytes: Buffer) {
  const kind = KINDS[ext];
  if (!kind || !kind.magic.every((b, i) => bytes[i] === b)) return false;
  if (ext === "pdf") return bytes.includes(Buffer.from("%%EOF"));
  if (ext === "jpg" || ext === "jpeg") return bytes.length >= 4 && bytes.at(-2) === 0xff && bytes.at(-1) === 0xd9;
  if (ext === "docx") return zipHasEntries(bytes, ["[Content_Types].xml", "_rels/.rels", "word/document.xml"]);
  return true;
}

function storageError(error: unknown, operation: string): HttpError {
  if (!(error instanceof StorageProviderError)) logger.error({ operation, err: error }, "Supabase private storage operation failed");
  let code = "storage_failed";
  if (error instanceof StorageProviderError) {
    if (operation.startsWith("download") && error.status === 404) code = "stored_file_missing";
    else if (operation === "bucket check" && error.status === 404) code = "storage_bucket_missing";
    else if (error.status === 401 || error.status === 403) code = "storage_credentials_invalid";
    else if (["upload", "seed upload", "write"].includes(operation) && (error.status === 400 || error.status === 413)) code = "storage_rejected_file";
    else if (error.status >= 500 || error.status === 429) code = "storage_temporarily_unavailable";
  } else if (error instanceof TypeError || (error instanceof Error && /timeout|fetch/i.test(error.name + error.message))) {
    code = "storage_temporarily_unavailable";
  }
  return new HttpError(503, code, "Private file storage could not complete the request.");
}

/** Validates type by extension and file signature, then stores under an unguessable key. */
export async function store(file: Express.Multer.File | undefined, allowed = ["pdf", "doc", "docx", "png", "jpg", "jpeg"]): Promise<Stored> {
  if (!file || !file.size) return fail(400, "file_missing");
  if (file.size > MAX_UPLOAD_BYTES || file.buffer.length > MAX_UPLOAD_BYTES) return fail(413, "file_too_large");
  const name = file.originalname.normalize("NFC").replace(/[\\/\0\r\n"<>:*?|]/g, "_").slice(-180);
  const ext = name.split(".").pop()!.toLowerCase();
  const kind = KINDS[ext];
  const accepted = new Set(allowed.map((x) => x.replace(/^\./, "").toLowerCase()));
  const extensionAllowed = accepted.has(ext) || ((ext === "jpeg" || ext === "jpg") && (accepted.has("jpg") || accepted.has("jpeg")));
  const mimeAllowed = !file.mimetype || file.mimetype === "application/octet-stream" || file.mimetype.toLowerCase() === kind?.type;
  const ok = kind && extensionAllowed && mimeAllowed && validContents(ext, file.buffer);
  if (!ok) return fail(400, "file_type", "This file type is not accepted.");
  storageReady();
  await verifyPrivateBucket();
  const key = randomUUID();
  try {
    await uploadObject(key, file.buffer, kind.type);
  } catch (error) {
    await discardStored({ key, name, type: kind.type, size: file.size });
    throw storageError(error, "write");
  }
  return { key, name, type: kind.type, size: file.size };
}

/** Stores an attachment batch atomically with respect to its caller. */
export async function storeMany(files: Express.Multer.File[], allowed?: string[]) {
  const stored: Stored[] = [];
  try {
    for (const file of files) stored.push(await store(file, allowed));
    return stored;
  } catch (error) {
    await discardStored(stored);
    throw error;
  }
}

/** Removes newly written objects when the following database transaction fails. */
export async function discardStored(files: Stored | Stored[]) {
  for (const file of Array.isArray(files) ? files : [files]) {
    try {
      if (!validObjectKey.test(file.key)) continue;
      const { base, secret } = config();
      const response = await fetch(`${base}/storage/v1/object/${encodeURIComponent(PRIVATE_STORAGE_BUCKET)}`, {
        method: "DELETE",
        headers: storageHeaders(secret, { "Content-Type": "application/json" }),
        body: JSON.stringify({ prefixes: [file.key] }),
        signal: AbortSignal.timeout(15_000),
      });
      if (response.status !== 404) await checkStorageResponse(response, "delete");
    } catch (error) {
      logger.error({ operation: "delete", err: error }, "Could not remove an uncommitted private file");
    }
  }
}

export async function withStored<T>(files: Stored | Stored[], commit: () => Promise<T>): Promise<T> {
  try {
    return await commit();
  } catch (error) {
    await discardStored(files);
    throw error;
  }
}

/** Streams a file through the API after the caller has checked permission. No public URLs exist. */
export async function send(res: Response, key: string, name: string, type: string) {
  storageReady();
  try {
    await verifyPrivateBucket();
    const { secret } = config();
    const response = await fetch(objectUrl(key, "authenticated"), {
      headers: storageHeaders(secret),
      signal: AbortSignal.timeout(30_000),
    });
    await checkStorageResponse(response, "download");
    if (!response.body) throw new Error("Supabase Storage returned an empty download stream.");
    res.set({ "Content-Type": type, "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(name)}`, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" });
    const stream = Readable.fromWeb(response.body);
    stream.on("error", (error) => {
      const failure = storageError(error, "download stream");
      if (res.headersSent) res.destroy(error);
      else res.status(failure.status).json({ code: failure.code, error: failure.message });
    }).pipe(res);
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw storageError(error, "download");
  }
}
