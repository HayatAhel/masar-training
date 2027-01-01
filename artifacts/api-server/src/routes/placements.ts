import { Router } from "express";
import { api, type AttendanceSheet, type PlacementAction, type PlacementDetail, type TraineeDay } from "@workspace/contracts";
import { all, one, sql, tx, TODAY, type Conn } from "../lib/db";
import { signed, fail, notFound, forbidden, conflict } from "../lib/http";
import { requireRole, type Actor } from "../lib/auth";
import { audit, coordinators, notify } from "../lib/events";
import {
  ACTIVE, COMMITTED, TERMINAL, event, getPlacement, notifyPlacement, placementRows, summary, syncLifecycle, syncTrainingGroup, tryActivate, visible,
} from "../lib/placements";

const r = Router();
const OPEN_BEFORE_START = ["pending_company_approval", "pending_university_approval", "approved_awaiting_start"];
const today = async () => (await one(sql`SELECT ${TODAY} AS d`)).d as string;

signed(r, api.placements.list, async ({ actor }) => {
  await syncLifecycle();
  return (await placementRows(actor)).map((row) => summary(actor, row));
});

function actionsFor(a: Actor, row: { status: string; returned: boolean; actual_start_date: string | null; extension_policy: string }, suspendedSides: string[], ext: { status: string } | undefined): PlacementAction[] {
  const s = row.status;
  const out: PlacementAction[] = [];
  const add = (ok: boolean, x: PlacementAction) => { if (ok) out.push(x); };
  const extendable = (s === "in_progress" || s === "pending_final_requirements") && row.extension_policy !== "prohibited" && !ext?.status.startsWith("pending");
  const side = a.role.startsWith("company") ? "company" : "university";
  if (a.role === "student") {
    add(OPEN_BEFORE_START.includes(s), "withdraw");
    add(row.returned && OPEN_BEFORE_START.includes(s), "resubmit");
    add(extendable, "request_extension");
  } else if (a.role === "company_coordinator" || a.role === "university_coordinator") {
    add(side === "company" && s === "pending_company_approval" && !row.returned, "company_decide");
    add(side === "university" && s === "pending_university_approval" && !row.returned, "university_decide");
    add(!row.actual_start_date && (side === "company" ? ["pending_university_approval", "approved_awaiting_start"].includes(s) : s === "approved_awaiting_start"), "withdraw_approval");
    add(!TERMINAL.includes(s), side === "company" ? "assign_company_supervisor" : "assign_university_supervisor");
    add(COMMITTED.includes(s) && !suspendedSides.includes(side), "suspend");
    add(s === "suspended" && suspendedSides.includes(side), "resume");
    add(COMMITTED.includes(s), "cancel");
    add(extendable, "request_extension");
    add(side === "company" && ext?.status === "pending_company", "confirm_extension");
    add(side === "university" && ext?.status === "pending_university", "decide_extension");
    add(side === "university" && s === "ready_for_university_approval", "complete");
    add(side === "university" && ACTIVE.includes(s), "fail");
  } else if (a.role === "university_supervisor") add(ACTIVE.includes(s), "recommend_failure");
  else if (a.role === "company_supervisor") add(ACTIVE.includes(s), "record_attendance");
  return out;
}

signed(r, api.placements.get, async ({ actor, params }) => {
  await syncLifecycle();
  const row = await getPlacement(actor, params.id!);
  const s = summary(actor, row);
  const approvals = await all(sql`SELECT a.approval_type AS side, a.decision, a.reason, u.display_name AS by, a.decided_at AS at FROM placement_approvals a
    JOIN users u ON u.id = a.decided_by_user_id WHERE a.placement_id = ${row.id} ORDER BY a.decided_at`);
  const events = await all(sql`SELECT e.event_type AS type, e.reason, u.display_name AS by, e.created_at AS at FROM placement_events e
    LEFT JOIN users u ON u.id = e.actor_user_id WHERE e.placement_id = ${row.id} ORDER BY e.created_at`);
  const suspensions = await all(sql`SELECT s.side, s.reason, u.display_name AS by, s.suspended_at AS at, s.lifted_at AS "liftedAt" FROM placement_suspensions s
    JOIN users u ON u.id = s.suspended_by_user_id WHERE s.placement_id = ${row.id} ORDER BY s.suspended_at`);
  const ext = await one(sql`SELECT id, new_end_date AS "newEndDate", reason, status FROM placement_extensions WHERE placement_id = ${row.id} ORDER BY created_at DESC LIMIT 1`);
  const rec = await one(sql`SELECT f.reason, u.display_name AS by, f.created_at AS at FROM failure_recommendations f JOIN users u ON u.id = f.recommended_by_user_id
    WHERE f.placement_id = ${row.id} ORDER BY f.created_at DESC LIMIT 1`);
  const outcome = await one(sql`SELECT outcome AS result, reason, published_at AS at FROM placement_outcomes WHERE placement_id = ${row.id}`);
  const grade = await one(sql`SELECT grade_value AS value, grade_numeric AS numeric, publication_status AS status FROM final_grades WHERE placement_id = ${row.id}`);
  const latest = (side: string) => approvals.filter((x) => x.side === side).at(-1)?.decision === "approved";
  const showInternal = actor.role !== "student";
  const showGrade = grade && (grade.status === "published" || actor.role === "university_coordinator");
  const detail: PlacementDetail = {
    ...s,
    note: row.student_note,
    conditions: [
      { key: "company", done: latest("company"), detail: null },
      { key: "university", done: latest("university"), detail: null },
      { key: "company_supervisor", done: !!row.company_supervisor, detail: row.company_supervisor },
      { key: "university_supervisor", done: !!row.university_supervisor, detail: row.university_supervisor },
      { key: "start_date", done: !!row.planned_start_date && row.planned_start_date <= (await today()), detail: row.planned_start_date },
    ],
    actions: actionsFor(actor, row, suspensions.filter((x) => !x.liftedAt).map((x) => x.side), ext),
    returnReason: row.returned ? events.filter((e) => e.type === "returned").at(-1)?.reason ?? null : null,
    closedReason: TERMINAL.includes(row.status) ? events.filter((e) => ["rejected", "cancelled", "withdrawn", "failed"].includes(e.type)).at(-1)?.reason ?? null : null,
    approvals, events, suspensions,
    extension: ext ?? null,
    extensionPolicy: row.extension_policy,
    failureRecommendation: showInternal && actor.role.startsWith("university") ? rec ?? null : null,
    outcome: outcome ?? null,
    grade: showGrade ? grade : null,
  };
  return detail;
});

// ── student requests ───────────────────────────────────────────────────────
/** Finds the term containing the start date and the published requirements for the student's major. */
export async function resolveRequirements(c: Conn, studentProfileId: string, startDate: string, endDate: string) {
  if (endDate < startDate) fail(400, "invalid_dates");
  const s = await one(sql`SELECT university_id, major_id, major_confirmed_at, user_id FROM student_profiles WHERE id = ${studentProfileId} FOR UPDATE`, c);
  if (!s.major_confirmed_at) conflict("major_unconfirmed");
  if (await one(sql`SELECT 1 FROM training_placements WHERE student_profile_id = ${studentProfileId} AND status::text = ANY(${sql.param(COMMITTED)}::text[])`, c)) conflict("committed");
  const term = await one(sql`SELECT id, ends_on FROM academic_terms WHERE university_id = ${s.university_id} AND status = 'active' AND ${startDate}::date BETWEEN starts_on AND ends_on`, c);
  const version = term && await one(sql`SELECT v.id FROM requirement_set_versions v JOIN requirement_sets rs ON rs.id = v.requirement_set_id
    WHERE rs.major_id = ${s.major_id} AND rs.academic_term_id = ${term.id} AND v.status = 'published' ORDER BY v.version_number DESC LIMIT 1`, c);
  if (!term || !version) {
    // Reported outside the rolled-back transaction so that the coordinator still hears about it.
    const code = term ? "no_requirements" : "no_term";
    await notify(undefined, await coordinators(s.university_id), "requirements_missing", "/requirements", { code }, `missing:${studentProfileId}:${code}:${startDate}`);
    conflict(code);
  }
  if (endDate > term.ends_on) conflict("outside_term");
  return version.id as string;
}

signed(r, api.placements.request, async ({ actor, body }) => {
  requireRole(actor, "student");
  const id = await tx(async (c) => {
    const versionId = await resolveRequirements(c, actor.studentProfileId!, body.startDate, body.endDate);
    if (!(await one(sql`SELECT 1 FROM organizations WHERE id = ${body.companyId} AND organization_type = 'company' AND status = 'active' AND verification_status = 'approved'`, c))) notFound();
    if (await one(sql`SELECT 1 FROM training_placements WHERE student_profile_id = ${actor.studentProfileId} AND company_id = ${body.companyId}
      AND status::text = ANY(${sql.param(OPEN_BEFORE_START)}::text[])`, c)) conflict("already_requested");
    const row = await one(sql`INSERT INTO training_placements(student_profile_id, company_id, requirement_set_version_id, planned_start_date, planned_end_date, student_note)
      VALUES (${actor.studentProfileId}, ${body.companyId}, ${versionId}, ${body.startDate}, ${body.endDate}, ${body.note || null}) RETURNING id`, c);
    await event(c, row.id, "requested", actor.userId);
    await notify(c, await coordinators(body.companyId, c), "approval", `/requests/${row.id}`, { student: actor.name });
    return row.id as string;
  });
  return { ok: true, id };
});

signed(r, api.placements.resubmit, async ({ actor, params, body }) => {
  requireRole(actor, "student");
  const row = await getPlacement(actor, params.id!);
  if (!row.returned || !OPEN_BEFORE_START.includes(row.status)) conflict("not_allowed");
  await tx(async (c) => {
    const versionId = await resolveRequirements(c, actor.studentProfileId!, body.startDate, body.endDate);
    await all(sql`UPDATE training_placements SET status = 'pending_company_approval', planned_start_date = ${body.startDate}, planned_end_date = ${body.endDate},
      requirement_set_version_id = ${versionId}, student_note = ${body.note || null} WHERE id = ${row.id}`, c);
    await event(c, row.id, "resubmitted", actor.userId);
    await notify(c, await coordinators(row.company_id, c), "approval", `/requests/${row.id}`, { student: actor.name });
  });
});

signed(r, api.placements.withdraw, async ({ actor, params, body }) => {
  requireRole(actor, "student");
  const row = await getPlacement(actor, params.id!);
  if (!OPEN_BEFORE_START.includes(row.status)) conflict("not_allowed");
  await all(sql`UPDATE training_placements SET status = 'withdrawn' WHERE id = ${row.id}`);
  await event(undefined, row.id, "withdrawn", actor.userId, null, body.reason);
  await notifyPlacement(undefined, row.id, ["coCoords", "uniCoords"], "cancelled");
});

// ── decisions ──────────────────────────────────────────────────────────────
async function decide(actor: Actor, id: string, side: "company" | "university", decision: "approved" | "rejected" | "returned_for_changes", reason?: string, supervisor?: string) {
  requireRole(actor, side === "company" ? "company_coordinator" : "university_coordinator");
  if (decision !== "approved" && !reason?.trim()) fail(400, "reason_required");
  const row = await getPlacement(actor, id);
  if (row.status !== `pending_${side}_approval` || row.returned) conflict("not_allowed");
  await tx(async (c) => {
    const locked = await one(sql`SELECT status::text AS status FROM training_placements WHERE id = ${id} FOR UPDATE`, c);
    if (locked.status !== row.status) conflict("not_allowed");
    await all(sql`INSERT INTO placement_approvals(placement_id, approval_type, decision, decided_by_user_id, reason)
      VALUES (${id}, ${side}, ${decision}, ${actor.userId}, ${reason || null})`, c);
    if (decision === "approved") {
      await all(sql`UPDATE training_placements SET status = ${side === "company" ? "pending_university_approval" : "approved_awaiting_start"}::placement_status WHERE id = ${id}`, c);
      if (side === "university") await all(sql`UPDATE opportunity_applications SET status = 'committed' WHERE id = (SELECT source_application_id FROM training_placements WHERE id = ${id})`, c);
    } else if (decision === "rejected") await all(sql`UPDATE training_placements SET status = 'rejected' WHERE id = ${id}`, c);
    await event(c, id, decision === "approved" ? `${side}_approved` : decision === "rejected" ? "rejected" : "returned", actor.userId, actor.orgId, reason || null);
    const type = decision === "approved" ? "approval" : decision === "rejected" ? "rejected" : "returned";
    await notifyPlacement(c, id, decision === "approved" && side === "company" ? ["student", "uniCoords"] : ["student"], type, reason ? { reason } : {});
    if (supervisor) await assign(actor, id, supervisor, "Assigned when confirming the request", c);
  });
  await tryActivate(id);
}
signed(r, api.placements.companyDecision, async ({ actor, params, body }) => decide(actor, params.id!, "company", body.decision, body.reason, body.decision === "approved" ? body.supervisorMembershipId : undefined));
signed(r, api.placements.universityDecision, async ({ actor, params, body }) => decide(actor, params.id!, "university", body.decision, body.reason));

signed(r, api.placements.withdrawApproval, async ({ actor, params, body }) => {
  requireRole(actor, "company_coordinator", "university_coordinator");
  const side = actor.role === "company_coordinator" ? "company" : "university";
  const row = await getPlacement(actor, params.id!);
  const allowed = side === "company" ? ["pending_university_approval", "approved_awaiting_start"] : ["approved_awaiting_start"];
  if (row.actual_start_date || !allowed.includes(row.status)) conflict("not_allowed");
  await tx(async (c) => {
    await all(sql`INSERT INTO placement_approvals(placement_id, approval_type, decision, decided_by_user_id, reason) VALUES (${row.id}, ${side}, 'withdrawn', ${actor.userId}, ${body.reason})`, c);
    await all(sql`UPDATE training_placements SET status = ${`pending_${side}_approval`}::placement_status WHERE id = ${row.id}`, c);
    await event(c, row.id, "approval_withdrawn", actor.userId, actor.orgId, body.reason);
    await notifyPlacement(c, row.id, ["student", side === "company" ? "uniCoords" : "coCoords"], "returned", { reason: body.reason });
  });
});

// ── supervisors ────────────────────────────────────────────────────────────
signed(r, api.placements.supervisorOptions, async ({ actor, params }) => {
  requireRole(actor, "company_coordinator", "university_coordinator");
  const row = await getPlacement(actor, params.id!);
  const type = actor.role === "company_coordinator" ? "company" : "university";
  return all(sql`SELECT m.id AS "membershipId", u.display_name AS name,
      (SELECT count(*) FROM supervisor_assignments s JOIN training_placements p ON p.id = s.placement_id WHERE s.membership_id = m.id AND s.ends_at IS NULL AND p.status::text <> ALL(${sql.param(TERMINAL)}::text[])) AS "studentsNow",
      EXISTS (SELECT 1 FROM supervisor_assignments s WHERE s.placement_id = ${row.id} AND s.membership_id = m.id AND s.ends_at IS NULL) AS current
    FROM organization_members m JOIN users u ON u.id = m.user_id JOIN role_assignments ra ON ra.membership_id = m.id AND ra.revoked_at IS NULL AND ra.role = ${`${type}_supervisor`}::organization_role
    WHERE m.organization_id = ${actor.orgId} AND m.status = 'active' ORDER BY u.display_name`);
});

export async function assign(actor: Actor, id: string, membershipId: string, reason?: string, conn?: Conn) {
  requireRole(actor, "company_coordinator", "university_coordinator");
  const type = actor.role === "company_coordinator" ? "company" : "university";
  const run = async (c: Conn) => {
    const ok = await one(sql`SELECT 1 FROM organization_members m JOIN role_assignments ra ON ra.membership_id = m.id AND ra.revoked_at IS NULL AND ra.role = ${`${type}_supervisor`}::organization_role
      WHERE m.id = ${membershipId} AND m.organization_id = ${actor.orgId} AND m.status = 'active'`, c);
    if (!ok) fail(400, "invalid_supervisor");
    const current = await one(sql`SELECT id, membership_id FROM supervisor_assignments WHERE placement_id = ${id} AND supervisor_type = ${type}::supervisor_type AND ends_at IS NULL FOR UPDATE`, c);
    if (current?.membership_id === membershipId) return;
    if (current) {
      if (!reason?.trim()) fail(400, "reason_required");
      await all(sql`UPDATE supervisor_assignments SET ends_at = GREATEST(clock_timestamp(), starts_at + interval '1 microsecond'), end_reason = ${reason} WHERE id = ${current.id}`, c);
    }
    await all(sql`INSERT INTO supervisor_assignments(placement_id, membership_id, supervisor_type, assigned_by_user_id) VALUES (${id}, ${membershipId}, ${type}, ${actor.userId})`, c);
    await event(c, id, `${type}_supervisor_assigned`, actor.userId, actor.orgId, reason || null);
  };
  if (conn) return run(conn);
  await tx(run);
  await syncTrainingGroup(id);
  await notifyPlacement(undefined, id, ["student", type === "company" ? "coSup" : "uniSup"], "supervisor_assigned");
}
signed(r, api.placements.assignSupervisor, async ({ actor, params, body }) => {
  const row = await getPlacement(actor, params.id!);
  if (TERMINAL.includes(row.status)) conflict("not_allowed");
  await assign(actor, row.id, body.membershipId, body.reason);
  await tryActivate(row.id);
});

// ── suspension, cancellation, outcome ──────────────────────────────────────
const sideOf = (a: Actor) => (a.role === "company_coordinator" ? "company" : "university");
signed(r, api.placements.suspend, async ({ actor, params, body }) => {
  requireRole(actor, "company_coordinator", "university_coordinator");
  const row = await getPlacement(actor, params.id!);
  await tx(async (c) => {
    const p = await one(sql`SELECT status::text AS status FROM training_placements WHERE id = ${row.id} FOR UPDATE`, c);
    if (!COMMITTED.includes(p.status)) conflict("not_allowed");
    const other = await one(sql`SELECT previous_status::text AS s FROM placement_suspensions WHERE placement_id = ${row.id} AND lifted_at IS NULL LIMIT 1`, c);
    await all(sql`INSERT INTO placement_suspensions(placement_id, side, previous_status, suspended_by_user_id, reason)
      VALUES (${row.id}, ${sideOf(actor)}, ${other?.s ?? p.status}::placement_status, ${actor.userId}, ${body.reason})`, c);
    await all(sql`UPDATE training_placements SET status = 'suspended' WHERE id = ${row.id}`, c);
    await event(c, row.id, "suspended", actor.userId, actor.orgId, body.reason);
    await audit(c, actor.userId, "placement.suspended", "placement", row.id, actor.orgId, body.reason);
    await notifyPlacement(c, row.id, ["student", "uniCoords", "coCoords", "uniSup", "coSup"], "suspended", { reason: body.reason });
  });
});
signed(r, api.placements.resume, async ({ actor, params, body }) => {
  requireRole(actor, "company_coordinator", "university_coordinator");
  const row = await getPlacement(actor, params.id!);
  await tx(async (c) => {
    await all(sql`SELECT id FROM training_placements WHERE id = ${row.id} FOR UPDATE`, c);
    const lifted = await one(sql`UPDATE placement_suspensions SET lifted_at = clock_timestamp(), lifted_by_user_id = ${actor.userId}, lift_reason = ${body.reason}
      WHERE placement_id = ${row.id} AND side = ${sideOf(actor)}::organization_type AND lifted_at IS NULL RETURNING previous_status::text AS previous, suspended_at`, c);
    if (!lifted) conflict("not_allowed");
    await event(c, row.id, "resume_recorded", actor.userId, actor.orgId, body.reason);
    await audit(c, actor.userId, "placement.resumed", "placement", row.id, actor.orgId, body.reason);
    if (await one(sql`SELECT 1 FROM placement_suspensions WHERE placement_id = ${row.id} AND lifted_at IS NULL`, c)) return;
    await all(sql`UPDATE training_placements SET status = ${lifted.previous}::placement_status WHERE id = ${row.id}`, c);
    // No catch-up: work that fell due while training was stopped is not required. Earlier overdue items stay overdue.
    await all(sql`UPDATE document_obligations SET status = 'waived' WHERE placement_id = ${row.id} AND status = 'not_submitted'
      AND due_date >= (SELECT (min(suspended_at) AT TIME ZONE 'Asia/Amman')::date FROM placement_suspensions WHERE placement_id = ${row.id} AND lifted_at > ${lifted.suspended_at}) AND due_date < ${TODAY}`, c);
    await notifyPlacement(c, row.id, ["student", "uniCoords", "coCoords", "uniSup", "coSup"], "resumed");
  });
  await tryActivate(row.id);
});
signed(r, api.placements.cancel, async ({ actor, params, body }) => {
  requireRole(actor, "company_coordinator", "university_coordinator");
  const row = await getPlacement(actor, params.id!);
  if (!COMMITTED.includes(row.status)) conflict("not_allowed");
  await tx(async (c) => {
    await all(sql`UPDATE training_placements SET status = 'cancelled', actual_end_date = CASE WHEN actual_start_date IS NULL THEN NULL ELSE GREATEST(actual_start_date, ${TODAY}) END WHERE id = ${row.id}`, c);
    await event(c, row.id, "cancelled", actor.userId, actor.orgId, body.reason);
    await audit(c, actor.userId, "placement.cancelled", "placement", row.id, actor.orgId, body.reason);
    await notifyPlacement(c, row.id, ["student", "uniCoords", "coCoords", "uniSup", "coSup"], "cancelled", { reason: body.reason });
  });
});

async function finish(actor: Actor, id: string, outcome: "passed" | "failed", reason: string | null) {
  requireRole(actor, "university_coordinator");
  await syncLifecycle();
  const row = await getPlacement(actor, id);
  const allowed = outcome === "passed" ? ["ready_for_university_approval"] : ACTIVE;
  if (!allowed.includes(row.status)) conflict("not_allowed");
  await tx(async (c) => {
    const p = await one(sql`SELECT status::text AS status FROM training_placements WHERE id = ${id} FOR UPDATE`, c);
    if (!allowed.includes(p.status)) conflict("not_allowed");
    await all(sql`INSERT INTO placement_outcomes(placement_id, outcome, reason, confirmed_by_user_id) VALUES (${id}, ${outcome}, ${reason}, ${actor.userId})`, c);
    await all(sql`UPDATE training_placements SET status = ${outcome === "passed" ? "completed" : "failed"}::placement_status,
      actual_end_date = GREATEST(actual_start_date, LEAST(${TODAY}, COALESCE(planned_end_date, ${TODAY}))) WHERE id = ${id}`, c);
    await event(c, id, outcome === "passed" ? "completed" : "failed", actor.userId, actor.orgId, reason);
    await all(sql`UPDATE training_placements SET archived_at = now(), archived_by_user_id = ${actor.userId} WHERE id = ${id}`, c);
    await audit(c, actor.userId, `placement.${outcome}`, "placement", id, actor.orgId, reason);
    await notifyPlacement(c, id, ["student", "coCoords", "uniSup", "coSup"], outcome === "passed" ? "completed" : "failed");
  });
}
signed(r, api.placements.complete, async ({ actor, params }) => finish(actor, params.id!, "passed", null));
signed(r, api.placements.fail, async ({ actor, params, body }) => finish(actor, params.id!, "failed", body.reason));

signed(r, api.placements.recommendFailure, async ({ actor, params, body }) => {
  requireRole(actor, "university_supervisor");
  const row = await getPlacement(actor, params.id!);
  if (!ACTIVE.includes(row.status)) conflict("not_allowed");
  await all(sql`INSERT INTO failure_recommendations(placement_id, recommended_by_user_id, reason) VALUES (${row.id}, ${actor.userId}, ${body.reason})`);
  await event(undefined, row.id, "failure_recommended", actor.userId, actor.orgId);
  await notifyPlacement(undefined, row.id, ["uniCoords"], "approval");
});

// ── extensions ─────────────────────────────────────────────────────────────
signed(r, api.placements.requestExtension, async ({ actor, params, body }) => {
  requireRole(actor, "student", "company_coordinator", "university_coordinator");
  const row = await getPlacement(actor, params.id!);
  if (!["in_progress", "pending_final_requirements"].includes(row.status) || row.extension_policy === "prohibited") conflict("extension_not_allowed");
  if (body.newEndDate <= row.planned_end_date) fail(400, "invalid_dates");
  if (row.extension_policy === "within_term" && body.newEndDate > row.term_end) conflict("outside_term");
  const byCompany = actor.role === "company_coordinator";
  await all(sql`INSERT INTO placement_extensions(placement_id, previous_end_date, new_end_date, reason, requested_by_user_id, status, company_confirmed_by_user_id, company_confirmed_at)
    VALUES (${row.id}, ${row.planned_end_date}, ${body.newEndDate}, ${body.reason}, ${actor.userId}, ${byCompany ? "pending_university" : "pending_company"},
    ${byCompany ? actor.userId : null}, ${byCompany ? new Date() : null})`);
  await event(undefined, row.id, "extension_requested", actor.userId, actor.orgId, body.reason);
  await notifyPlacement(undefined, row.id, [byCompany ? "uniCoords" : "coCoords"], "extension");
});

async function findExtension(actor: Actor, id: string, status: string) {
  const ext = await one(sql`SELECT * FROM placement_extensions WHERE id = ${id} AND status = ${status}`);
  if (!ext) notFound();
  const row = await getPlacement(actor, ext.placement_id);
  return { ext, row };
}
signed(r, api.placements.confirmExtension, async ({ actor, params, body }) => {
  requireRole(actor, "company_coordinator");
  const { ext, row } = await findExtension(actor, params.id!, "pending_company");
  await all(sql`UPDATE placement_extensions SET status = ${body.confirm ? "pending_university" : "rejected"},
    company_confirmed_by_user_id = ${actor.userId}, company_confirmed_at = now(), decision_reason = ${body.reason || null} WHERE id = ${ext.id} AND status = 'pending_company'`);
  await event(undefined, row.id, body.confirm ? "extension_confirmed" : "extension_declined", actor.userId, actor.orgId, body.reason || null);
  await notifyPlacement(undefined, row.id, body.confirm ? ["uniCoords"] : ["student"], "extension");
});
signed(r, api.placements.decideExtension, async ({ actor, params, body }) => {
  requireRole(actor, "university_coordinator");
  const { ext, row } = await findExtension(actor, params.id!, "pending_university");
  if (body.approve && !["in_progress", "pending_final_requirements"].includes(row.status)) conflict("not_allowed");
  await tx(async (c) => {
    const done = await one(sql`UPDATE placement_extensions SET status = ${body.approve ? "approved" : "rejected"}, decided_by_user_id = ${actor.userId},
      decided_at = now(), decision_reason = ${body.reason} WHERE id = ${ext.id} AND status = 'pending_university' RETURNING id`, c);
    if (!done) conflict("not_allowed");
    if (body.approve) {
      await all(sql`UPDATE training_placements SET planned_end_date = ${ext.new_end_date},
        status = CASE WHEN status = 'pending_final_requirements' AND ${ext.new_end_date}::date >= ${TODAY} THEN 'in_progress'::placement_status ELSE status END WHERE id = ${row.id}`, c);
      await extendObligations(c, row.id, ext.previous_end_date, ext.new_end_date);
    }
    await event(c, row.id, body.approve ? "extension_approved" : "extension_declined", actor.userId, actor.orgId, body.reason);
    await notifyPlacement(c, row.id, ["student", "coCoords"], "extension");
  });
});
/** Adds recurring documents for the added days, using the same schedule rules as activation. */
async function extendObligations(c: Conn, id: string, oldEnd: string, newEnd: string) {
  await all(sql`INSERT INTO document_obligations(placement_id, training_requirement_id, occurrence_number, title, due_date, is_mandatory)
    SELECT p.id, tr.id, (SELECT COALESCE(max(occurrence_number), 0) FROM document_obligations o WHERE o.placement_id = p.id AND o.training_requirement_id = tr.id)
        + row_number() OVER (PARTITION BY tr.id ORDER BY x.day), tr.title, x.day::date, tr.is_mandatory
    FROM training_placements p JOIN training_requirements tr ON tr.requirement_set_version_id = p.frozen_requirement_set_version_id
    CROSS JOIN generate_series(${oldEnd}::date + 1, ${newEnd}::date, interval '1 day') AS x(day)
    WHERE p.id = ${id} AND tr.requirement_kind = 'document' AND tr.recurrence <> 'once' AND CASE tr.recurrence
      WHEN 'daily' THEN (x.day::date - p.actual_start_date) % tr.recurrence_interval = 0
      WHEN 'weekly' THEN ((x.day::date - p.actual_start_date) / 7) % tr.recurrence_interval = 0
        AND extract(isodow FROM x.day) = COALESCE(tr.due_day_of_week, extract(isodow FROM p.actual_start_date)::integer)
      WHEN 'monthly' THEN ((extract(year FROM x.day)::integer - extract(year FROM p.actual_start_date)::integer) * 12 + extract(month FROM x.day)::integer - extract(month FROM p.actual_start_date)::integer) % tr.recurrence_interval = 0
        AND extract(day FROM x.day) = LEAST(COALESCE(tr.due_day_of_month, extract(day FROM p.actual_start_date)::integer), extract(day FROM date_trunc('month', x.day) + interval '1 month - 1 day')::integer)
      ELSE false END`, c);
}

signed(r, api.placements.grade, async ({ actor, params, body }) => {
  requireRole(actor, "university_coordinator");
  const row = await getPlacement(actor, params.id!);
  if (!["completed", "failed", ...ACTIVE].includes(row.status)) conflict("not_allowed");
  if (body.publish && !["completed", "failed"].includes(row.status)) conflict("finish_first");
  const status = body.publish ? "published" : "draft";
  await all(sql`INSERT INTO final_grades(placement_id, entered_by_user_id, grade_value, grade_numeric, publication_status, published_at)
    VALUES (${row.id}, ${actor.userId}, ${body.value}, ${body.numeric ?? null}, ${status}, ${body.publish ? new Date() : null})
    ON CONFLICT (placement_id) DO UPDATE SET entered_by_user_id = EXCLUDED.entered_by_user_id, grade_value = EXCLUDED.grade_value,
      grade_numeric = EXCLUDED.grade_numeric, publication_status = EXCLUDED.publication_status, published_at = EXCLUDED.published_at, updated_at = now()`);
  await audit(undefined, actor.userId, `grade.${status}`, "placement", row.id, actor.orgId);
  if (body.publish) await notifyPlacement(undefined, row.id, ["student"], "completed");
});

// ── attendance ─────────────────────────────────────────────────────────────
signed(r, api.attendance.sheet, async ({ actor, params }) => {
  await syncLifecycle();
  const row = await getPlacement(actor, params.id!);
  const records = await all(sql`SELECT a.id, a.attendance_date AS date, a.attendance_status AS status, a.hours, a.notes,
    COALESCE((SELECT json_agg(json_build_object('reason', c.reason, 'oldStatus', c.old_status, 'oldHours', c.old_hours, 'newHours', c.new_hours, 'by', u.display_name, 'at', c.changed_at) ORDER BY c.changed_at)
      FROM attendance_corrections c JOIN users u ON u.id = c.changed_by_user_id WHERE c.attendance_record_id = a.id), '[]') AS corrections
    FROM attendance_records a WHERE a.placement_id = ${row.id} ORDER BY a.attendance_date DESC`);
  const sheet: AttendanceSheet = { hours: summary(actor, row).hours, records, canCorrect: actor.role === "company_supervisor" && ACTIVE.includes(row.status) };
  return sheet;
});

signed(r, api.attendance.trainees, async ({ actor }) => {
  requireRole(actor, "company_supervisor");
  await syncLifecycle();
  const rows = (await placementRows(actor)).filter((p) => p.actual_start_date && [...ACTIVE, "suspended"].includes(p.status));
  const out: TraineeDay[] = [];
  for (const p of rows) {
    const records = await all(sql`SELECT id, attendance_date AS date, attendance_status AS status, hours FROM attendance_records
      WHERE placement_id = ${p.id} AND attendance_date >= ${TODAY} - 13 ORDER BY attendance_date`);
    out.push({ placementId: p.id, student: { id: p.student_user, name: p.student_name, email: p.student_email }, dailyMax: p.daily_max, suspended: p.status === "suspended",
      periodStart: p.actual_start_date, periodEnd: p.planned_end_date, records });
  }
  return out;
});

signed(r, api.attendance.record, async ({ actor, body }) => {
  requireRole(actor, "company_supervisor");
  await syncLifecycle();
  await tx(async (c) => {
    for (const e of body.entries) {
      const mine = await one(sql`SELECT p.id FROM training_placements p JOIN student_profiles sp ON sp.id = p.student_profile_id WHERE p.id = ${e.placementId} AND ${visible(actor)}`, c);
      if (!mine) forbidden();
      await all(sql`INSERT INTO attendance_records(placement_id, attendance_date, attendance_status, hours, notes, recorded_by_user_id)
        VALUES (${e.placementId}, ${e.date}, ${e.status}, ${e.status === "present" ? e.hours : 0}, ${e.notes || null}, ${actor.userId})`, c);
    }
  });
});

signed(r, api.attendance.correct, async ({ actor, params, body }) => {
  requireRole(actor, "company_supervisor");
  await syncLifecycle();
  const record = await one(sql`SELECT a.id FROM attendance_records a JOIN training_placements p ON p.id = a.placement_id JOIN student_profiles sp ON sp.id = p.student_profile_id
    WHERE a.id = ${params.id} AND ${visible(actor)}`);
  if (!record) notFound();
  await all(sql`SELECT correct_attendance(${record.id}, ${actor.userId}, ${body.status}::attendance_status, ${body.status === "present" ? body.hours : 0}, ${body.notes || null}, ${body.reason})`);
});

export default r;
