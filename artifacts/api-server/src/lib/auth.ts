import { createHash, randomBytes } from "node:crypto";
import type { Request, Response } from "express";
import { hash, verify } from "@node-rs/argon2";
import type { Context, Role } from "@workspace/contracts";
import { all, one, sql } from "./db";
import { fail } from "./http";

export const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");
export const newToken = () => randomBytes(32).toString("base64url");
export const hashPassword = (p: string) => hash(p, { memoryCost: 19456, timeCost: 2, parallelism: 1 });
export const checkPassword = (h: string, p: string) => verify(h, p).catch(() => false);

const COOKIE = "masar_session";
const DAYS = 7;

export async function startSession(res: Response, userId: string) {
  const token = newToken();
  await all(sql`INSERT INTO sessions(user_id, token_hash, expires_at) VALUES (${userId}, ${sha256(token)}, now() + make_interval(days => ${DAYS}))`);
  await all(sql`UPDATE users SET last_login_at = now() WHERE id = ${userId}`);
  res.cookie(COOKIE, token, { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: DAYS * 86400_000 });
}
export async function endSession(req: Request, res: Response) {
  const token = req.cookies?.[COOKIE];
  if (token) await all(sql`UPDATE sessions SET revoked_at = now() WHERE token_hash = ${sha256(token)} AND revoked_at IS NULL`);
  res.clearCookie(COOKIE, { path: "/" });
}
export const revokeSessions = (userId: string, exceptToken?: string) =>
  all(sql`UPDATE sessions SET revoked_at = now() WHERE user_id = ${userId} AND revoked_at IS NULL ${exceptToken ? sql`AND token_hash <> ${sha256(exceptToken)}` : sql``}`);
export const sessionToken = (req: Request): string | undefined => req.cookies?.[COOKIE];

export interface Actor {
  userId: string; name: string; email: string; language: "en" | "ar";
  contexts: Context[];
  /** The role the person is acting in for this request. */
  role: Role; orgId: string | null; membershipId: string | null;
  studentProfileId: string | null;
}

export async function loadContexts(userId: string): Promise<{ contexts: Context[]; studentProfileId: string | null }> {
  const student = await one(sql`SELECT id FROM student_profiles WHERE user_id = ${userId} AND enrollment_status = 'active'`);
  const admin = await one(sql`SELECT 1 FROM platform_role_assignments WHERE user_id = ${userId} AND revoked_at IS NULL`);
  const rows = await all(sql`SELECT m.id AS mid, r.role, o.id, o.name, o.name_ar FROM organization_members m
    JOIN role_assignments r ON r.membership_id = m.id AND r.revoked_at IS NULL
    JOIN organizations o ON o.id = m.organization_id AND o.status = 'active'
    WHERE m.user_id = ${userId} AND m.status = 'active' ORDER BY r.role, o.name`);
  const contexts: Context[] = [];
  if (admin) contexts.push({ key: "admin", role: "platform_administrator", organization: null, membershipId: null });
  for (const r of rows) contexts.push({ key: `${r.mid}:${r.role}`, role: r.role, organization: { id: r.id, name: r.name, nameAr: r.name_ar }, membershipId: r.mid });
  if (student) contexts.push({ key: "student", role: "student", organization: null, membershipId: null });
  return { contexts, studentProfileId: student?.id ?? null };
}

/** Resolves the session and the requested role. Roles are always read from the database, never trusted from the client. */
export async function authenticate(req: Request): Promise<Actor> {
  const token = sessionToken(req);
  const user = token
    ? await one(sql`SELECT u.id, u.display_name, u.email, u.preferred_language FROM sessions s JOIN users u ON u.id = s.user_id
        WHERE s.token_hash = ${sha256(token)} AND s.revoked_at IS NULL AND s.expires_at > now() AND u.status = 'active'`)
    : undefined;
  if (!user) return fail(401, "signed_out");
  const { contexts, studentProfileId } = await loadContexts(user.id);
  const wanted = String(req.headers["x-masar-context"] ?? req.query.context ?? "");
  const ctx = wanted ? contexts.find((c) => c.key === wanted) : contexts[0];
  if (!ctx && wanted && !req.path.startsWith("/auth/")) fail(403, "forbidden");
  const c = ctx ?? contexts[0];
  return {
    userId: user.id, name: user.display_name, email: user.email, language: user.preferred_language, contexts,
    role: c?.role ?? "student", orgId: c?.organization?.id ?? null, membershipId: c?.membershipId ?? null,
    studentProfileId: c?.role === "student" ? studentProfileId : null,
  };
}
export function requireRole(actor: Actor, ...roles: Role[]) {
  if (!actor.contexts.length || !roles.includes(actor.role)) fail(403, "forbidden");
}

/** Fixed-window limiter in PostgreSQL so that it holds across server instances. */
export async function rateLimit(bucket: string, max: number, minutes: number) {
  const row = await one(sql`INSERT INTO auth_rate_limits AS l (bucket, attempts, window_started_at) VALUES (${sha256(bucket)}, 1, now())
    ON CONFLICT (bucket) DO UPDATE SET
      attempts = CASE WHEN l.window_started_at < now() - make_interval(mins => ${minutes}) THEN 1 ELSE l.attempts + 1 END,
      window_started_at = CASE WHEN l.window_started_at < now() - make_interval(mins => ${minutes}) THEN now() ELSE l.window_started_at END
    RETURNING attempts`);
  if (row!.attempts > max) fail(429, "too_many_attempts");
}

const COMMON = ["password", "passw0rd", "123456", "qwerty", "iloveyou", "letmein", "welcome", "admin", "masar"];
/** NIST-style policy: length, no composition rules, reject common and breached passwords. */
export async function assertAcceptablePassword(password: string, email: string) {
  const p = password.toLowerCase();
  const weak =
    password.length < 15 || password.length > 128 ||
    new Set(p).size < 5 ||
    p.includes((email.split("@")[0] ?? "").toLowerCase()) && email.split("@")[0]!.length >= 5 ||
    COMMON.some((w) => p.replaceAll(w, "").replace(/[\d\s!@#$%^&*._-]/g, "").length < 4) ||
    "01234567890123456789".includes(p) || "abcdefghijklmnopqrstuvwxyz".includes(p);
  if (weak) fail(400, "weak_password", "This password is too common or too predictable.");
  // Breach check with k-anonymity: only 5 characters of the SHA-1 leave the server.
  try {
    const digest = createHash("sha1").update(password).digest("hex").toUpperCase();
    const res = await fetch(`https://api.pwnedpasswords.com/range/${digest.slice(0, 5)}`, { headers: { "Add-Padding": "true" }, signal: AbortSignal.timeout(2500) });
    if (res.ok && (await res.text()).split("\n").some((l) => l.startsWith(digest.slice(5)) && !l.trim().endsWith(":0"))) {
      fail(400, "weak_password", "This password appeared in a data breach.");
    }
  } catch (e) {
    if ((e as { code?: string }).code === "weak_password") throw e; // service unreachable: local rules still apply
  }
}
