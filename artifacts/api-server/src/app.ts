import express, { type Express, type NextFunction, type Request, type Response } from "express";
import cookieParser from "cookie-parser";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";
import { HttpError } from "./lib/http";

const app: Express = express();
app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        // Invitation tokens are part of the path and must not be logged.
        return { id: req.id, method: req.method, url: req.url?.split("?")[0]?.replace(/invitations\/[^/]+/, "invitations/:token") };
      },
      res(res) {
        return { statusCode: res.statusCode };
      },
    },
  }),
);
app.use(cookieParser());
app.use(express.json({ limit: "200kb" }));
// Cross-site forms cannot set custom headers; same-origin app requests always do.
app.use("/api", (req, res, next) => {
  res.set("Cache-Control", "no-store");
  if (!["GET", "HEAD", "OPTIONS"].includes(req.method) && req.headers["x-masar-request"] !== "1") {
    res.status(403).json({ code: "forbidden", error: "Missing request header" });
    return;
  }
  next();
});
app.use("/api", router);
app.use("/api", (_req, res) => { res.status(404).json({ code: "not_found", error: "Not found" }); });

const UNIQUE: Record<string, string> = {
  one_committed_placement_per_student_uq: "committed",
  users_email_normalized_uq: "email_taken",
  majors_university_code_uq: "duplicate_code",
  academic_terms_university_code_uq: "duplicate_code",
  opportunity_application_student_uq: "already_applied",
  student_profiles_university_number_uq: "duplicate_student_number",
  attendance_placement_date_uq: "duplicate_day",
};
app.use((err: Error & { code?: string; constraint?: string; status?: number }, req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof HttpError) {
    if (err.status >= 500) req.log.error({ code: err.code, method: req.method, path: req.path, requestId: req.id }, "Request failed");
    res.status(err.status).json({ code: err.code, error: err.message });
    return;
  }
  if (err.code === "23505") { res.status(409).json({ code: UNIQUE[err.constraint ?? ""] ?? "duplicate", error: "Already exists" }); return; }
  // Rules enforced by database triggers.
  if (err.code === "P0001") { res.status(409).json({ code: "rule", error: err.message }); return; }
  if (err.code === "23514" || err.code === "23503" || err.code === "22P02") { res.status(400).json({ code: "invalid_input", error: "Invalid input" }); return; }
  if (err.status === 503 && (err.code === "email_unavailable" || err.code === "email_delivery_failed")) {
    res.status(503).json({ code: err.code, error: "Email service is unavailable" });
    return;
  }
  if (err.status && err.status < 500) { res.status(err.status).json({ code: "invalid_input", error: "Invalid request" }); return; }
  req.log.error({ err }, "Unhandled error");
  res.status(500).json({ code: "server_error", error: "Server error" });
});
export default app;
