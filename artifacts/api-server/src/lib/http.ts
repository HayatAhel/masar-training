import type { NextFunction, Request, Response, Router } from "express";
import multer from "multer";
import type { Endpoint } from "@workspace/contracts";
import { z } from "zod";
import { authenticate, type Actor } from "./auth";

export class HttpError extends Error {
  constructor(public status: number, public code: string, message = code) { super(message); }
}
export const fail = (status: number, code: string, message?: string): never => { throw new HttpError(status, code, message); };
export const notFound = () => fail(404, "not_found");
export const forbidden = () => fail(403, "forbidden");
export const conflict = (code: string, message?: string) => fail(409, code, message);

const uploader = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024, files: 12, fields: 5, fieldSize: 200_000 } }).any();

type BodyOf<B> = B extends z.ZodTypeAny ? z.output<B> : undefined;
export interface Ctx<B> {
  req: Request; res: Response; body: BodyOf<B>; params: Record<string, string>; query: Record<string, string | undefined>;
  files: Express.Multer.File[];
}
const uuid = z.string().uuid();
function multipartError(error: unknown) {
  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") return new HttpError(413, "file_too_large", "Each file must be 10 MB or smaller.");
    if (error.code === "LIMIT_FILE_COUNT") return new HttpError(400, "too_many_files", "Too many files were attached.");
    if (error.code === "LIMIT_UNEXPECTED_FILE") return new HttpError(400, "unexpected_file", "An unexpected file field was sent.");
    return new HttpError(400, "upload_invalid", "The multipart upload could not be read.");
  }
  return new HttpError(400, "upload_invalid", "The multipart upload could not be read.");
}

function mount<B extends z.ZodTypeAny | null>(router: Router, e: Endpoint<unknown, B>, handler: (ctx: Ctx<B>) => Promise<unknown>) {
  const method = e.method === "DELETE" ? "delete" : (e.method.toLowerCase() as "get" | "post" | "patch");
  const parseMultipart = (req: Request, res: Response, next: NextFunction) =>
    e.multipart ? uploader(req, res, (err: unknown) => next(err ? multipartError(err) : undefined)) : next();
  router[method](e.path, parseMultipart, async (req: Request, res: Response) => {
    const params = req.params as Record<string, string>;
    for (const [k, v] of Object.entries(params)) if (k === "id" && !uuid.safeParse(v).success) notFound();
    let body: unknown;
    if (e.body) {
      let raw: unknown = req.body ?? {};
      if (e.multipart) {
        try { raw = JSON.parse(req.body?.data ?? "{}"); } catch { fail(400, "invalid_input"); }
      }
      const parsed = (e.body as z.ZodTypeAny).safeParse(raw);
      if (!parsed.success) fail(400, "invalid_input", parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
      body = parsed.data;
    }
    const out = await handler({ req, res, body: body as BodyOf<B>, params, query: req.query as Record<string, string | undefined>, files: (req.files as Express.Multer.File[]) ?? [] });
    if (!res.headersSent) res.json(out ?? { ok: true });
  });
}
/** Public route (no session). */
export const open = <B extends z.ZodTypeAny | null>(r: Router, e: Endpoint<unknown, B>, h: (c: Ctx<B>) => Promise<unknown>) => mount(r, e, h);
/** Signed-in route. */
export const signed = <B extends z.ZodTypeAny | null>(r: Router, e: Endpoint<unknown, B>, h: (c: Ctx<B> & { actor: Actor }) => Promise<unknown>) =>
  mount(r, e, async (ctx) => h({ ...ctx, actor: await authenticate(ctx.req) }));
