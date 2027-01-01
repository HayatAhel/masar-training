import { randomUUID } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Response } from "express";
import { objectStorageClient } from "./objectStorage";
import { fail, HttpError } from "./http";
import { logger } from "./logger";

/** Private file storage. App Storage when configured; a local folder in development only. */
const dir = () => process.env.PRIVATE_OBJECT_DIR;
const local = path.resolve(process.cwd(), ".data/uploads");
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
function gcs(key: string) {
  const [bucket, ...rest] = dir()!.replace(/^\//, "").split("/");
  return objectStorageClient.bucket(bucket!).file([...rest, key].filter(Boolean).join("/"));
}
export function storageReady() {
  if (!dir() && process.env.NODE_ENV === "production") fail(503, "storage_unavailable", "File storage is not configured yet.");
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
  logger.error({ operation, err: error }, "Private file storage operation failed");
  const message = error instanceof Error ? error.message : "";
  const code = /not found|no such object|does not exist/i.test(message) ? "stored_file_missing" : "storage_failed";
  return new HttpError(503, code, "Private file storage could not complete the request.");
}

/** Validates type by extension and file signature, then stores under an unguessable key. */
export async function store(file: Express.Multer.File | undefined, allowed = ["pdf", "doc", "docx", "png", "jpg", "jpeg"]): Promise<Stored> {
  if (!file || !file.size) return fail(400, "file_missing");
  storageReady();
  if (file.size > MAX_UPLOAD_BYTES || file.buffer.length > MAX_UPLOAD_BYTES) return fail(413, "file_too_large");
  const name = file.originalname.normalize("NFC").replace(/[\\/\0\r\n"<>:*?|]/g, "_").slice(-180);
  const ext = name.split(".").pop()!.toLowerCase();
  const kind = KINDS[ext];
  const accepted = new Set(allowed.map((x) => x.replace(/^\./, "").toLowerCase()));
  const extensionAllowed = accepted.has(ext) || ((ext === "jpeg" || ext === "jpg") && (accepted.has("jpg") || accepted.has("jpeg")));
  const mimeAllowed = !file.mimetype || file.mimetype === "application/octet-stream" || file.mimetype.toLowerCase() === kind?.type;
  const ok = kind && extensionAllowed && mimeAllowed && validContents(ext, file.buffer);
  if (!ok) return fail(400, "file_type", "This file type is not accepted.");
  const key = randomUUID();
  try {
    if (dir()) await gcs(key).save(file.buffer, { contentType: kind.type, resumable: false, metadata: { cacheControl: "private, no-store" } });
    else { await mkdir(local, { recursive: true }); await writeFile(path.join(local, key), file.buffer, { flag: "wx" }); }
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
      if (dir()) await gcs(file.key).delete({ ignoreNotFound: true });
      else await unlink(path.join(local, path.basename(file.key))).catch((error: NodeJS.ErrnoException) => {
        if (error.code !== "ENOENT") throw error;
      });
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
  res.set({ "Content-Type": type, "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(name)}`, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" });
  if (dir()) {
    const file = gcs(key);
    try {
      const [exists] = await file.exists();
      if (!exists) return fail(503, "stored_file_missing", "The private file is missing from storage.");
    } catch (error) {
      if (error instanceof HttpError) throw error;
      throw storageError(error, "read");
    }
    file.createReadStream()
      .on("error", (error) => {
        const failure = storageError(error, "stream");
        if (res.headersSent) res.destroy(error);
        else res.status(failure.status).json({ code: failure.code, error: failure.message });
      })
      .pipe(res);
  } else {
    try {
      res.end(await readFile(path.join(local, path.basename(key))));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return fail(503, "stored_file_missing", "The private file is missing from storage.");
      throw storageError(error, "read");
    }
  }
}
