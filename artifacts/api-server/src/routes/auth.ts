import { Router } from "express";
import { api, type Me, type OrgRole } from "@workspace/contracts";
import { all, one, sql, tx, type Conn } from "../lib/db";
import { open, signed, fail, notFound, conflict } from "../lib/http";
import {
  assertAcceptablePassword, checkPassword, endSession, hashPassword, loadContexts, newToken, rateLimit,
  revokeSessions, sessionToken, sha256, startSession,
} from "../lib/auth";
import { canSendMail, isMailConfigured, sendMail } from "../lib/mail";
import { audit, coordinators, notify } from "../lib/events";

const r = Router();

async function me(userId: string): Promise<Me> {
  const u = await one(sql`SELECT id, display_name, email, preferred_language FROM users WHERE id = ${userId}`);
  const { contexts } = await loadContexts(userId);
  const s = await one(sql`SELECT sp.id, sp.student_number, sp.major_confirmed_at, o.id AS oid, o.name, o.name_ar, m.id AS mid, m.name AS mname, m.name_ar AS mname_ar
    FROM student_profiles sp JOIN organizations o ON o.id = sp.university_id JOIN majors m ON m.id = sp.major_id WHERE sp.user_id = ${userId}`);
  const counts = await one(sql`SELECT
    (SELECT count(*) FROM notifications WHERE recipient_user_id = ${userId} AND read_at IS NULL) AS n,
    (SELECT count(*) FROM messages msg JOIN conversation_members cm ON cm.conversation_id = msg.conversation_id AND cm.user_id = ${userId} AND cm.active_until IS NULL
      WHERE msg.sender_user_id <> ${userId} AND msg.created_at > COALESCE(cm.last_read_at, '-infinity')) AS m`);
  return {
    user: { id: u.id, name: u.display_name, email: u.email, language: u.preferred_language },
    contexts,
    student: s ? { profileId: s.id, university: { id: s.oid, name: s.name, nameAr: s.name_ar }, major: { id: s.mid, name: s.mname, nameAr: s.mname_ar }, majorConfirmed: !!s.major_confirmed_at, studentNumber: s.student_number } : null,
    unreadNotifications: counts!.n,
    unreadMessages: counts!.m,
  };
}

signed(r, api.auth.me, async ({ actor }) => me(actor.userId));

open(r, api.auth.login, async ({ body, req, res }) => {
  const email = body.email.toLowerCase();
  await rateLimit(`login:${email}`, 8, 15);
  await rateLimit(`login-ip:${req.ip}`, 60, 15);
  const u = await one(sql`SELECT id, password_hash, status, email_verified_at FROM users WHERE email_normalized = ${email}`);
  // Verify against a dummy hash when unknown so response time does not reveal accounts.
  const ok = await checkPassword(u?.password_hash ?? (await dummy), body.password);
  if (!u?.password_hash || !ok) return fail(401, "invalid_credentials");
  if (!u.email_verified_at) fail(403, "email_unverified");
  if (u.status !== "active") fail(403, "account_disabled");
  await startSession(res, u.id);
  return me(u.id);
});
const dummy = hashPassword("not-a-real-account-password");

open(r, api.auth.logout, async ({ req, res }) => { await endSession(req, res); });

signed(r, api.auth.updateMe, async ({ actor, body }) => {
  await all(sql`UPDATE users SET display_name = COALESCE(${body.name || null}, display_name), preferred_language = COALESCE(${body.language ?? null}, preferred_language) WHERE id = ${actor.userId}`);
});

signed(r, api.auth.changePassword, async ({ actor, body, req }) => {
  await rateLimit(`change:${actor.userId}`, 5, 15);
  const u = await one(sql`SELECT password_hash FROM users WHERE id = ${actor.userId}`);
  if (!(await checkPassword(u.password_hash, body.current))) fail(400, "wrong_password");
  await assertAcceptablePassword(body.next, actor.email);
  await all(sql`UPDATE users SET password_hash = ${await hashPassword(body.next)} WHERE id = ${actor.userId}`);
  await revokeSessions(actor.userId, sessionToken(req));
});

export async function issueToken(userId: string, purpose: "password_recovery" | "email_verification", hours: number, email?: string, registrationId?: string | null, c?: Conn) {
  const token = newToken();
  await all(sql`INSERT INTO account_action_tokens(user_id, purpose, email_address, student_registration_request_id, token_hash, expires_at)
    VALUES (${userId}, ${purpose}, ${email ?? null}, ${registrationId ?? null}, ${sha256(token)}, now() + make_interval(hours => ${hours}))`, c);
  return token;
}

open(r, api.auth.forgot, async ({ body, req }) => {
  await rateLimit(`forgot:${body.email.toLowerCase()}`, 3, 60);
  await rateLimit(`forgot-ip:${req.ip}`, 20, 60);
  const u = await one(sql`SELECT id, email FROM users WHERE email_normalized = ${body.email.toLowerCase()} AND status = 'active' AND password_hash IS NOT NULL`);
  if (u && canSendMail()) await sendMail(u.email, "reset", `/reset?token=${await issueToken(u.id, "password_recovery", 1)}`);
});

/** Used by both "reset password" and first-time activation. */
async function setPassword(token: string, password: string) {
  const t = await one(sql`SELECT t.id, t.user_id, u.email FROM account_action_tokens t JOIN users u ON u.id = t.user_id
    WHERE t.token_hash = ${sha256(token)} AND t.purpose = 'password_recovery' AND t.consumed_at IS NULL AND t.expires_at > now()`);
  if (!t) return fail(400, "link_expired");
  await assertAcceptablePassword(password, t.email);
  const hashed = await hashPassword(password);
  await tx(async (c) => {
    const used = await one(sql`UPDATE account_action_tokens SET consumed_at = now() WHERE id = ${t.id} AND consumed_at IS NULL RETURNING id`, c);
    if (!used) fail(400, "link_expired");
    await all(sql`UPDATE users SET password_hash = ${hashed}, email_verified_at = COALESCE(email_verified_at, now()) WHERE id = ${t.user_id}`, c);
  });
  await revokeSessions(t.user_id);
}
open(r, api.auth.reset, async ({ body }) => setPassword(body.token, body.password));
open(r, api.public.activate, async ({ body }) => setPassword(body.token, body.password));

open(r, api.auth.verifyEmail, async ({ body }) => {
  return tx(async (c) => {
    const t = await one(sql`UPDATE account_action_tokens SET consumed_at = now() WHERE token_hash = ${sha256(body.token)} AND purpose = 'email_verification'
      AND consumed_at IS NULL AND expires_at > now() RETURNING user_id, student_registration_request_id AS rid`, c);
    if (!t) fail(400, "link_expired");
    await all(sql`UPDATE users SET email_verified_at = COALESCE(email_verified_at, now()) WHERE id = ${t.user_id}`, c);
    if (t.rid) {
      const reg = await one(sql`UPDATE student_registration_requests SET status = 'email_verified', university_email_verified_at = now() WHERE id = ${t.rid} AND status = 'requested' RETURNING university_id`, c);
      if (reg) await notify(c, await coordinators(reg.university_id, c), "registration", "/students?tab=requests");
      return { kind: "student" as const };
    }
    const admins = await all(sql`SELECT user_id FROM platform_role_assignments WHERE revoked_at IS NULL`, c);
    await notify(c, admins.map((a) => a.user_id), "registration", "/verifications");
    return { kind: "organization" as const };
  });
});

// ── public registration ────────────────────────────────────────────────────
open(r, api.public.universities, async () => {
  const rows = await all(sql`SELECT o.id, o.name, o.name_ar, m.id AS mid, m.name AS mname, m.name_ar AS mname_ar FROM organizations o
    LEFT JOIN majors m ON m.university_id = o.id AND m.status = 'active'
    WHERE o.organization_type = 'university' AND o.status = 'active' AND o.verification_status = 'approved' ORDER BY o.name, m.name`);
  const out = new Map<string, { id: string; name: string; nameAr: string | null; majors: { id: string; name: string; nameAr: string | null }[] }>();
  for (const x of rows) {
    if (!out.has(x.id)) out.set(x.id, { id: x.id, name: x.name, nameAr: x.name_ar, majors: [] });
    if (x.mid) out.get(x.id)!.majors.push({ id: x.mid, name: x.mname, nameAr: x.mname_ar });
  }
  return [...out.values()];
});

open(r, api.public.registerOrganization, async ({ body, req }) => {
  if (process.env.NODE_ENV === "production" && !isMailConfigured()) fail(503, "email_unavailable", "Email delivery is not configured.");
  await rateLimit(`register-ip:${req.ip}`, 10, 60);
  const contact = body.contactEmail.toLowerCase();
  const done = await tx(async (c) => {
    const existing = await one(sql`SELECT u.id, req.organization_id AS oid, req.status FROM users u
      LEFT JOIN LATERAL (SELECT organization_id, status FROM organization_verification_requests WHERE submitted_by_user_id = u.id ORDER BY submitted_at DESC LIMIT 1) req ON true
      WHERE u.email_normalized = ${contact}`, c);
    // Same answer for existing accounts, so the form cannot be used to discover them.
    if (existing && existing.status !== "more_information_required") return null;
    let userId: string = existing?.id;
    let orgId: string = existing?.oid;
    if (!existing) {
      userId = (await one(sql`INSERT INTO users(email, display_name) VALUES (${body.contactEmail}, ${body.representativeName}) RETURNING id`, c)).id;
      orgId = (await one(sql`INSERT INTO organizations(organization_type, name, name_ar, official_website, official_email, registration_or_accreditation_reference, representative_position, city, verification_status)
        VALUES (${body.type}, ${body.name}, ${body.nameAr || null}, ${body.website}, ${body.officialEmail}, ${body.registrationRef}, ${body.representativePosition}, ${body.city}, 'submitted') RETURNING id`, c)).id;
    } else {
      await all(sql`UPDATE organizations SET name = ${body.name}, name_ar = ${body.nameAr || null}, official_website = ${body.website}, official_email = ${body.officialEmail},
        registration_or_accreditation_reference = ${body.registrationRef}, city = ${body.city}, verification_status = 'submitted' WHERE id = ${orgId}`, c);
    }
    await all(sql`INSERT INTO organization_verification_requests(organization_id, submitted_by_user_id, representative_name, representative_position, official_contact_email)
      VALUES (${orgId}, ${userId}, ${body.representativeName}, ${body.representativePosition}, ${body.contactEmail})`, c);
    return issueToken(userId, "email_verification", 48, body.contactEmail, null, c);
  });
  if (done) await sendMail(body.contactEmail, "verify", `/verify-email?token=${done}`);
});

open(r, api.public.registerStudent, async ({ body, req }) => {
  if (process.env.NODE_ENV === "production" && !isMailConfigured()) fail(503, "email_unavailable", "Email delivery is not configured.");
  await rateLimit(`register-ip:${req.ip}`, 10, 60);
  const uni = await one(sql`SELECT o.approved_email_domain FROM organizations o JOIN majors m ON m.university_id = o.id AND m.id = ${body.majorId} AND m.status = 'active'
    WHERE o.id = ${body.universityId} AND o.verification_status = 'approved' AND o.status = 'active'`);
  if (!uni) fail(400, "invalid_input");
  if (uni.approved_email_domain && !body.email.toLowerCase().endsWith(`@${uni.approved_email_domain.toLowerCase()}`)) fail(400, "wrong_domain", "Use your university email address.");
  const token = await tx(async (c) => {
    if (await one(sql`SELECT 1 FROM users WHERE email_normalized = ${body.email.toLowerCase()}`, c)) return null;
    const userId = (await one(sql`INSERT INTO users(email, display_name) VALUES (${body.email}, ${body.name}) RETURNING id`, c)).id;
    const reg = await one(sql`INSERT INTO student_registration_requests(user_id, university_id, requested_major_id, university_email) VALUES (${userId}, ${body.universityId}, ${body.majorId}, ${body.email}) RETURNING id`, c);
    return issueToken(userId, "email_verification", 48, body.email, reg.id, c);
  });
  if (token) await sendMail(body.email, "verify", `/verify-email?token=${token}`);
});

// ── invitations ────────────────────────────────────────────────────────────
async function findInvitation(token: string, c?: Conn) {
  return one(sql`SELECT i.*, o.name AS org_name, o.name_ar AS org_name_ar,
    EXISTS (SELECT 1 FROM users u WHERE u.email_normalized = i.target_email_normalized AND u.password_hash IS NOT NULL) AS existing
    FROM invitations i LEFT JOIN organizations o ON o.id = i.organization_id WHERE i.token_hash = ${sha256(token)}`, c);
}
const invitationStatus = (i: { accepted_at: unknown; revoked_at: unknown; expires_at: Date }) =>
  i.accepted_at ? "used" : i.revoked_at ? "revoked" : i.expires_at < new Date() ? "expired" : "open";

open(r, api.public.invitation, async ({ params }) => {
  const i = await findInvitation(params.token!);
  if (!i) return notFound();
  const majors = i.invitation_type === "student"
    ? await all(sql`SELECT id, name, name_ar AS "nameAr" FROM majors WHERE university_id = ${i.organization_id} AND status = 'active' ORDER BY name`) : [];
  return {
    type: i.invitation_type, email: i.target_email, name: i.display_name, role: i.intended_role as OrgRole | null,
    organization: i.organization_id ? { id: i.organization_id, name: i.org_name, nameAr: i.org_name_ar } : null,
    majors, majorId: i.major_id, existingAccount: i.existing, status: invitationStatus(i),
  };
});

open(r, api.public.acceptInvitation, async ({ params, body, req }) => {
  await rateLimit(`invite-ip:${req.ip}`, 20, 15);
  const pre = await findInvitation(params.token!);
  if (!pre) return notFound();
  if (invitationStatus(pre) !== "open") fail(400, "link_expired");
  if (!pre.existing) await assertAcceptablePassword(body.password, pre.target_email);
  const hashed = pre.existing ? null : await hashPassword(body.password);
  await tx(async (c) => {
    await all(sql`SELECT id FROM invitations WHERE id = ${pre.id} FOR UPDATE`, c);
    const i = await findInvitation(params.token!, c);
    if (invitationStatus(i) !== "open") fail(400, "link_expired");
    let user = await one(sql`SELECT id, password_hash FROM users WHERE email_normalized = ${i.target_email_normalized} FOR UPDATE`, c);
    if (user?.password_hash) {
      if (!(await checkPassword(user.password_hash, body.password))) fail(400, "wrong_password");
      await all(sql`UPDATE users SET status = 'active' WHERE id = ${user.id} AND status = 'inactive'`, c);
    } else {
      const name = body.name || i.display_name;
      if (!name) fail(400, "invalid_input", "name is required");
      user = user
        ? await one(sql`UPDATE users SET password_hash = ${hashed}, display_name = ${name}, email_verified_at = now(), status = 'active' WHERE id = ${user.id} RETURNING id`, c)
        : await one(sql`INSERT INTO users(email, display_name, password_hash, email_verified_at) VALUES (${i.target_email}, ${name}, ${hashed}, now()) RETURNING id`, c);
    }
    if (i.invitation_type === "student") {
      const majorId = body.majorId ?? i.major_id;
      if (!majorId) fail(400, "invalid_input", "major is required");
      if (await one(sql`SELECT 1 FROM student_profiles WHERE user_id = ${user!.id}`, c)) conflict("already_student");
      await all(sql`INSERT INTO student_profiles(user_id, university_id, major_id, major_confirmed_at) VALUES (${user!.id}, ${i.organization_id}, ${majorId}, NULL)`, c);
    } else {
      let m = await one(sql`SELECT id, status FROM organization_members WHERE organization_id = ${i.organization_id} AND user_id = ${user!.id} AND status IN ('invited','active','suspended')`, c);
      if (!m) m = await one(sql`INSERT INTO organization_members(organization_id, user_id, status, joined_at) VALUES (${i.organization_id}, ${user!.id}, 'active', now()) RETURNING id, status`, c);
      else if (m.status !== "active") await all(sql`UPDATE organization_members SET status = 'active', joined_at = COALESCE(joined_at, now()) WHERE id = ${m.id}`, c);
      await all(sql`INSERT INTO role_assignments(membership_id, role, granted_by_user_id) SELECT ${m.id}, ${i.intended_role}::organization_role, ${i.invited_by_user_id}
        WHERE NOT EXISTS (SELECT 1 FROM role_assignments WHERE membership_id = ${m.id} AND role = ${i.intended_role}::organization_role AND revoked_at IS NULL)`, c);
    }
    await all(sql`UPDATE invitations SET accepted_at = now(), accepted_by_user_id = ${user!.id} WHERE id = ${i.id}`, c);
    await notify(c, [i.invited_by_user_id], "invitation", i.invitation_type === "student" ? "/students?tab=invitations" : "/staff");
    await audit(c, user!.id, "invitation.accepted", "invitation", i.id, i.organization_id);
  });
});

export default r;
