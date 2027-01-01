/** Companies, training places, applications. */
import { Router } from "express";
import { api, type ApplicationRow, type OpportunityRow } from "@workspace/contracts";
import { all, one, sql, tx, type SQL } from "../lib/db";
import { signed, fail, notFound, forbidden, conflict } from "../lib/http";
import { rateLimit, requireRole, type Actor } from "../lib/auth";
import { coordinators, notify } from "../lib/events";
import { event, notifyPlacement, syncTrainingGroup } from "../lib/placements";
import { discardStored, store, withStored } from "../lib/storage";
import { assign, resolveRequirements } from "./placements";

const r = Router();
const company = (a: Actor) => requireRole(a, "company_coordinator");
const openPlace = sql`o.status = 'published' AND (o.application_deadline IS NULL OR o.application_deadline >= now())`;

// ── companies ──────────────────────────────────────────────────────────────
async function companyRows(where: SQL) {
  return all(sql`SELECT c.id, c.name, c.name_ar AS "nameAr", c.city, c.description, c.description_ar AS "descriptionAr", c.official_website AS website,
      c.training_topics AS "trainingTopics", c.training_topics_ar AS "trainingTopicsAr", c.learning_outcomes AS "learningOutcomes", c.learning_outcomes_ar AS "learningOutcomesAr",
      c.public_contact_email AS "publicEmail", c.public_contact_phone AS "publicPhone",
      EXISTS (SELECT 1 FROM opportunities o WHERE o.company_id = c.id AND ${openPlace}) AS "acceptingInterns",
      (SELECT COALESCE(sum(o.available_positions), 0) FROM opportunities o WHERE o.company_id = c.id AND ${openPlace}) AS "openPlaces"
    FROM organizations c WHERE c.organization_type = 'company' AND c.status = 'active' AND c.verification_status = 'approved' AND ${where} ORDER BY c.name`);
}
signed(r, api.companies.list, async () => companyRows(sql`true`));
async function profile(actor: Actor, id: string) {
  const [c] = await companyRows(sql`c.id = ${id}`);
  if (!c) return notFound();
  const own = actor.role === "company_coordinator" && actor.orgId === id;
  return { ...c, opportunities: await opportunityRows(sql`o.company_id = ${id} AND ${own ? sql`true` : openPlace}`) };
}
signed(r, api.companies.get, async ({ actor, params }) => profile(actor, params.id!));
signed(r, api.companies.profile, async ({ actor }) => { requireRole(actor, "company_coordinator", "company_supervisor"); return profile(actor, actor.orgId!); });
signed(r, api.companies.updateProfile, async ({ actor, body }) => {
  company(actor);
  await all(sql`UPDATE organizations SET description = ${body.description}, description_ar = ${body.descriptionAr || null}, city = ${body.city}, official_website = ${body.website || null},
    training_topics = ${body.trainingTopics || null}, training_topics_ar = ${body.trainingTopicsAr || null}, learning_outcomes = ${body.learningOutcomes || null}, learning_outcomes_ar = ${body.learningOutcomesAr || null},
    public_contact_email = ${body.publicEmail || null}, public_contact_phone = ${body.publicPhone || null} WHERE id = ${actor.orgId}`);
});

// ── training places ────────────────────────────────────────────────────────
async function opportunityRows(where: SQL): Promise<(OpportunityRow & { description: string })[]> {
  const rows = await all(sql`SELECT o.*, c.name AS cname, c.name_ar AS cname_ar, (SELECT count(*) FROM opportunity_applications a WHERE a.opportunity_id = o.id AND a.status <> 'withdrawn') AS applications
    FROM opportunities o JOIN organizations c ON c.id = o.company_id WHERE ${where} ORDER BY o.created_at DESC`);
  return rows.map((o) => ({
    id: o.id, title: o.title, description: o.description, company: { id: o.company_id, name: o.cname, nameAr: o.cname_ar }, location: o.location, type: o.employment_type,
    places: o.available_positions, applyBy: o.application_deadline?.toISOString() ?? null, status: o.status, applications: o.applications,
  }));
}
const visiblePlaces = (a: Actor) => (a.role === "company_coordinator" ? sql`o.company_id = ${a.orgId}` : sql`${openPlace} AND c.status = 'active'`);
signed(r, api.opportunities.list, async ({ actor }) => {
  const rows = await opportunityRows(visiblePlaces(actor));
  return actor.role === "company_coordinator" ? rows : rows.map((x) => ({ ...x, applications: 0 }));
});
signed(r, api.opportunities.get, async ({ actor, params }) => {
  const mine = actor.role === "student" ? await one(sql`SELECT id FROM opportunity_applications WHERE opportunity_id = ${params.id} AND student_profile_id = ${actor.studentProfileId}`) : null;
  // A student keeps access to a place they applied for after it closes.
  const [o] = await opportunityRows(sql`o.id = ${params.id} AND ${mine ? sql`true` : visiblePlaces(actor)}`);
  if (!o) return notFound();
  const requirements = await all(sql`SELECT id, name, instructions, is_mandatory AS mandatory, accepted_formats AS formats FROM opportunity_document_requirements WHERE opportunity_id = ${o.id} ORDER BY sort_order`);
  return { ...o, applications: actor.role === "company_coordinator" ? o.applications : 0, requirements, myApplicationId: mine?.id ?? null };
});

async function saveOpportunity(actor: Actor, id: string | null, b: { title: string; description: string; places: number; applyBy: string; location: string; type: string; publish: boolean; requirements: { name: string; instructions?: string; mandatory: boolean; formats: string[] }[] }) {
  company(actor);
  const deadline = `${b.applyBy}T23:59:59+03:00`;
  return tx(async (c) => {
    const row = id
      ? await one(sql`UPDATE opportunities SET title = ${b.title}, description = ${b.description}, available_positions = ${b.places}, application_deadline = ${deadline}, location = ${b.location}, employment_type = ${b.type},
          status = CASE WHEN ${b.publish} THEN 'published'::opportunity_status ELSE status END, published_at = CASE WHEN ${b.publish} THEN COALESCE(published_at, now()) ELSE published_at END, updated_at = now()
          WHERE id = ${id} AND company_id = ${actor.orgId} AND status <> 'archived' RETURNING id`, c)
      : await one(sql`INSERT INTO opportunities(company_id, title, description, available_positions, application_deadline, location, employment_type, status, published_at, created_by_user_id)
          VALUES (${actor.orgId}, ${b.title}, ${b.description}, ${b.places}, ${deadline}, ${b.location}, ${b.type}, ${b.publish ? "published" : "draft"}::opportunity_status, ${b.publish ? new Date() : null}, ${actor.userId}) RETURNING id`, c);
    if (!row) return notFound();
    const current = await all(sql`SELECT name, instructions, is_mandatory, accepted_formats FROM opportunity_document_requirements WHERE opportunity_id = ${row.id} ORDER BY sort_order`, c);
    const key = (x: [string, string, boolean, string[]][]) => JSON.stringify(x);
    const changed = key(current.map((x) => [x.name, x.instructions ?? "", x.is_mandatory, x.accepted_formats])) !== key(b.requirements.map((x) => [x.name, x.instructions ?? "", x.mandatory, x.formats]));
    if (changed) {
      if (await one(sql`SELECT 1 FROM opportunity_applications WHERE opportunity_id = ${row.id}`, c)) conflict("has_applications");
      await all(sql`DELETE FROM opportunity_document_requirements WHERE opportunity_id = ${row.id}`, c);
      for (const [i, x] of b.requirements.entries()) await all(sql`INSERT INTO opportunity_document_requirements(opportunity_id, name, instructions, is_mandatory, accepted_formats, sort_order)
        VALUES (${row.id}, ${x.name}, ${x.instructions || null}, ${x.mandatory}, ${sql.param(x.formats)}::text[], ${i})`, c);
    }
    return row.id as string;
  });
}
signed(r, api.opportunities.create, async ({ actor, body }) => ({ ok: true, id: await saveOpportunity(actor, null, body) }));
signed(r, api.opportunities.update, async ({ actor, params, body }) => ({ ok: true, id: await saveOpportunity(actor, params.id!, body) }));
signed(r, api.opportunities.setStatus, async ({ actor, params, body }) => {
  company(actor);
  const row = await one(sql`UPDATE opportunities SET status = ${body.status}::opportunity_status, published_at = CASE WHEN ${body.status} = 'published' THEN COALESCE(published_at, now()) ELSE published_at END, updated_at = now()
    WHERE id = ${params.id} AND company_id = ${actor.orgId} AND status <> 'archived' RETURNING id`);
  if (!row) notFound();
});

// ── applications ───────────────────────────────────────────────────────────
signed(r, api.opportunities.apply, async ({ actor, params, body, files }) => {
  requireRole(actor, "student");
  await rateLimit(`apply:${actor.userId}`, 20, 60);
  const [o] = await opportunityRows(sql`o.id = ${params.id} AND ${openPlace}`);
  if (!o) conflict("closed");
  const s = await one(sql`SELECT major_confirmed_at FROM student_profiles WHERE id = ${actor.studentProfileId}`);
  if (!s.major_confirmed_at) conflict("major_unconfirmed");
  if (await one(sql`SELECT 1 FROM opportunity_applications WHERE opportunity_id = ${params.id} AND student_profile_id = ${actor.studentProfileId}`)) conflict("already_applied");
  const requirements = await all(sql`SELECT id, is_mandatory, accepted_formats FROM opportunity_document_requirements WHERE opportunity_id = ${params.id}`);
  const uploads: { requirement: string; stored: Awaited<ReturnType<typeof store>> }[] = [];
  try {
    for (const q of requirements) {
      const file = files.find((f) => f.fieldname === q.id);
      if (!file) { if (q.is_mandatory) fail(400, "file_missing"); continue; }
      uploads.push({ requirement: q.id as string, stored: await store(file, q.accepted_formats) });
    }
  } catch (error) {
    await discardStored(uploads.map((u) => u.stored));
    throw error;
  }
  const id = await withStored(uploads.map((u) => u.stored), () => tx(async (c) => {
    const a = await one(sql`INSERT INTO opportunity_applications(opportunity_id, student_profile_id, cover_note) VALUES (${params.id}, ${actor.studentProfileId}, ${body.coverNote || null}) RETURNING id`, c);
    for (const u of uploads) await all(sql`INSERT INTO application_documents(application_id, requirement_id, object_key, original_filename, content_type, file_size_bytes)
      VALUES (${a.id}, ${u.requirement}, ${u.stored.key}, ${u.stored.name}, ${u.stored.type}, ${u.stored.size})`, c);
    await notify(c, await coordinators(o!.company.id, c), "application", `/applications/${a.id}`, { student: actor.name, title: o!.title });
    return a.id as string;
  }));
  return { ok: true, id };
});

const appScope = (a: Actor) => (a.role === "student" ? sql`sp.user_id = ${a.userId}` : a.role === "company_coordinator" ? sql`o.company_id = ${a.orgId}` : forbidden());
async function applicationRows(actor: Actor, where: SQL = sql`true`) {
  const rows = await all(sql`SELECT a.id, a.status, a.submitted_at, a.cover_note, a.decision_note, a.student_profile_id, o.id AS oid, o.title, c.id AS cid, c.name AS cname, c.name_ar AS cname_ar,
      u.id AS uid, u.display_name, u.email, un.id AS unid, un.name AS unname, un.name_ar AS unname_ar, m.id AS mid, m.name AS mname, m.name_ar AS mname_ar
    FROM opportunity_applications a JOIN opportunities o ON o.id = a.opportunity_id JOIN organizations c ON c.id = o.company_id
    JOIN student_profiles sp ON sp.id = a.student_profile_id JOIN users u ON u.id = sp.user_id JOIN organizations un ON un.id = sp.university_id JOIN majors m ON m.id = sp.major_id
    WHERE ${appScope(actor)} AND ${where} ORDER BY a.submitted_at DESC`);
  return rows.map((x) => ({
    raw: x,
    row: {
      id: x.id, opportunity: { id: x.oid, title: x.title }, company: { id: x.cid, name: x.cname, nameAr: x.cname_ar }, student: { id: x.uid, name: x.display_name, email: x.email },
      university: { id: x.unid, name: x.unname, nameAr: x.unname_ar }, major: { id: x.mid, name: x.mname, nameAr: x.mname_ar }, status: x.status, submittedAt: x.submitted_at.toISOString(),
    } as ApplicationRow,
  }));
}
async function application(actor: Actor, id: string) {
  const [a] = await applicationRows(actor, sql`a.id = ${id}`);
  return a ?? notFound();
}
signed(r, api.applications.list, async ({ actor }) => (await applicationRows(actor)).map((x) => x.row));
signed(r, api.applications.get, async ({ actor, params }) => {
  const a = await application(actor, params.id!);
  if (actor.role === "company_coordinator" && a.row.status === "submitted") {
    await all(sql`UPDATE opportunity_applications SET status = 'under_review' WHERE id = ${a.row.id} AND status = 'submitted'`);
    a.row.status = "under_review";
  }
  const documents = await all(sql`SELECT d.id, d.original_filename AS name, d.file_size_bytes AS size, d.content_type AS "contentType", d.uploaded_at AS "uploadedAt", q.name AS requirement
    FROM application_documents d JOIN opportunity_document_requirements q ON q.id = d.requirement_id WHERE d.application_id = ${a.row.id} ORDER BY q.sort_order`);
  const p = await one(sql`SELECT id FROM training_placements WHERE source_application_id = ${a.row.id}`);
  return { ...a.row, coverNote: a.raw.cover_note, decisionNote: a.raw.decision_note, placementId: p?.id ?? null, documents };
});
async function close(actor: Actor, id: string, status: "withdrawn" | "rejected", note: string | null) {
  await application(actor, id);
  const done = await one(sql`UPDATE opportunity_applications SET status = ${status}::application_status, decided_at = now(), decided_by_user_id = ${actor.userId}, decision_note = ${note}
    WHERE id = ${id} AND status IN ('submitted','under_review') RETURNING id`);
  if (!done) conflict("already_decided");
}
signed(r, api.applications.withdraw, async ({ actor, params }) => { requireRole(actor, "student"); await close(actor, params.id!, "withdrawn", null); });
signed(r, api.applications.reject, async ({ actor, params, body }) => {
  company(actor);
  await close(actor, params.id!, "rejected", body.note || null);
  const a = await application(actor, params.id!);
  await notify(undefined, [a.row.student.id], "application", `/applications/${a.row.id}`, { title: a.row.opportunity.title, status: "rejected" });
});
/** Acceptance creates the linked placement with the company's confirmation; it then awaits the university. */
signed(r, api.applications.accept, async ({ actor, params, body }) => {
  company(actor);
  const a = await application(actor, params.id!);
  const id = await tx(async (c) => {
    const locked = await one(sql`SELECT status FROM opportunity_applications WHERE id = ${a.row.id} FOR UPDATE`, c);
    if (!["submitted", "under_review"].includes(locked.status)) conflict("already_decided");
    const version = await resolveRequirements(c, a.raw.student_profile_id, body.startDate, body.endDate);
    if (await one(sql`SELECT 1 FROM training_placements WHERE student_profile_id = ${a.raw.student_profile_id} AND company_id = ${actor.orgId}
      AND status IN ('pending_company_approval','pending_university_approval')`, c)) conflict("already_requested");
    const p = await one(sql`INSERT INTO training_placements(student_profile_id, company_id, requirement_set_version_id, planned_start_date, planned_end_date, source_application_id)
      VALUES (${a.raw.student_profile_id}, ${actor.orgId}, ${version}, ${body.startDate}, ${body.endDate}, ${a.row.id}) RETURNING id`, c);
    await all(sql`INSERT INTO placement_approvals(placement_id, approval_type, decision, decided_by_user_id) VALUES (${p.id}, 'company', 'approved', ${actor.userId})`, c);
    await all(sql`UPDATE training_placements SET status = 'pending_university_approval' WHERE id = ${p.id}`, c);
    await event(c, p.id, "company_approved", actor.userId, actor.orgId);
    await assign(actor, p.id, body.supervisorMembershipId, undefined, c);
    await all(sql`UPDATE opportunity_applications SET status = 'accepted', decided_at = now(), decided_by_user_id = ${actor.userId}, decision_note = ${body.note || null} WHERE id = ${a.row.id}`, c);
    await notify(c, [a.row.student.id], "application", `/applications/${a.row.id}`, { title: a.row.opportunity.title, status: "accepted" });
    await notifyPlacement(c, p.id, ["uniCoords"], "approval");
    return p.id as string;
  });
  await syncTrainingGroup(id);
  return { ok: true, id };
});

export default r;
