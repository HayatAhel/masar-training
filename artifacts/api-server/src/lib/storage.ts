import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Response } from "express";
import { objectStorageClient } from "./objectStorage";
import { fail } from "./http";

/** Private file storage. App Storage when configured; a local folder in development only. */
const dir = () => process.env.PRIVATE_OBJECT_DIR;
const local = path.resolve(process.cwd(), ".data/uploads");
function gcs(key: string) {
  const [bucket, ...rest] = dir()!.replace(/^\//, "").split("/");
  return objectStorageClient.bucket(bucket!).file([...rest, key].filter(Boolean).join("/"));
}
export function storageReady() {
  if (!dir() && process.env.NODE_ENV === "production") fail(503, "storage_unavailable", "File storage is not configured yet.");
}

const KINDS: Record<string, { type: string; magic: number[] }> = {
  pdf: { type: "application/pdf", magic: [0x25, 0x50, 0x44, 0x46] },
  png: { type: "image/png", magic: [0x89, 0x50, 0x4e, 0x47] },
  jpg: { type: "image/jpeg", magic: [0xff, 0xd8, 0xff] },
  jpeg: { type: "image/jpeg", magic: [0xff, 0xd8, 0xff] },
  doc: { type: "application/msword", magic: [0xd0, 0xcf, 0x11, 0xe0] },
  docx: { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", magic: [0x50, 0x4b, 0x03, 0x04] },
};
export interface Stored { key: string; name: string; type: string; size: number }

/** Validates type by extension and file signature, then stores under an unguessable key. */
export async function store(file: Express.Multer.File | undefined, allowed = ["pdf", "doc", "docx", "png", "jpg", "jpeg"]): Promise<Stored> {
  if (!file || !file.size) return fail(400, "file_missing");
  storageReady();
  const name = Buffer.from(file.originalname, "latin1").toString("utf8").replace(/[\\/\0\r\n"]/g, "_").slice(-180);
  const ext = name.split(".").pop()!.toLowerCase();
  const kind = KINDS[ext];
  const ok = kind && (allowed.includes(ext) || (ext === "jpeg" && allowed.includes("jpg"))) && kind.magic.every((b, i) => file.buffer[i] === b);
  if (!ok) return fail(400, "file_type", "This file type is not accepted.");
  const key = randomUUID();
  if (dir()) await gcs(key).save(file.buffer, { contentType: kind.type, resumable: false });
  else { await mkdir(local, { recursive: true }); await writeFile(path.join(local, key), file.buffer); }
  return { key, name, type: kind.type, size: file.size };
}
/** Streams a file through the API after the caller has checked permission. No public URLs exist. */
export async function send(res: Response, key: string, name: string, type: string) {
  storageReady();
  res.set({ "Content-Type": type, "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(name)}`, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" });
  if (dir()) gcs(key).createReadStream().on("error", () => res.destroy()).pipe(res);
  else res.end(await readFile(path.join(local, path.basename(key))));
}
