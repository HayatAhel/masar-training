import type { DocumentRow, DocumentState, PlacementStatus, PlacementSummary, ReviewerType } from "@workspace/contracts";
import { all, one, sql, TODAY, type Conn, type SQL } from "./db";
import { forbidden, notFound } from "./http";
import type { Actor } from "./auth";
import { coordinators, notify } from "./events";
import { logger } from "./logger";

export const COMMITTED = ["approved_awaiting_start", "in_progress", "pending_final_requirements", "ready_for_university_approval", "suspended"];
export const ACTIVE = ["in_progress", "pending_final_requirements", "ready_for_university_approval"];
export const TERMINAL = ["completed", "failed", "cancelled", "rejected", "withdrawn"];

/** Which placements the acting role may see. Applies to aliases p (placement) and sp (student profile). */
export function visible(a: Actor): SQL {
  switch (a.role) {
    case "student": return sql`sp.user_id = ${a.userId}`;
    case "university_coordinator": return sql`sp.university_id = ${a.orgId}`;
    case "company_coordinator": return sql`p.company_id = ${a.orgId}`;
    case "university_supervisor":
    case "company_supervisor":
      return sql`EXISTS (SELECT 1 FROM supervisor_assignments va WHERE va.placement_id = p.id AND va.membership_id = ${a.membershipId} AND va.ends_at IS NULL
        AND va.supervisor_type = ${a.role === "company_supervisor" ? "company" : "university"}::supervisor_type)`;
    default: return forbidden();
  }
}
const reviewerRole = (a: Actor): ReviewerType | null => (a.role === "student" || a.role === "platform_administrator" ? null : a.role);
export const returnedSql = sql`COALESCE((SELECT e.event_type FROM placement_events e WHERE e.placement_id = p.id AND e.event_type IN ('returned','resubmitted') ORDER BY e.created_at DESC LIMIT 1) = 'returned', false)`;
const supervisorName = (type: string) => sql`(SELECT x.display_name FROM supervisor_assignments s JOIN organization_members om ON om.id = s.membership_id JOIN users x ON x.id = om.user_id
  WHERE s.placement_id = p.id AND s.supervisor_type = ${type}::supervisor_type AND s.ends_at IS NULL)`;

export async function placementRows(a: Actor, where: SQL = sql`true`) {
  const role = reviewerRole(a);
  const toReview = role
    ? sql`(SELECT count(*) FROM document_obligations ob JOIN training_requirements tr ON tr.id = ob.training_requirement_id
        JOIN document_submissions ds ON ds.obligation_id = ob.id JOIN submission_versions sv ON sv.submission_id = ds.id AND sv.is_current
        WHERE ob.placement_id = p.id AND ob.status = 'submitted_under_review' AND ${role}::reviewer_type = ANY(tr.required_reviewer_types)
        AND NOT EXISTS (SELECT 1 FROM document_reviews dr WHERE dr.submission_version_id = sv.id AND dr.reviewer_type = ${role}::reviewer_type))`
    : sql`0`;
  return all(sql`SELECT p.id, p.status::text AS status, p.planned_start_date, p.planned_end_date, p.actual_start_date, p.created_at, p.student_note, p.archived_at,
      p.company_id, p.student_profile_id, p.requirement_set_version_id,
      su.id AS student_user, su.display_name AS student_name, su.email AS student_email, sp.university_id,
      c.name AS cname, c.name_ar AS cname_ar, u.name AS uname, u.name_ar AS uname_ar, m.id AS major_id, m.name AS mname, m.name_ar AS mname_ar,
      t.name AS term, t.ends_on AS term_end, v.required_total_hours AS required, v.daily_max_hours AS daily_max, v.extension_policy,
      (SELECT COALESCE(sum(hours), 0) FROM attendance_records ar WHERE ar.placement_id = p.id) AS hours,
      (SELECT count(*) FROM document_obligations o2 JOIN training_requirements t2 ON t2.id = o2.training_requirement_id WHERE o2.placement_id = p.id
        AND o2.status IN ('not_submitted','revision_requested','rejected') AND o2.due_date < ${TODAY}
        ${a.role === "student" ? sql`AND t2.submitter = 'student'` : sql``}) AS overdue,
      ${toReview} AS to_review,
      ${supervisorName("company")} AS company_supervisor, ${supervisorName("university")} AS university_supervisor,
      ${returnedSql} AS returned
    FROM training_placements p
    JOIN student_profiles sp ON sp.id = p.student_profile_id JOIN users su ON su.id = sp.user_id
    JOIN organizations c ON c.id = p.company_id JOIN organizations u ON u.id = sp.university_id JOIN majors m ON m.id = sp.major_id
    JOIN requirement_set_versions v ON v.id = p.requirement_set_version_id JOIN requirement_sets rs ON rs.id = v.requirement_set_id
    JOIN academic_terms t ON t.id = rs.academic_term_id
    WHERE (${visible(a)}) AND (${where}) ORDER BY p.created_at DESC`);
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export function summary(a: Actor, r: any): PlacementSummary {
  return {
    id: r.id, status: r.status as PlacementStatus,
    student: { id: r.student_user, name: r.student_name, email: r.student_email, profileId: r.student_profile_id },
    company: { id: r.company_id, name: r.cname, nameAr: r.cname_ar }, university: { id: r.university_id, name: r.uname, nameAr: r.uname_ar },
    major: { id: r.major_id, name: r.mname, nameAr: r.mname_ar }, term: r.term,
    plannedStart: r.planned_start_date, plannedEnd: r.planned_end_date, actualStart: r.actual_start_date,
    hours: { completed: Number(r.hours), required: r.required, remaining: Math.max(0, r.required - Number(r.hours)), dailyMax: r.daily_max },
    overdueDocuments: r.overdue, documentsToReview: r.to_review,
    companySupervisor: r.company_supervisor, universitySupervisor: r.university_supervisor,
    needsMyDecision: !r.returned && ((a.role === "company_coordinator" && r.status === "pending_company_approval")
      || (a.role === "university_coordinator" && (r.status === "pending_university_approval" || r.status === "ready_for_university_approval"))),
    createdAt: r.created_at.toISOString(),
  };
}
export async function getPlacement(a: Actor, id: string) {
  const [row] = await placementRows(a, sql`p.id = ${id}`);
  return row ?? notFound();
}

export interface People { student: string; university: string; company: string; uniCoords: string[]; coCoords: string[]; uniSup: string | null; coSup: string | null }
export async function people(id: string, c?: Conn): Promise<People> {
  const r = await one(sql`SELECT sp.user_id AS student, sp.university_id AS university, p.company_id AS company,
    (SELECT om.user_id FROM supervisor_assignments s JOIN organization_members om ON om.id = s.membership_id WHERE s.placement_id = p.id AND s.supervisor_type = 'university' AND s.ends_at IS NULL) AS uni_sup,
    (SELECT om.user_id FROM supervisor_assignments s JOIN organization_members om ON om.id = s.membership_id WHERE s.placement_id = p.id AND s.supervisor_type = 'company' AND s.ends_at IS NULL) AS co_sup
    FROM training_placements p JOIN student_profiles sp ON sp.id = p.student_profile_id WHERE p.id = ${id}`, c);
  return { student: r.student, university: r.university, company: r.company, uniSup: r.uni_sup, coSup: r.co_sup, uniCoords: await coordinators(r.university, c), coCoords: await coordinators(r.company, c) };
}
export type Audience = "student" | "uniCoords" | "coCoords" | "uniSup" | "coSup";
/** Notifies each audience with a role-safe link; an exact record link may be supplied. */
export async function notifyPlacement(c: Conn | undefined, id: string, to: Audience[], type: string, params: Record<string, string> = {}, linkOverride?: string) {
  const p = await people(id, c);
  const links: Record<Audience, string> = { student: "/training", uniCoords: `/placements/${id}`, coCoords: `/trainees/${id}`, uniSup: `/students/${id}`, coSup: `/trainees/${id}` };
  const row = await one(sql`SELECT su.display_name AS student, o.name AS company FROM training_placements p JOIN student_profiles sp ON sp.id = p.student_profile_id
    JOIN users su ON su.id = sp.user_id JOIN organizations o ON o.id = p.company_id WHERE p.id = ${id}`, c);
  for (const who of to) {
    const ids = p[who];
    await notify(c, Array.isArray(ids) ? ids : [ids], type, linkOverride ?? links[who], { student: row.student, company: row.company, ...params });
  }
}
export async function event(c: Conn | undefined, id: string, type: string, actor: string | null, orgId: string | null = null, reason: string | null = null) {
  await all(sql`INSERT INTO placement_events(placement_id, event_type, actor_user_id, organization_id, reason) VALUES (${id}, ${type}, ${actor}, ${orgId}, ${reason})`, c);
}

/** Keeps the training group equal to the student and the two current supervisors. */
export async function syncTrainingGroup(id: string) {
  const p = await people(id);
  const conv = await one(sql`INSERT INTO conversations(conversation_type, placement_id, title)
    SELECT 'training_group', id, NULL FROM training_placements WHERE id = ${id} AND actual_start_date IS NOT NULL AND archived_at IS NULL
    ON CONFLICT (placement_id) WHERE conversation_type = 'training_group' DO UPDATE SET placement_id = EXCLUDED.placement_id RETURNING id`);
  if (!conv) return;
  for (const userId of [p.student, p.uniSup, p.coSup]) {
    if (!userId) continue;
    await all(sql`INSERT INTO conversation_members(conversation_id, user_id) SELECT ${conv.id}, ${userId}
      WHERE NOT EXISTS (SELECT 1 FROM conversation_members WHERE conversation_id = ${conv.id} AND user_id = ${userId} AND active_until IS NULL)`);
  }
}

/** Activates when every start condition holds; the database function is the authority. */
export async function tryActivate(id: string) {
  try {
    const r = await one(sql`SELECT activate_training_placement(${id}) AS done`);
    if (!r?.done) return;
  } catch (e) {
    if ((e as { code?: string }).code !== "P0001") logger.error({ err: e }, "activation failed");
    return;
  }
  await event(undefined, id, "activated", null);
  await syncTrainingGroup(id);
  await notifyPlacement(undefined, id, ["student", "uniSup", "coSup"], "activated");
}

/** Lazy date-driven transitions. There are no in-process timers: this runs when records are read. */
export async function syncLifecycle() {
  const due = await all(sql`SELECT p.id FROM training_placements p WHERE p.status = 'approved_awaiting_start' AND p.planned_start_date <= ${TODAY}
    AND (SELECT count(*) FROM supervisor_assignments s WHERE s.placement_id = p.id AND s.ends_at IS NULL) = 2`);
  for (const d of due) await tryActivate(d.id);
  await all(sql`UPDATE training_placements SET status = 'pending_final_requirements' WHERE status = 'in_progress' AND planned_end_date < ${TODAY} AND archived_at IS NULL`);
  const done = sql`(SELECT COALESCE(sum(hours), 0) FROM attendance_records a WHERE a.placement_id = p.id) >= v.required_total_hours
    AND NOT EXISTS (SELECT 1 FROM document_obligations o WHERE o.placement_id = p.id AND o.is_mandatory AND o.status NOT IN ('approved','waived'))`;
  const ready = await all(sql`UPDATE training_placements p SET status = 'ready_for_university_approval' FROM requirement_set_versions v
    WHERE v.id = p.requirement_set_version_id AND p.status = 'pending_final_requirements' AND p.archived_at IS NULL AND ${done} RETURNING p.id`);
  for (const r of ready) await notifyPlacement(undefined, r.id, ["uniCoords"], "approval");
  await all(sql`UPDATE training_placements p SET status = 'pending_final_requirements' FROM requirement_set_versions v
    WHERE v.id = p.requirement_set_version_id AND p.status = 'ready_for_university_approval' AND p.archived_at IS NULL AND NOT (${done})`);
}

// ── documents ──────────────────────────────────────────────────────────────
/** Confidential evaluations stay hidden: students see only what students submit. */
export function documentVisible(a: Actor): SQL {
  if (a.role === "student") return sql`tr.submitter = 'student'`;
  if (a.role.startsWith("company")) return sql`(tr.submitter::text LIKE 'company%' OR EXISTS (SELECT 1 FROM unnest(tr.required_reviewer_types) x WHERE x::text LIKE 'company%'))`;
  return sql`true`;
}
export async function documentRows(a: Actor, where: SQL = sql`true`) {
  return all(sql`SELECT ob.id, ob.placement_id, ob.title, ob.occurrence_number, ob.due_date, ob.is_mandatory, ob.status::text AS status,
      tr.submitter::text AS submitter, tr.required_reviewer_types::text[] AS reviewers, tr.instructions, tr.template_id,
      su.id AS student_user, su.display_name AS student_name, su.email AS student_email, p.status::text AS pstatus, p.archived_at,
      sv.id AS version_id, sv.version_number,
      COALESCE((SELECT array_agg(dr.reviewer_type::text) FROM document_reviews dr WHERE dr.submission_version_id = sv.id), '{}') AS reviewed,
      ob.due_date < ${TODAY} AS past
    FROM document_obligations ob JOIN training_requirements tr ON tr.id = ob.training_requirement_id
    JOIN training_placements p ON p.id = ob.placement_id JOIN student_profiles sp ON sp.id = p.student_profile_id JOIN users su ON su.id = sp.user_id
    LEFT JOIN document_submissions ds ON ds.obligation_id = ob.id LEFT JOIN submission_versions sv ON sv.submission_id = ds.id AND sv.is_current
    WHERE (${visible(a)}) AND (${documentVisible(a)}) AND (${where}) ORDER BY ob.due_date NULLS LAST, ob.title, ob.occurrence_number`);
}
export function documentRow(a: Actor, r: any): DocumentRow {
  const state: DocumentState = r.status === "submitted_under_review" ? (r.version_number > 1 ? "resubmitted" : "under_review")
    : r.status === "rejected" ? "revision_requested" : r.status;
  const open = ACTIVE.includes(r.pstatus) && !r.archived_at;
  const waitingFor = r.status === "submitted_under_review" ? (r.reviewers as ReviewerType[]).filter((x) => !r.reviewed.includes(x)) : [];
  const mine = a.role === "student" ? r.submitter === "student" : r.submitter === a.role;
  return {
    id: r.id, placementId: r.placement_id, title: r.title, occurrence: r.occurrence_number, dueDate: r.due_date, mandatory: r.is_mandatory,
    state, overdue: !!r.past && (state === "not_submitted" || state === "revision_requested"), waitingFor,
    student: { id: r.student_user, name: r.student_name, email: r.student_email },
    canSubmit: open && mine && (state === "not_submitted" || state === "revision_requested"),
    canReview: open && waitingFor.includes(a.role as ReviewerType),
  };
}
