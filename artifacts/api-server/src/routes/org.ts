/** Platform administration, organization staff, and university people and academic setup. */
import { Router } from "express";
import { api, type OrgRole, type RequirementVersion, type RequirementSetRow } from "@workspace/contracts";
import { all, one, sql, tx, type Conn } from "../lib/db";
import { signed, fail, notFound, conflict } from "../lib/http";
import { newToken, rateLimit, requireRole, revokeSessions, sha256, type Actor } from "../lib/auth";
import { isMailConfigured, sendMail } from "../lib/mail";
import { audit, coordinators, notify } from "../lib/events";
import { COMMITTED, TERMINAL, event, placementRows, summary, syncLifecycle } from "../lib/placements";
import { store, withStored } from "../lib/storage";
import { issueToken } from "./auth";

const r = Router();
const admin = (a: Actor) => requireRole(a, "platform_administrator");
const iso = (d: Date | null) => d?.toISOString() ?? null;

// ── platform administrator ─────────────────────────────────────────────────
const activity = (limit: number) => all(sql`SELECT l.id, l.action, u.display_name AS actor, l.target_type AS "targetType", o.name AS organization, l.reason, l.created_at AS at
  FROM audit_logs l LEFT JOIN users u ON u.id = l.actor_user_id LEFT JOIN organizations o ON o.id = l.organization_id ORDER BY l.created_at DESC LIMIT ${limit}`);
signed(r, api.admin.overview, async ({ actor }) => {
  admin(actor);
  const c = await one(sql`SELECT
    (SELECT count(*) FROM organization_verification_requests WHERE status IN ('submitted','under_review')) AS "pendingVerifications",
    (SELECT count(*) FROM organizations) AS organizations, (SELECT count(*) FROM users) AS accounts,
    (SELECT count(*) FROM support_tickets WHERE status NOT IN ('resolved','closed')) AS "openTickets"`);
  return { ...c, recent: await activity(8) };
});
signed(r, api.admin.activity, async ({ actor }) => { admin(actor); return activity(200); });

const verificationSql = sql`SELECT q.id, q.status, q.submitted_at, q.representative_name, q.representative_position, q.official_contact_email, q.submitted_by_user_id,
  u.email_verified_at, o.id AS oid, o.name, o.name_ar, o.organization_type, o.official_website, o.official_email, o.registration_or_accreditation_reference AS ref, o.city
  FROM organization_verification_requests q JOIN organizations o ON o.id = q.organization_id JOIN users u ON u.id = q.submitted_by_user_id`;
/* eslint-disable @typescript-eslint/no-explicit-any */
const vrow = (x: any) => ({ id: x.id, organization: { id: x.oid, name: x.name, nameAr: x.name_ar, type: x.organization_type }, status: x.status, submittedAt: iso(x.submitted_at), representativeName: x.representative_name, emailConfirmed: !!x.email_verified_at });
signed(r, api.admin.verifications, async ({ actor }) => { admin(actor); return (await all(sql`${verificationSql} ORDER BY q.submitted_at DESC`)).map(vrow); });
signed(r, api.admin.verification, async ({ actor, params }) => {
  admin(actor);
  const x = await one(sql`${verificationSql} WHERE q.id = ${params.id}`);
  if (!x) return notFound();
  const decisions = await all(sql`SELECT d.decision, d.decision_notes AS notes, u.display_name AS by, d.decided_at AS at FROM organization_verification_decisions d JOIN users u ON u.id = d.reviewer_user_id WHERE d.request_id = ${x.id} ORDER BY d.decided_at`);
  return { ...vrow(x), website: x.official_website, officialEmail: x.official_email, registrationRef: x.ref, city: x.city, representativePosition: x.representative_position, contactEmail: x.official_contact_email, decisions };
});
signed(r, api.admin.decideVerification, async ({ actor, params, body }) => {
  admin(actor);
  if (process.env.NODE_ENV === "production" && !isMailConfigured()) fail(503, "email_unavailable", "Email delivery is not configured.");
  if (body.decision !== "approved" && !body.notes) fail(400, "reason_required");
  const mail = await tx(async (c) => {
    const x = await one(sql`${verificationSql} WHERE q.id = ${params.id} FOR UPDATE OF q`, c);
    if (!x) return notFound();
    if (!["submitted", "under_review"].includes(x.status)) conflict("already_decided");
    if (body.decision === "approved" && !x.email_verified_at) conflict("email_unconfirmed");
    await all(sql`INSERT INTO organization_verification_decisions(request_id, reviewer_user_id, decision, decision_notes) VALUES (${x.id}, ${actor.userId}, ${body.decision}::verification_status, ${body.notes || null})`, c);
    await all(sql`UPDATE organization_verification_requests SET status = ${body.decision}::verification_status WHERE id = ${x.id}`, c);
    await all(sql`UPDATE organizations SET verification_status = ${body.decision}::verification_status,
      verified_at = ${body.decision === "approved" ? new Date() : null}, status = ${body.decision === "approved" ? "active" : "inactive"}::record_status WHERE id = ${x.oid}`, c);
    await audit(c, actor.userId, `verification.${body.decision}`, "organization", x.oid, x.oid, body.notes || null);
    if (body.decision !== "approved") return { to: x.official_contact_email as string, kind: "notice" as const, path: body.decision === "rejected" ? "/" : "/register/organization", extra: body.notes ?? "" };
    let m = await one(sql`SELECT id FROM organization_members WHERE organization_id = ${x.oid} AND user_id = ${x.submitted_by_user_id} AND status = 'active'`, c);
    m ??= await one(sql`INSERT INTO organization_members(organization_id, user_id, status, joined_at) VALUES (${x.oid}, ${x.submitted_by_user_id}, 'active', now()) RETURNING id`, c);
    await all(sql`INSERT INTO role_assignments(membership_id, role, granted_by_user_id) VALUES (${m!.id}, ${`${x.organization_type}_coordinator`}::organization_role, ${actor.userId})`, c);
    const token = await issueToken(x.submitted_by_user_id, "password_recovery", 72, undefined, null, c);
    return { to: x.official_contact_email as string, kind: "activate" as const, path: `/activate?token=${token}`, extra: "" };
  });
  await sendMail(mail.to, mail.kind, mail.path, mail.extra);
});

const orgRows = (where = sql`true`) => all(sql`SELECT o.id, o.name, o.name_ar AS "nameAr", o.organization_type AS type, o.status, o.verification_status AS verification, o.city,
  o.official_website AS website, o.official_email AS "officialEmail", o.registration_or_accreditation_reference AS "registrationRef",
  (SELECT count(*) FROM organization_members m WHERE m.organization_id = o.id AND m.status = 'active') AS members FROM organizations o WHERE ${where} ORDER BY o.name`);
signed(r, api.admin.organizations, async ({ actor }) => { admin(actor); return orgRows(); });
signed(r, api.admin.organization, async ({ actor, params }) => {
  admin(actor);
  const [o] = await orgRows(sql`o.id = ${params.id}`);
  return o ? { ...o, staff: await staffRows(o.id) } : notFound();
});
signed(r, api.admin.organizationStatus, async ({ actor, params, body }) => {
  admin(actor);
  const row = await one(sql`UPDATE organizations SET status = ${body.status}::record_status WHERE id = ${params.id} AND verification_status = 'approved' RETURNING id`);
  if (!row) conflict("not_allowed");
  await audit(undefined, actor.userId, `organization.${body.status}`, "organization", params.id!, params.id!, body.reason);
});
signed(r, api.admin.accounts, async ({ actor }) => {
  admin(actor);
  return all(sql`SELECT u.id, u.display_name AS name, u.email, u.status, u.email_verified_at IS NOT NULL AS verified, u.last_login_at AS "lastLoginAt", u.created_at AS "createdAt",
    ARRAY(SELECT DISTINCT ra.role::text FROM organization_members m JOIN role_assignments ra ON ra.membership_id = m.id AND ra.revoked_at IS NULL WHERE m.user_id = u.id AND m.status = 'active'
      UNION SELECT 'student' FROM student_profiles sp WHERE sp.user_id = u.id
      UNION SELECT 'platform_administrator' FROM platform_role_assignments p WHERE p.user_id = u.id AND p.revoked_at IS NULL) AS roles
    FROM users u ORDER BY u.display_name`);
});
signed(r, api.admin.accountStatus, async ({ actor, params, body }) => {
  admin(actor);
  if (params.id === actor.userId) conflict("not_allowed");
  const row = await one(sql`UPDATE users SET status = ${body.status}::record_status WHERE id = ${params.id} RETURNING id`);
  if (!row) notFound();
  if (body.status === "suspended") await revokeSessions(params.id!);
  await audit(undefined, actor.userId, `account.${body.status}`, "user", params.id!, null, body.reason);
});

// ── organization staff ─────────────────────────────────────────────────────
async function staffRows(orgId: string) {
  const members = await all(sql`SELECT m.id, m.status, u.id AS uid, u.display_name, u.email,
      ARRAY(SELECT role::text FROM role_assignments WHERE membership_id = m.id AND revoked_at IS NULL) AS roles,
      (SELECT count(*) FROM supervisor_assignments s JOIN training_placements p ON p.id = s.placement_id WHERE s.membership_id = m.id AND s.ends_at IS NULL AND p.status::text <> ALL(${sql.param(TERMINAL)}::text[])) AS students
    FROM organization_members m JOIN users u ON u.id = m.user_id WHERE m.organization_id = ${orgId} ORDER BY m.status, u.display_name`);
  const invited = await all(sql`SELECT id, target_email, display_name, intended_role::text AS role FROM invitations
    WHERE organization_id = ${orgId} AND invitation_type <> 'student' AND accepted_at IS NULL AND revoked_at IS NULL AND expires_at > now() ORDER BY created_at DESC`);
  return [
    ...members.map((m) => ({ membershipId: m.id, invitationId: null, person: { id: m.uid, name: m.display_name, email: m.email }, roles: m.roles as OrgRole[], status: m.status, studentsNow: m.students })),
    ...invited.map((i) => ({ membershipId: null, invitationId: i.id, person: { id: i.id, name: i.display_name ?? i.target_email, email: i.target_email }, roles: [i.role as OrgRole], status: "invited" as const, studentsNow: 0 })),
  ];
}
const coordinator = (a: Actor) => { requireRole(a, "university_coordinator", "company_coordinator"); return a.role === "company_coordinator" ? "company" : "university"; };
const ownRole = (a: Actor, role: OrgRole) => { if (!role.startsWith(coordinator(a))) fail(400, "invalid_input"); };
signed(r, api.staff.list, async ({ actor }) => { coordinator(actor); return staffRows(actor.orgId!); });

export async function invite(c: Conn | undefined, actor: Actor, type: "student" | "organization_staff" | "organization_coordinator", email: string, role: OrgRole | null, name: string | null, majorId: string | null) {
  const token = newToken();
  await all(sql`INSERT INTO invitations(organization_id, invitation_type, intended_role, target_email, token_hash, invited_by_user_id, expires_at, display_name, major_id)
    VALUES (${actor.orgId}, ${type}::invitation_type, ${role}::organization_role, ${email}, ${sha256(token)}, ${actor.userId}, now() + interval '7 days', ${name}, ${majorId})`, c);
  return token;
}
signed(r, api.staff.invite, async ({ actor, body }) => {
  const role = body.roles[0]!;
  ownRole(actor, role);
  if (process.env.NODE_ENV === "production" && !isMailConfigured()) fail(503, "email_unavailable", "Email delivery is not configured.");
  await rateLimit(`invite:${actor.userId}`, 300, 60);
  const email = body.email.toLowerCase();
  if (await one(sql`SELECT 1 FROM organization_members m JOIN users u ON u.id = m.user_id JOIN role_assignments ra ON ra.membership_id = m.id AND ra.revoked_at IS NULL
    WHERE m.organization_id = ${actor.orgId} AND m.status = 'active' AND u.email_normalized = ${email} AND ra.role = ${role}::organization_role`)) conflict("already_member");
  await all(sql`UPDATE invitations SET revoked_at = now() WHERE organization_id = ${actor.orgId} AND target_email_normalized = ${email} AND intended_role = ${role}::organization_role AND accepted_at IS NULL AND revoked_at IS NULL`);
  const token = await invite(undefined, actor, role.endsWith("coordinator") ? "organization_coordinator" : "organization_staff", body.email, role, body.name, null);
  await audit(undefined, actor.userId, "staff.invited", "organization", actor.orgId, actor.orgId);
  await sendMail(body.email, "invite", `/invite/${token}`);
});
signed(r, api.staff.revokeInvitation, async ({ actor, params }) => {
  coordinator(actor);
  if (!(await one(sql`UPDATE invitations SET revoked_at = now() WHERE id = ${params.id} AND organization_id = ${actor.orgId} AND accepted_at IS NULL AND revoked_at IS NULL RETURNING id`))) notFound();
});

async function member(c: Conn, actor: Actor, id: string) {
  // Lock the organization so two requests cannot both remove the last coordinator.
  await all(sql`SELECT id FROM organizations WHERE id = ${actor.orgId} FOR UPDATE`, c);
  const m = await one(sql`SELECT id, user_id, status FROM organization_members WHERE id = ${id} AND organization_id = ${actor.orgId} AND status IN ('active','suspended')`, c);
  return m ?? notFound();
}
async function keepOneCoordinator(c: Conn, actor: Actor, membershipId: string) {
  const other = await one(sql`SELECT 1 FROM organization_members m JOIN role_assignments ra ON ra.membership_id = m.id AND ra.revoked_at IS NULL
    WHERE m.organization_id = ${actor.orgId} AND m.status = 'active' AND m.id <> ${membershipId} AND ra.role IN ('university_coordinator','company_coordinator')`, c);
  if (!other) conflict("last_coordinator");
}
const currentStudents = (c: Conn, membershipId: string) => all(sql`SELECT p.id FROM supervisor_assignments s JOIN training_placements p ON p.id = s.placement_id
  WHERE s.membership_id = ${membershipId} AND s.ends_at IS NULL AND p.status::text <> ALL(${sql.param(TERMINAL)}::text[])`, c);

signed(r, api.staff.addRole, async ({ actor, params, body }) => {
  ownRole(actor, body.role);
  await tx(async (c) => {
    const m = await member(c, actor, params.id!);
    await all(sql`INSERT INTO role_assignments(membership_id, role, granted_by_user_id) SELECT ${m.id}, ${body.role}::organization_role, ${actor.userId}
      WHERE NOT EXISTS (SELECT 1 FROM role_assignments WHERE membership_id = ${m.id} AND role = ${body.role}::organization_role AND revoked_at IS NULL)`, c);
    await audit(c, actor.userId, "staff.role_added", "membership", m.id, actor.orgId, body.role);
  });
});
signed(r, api.staff.removeRole, async ({ actor, params, body }) => {
  ownRole(actor, body.role);
  await tx(async (c) => {
    const m = await member(c, actor, params.id!);
    if (body.role.endsWith("coordinator")) await keepOneCoordinator(c, actor, m.id);
    else if ((await currentStudents(c, m.id)).length) conflict("has_students");
    await all(sql`UPDATE role_assignments SET revoked_at = now(), revoked_by_user_id = ${actor.userId} WHERE membership_id = ${m.id} AND role = ${body.role}::organization_role AND revoked_at IS NULL`, c);
    await audit(c, actor.userId, "staff.role_removed", "membership", m.id, actor.orgId, body.role);
  });
});
signed(r, api.staff.revoke, async ({ actor, params, body }) => {
  coordinator(actor);
  await tx(async (c) => {
    const m = await member(c, actor, params.id!);
    if (m.user_id === actor.userId) conflict("not_allowed");
    await keepOneCoordinator(c, actor, m.id);
    const affected = await currentStudents(c, m.id);
    if (affected.length && !body.emergency) conflict("has_students");
    await all(sql`UPDATE organization_members SET status = 'revoked', revoked_at = now(), revoked_by_user_id = ${actor.userId} WHERE id = ${m.id}`, c);
    for (const p of affected) await event(c, p.id, "supervisor_removed", actor.userId, actor.orgId, body.reason);
    await audit(c, actor.userId, body.emergency ? "staff.emergency_revoked" : "staff.revoked", "membership", m.id, actor.orgId, body.reason);
    if (affected.length) await notify(c, await coordinators(actor.orgId!, c), "supervisor_assigned", actor.role === "company_coordinator" ? "/trainees" : "/placements", { reason: body.reason });
  });
});

// ── university: students, registrations, invitations ───────────────────────
const uni = (a: Actor) => requireRole(a, "university_coordinator");
async function studentRows(orgId: string, where = sql`true`) {
  const rows = await all(sql`SELECT sp.id AS profile_id, u.id, u.display_name, u.email, sp.student_number, sp.major_confirmed_at, m.id AS mid, m.name AS mname, m.name_ar AS mname_ar,
      p.id AS pid, p.status::text AS pstatus, c.id AS cid, c.name AS cname, c.name_ar AS cname_ar
    FROM student_profiles sp JOIN users u ON u.id = sp.user_id JOIN majors m ON m.id = sp.major_id
    LEFT JOIN LATERAL (SELECT * FROM training_placements t WHERE t.student_profile_id = sp.id ORDER BY (t.status::text <> ALL(${sql.param(TERMINAL)}::text[])) DESC, t.created_at DESC LIMIT 1) p ON true
    LEFT JOIN organizations c ON c.id = p.company_id WHERE sp.university_id = ${orgId} AND ${where} ORDER BY u.display_name`);
  return rows.map((x) => ({
    id: x.id, name: x.display_name, email: x.email, profileId: x.profile_id, studentNumber: x.student_number, majorConfirmed: !!x.major_confirmed_at,
    major: { id: x.mid, name: x.mname, nameAr: x.mname_ar },
    placement: x.pid ? { id: x.pid, status: x.pstatus, company: { id: x.cid, name: x.cname, nameAr: x.cname_ar } } : null,
  }));
}
// `:id` for a student is the profile id.
signed(r, api.university.students, async ({ actor }) => { uni(actor); await syncLifecycle(); return studentRows(actor.orgId!); });
signed(r, api.university.student, async ({ actor, params }) => {
  uni(actor);
  const [s] = await studentRows(actor.orgId!, sql`sp.id = ${params.id}`);
  if (!s) return notFound();
  return { ...s, placements: (await placementRows(actor, sql`p.student_profile_id = ${s.profileId}`)).map((x) => summary(actor, x)) };
});

async function setMajor(actor: Actor, profileId: string, majorId: string, studentNumber: string | null) {
  uni(actor);
  await tx(async (c) => {
    const s = await one(sql`SELECT id, major_id FROM student_profiles WHERE id = ${profileId} AND university_id = ${actor.orgId} FOR UPDATE`, c);
    if (!s) return notFound();
    if (!(await one(sql`SELECT 1 FROM majors WHERE id = ${majorId} AND university_id = ${actor.orgId} AND (status = 'active' OR id = ${s.major_id})`, c))) fail(400, "invalid_input");
    if (s.major_id !== majorId) {
      if (await one(sql`SELECT 1 FROM training_placements WHERE student_profile_id = ${s.id} AND status::text = ANY(${sql.param(COMMITTED)}::text[])`, c)) conflict("committed");
      const pending = await all(sql`UPDATE training_placements SET status = 'cancelled' WHERE student_profile_id = ${s.id} AND status IN ('pending_company_approval','pending_university_approval') RETURNING id`, c);
      for (const p of pending) await event(c, p.id, "cancelled", actor.userId, actor.orgId, "Student major changed");
      await all(sql`UPDATE student_profiles SET major_id = ${majorId} WHERE id = ${s.id}`, c);
    }
    await all(sql`UPDATE student_profiles SET major_confirmed_at = now(), major_confirmed_by_user_id = ${actor.userId}, student_number = COALESCE(${studentNumber}, student_number) WHERE id = ${s.id}`, c);
    await audit(c, actor.userId, "student.major_set", "student", s.id, actor.orgId);
  });
}
signed(r, api.university.changeMajor, async ({ actor, params, body }) => setMajor(actor, params.id!, body.majorId, null));
signed(r, api.university.confirmMajor, async ({ actor, params, body }) => setMajor(actor, params.id!, body.majorId, body.studentNumber));

signed(r, api.university.registrations, async ({ actor }) => {
  uni(actor);
  const rows = await all(sql`SELECT q.id, u.display_name AS name, u.email, q.status, q.created_at, m.id AS mid, m.name AS mname, m.name_ar AS mname_ar FROM student_registration_requests q
    JOIN users u ON u.id = q.user_id JOIN majors m ON m.id = q.requested_major_id WHERE q.university_id = ${actor.orgId} ORDER BY q.created_at DESC`);
  return rows.map((x) => ({ id: x.id, name: x.name, email: x.email, status: x.status, createdAt: iso(x.created_at), major: { id: x.mid, name: x.mname, nameAr: x.mname_ar } }));
});
signed(r, api.university.decideRegistration, async ({ actor, params, body }) => {
  uni(actor);
  if (process.env.NODE_ENV === "production" && !isMailConfigured()) fail(503, "email_unavailable", "Email delivery is not configured.");
  if (!body.approve && !body.reason) fail(400, "reason_required");
  const mail = await tx(async (c) => {
    const q = await one(sql`SELECT q.*, u.email FROM student_registration_requests q JOIN users u ON u.id = q.user_id WHERE q.id = ${params.id} AND q.university_id = ${actor.orgId} FOR UPDATE OF q`, c);
    if (!q) return notFound();
    if (q.status !== "email_verified") conflict(q.status === "requested" ? "email_unconfirmed" : "already_decided");
    await all(sql`UPDATE student_registration_requests SET status = ${body.approve ? "approved" : "rejected"}::registration_status, decision_by_user_id = ${actor.userId}, decision_at = now(), decision_reason = ${body.reason || null} WHERE id = ${q.id}`, c);
    await audit(c, actor.userId, body.approve ? "registration.approved" : "registration.rejected", "registration", q.id, actor.orgId, body.reason || null);
    if (!body.approve) return { to: q.email as string, kind: "notice" as const, path: "/", extra: body.reason! };
    await all(sql`INSERT INTO student_profiles(user_id, university_id, major_id, student_number, major_confirmed_by_user_id) VALUES (${q.user_id}, ${actor.orgId}, ${body.majorId ?? q.requested_major_id}, ${body.studentNumber || null}, ${actor.userId})`, c);
    const token = await issueToken(q.user_id, "password_recovery", 72, undefined, null, c);
    return { to: q.email as string, kind: "activate" as const, path: `/activate?token=${token}`, extra: "" };
  });
  await sendMail(mail.to, mail.kind, mail.path, mail.extra);
});

signed(r, api.university.invitations, async ({ actor }) => {
  uni(actor);
  const rows = await all(sql`SELECT i.id, i.target_email AS email, i.display_name AS name, i.created_at, i.accepted_at, i.revoked_at, i.expires_at, sp.id AS profile_id, sp.major_confirmed_at
    FROM invitations i LEFT JOIN student_profiles sp ON sp.user_id = i.accepted_by_user_id WHERE i.organization_id = ${actor.orgId} AND i.invitation_type = 'student' ORDER BY i.created_at DESC`);
  return rows.map((x) => ({
    id: x.id, email: x.email, name: x.name, createdAt: iso(x.created_at), profileId: x.profile_id,
    status: x.accepted_at ? "accepted" : x.revoked_at ? "revoked" : x.expires_at < new Date() ? "expired" : "waiting",
    majorToConfirm: !!x.profile_id && !x.major_confirmed_at,
  }));
});
signed(r, api.university.invite, async ({ actor, body }) => {
  uni(actor);
  if (process.env.NODE_ENV === "production" && !isMailConfigured()) fail(503, "email_unavailable", "Email delivery is not configured.");
  await rateLimit(`invite-bulk:${actor.userId}`, 20, 60);
  if (body.majorId && !(await one(sql`SELECT 1 FROM majors WHERE id = ${body.majorId} AND university_id = ${actor.orgId} AND status = 'active'`))) fail(400, "invalid_input");
  const skipped: { email: string; reason: string }[] = [];
  const mails: [string, string][] = [];
  const seen = new Set<string>();
  for (const i of body.invites) {
    const email = i.email.toLowerCase();
    const reason = seen.has(email) ? "duplicate"
      : (await one(sql`SELECT 1 FROM student_profiles sp JOIN users u ON u.id = sp.user_id WHERE u.email_normalized = ${email}`)) ? "already_student"
      : (await one(sql`SELECT 1 FROM invitations WHERE organization_id = ${actor.orgId} AND invitation_type = 'student' AND target_email_normalized = ${email} AND accepted_at IS NULL AND revoked_at IS NULL AND expires_at > now()`)) ? "already_invited" : null;
    seen.add(email);
    if (reason) { skipped.push({ email: i.email, reason }); continue; }
    mails.push([i.email, await invite(undefined, actor, "student", i.email, null, i.name || null, body.majorId ?? null)]);
  }
  await audit(undefined, actor.userId, "students.invited", "organization", actor.orgId, actor.orgId, `${mails.length}`);
  for (const [to, token] of mails) await sendMail(to, "invite", `/invite/${token}`);
  return { invited: mails.length, skipped };
});
signed(r, api.university.revokeInvitation, async ({ actor, params }) => {
  uni(actor);
  if (!(await one(sql`UPDATE invitations SET revoked_at = now() WHERE id = ${params.id} AND organization_id = ${actor.orgId} AND accepted_at IS NULL AND revoked_at IS NULL RETURNING id`))) notFound();
});

// ── academic configuration ─────────────────────────────────────────────────
const majorInUse = sql`(EXISTS (SELECT 1 FROM student_profiles s WHERE s.major_id = m.id) OR EXISTS (SELECT 1 FROM requirement_sets q WHERE q.major_id = m.id))`;
const universityStaff = (a: Actor) => requireRole(a, "university_coordinator", "university_supervisor");
signed(r, api.university.majors, async ({ actor }) => {
  universityStaff(actor);
  return all(sql`SELECT m.id, m.code, m.name, m.name_ar AS "nameAr", m.status = 'active' AS active, ${majorInUse} AS "inUse" FROM majors m WHERE m.university_id = ${actor.orgId} ORDER BY m.name`);
});
signed(r, api.university.createMajor, async ({ actor, body }) => {
  uni(actor);
  const m = await one(sql`INSERT INTO majors(university_id, code, name, name_ar) VALUES (${actor.orgId}, ${body.code}, ${body.name}, ${body.nameAr}) RETURNING id`);
  return { ok: true, id: m.id };
});
signed(r, api.university.updateMajor, async ({ actor, params, body }) => {
  uni(actor);
  const m = await one(sql`SELECT m.*, ${majorInUse} AS used FROM majors m WHERE m.id = ${params.id} AND m.university_id = ${actor.orgId}`);
  if (!m) return notFound();
  const changed = (body.code && body.code !== m.code) || (body.name && body.name !== m.name) || (body.nameAr && body.nameAr !== m.name_ar);
  if (changed && m.used) conflict("major_in_use");
  await all(sql`UPDATE majors SET code = ${body.code || m.code}, name = ${body.name || m.name}, name_ar = ${body.nameAr || m.name_ar},
    status = ${body.active === undefined ? m.status : body.active ? "active" : "inactive"}::record_status WHERE id = ${m.id}`);
});

const termInUse = sql`EXISTS (SELECT 1 FROM requirement_sets q WHERE q.academic_term_id = t.id)`;
signed(r, api.university.terms, async ({ actor }) => {
  universityStaff(actor);
  return all(sql`SELECT t.id, t.term_code AS code, t.name, t.starts_on AS "startsOn", t.ends_on AS "endsOn", t.status = 'active' AS active, ${termInUse} AS "inUse" FROM academic_terms t WHERE t.university_id = ${actor.orgId} ORDER BY t.starts_on DESC`);
});
async function checkTerm(actor: Actor, id: string | null, startsOn: string, endsOn: string) {
  if (endsOn < startsOn) fail(400, "invalid_dates");
  if (await one(sql`SELECT 1 FROM academic_terms WHERE university_id = ${actor.orgId} AND status = 'active' AND id IS DISTINCT FROM ${id}::uuid
    AND daterange(starts_on, ends_on, '[]') && daterange(${startsOn}::date, ${endsOn}::date, '[]')`)) conflict("term_overlap");
}
signed(r, api.university.createTerm, async ({ actor, body }) => {
  uni(actor);
  await checkTerm(actor, null, body.startsOn, body.endsOn);
  const t = await one(sql`INSERT INTO academic_terms(university_id, term_code, name, starts_on, ends_on) VALUES (${actor.orgId}, ${body.code}, ${body.name}, ${body.startsOn}, ${body.endsOn}) RETURNING id`);
  return { ok: true, id: t.id };
});
signed(r, api.university.updateTerm, async ({ actor, params, body }) => {
  uni(actor);
  const t = await one(sql`SELECT t.*, ${termInUse} AS used FROM academic_terms t WHERE t.id = ${params.id} AND t.university_id = ${actor.orgId}`);
  if (!t) return notFound();
  const next = { code: body.code || t.term_code, name: body.name || t.name, startsOn: body.startsOn || t.starts_on, endsOn: body.endsOn || t.ends_on };
  if (t.used && (next.code !== t.term_code || next.startsOn !== t.starts_on || next.endsOn !== t.ends_on)) conflict("term_in_use");
  await checkTerm(actor, t.id, next.startsOn, next.endsOn);
  await all(sql`UPDATE academic_terms SET term_code = ${next.code}, name = ${next.name}, starts_on = ${next.startsOn}, ends_on = ${next.endsOn} WHERE id = ${t.id}`);
});

signed(r, api.university.requirements, async ({ actor }) => {
  universityStaff(actor);
  const rows = await all(sql`SELECT m.id AS mid, m.name AS mname, m.name_ar AS mname_ar, t.id AS tid, t.name AS tname, s.id AS sid,
      COALESCE((SELECT json_agg(json_build_object('id', v.id, 'version', v.version_number, 'status', v.status, 'publishedAt', v.published_at, 'requiredHours', v.required_total_hours,
        'documents', (SELECT count(*) FROM training_requirements q WHERE q.requirement_set_version_id = v.id)) ORDER BY v.version_number DESC) FROM requirement_set_versions v WHERE v.requirement_set_id = s.id), '[]') AS versions
    FROM majors m CROSS JOIN academic_terms t LEFT JOIN requirement_sets s ON s.major_id = m.id AND s.academic_term_id = t.id
    WHERE m.university_id = ${actor.orgId} AND t.university_id = ${actor.orgId} AND (s.id IS NOT NULL OR (m.status = 'active' AND t.status = 'active' AND t.ends_on >= CURRENT_DATE))
    ORDER BY t.starts_on DESC, m.name`);
  return rows.map((x): RequirementSetRow => {
    const versions = x.versions as { id: string; version: number; status: string; publishedAt: string | null; requiredHours: number; documents: number }[];
    const published = versions.find((v) => v.status === "published");
    const draft = versions.find((v) => v.status === "draft");
    return {
      major: { id: x.mid, name: x.mname, nameAr: x.mname_ar }, term: { id: x.tid, name: x.tname }, setId: x.sid,
      published: published ? { id: published.id, version: published.version, requiredHours: Number(published.requiredHours), documents: published.documents } : null,
      draft: draft ? { id: draft.id, version: draft.version } : null,
      versions: versions.map(({ id, version, status, publishedAt }) => ({ id, version, status, publishedAt })),
    };
  });
});
signed(r, api.university.draft, async ({ actor, body }) => {
  uni(actor);
  const id = await tx(async (c) => {
    const m = await one(sql`SELECT id, name FROM majors WHERE id = ${body.majorId} AND university_id = ${actor.orgId} AND status = 'active' FOR UPDATE`, c);
    const t = await one(sql`SELECT id, name FROM academic_terms WHERE id = ${body.termId} AND university_id = ${actor.orgId}`, c);
    if (!m || !t) return notFound();
    const set = (await one(sql`SELECT id FROM requirement_sets WHERE major_id = ${m.id} AND academic_term_id = ${t.id}`, c))
      ?? (await one(sql`INSERT INTO requirement_sets(university_id, major_id, academic_term_id, name) VALUES (${actor.orgId}, ${m.id}, ${t.id}, ${`${m.name} · ${t.name}`}) RETURNING id`, c))!;
    const draft = await one(sql`SELECT id FROM requirement_set_versions WHERE requirement_set_id = ${set.id} AND status = 'draft'`, c);
    if (draft) return draft.id as string;
    const last = await one(sql`SELECT * FROM requirement_set_versions WHERE requirement_set_id = ${set.id} ORDER BY version_number DESC LIMIT 1`, c);
    const v = await one(sql`INSERT INTO requirement_set_versions(requirement_set_id, version_number, required_total_hours, daily_max_hours, extension_policy, created_by_user_id)
      VALUES (${set.id}, ${(last?.version_number ?? 0) + 1}, ${last?.required_total_hours ?? 120}, ${last?.daily_max_hours ?? 8}, ${last?.extension_policy ?? "prohibited"}, ${actor.userId}) RETURNING id`, c);
    if (last) await all(sql`INSERT INTO training_requirements(requirement_set_version_id, title, description, requirement_kind, is_mandatory, recurrence, recurrence_interval, due_date, due_day_of_week, due_day_of_month,
        submitter, template_id, requires_university_review, requires_company_review, required_reviewer_types, instructions)
      SELECT ${v!.id}, title, description, requirement_kind, is_mandatory, recurrence, recurrence_interval, due_date, due_day_of_week, due_day_of_month,
        submitter, template_id, requires_university_review, requires_company_review, required_reviewer_types, instructions FROM training_requirements WHERE requirement_set_version_id = ${last.id} ORDER BY created_at`, c);
    return v!.id as string;
  });
  return { ok: true, id };
});

async function ownVersion(actor: Actor, id: string, c?: Conn) {
  const v = await one(sql`SELECT v.*, s.id AS set_id, m.id AS mid, m.name AS mname, m.name_ar AS mname_ar, t.id AS tid, t.term_code, t.name AS tname, t.starts_on, t.ends_on, t.status AS tstatus
    FROM requirement_set_versions v JOIN requirement_sets s ON s.id = v.requirement_set_id JOIN majors m ON m.id = s.major_id JOIN academic_terms t ON t.id = s.academic_term_id
    WHERE v.id = ${id} AND s.university_id = ${actor.orgId}`, c);
  return v ?? notFound();
}
async function draftVersion(actor: Actor, id: string) {
  uni(actor);
  const v = await ownVersion(actor, id);
  if (v.status !== "draft") conflict("published_locked");
  return v;
}
signed(r, api.university.version, async ({ actor, params }) => {
  universityStaff(actor);
  const v = await ownVersion(actor, params.id!);
  const documents = await all(sql`SELECT id, title, instructions, is_mandatory AS mandatory, recurrence, recurrence_interval AS interval, due_date AS "dueDate", due_day_of_week AS "dueDayOfWeek",
    due_day_of_month AS "dueDayOfMonth", submitter, required_reviewer_types::text[] AS reviewers, template_id AS "templateId", template_title_snapshot AS "templateName"
    FROM training_requirements WHERE requirement_set_version_id = ${v.id} AND requirement_kind = 'document' ORDER BY created_at, title`);
  const out: RequirementVersion = {
    id: v.id, setId: v.set_id, version: v.version_number, status: v.status, requiredHours: v.required_total_hours, dailyMaxHours: v.daily_max_hours,
    extensionPolicy: v.extension_policy, publishedAt: iso(v.published_at), major: { id: v.mid, name: v.mname, nameAr: v.mname_ar },
    term: { id: v.tid, code: v.term_code, name: v.tname, startsOn: v.starts_on, endsOn: v.ends_on, active: v.tstatus === "active", inUse: true },
    documents,
  };
  return out;
});
signed(r, api.university.updateVersion, async ({ actor, params, body }) => {
  const v = await draftVersion(actor, params.id!);
  await all(sql`UPDATE requirement_set_versions SET required_total_hours = ${body.requiredHours}, daily_max_hours = ${body.dailyMaxHours}, extension_policy = ${body.extensionPolicy} WHERE id = ${v.id} AND status = 'draft'`);
});
signed(r, api.university.publish, async ({ actor, params }) => {
  const v = await draftVersion(actor, params.id!);
  await all(sql`UPDATE requirement_set_versions SET status = 'published', published_at = now() WHERE id = ${v.id} AND status = 'draft'`);
  await audit(undefined, actor.userId, "requirements.published", "requirement_version", v.id, actor.orgId);
});

const reviewFlags = (reviewers: string[]) => ({
  list: sql`${sql.param([...new Set(reviewers)])}::reviewer_type[]`,
  university: reviewers.some((x) => x.startsWith("university")), company: reviewers.some((x) => x.startsWith("company")),
});
signed(r, api.university.addDocument, async ({ actor, params, body }) => {
  const v = await draftVersion(actor, params.id!);
  const f = reviewFlags(body.reviewers);
  const d = await one(sql`INSERT INTO training_requirements(requirement_set_version_id, title, instructions, is_mandatory, recurrence, recurrence_interval, due_date, due_day_of_week, due_day_of_month,
      submitter, template_id, requires_university_review, requires_company_review, required_reviewer_types)
    VALUES (${v.id}, ${body.title}, ${body.instructions || null}, ${body.mandatory}, ${body.recurrence}::requirement_recurrence, ${body.interval}, ${body.dueDate ?? null}, ${body.dueDayOfWeek ?? null}, ${body.dueDayOfMonth ?? null},
      ${body.submitter}::submitter_type, ${body.templateId ?? null}, ${f.university}, ${f.company}, ${f.list}) RETURNING id`);
  return { ok: true, id: d.id };
});
async function draftDocument(actor: Actor, id: string) {
  const d = await one(sql`SELECT requirement_set_version_id AS v FROM training_requirements WHERE id = ${id}`);
  if (!d) notFound();
  await draftVersion(actor, d.v);
}
signed(r, api.university.updateDocument, async ({ actor, params, body }) => {
  await draftDocument(actor, params.id!);
  const f = reviewFlags(body.reviewers);
  await all(sql`UPDATE training_requirements SET title = ${body.title}, instructions = ${body.instructions || null}, is_mandatory = ${body.mandatory}, recurrence = ${body.recurrence}::requirement_recurrence,
    recurrence_interval = ${body.interval}, due_date = ${body.dueDate ?? null}, due_day_of_week = ${body.dueDayOfWeek ?? null}, due_day_of_month = ${body.dueDayOfMonth ?? null}, submitter = ${body.submitter}::submitter_type,
    template_id = ${body.templateId ?? null}, requires_university_review = ${f.university}, requires_company_review = ${f.company}, required_reviewer_types = ${f.list} WHERE id = ${params.id}`);
});
signed(r, api.university.deleteDocument, async ({ actor, params }) => {
  await draftDocument(actor, params.id!);
  await all(sql`DELETE FROM training_requirements WHERE id = ${params.id}`);
});

signed(r, api.university.templates, async ({ actor }) => {
  universityStaff(actor);
  const rows = await all(sql`SELECT t.*, EXISTS (SELECT 1 FROM training_requirements q WHERE q.template_id = t.id) AS used FROM requirement_templates t WHERE university_id = ${actor.orgId} ORDER BY created_at DESC`);
  return rows.map((t) => ({ id: t.id, title: t.title, inUse: t.used, file: { id: t.id, name: t.original_filename, size: t.file_size_bytes, contentType: t.content_type, uploadedAt: iso(t.created_at) } }));
});
signed(r, api.university.uploadTemplate, async ({ actor, body, files }) => {
  uni(actor);
  const f = await store(files.find((x) => x.fieldname === "file"));
  const t = await withStored(f, () => one(sql`INSERT INTO requirement_templates(university_id, title, object_key, original_filename, content_type, file_size_bytes, uploaded_by_user_id)
    VALUES (${actor.orgId}, ${body.title}, ${f.key}, ${f.name}, ${f.type}, ${f.size}, ${actor.userId}) RETURNING id`));
  return { ok: true, id: t.id };
});

export default r;
