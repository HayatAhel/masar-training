import { Router } from "express";
import { api, type DocumentDetail } from "@workspace/contracts";
import { all, one, sql, tx } from "../lib/db";
import { signed, fail, notFound, forbidden, conflict } from "../lib/http";
import type { Actor } from "../lib/auth";
import { documentRow, documentRows, documentVisible, notifyPlacement, syncLifecycle, visible, type Audience } from "../lib/placements";
import { send, store, withStored } from "../lib/storage";

const r = Router();

signed(r, api.documents.list, async ({ actor, query }) => {
  await syncLifecycle();
  const where = query.placementId && /^[0-9a-f-]{36}$/i.test(query.placementId) ? sql`ob.placement_id = ${query.placementId}` : sql`true`;
  return (await documentRows(actor, where)).map((x) => documentRow(actor, x));
});

async function load(actor: Actor, id: string) {
  const [row] = await documentRows(actor, sql`ob.id = ${id}`);
  return row ?? notFound();
}

signed(r, api.documents.get, async ({ actor, params }) => {
  const row = await load(actor, params.id!);
  const versions = await all(sql`SELECT v.id, v.version_number AS version, v.is_current AS current, v.original_filename AS name, v.file_size_bytes AS size,
      v.content_type, v.uploaded_at, u.display_name AS by,
      COALESCE((SELECT json_agg(json_build_object('reviewer', x.display_name, 'as', d.reviewer_type, 'decision', d.decision, 'comments', d.comments, 'at', d.reviewed_at) ORDER BY d.reviewed_at)
        FROM document_reviews d JOIN users x ON x.id = d.reviewer_user_id WHERE d.submission_version_id = v.id), '[]') AS reviews
    FROM submission_versions v JOIN document_submissions s ON s.id = v.submission_id JOIN users u ON u.id = v.uploaded_by_user_id
    WHERE s.obligation_id = ${row.id} ORDER BY v.version_number DESC`);
  const detail: DocumentDetail = {
    ...documentRow(actor, row), instructions: row.instructions, submitter: row.submitter, reviewers: row.reviewers, templateId: row.template_id,
    versions: versions.map((v) => ({
      id: v.id, version: v.version, current: v.current, uploadedBy: v.by, downloadable: v.current, reviews: v.reviews,
      file: { id: v.id, name: v.name, size: v.size, contentType: v.content_type, uploadedAt: v.uploaded_at.toISOString() },
    })),
  };
  return detail;
});

const REVIEWER_AUDIENCE: Record<string, Audience> = { university_supervisor: "uniSup", company_supervisor: "coSup", university_coordinator: "uniCoords", company_coordinator: "coCoords" };

signed(r, api.documents.submit, async ({ actor, params, files }) => {
  await syncLifecycle();
  const row = await load(actor, params.id!);
  const view = documentRow(actor, row);
  if (!view.canSubmit) conflict("not_allowed");
  const f = await store(files.find((x) => x.fieldname === "file"));
  await withStored(f, () => tx(async (c) => {
    const locked = await one(sql`SELECT status::text AS status FROM document_obligations WHERE id = ${row.id} FOR UPDATE`, c);
    if (!["not_submitted", "revision_requested", "rejected"].includes(locked.status)) conflict("not_allowed");
    const s = (await one(sql`SELECT id FROM document_submissions WHERE obligation_id = ${row.id}`, c))
      ?? (await one(sql`INSERT INTO document_submissions(obligation_id, submitted_by_user_id) VALUES (${row.id}, ${actor.userId}) RETURNING id`, c))!;
    await all(sql`INSERT INTO submission_versions(submission_id, version_number, object_key, original_filename, content_type, file_size_bytes, uploaded_by_user_id)
      VALUES (${s.id}, (SELECT COALESCE(max(version_number), 0) + 1 FROM submission_versions WHERE submission_id = ${s.id}), ${f.key}, ${f.name}, ${f.type}, ${f.size}, ${actor.userId})`, c);
    for (const reviewer of row.reviewers as string[]) {
      await notifyPlacement(c, row.placement_id, [REVIEWER_AUDIENCE[reviewer]!], "document_submitted", { title: row.title }, `/documents/${row.id}`);
    }
  }));
});

signed(r, api.documents.review, async ({ actor, params, body }) => {
  const row = await load(actor, params.id!);
  const view = documentRow(actor, row);
  if (!view.canReview) forbidden();
  if (row.version_id !== body.versionId) conflict("newer_version");
  if (body.decision === "revision_requested" && !body.comments?.trim()) fail(400, "reason_required");
  await tx(async (c) => {
    await all(sql`INSERT INTO document_reviews(submission_version_id, reviewer_user_id, reviewer_type, decision, comments)
      VALUES (${body.versionId}, ${actor.userId}, ${actor.role}::reviewer_type, ${body.decision}::review_decision, ${body.comments || null})`, c);
    const to: Audience = row.submitter === "student" ? "student" : REVIEWER_AUDIENCE[row.submitter]!;
    await notifyPlacement(c, row.placement_id, [to], "document_review", { title: row.title, decision: body.decision });
  });
  await syncLifecycle();
});

// ── private downloads: permission is checked on every request ──────────────
signed(r, { method: "GET", path: "/files/submission/:id", body: null, multipart: false }, async ({ actor, params, res }) => {
  const f = await one(sql`SELECT v.object_key, v.original_filename, v.content_type, s.obligation_id FROM submission_versions v
    JOIN document_submissions s ON s.id = v.submission_id WHERE v.id = ${params.id} AND v.is_current`);
  if (!f) notFound();
  await load(actor, f.obligation_id);
  await send(res, f.object_key, f.original_filename, f.content_type);
});

signed(r, { method: "GET", path: "/files/template/:id", body: null, multipart: false }, async ({ actor, params, res }) => {
  const f = await one(sql`SELECT object_key, original_filename, content_type, university_id FROM requirement_templates WHERE id = ${params.id}`);
  if (!f) notFound();
  const staff = actor.role.startsWith("university") && actor.orgId === f.university_id;
  const used = staff || (actor.role !== "platform_administrator" && await one(sql`SELECT 1 FROM document_obligations ob
    JOIN training_requirements tr ON tr.id = ob.training_requirement_id AND tr.template_id = ${params.id}
    JOIN training_placements p ON p.id = ob.placement_id JOIN student_profiles sp ON sp.id = p.student_profile_id
    WHERE ${visible(actor)} AND ${documentVisible(actor)} LIMIT 1`));
  if (!used) forbidden();
  await send(res, f.object_key, f.original_filename, f.content_type);
});

signed(r, { method: "GET", path: "/files/message/:id", body: null, multipart: false }, async ({ actor, params, res }) => {
  const f = await one(sql`SELECT a.object_key, a.original_filename, a.content_type FROM message_attachments a JOIN messages m ON m.id = a.message_id
    JOIN conversation_members cm ON cm.conversation_id = m.conversation_id AND cm.user_id = ${actor.userId} AND cm.active_until IS NULL
    WHERE a.id = ${params.id} AND (cm.can_read_history OR m.created_at >= cm.active_from)`);
  if (!f) notFound();
  await send(res, f.object_key, f.original_filename, f.content_type);
});

signed(r, { method: "GET", path: "/files/ticket/:id", body: null, multipart: false }, async ({ actor, params, res }) => {
  const f = await one(sql`SELECT a.object_key, a.original_filename, a.content_type, t.requester_user_id, m.is_internal FROM support_ticket_attachments a
    JOIN support_tickets t ON t.id = a.ticket_id LEFT JOIN support_ticket_messages m ON m.id = a.message_id WHERE a.id = ${params.id}`);
  const admin = actor.role === "platform_administrator";
  if (!f || (!admin && (f.requester_user_id !== actor.userId || f.is_internal))) notFound();
  await send(res, f.object_key, f.original_filename, f.content_type);
});

signed(r, { method: "GET", path: "/files/application/:id", body: null, multipart: false }, async ({ actor, params, res }) => {
  const f = await one(sql`SELECT d.object_key, d.original_filename, d.content_type, o.company_id, sp.user_id FROM application_documents d
    JOIN opportunity_applications a ON a.id = d.application_id JOIN opportunities o ON o.id = a.opportunity_id
    JOIN student_profiles sp ON sp.id = a.student_profile_id WHERE d.id = ${params.id}`);
  const ok = f && ((actor.role === "student" && f.user_id === actor.userId) || (actor.role === "company_coordinator" && f.company_id === actor.orgId));
  if (!ok) notFound();
  await send(res, f.object_key, f.original_filename, f.content_type);
});

export default r;
