import { Router } from "express";
import { api, type AnnouncementDetail, type AnnouncementOptions, type ConversationRow, type FileRef, type TicketRow } from "@workspace/contracts";
import { all, one, sql, tx, type Conn, type SQL } from "../lib/db";
import { signed, fail, notFound, forbidden, conflict } from "../lib/http";
import { rateLimit, requireRole, type Actor } from "../lib/auth";
import { audit, notify } from "../lib/events";
import { TERMINAL } from "../lib/placements";
import { store } from "../lib/storage";

const r = Router();

// ── messages ───────────────────────────────────────────────────────────────
/** People the signed-in person has a working relationship with. */
async function contacts(a: Actor) {
  if (a.role === "platform_administrator") return [];
  const staffOf = (org: SQL, roles: SQL = sql`true`) => sql`SELECT m.user_id AS uid, o.name AS detail FROM organization_members m JOIN organizations o ON o.id = m.organization_id
    JOIN role_assignments ra ON ra.membership_id = m.id AND ra.revoked_at IS NULL WHERE m.status = 'active' AND m.organization_id IN (${org}) AND ${roles}`;
  const coord = sql`ra.role IN ('university_coordinator','company_coordinator')`;
  const mine = a.role === "student" ? sql`sp.user_id = ${a.userId}`
    : a.role.endsWith("coordinator") ? (a.role === "company_coordinator" ? sql`p.company_id = ${a.orgId}` : sql`sp.university_id = ${a.orgId}`)
    : sql`EXISTS (SELECT 1 FROM supervisor_assignments z WHERE z.placement_id = p.id AND z.membership_id = ${a.membershipId} AND z.ends_at IS NULL)`;
  const placements = sql`SELECT p.id, p.company_id, sp.university_id, sp.user_id FROM training_placements p JOIN student_profiles sp ON sp.id = p.student_profile_id
    WHERE (${mine}) AND p.status::text <> ALL(${sql.param(["rejected", "cancelled", "withdrawn"])}::text[])`;
  const parts: SQL[] = [
    sql`SELECT om.user_id, o.name FROM supervisor_assignments s JOIN organization_members om ON om.id = s.membership_id JOIN organizations o ON o.id = om.organization_id
      WHERE s.ends_at IS NULL AND s.placement_id IN (SELECT id FROM (${placements}) q)`,
  ];
  if (a.role === "student") {
    parts.push(staffOf(sql`SELECT university_id FROM student_profiles WHERE user_id = ${a.userId}`, coord));
    parts.push(staffOf(sql`SELECT company_id FROM (${placements}) q`, coord));
  } else {
    parts.push(staffOf(sql`${a.orgId}::uuid`));
    parts.push(sql`SELECT q.user_id, o.name FROM (${placements}) q JOIN organizations o ON o.id = q.university_id`);
    if (a.role === "company_coordinator") parts.push(staffOf(sql`SELECT university_id FROM (${placements}) q`, coord));
    if (a.role === "university_coordinator") parts.push(staffOf(sql`SELECT company_id FROM (${placements}) q`, coord));
  }
  return all(sql`SELECT u.id AS "userId", u.display_name AS name, min(x.detail) AS detail FROM (${sql.join(parts.map((p) => sql`(${p})`), sql` UNION `)}) AS x(uid, detail)
    JOIN users u ON u.id = x.uid WHERE u.id <> ${a.userId} AND u.status = 'active' GROUP BY u.id, u.display_name ORDER BY u.display_name`);
}
signed(r, api.messages.contacts, async ({ actor }) => contacts(actor));

async function conversationRows(a: Actor, where: SQL = sql`true`): Promise<ConversationRow[]> {
  const rows = await all(sql`SELECT c.id, c.conversation_type AS type, p.archived_at IS NOT NULL OR COALESCE(p.status::text = ANY(${sql.param(TERMINAL)}::text[]), false) AS "readOnly",
      CASE WHEN c.conversation_type = 'training_group'
        THEN (SELECT su.display_name || ' · ' || o.name FROM student_profiles sp JOIN users su ON su.id = sp.user_id JOIN organizations o ON o.id = p.company_id WHERE sp.id = p.student_profile_id)
        ELSE (SELECT string_agg(u.display_name, ', ') FROM conversation_members x JOIN users u ON u.id = x.user_id WHERE x.conversation_id = c.id AND x.user_id <> ${a.userId}) END AS title,
      lm.body AS last, lm.created_at AS "lastAt",
      (SELECT count(*) FROM messages m WHERE m.conversation_id = c.id AND m.sender_user_id <> ${a.userId} AND m.created_at > COALESCE(cm.last_read_at, '-infinity')) AS unread
    FROM conversations c JOIN conversation_members cm ON cm.conversation_id = c.id AND cm.user_id = ${a.userId} AND cm.active_until IS NULL
    LEFT JOIN training_placements p ON p.id = c.placement_id
    LEFT JOIN LATERAL (SELECT body, created_at FROM messages WHERE conversation_id = c.id ORDER BY created_at DESC LIMIT 1) lm ON true
    WHERE ${where} ORDER BY COALESCE(lm.created_at, c.created_at) DESC`);
  return rows.map((x) => ({ ...x, title: x.title ?? "—", lastAt: x.lastAt?.toISOString() ?? null }));
}
signed(r, api.messages.list, async ({ actor }) => conversationRows(actor));

signed(r, api.messages.get, async ({ actor, params }) => {
  const [conv] = await conversationRows(actor, sql`c.id = ${params.id}`);
  if (!conv) return notFound();
  const members = await all(sql`SELECT u.display_name AS n FROM conversation_members m JOIN users u ON u.id = m.user_id WHERE m.conversation_id = ${conv.id} AND m.active_until IS NULL ORDER BY 1`);
  const messages = await all(sql`SELECT m.id, m.sender_user_id = ${actor.userId} AS mine, u.display_name AS sender, m.body, m.created_at AS at,
      COALESCE((SELECT json_agg(json_build_object('id', a.id, 'name', a.original_filename, 'size', a.file_size_bytes, 'contentType', a.content_type, 'uploadedAt', a.created_at)) FROM message_attachments a WHERE a.message_id = m.id), '[]') AS attachments
    FROM messages m JOIN users u ON u.id = m.sender_user_id
    JOIN conversation_members cm ON cm.conversation_id = m.conversation_id AND cm.user_id = ${actor.userId} AND cm.active_until IS NULL
    WHERE m.conversation_id = ${conv.id} AND (cm.can_read_history OR m.created_at >= cm.active_from) ORDER BY m.created_at DESC LIMIT 200`);
  await all(sql`UPDATE conversation_members SET last_read_at = now() WHERE conversation_id = ${conv.id} AND user_id = ${actor.userId} AND active_until IS NULL`);
  return { ...conv, unread: 0, members: members.map((m) => m.n), messages: messages.reverse() };
});

signed(r, api.messages.start, async ({ actor, body }) => {
  if (!(await contacts(actor)).some((c) => c.userId === body.userId)) forbidden();
  const id = await tx(async (c) => {
    // Serialises concurrent "new conversation" requests between the same two people.
    await all(sql`SELECT pg_advisory_xact_lock(hashtext(${[actor.userId, body.userId].sort().join(":")}))`, c);
    const found = await one(sql`SELECT c.id FROM conversations c WHERE c.conversation_type = 'private'
      AND (SELECT array_agg(user_id ORDER BY user_id) FROM conversation_members m WHERE m.conversation_id = c.id AND m.active_until IS NULL)
        = (SELECT array_agg(x ORDER BY x) FROM unnest(${sql.param([actor.userId, body.userId])}::uuid[]) x)`, c);
    if (found) return found.id as string;
    const conv = await one(sql`INSERT INTO conversations(conversation_type, created_by_user_id) VALUES ('private', ${actor.userId}) RETURNING id`, c);
    for (const u of [actor.userId, body.userId]) await all(sql`INSERT INTO conversation_members(conversation_id, user_id, added_by_user_id) VALUES (${conv.id}, ${u}, ${actor.userId})`, c);
    return conv.id as string;
  });
  return { ok: true, id };
});

signed(r, api.messages.send, async ({ actor, params, body, files }) => {
  await rateLimit(`message:${actor.userId}`, 60, 5);
  const [conv] = await conversationRows(actor, sql`c.id = ${params.id}`);
  if (!conv) return notFound();
  if (conv.readOnly) conflict("read_only");
  const uploads = files.filter((f) => f.fieldname === "files");
  if (uploads.length > 5) fail(400, "too_many_files");
  if (!body.body?.trim() && !uploads.length) fail(400, "invalid_input");
  const stored: Awaited<ReturnType<typeof store>>[] = [];
  for (const f of uploads) stored.push(await store(f));
  await tx(async (c) => {
    const m = await one(sql`INSERT INTO messages(conversation_id, sender_user_id, body) VALUES (${conv.id}, ${actor.userId}, ${body.body?.trim() || null}) RETURNING id`, c);
    for (const f of stored) await all(sql`INSERT INTO message_attachments(message_id, object_key, original_filename, content_type, file_size_bytes, uploaded_by_user_id)
      VALUES (${m.id}, ${f.key}, ${f.name}, ${f.type}, ${f.size}, ${actor.userId})`, c);
    const others = await all(sql`SELECT user_id FROM conversation_members WHERE conversation_id = ${conv.id} AND active_until IS NULL AND user_id <> ${actor.userId}`, c);
    await notify(c, others.map((o) => o.user_id), "message", `/messages/${conv.id}`, { sender: actor.name });
  });
});

// ── notifications ──────────────────────────────────────────────────────────
signed(r, api.notifications.list, async ({ actor }) => {
  const rows = await all(sql`SELECT id, event_type, body, created_at, read_at FROM notifications WHERE recipient_user_id = ${actor.userId} ORDER BY created_at DESC LIMIT 100`);
  return rows.map((n) => {
    const data = JSON.parse(n.body ?? "{}");
    return { id: n.id, type: n.event_type, params: data.params ?? {}, link: data.link ?? null, at: n.created_at.toISOString(), read: !!n.read_at };
  });
});
signed(r, api.notifications.read, async ({ actor, params }) => { await all(sql`UPDATE notifications SET read_at = COALESCE(read_at, now()) WHERE id = ${params.id} AND recipient_user_id = ${actor.userId}`); });
signed(r, api.notifications.readAll, async ({ actor }) => { await all(sql`UPDATE notifications SET read_at = now() WHERE recipient_user_id = ${actor.userId} AND read_at IS NULL`); });

// ── support ────────────────────────────────────────────────────────────────
const isAdmin = (a: Actor) => a.role === "platform_administrator";
async function ticketRows(a: Actor, where: SQL = sql`true`) {
  const rows = await all(sql`SELECT t.*, u.display_name AS requester FROM support_tickets t JOIN users u ON u.id = t.requester_user_id
    WHERE ${isAdmin(a) ? sql`true` : sql`t.requester_user_id = ${a.userId}`} AND ${where} ORDER BY t.updated_at DESC`);
  return rows.map((t) => ({
    raw: t,
    row: { id: t.id, subject: t.subject, category: t.category, status: t.status, requester: t.requester, createdAt: t.created_at.toISOString(), updatedAt: t.updated_at.toISOString(), mine: t.requester_user_id === a.userId } as TicketRow,
  }));
}
signed(r, api.support.list, async ({ actor }) => (await ticketRows(actor)).map((t) => t.row));

signed(r, api.support.get, async ({ actor, params }) => {
  const [t] = await ticketRows(actor, sql`t.id = ${params.id}`);
  if (!t) return notFound();
  const messages = await all(sql`SELECT m.id, u.display_name AS author, m.author_user_id = ${actor.userId} AS mine, m.body, m.is_internal AS internal, m.created_at AS at
    FROM support_ticket_messages m JOIN users u ON u.id = m.author_user_id WHERE m.ticket_id = ${t.row.id} ${isAdmin(actor) ? sql`` : sql`AND NOT m.is_internal`} ORDER BY m.created_at`);
  const files = await all(sql`SELECT id, message_id, original_filename AS name, file_size_bytes AS size, content_type AS "contentType", created_at AS "uploadedAt" FROM support_ticket_attachments WHERE ticket_id = ${t.row.id}`);
  const ref = (messageId: string | null): FileRef[] => files.filter((f) => f.message_id === messageId).map(({ message_id: _, ...f }) => f as FileRef);
  const x = t.raw;
  return {
    ...t.row, description: x.description,
    company: x.category === "missing_company" ? { name: x.suggested_company_name, contactPerson: x.contact_person, email: x.contact_email, phone: x.contact_phone, website: x.contact_website } : null,
    attachments: ref(null), outreachRecordedAt: x.outreach_recorded_at?.toISOString() ?? null, outreachNotes: isAdmin(actor) ? x.outreach_notes : null,
    messages: messages.map((m) => ({ ...m, attachments: ref(m.id) })),
  };
});

async function storeAll(files: Express.Multer.File[]) {
  const uploads = files.filter((f) => f.fieldname === "files");
  if (uploads.length > 5) fail(400, "too_many_files");
  const out: Awaited<ReturnType<typeof store>>[] = [];
  for (const f of uploads) out.push(await store(f));
  return out;
}
async function attach(c: Conn, ticketId: string, messageId: string | null, stored: Awaited<ReturnType<typeof storeAll>>, userId: string) {
  for (const f of stored) await all(sql`INSERT INTO support_ticket_attachments(ticket_id, message_id, object_key, original_filename, content_type, file_size_bytes, uploaded_by_user_id)
    VALUES (${ticketId}, ${messageId}, ${f.key}, ${f.name}, ${f.type}, ${f.size}, ${userId})`, c);
}
const admins = async (c: Conn) => (await all(sql`SELECT user_id FROM platform_role_assignments WHERE revoked_at IS NULL`, c)).map((a) => a.user_id);

signed(r, api.support.create, async ({ actor, body, files }) => {
  await rateLimit(`ticket:${actor.userId}`, 10, 60);
  const stored = await storeAll(files);
  const id = await tx(async (c) => {
    const t = await one(sql`INSERT INTO support_tickets(requester_user_id, category, subject, description, suggested_company_name, contact_person, contact_email, contact_phone, contact_website)
      VALUES (${actor.userId}, ${body.category}, ${body.subject}, ${body.description}, ${body.companyName || null}, ${body.contactPerson || null}, ${body.contactEmail || null}, ${body.contactPhone || null}, ${body.contactWebsite || null}) RETURNING id`, c);
    await attach(c, t.id, null, stored, actor.userId);
    await notify(c, await admins(c), "ticket", `/support/${t.id}`, { subject: body.subject });
    return t.id as string;
  });
  return { ok: true, id };
});

signed(r, api.support.reply, async ({ actor, params, body, files }) => {
  await rateLimit(`reply:${actor.userId}`, 30, 10);
  const [t] = await ticketRows(actor, sql`t.id = ${params.id}`);
  if (!t) return notFound();
  if (t.row.status === "closed") conflict("read_only");
  const internal = isAdmin(actor) && !!body.internal;
  const stored = await storeAll(files);
  await tx(async (c) => {
    const m = await one(sql`INSERT INTO support_ticket_messages(ticket_id, author_user_id, body, is_internal) VALUES (${t.row.id}, ${actor.userId}, ${body.body}, ${internal}) RETURNING id`, c);
    await attach(c, t.row.id, m.id, stored, actor.userId);
    await all(sql`UPDATE support_tickets SET updated_at = now() WHERE id = ${t.row.id}`, c);
    if (!internal) await notify(c, isAdmin(actor) ? [t.raw.requester_user_id] : await admins(c), "ticket", `/support/${t.row.id}`, { subject: t.row.subject });
  });
});
signed(r, api.support.setStatus, async ({ actor, params, body }) => {
  requireRole(actor, "platform_administrator");
  const t = await one(sql`UPDATE support_tickets SET status = ${body.status}::ticket_status, resolved_at = ${body.status === "resolved" ? new Date() : null}, assigned_support_user_id = ${actor.userId}
    WHERE id = ${params.id} RETURNING requester_user_id, subject`);
  if (!t) notFound();
  await notify(undefined, [t.requester_user_id], "ticket", `/support/${params.id}`, { subject: t.subject });
  await audit(undefined, actor.userId, `ticket.${body.status}`, "ticket", params.id!);
});
signed(r, api.support.outreach, async ({ actor, params, body }) => {
  requireRole(actor, "platform_administrator");
  const t = await one(sql`UPDATE support_tickets SET outreach_recorded_at = now(), outreach_recorded_by_user_id = ${actor.userId}, outreach_notes = ${body.notes}
    WHERE id = ${params.id} AND category = 'missing_company' RETURNING requester_user_id, subject`);
  if (!t) notFound();
  await notify(undefined, [t.requester_user_id], "ticket", `/support/${params.id}`, { subject: t.subject });
  await audit(undefined, actor.userId, "ticket.outreach", "ticket", params.id!);
});

// ── announcements ──────────────────────────────────────────────────────────
const canAuthor = (a: Actor) => a.role.startsWith("university") || a.role.startsWith("company");
/** Coordinators manage their organization's announcements; supervisors manage their own. */
const authoredWhere = (a: Actor) => (a.role.endsWith("coordinator") ? sql`n.organization_id = ${a.orgId}` : sql`n.organization_id = ${a.orgId} AND n.created_by_user_id = ${a.userId}`);
async function announcementRows(a: Actor, where: SQL) {
  const rows = await all(sql`SELECT n.id, n.title, n.body, n.status, n.published_at, n.created_by_user_id, n.opportunity_id, n.good_to_have, u.display_name AS author,
      o.id AS oid, o.name AS oname, o.name_ar, rc.read_at,
      (SELECT count(*) FROM announcement_recipients x WHERE x.announcement_id = n.id) AS recipients,
      (SELECT count(*) FROM announcement_recipients x WHERE x.announcement_id = n.id AND x.read_at IS NOT NULL) AS read_count
    FROM announcements n JOIN users u ON u.id = n.created_by_user_id JOIN organizations o ON o.id = n.organization_id
    LEFT JOIN announcement_recipients rc ON rc.announcement_id = n.id AND rc.user_id = ${a.userId}
    WHERE ${where} ORDER BY COALESCE(n.published_at, n.created_at) DESC`);
  return rows.map((x) => {
    const own = canAuthor(a) && x.oid === a.orgId && (a.role.endsWith("coordinator") || x.created_by_user_id === a.userId);
    return {
      raw: x, own,
      row: { id: x.id, title: x.title, body: x.body, from: { id: x.oid, name: x.oname, nameAr: x.name_ar }, author: x.author, status: x.status,
        publishedAt: x.published_at?.toISOString() ?? null, read: !!x.read_at, recipients: own ? x.recipients : 0, readCount: own ? x.read_count : 0 },
    };
  });
}
signed(r, api.announcements.inbox, async ({ actor }) => (await announcementRows(actor, sql`n.status = 'published' AND rc.user_id IS NOT NULL`)).map((x) => x.row));
signed(r, api.announcements.authored, async ({ actor }) => (canAuthor(actor) ? (await announcementRows(actor, authoredWhere(actor))).map((x) => x.row) : []));
signed(r, api.announcements.options, async ({ actor }) => {
  if (!canAuthor(actor)) forbidden();
  const company = actor.role.startsWith("company");
  const opportunities = company ? await all(sql`SELECT id, title FROM opportunities WHERE company_id = ${actor.orgId} AND status IN ('published','paused','draft') ORDER BY created_at DESC`) : [];
  const majors = await all(company
    ? sql`SELECT DISTINCT name FROM majors WHERE status = 'active' ORDER BY name`
    : sql`SELECT name FROM majors WHERE university_id = ${actor.orgId} AND status = 'active' ORDER BY name`);
  const audience: AnnouncementOptions["audience"] = actor.role === "university_supervisor" ? "my_students" : actor.role === "company_supervisor" ? "my_trainees" : company ? "company_students" : "organization";
  return { audience, opportunities, majors: majors.map((m) => m.name) };
});
signed(r, api.announcements.get, async ({ actor, params }) => {
  const [n] = await announcementRows(actor, sql`n.id = ${params.id}`);
  if (!n || (!n.own && !(n.raw.status === "published" && (await one(sql`SELECT 1 FROM announcement_recipients WHERE announcement_id = ${n.row.id} AND user_id = ${actor.userId}`))))) return notFound();
  await all(sql`UPDATE announcement_recipients SET read_at = COALESCE(read_at, now()) WHERE announcement_id = ${n.row.id} AND user_id = ${actor.userId}`);
  const opportunity = n.raw.opportunity_id ? await one(sql`SELECT id, title FROM opportunities WHERE id = ${n.raw.opportunity_id}`) : null;
  const majors = await all(sql`SELECT major_name FROM announcement_target_majors WHERE announcement_id = ${n.row.id}`);
  const readers = n.own ? await all(sql`SELECT u.display_name AS name, x.read_at AS "readAt" FROM announcement_recipients x JOIN users u ON u.id = x.user_id WHERE x.announcement_id = ${n.row.id} ORDER BY x.read_at NULLS LAST, 1`) : [];
  const detail: AnnouncementDetail = { ...n.row, opportunity: opportunity ?? null, majors: majors.map((m) => m.major_name), goodToHave: n.raw.good_to_have, mine: n.own, readers };
  return detail;
});

type Input = { title: string; body: string; publish: boolean; opportunityId?: string | null; majors?: string[]; goodToHave?: string };
async function recipients(a: Actor, input: Input, c: Conn): Promise<string[]> {
  const majors = (input.majors ?? []).map((m) => m.trim().toLowerCase()).filter(Boolean);
  const inMajors = sql`(lower(m.name) = ANY(${sql.param(majors)}::text[]) OR lower(m.name_ar) = ANY(${sql.param(majors)}::text[]))`;
  const students = sql`SELECT sp.user_id AS id FROM student_profiles sp JOIN majors m ON m.id = sp.major_id`;
  const staff = sql`SELECT user_id AS id FROM organization_members WHERE organization_id = ${a.orgId} AND status = 'active'`;
  let query: SQL;
  if (a.role.endsWith("supervisor")) {
    query = sql`SELECT sp.user_id AS id FROM supervisor_assignments s JOIN training_placements p ON p.id = s.placement_id JOIN student_profiles sp ON sp.id = p.student_profile_id
      WHERE s.membership_id = ${a.membershipId} AND s.ends_at IS NULL AND p.status::text <> ALL(${sql.param(TERMINAL)}::text[])`;
  } else if (a.role === "university_coordinator") {
    query = majors.length ? sql`${students} WHERE sp.university_id = ${a.orgId} AND ${inMajors}` : sql`${staff} UNION SELECT user_id FROM student_profiles WHERE university_id = ${a.orgId}`;
  } else {
    const parts: SQL[] = [];
    if (majors.length) parts.push(sql`${students} WHERE ${inMajors}`);
    if (input.opportunityId) parts.push(sql`SELECT sp.user_id FROM opportunity_applications x JOIN student_profiles sp ON sp.id = x.student_profile_id WHERE x.opportunity_id = ${input.opportunityId}`);
    query = parts.length ? sql.join(parts, sql` UNION `) : sql`${staff} UNION SELECT sp.user_id FROM training_placements p JOIN student_profiles sp ON sp.id = p.student_profile_id
      WHERE p.company_id = ${a.orgId} AND p.status::text <> ALL(${sql.param(TERMINAL)}::text[])`;
  }
  const rows = await all(sql`SELECT DISTINCT q.id FROM (${query}) AS q(id) JOIN users u ON u.id = q.id WHERE u.status = 'active' AND q.id <> ${a.userId}`, c);
  return rows.map((x) => x.id);
}
async function save(actor: Actor, id: string | null, input: Input) {
  if (!canAuthor(actor)) forbidden();
  if (input.opportunityId && !(await one(sql`SELECT 1 FROM opportunities WHERE id = ${input.opportunityId} AND company_id = ${actor.orgId}`))) forbidden();
  return tx(async (c) => {
    const row = id
      ? await one(sql`UPDATE announcements n SET title = ${input.title}, body = ${input.body}, opportunity_id = ${input.opportunityId ?? null}, good_to_have = ${input.goodToHave || null}
          WHERE n.id = ${id} AND n.status = 'draft' AND ${authoredWhere(actor)} RETURNING id`, c)
      : await one(sql`INSERT INTO announcements(organization_id, created_by_user_id, title, body, opportunity_id, good_to_have)
          VALUES (${actor.orgId}, ${actor.userId}, ${input.title}, ${input.body}, ${input.opportunityId ?? null}, ${input.goodToHave || null}) RETURNING id`, c);
    if (!row) conflict("not_allowed");
    await all(sql`DELETE FROM announcement_target_majors WHERE announcement_id = ${row!.id}`, c);
    for (const m of new Set(input.majors ?? [])) await all(sql`INSERT INTO announcement_target_majors(announcement_id, major_name) VALUES (${row!.id}, ${m})`, c);
    if (input.publish) {
      const to = await recipients(actor, input, c);
      await all(sql`UPDATE announcements SET status = 'published', published_at = now() WHERE id = ${row!.id}`, c);
      for (const u of to) await all(sql`INSERT INTO announcement_recipients(announcement_id, user_id, delivered_at) VALUES (${row!.id}, ${u}, now()) ON CONFLICT DO NOTHING`, c);
      await notify(c, to, "announcement", `/announcements/${row!.id}`, { title: input.title });
    }
    return row!.id as string;
  });
}
signed(r, api.announcements.create, async ({ actor, body }) => ({ ok: true, id: await save(actor, null, body) }));
signed(r, api.announcements.update, async ({ actor, params, body }) => ({ ok: true, id: await save(actor, params.id!, body) }));
signed(r, api.announcements.archive, async ({ actor, params }) => {
  if (!canAuthor(actor)) forbidden();
  const row = await one(sql`UPDATE announcements n SET status = 'archived' WHERE n.id = ${params.id} AND ${authoredWhere(actor)} RETURNING id`);
  if (!row) notFound();
});

export default r;
