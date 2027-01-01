import { randomUUID } from "node:crypto";
import { all, sql, type Conn } from "./db";

/** In-app notification. `link` is an app path; access is re-checked when it is opened. */
export async function notify(c: Conn | undefined, userIds: (string | null | undefined)[], type: string, link: string, params: Record<string, string> = {}, dedupe?: string) {
  for (const uid of new Set(userIds.filter(Boolean) as string[])) {
    await all(sql`INSERT INTO notifications(recipient_user_id, event_type, title, body, dedupe_key)
      VALUES (${uid}, ${type}, ${type}, ${JSON.stringify({ link, params })}, ${dedupe ?? randomUUID()})
      ON CONFLICT (recipient_user_id, dedupe_key) DO NOTHING`, c);
  }
}
export async function audit(c: Conn | undefined, actor: string | null, action: string, targetType: string, targetId: string | null, orgId: string | null = null, reason: string | null = null) {
  await all(sql`INSERT INTO audit_logs(actor_user_id, action, target_type, target_id, organization_id, reason) VALUES (${actor}, ${action}, ${targetType}, ${targetId}, ${orgId}, ${reason})`, c);
}
/** User ids of the active coordinators of an organization. */
export async function coordinators(orgId: string, c?: Conn): Promise<string[]> {
  const rows = await all<{ user_id: string }>(sql`SELECT DISTINCT m.user_id FROM organization_members m JOIN role_assignments r ON r.membership_id = m.id
    WHERE m.organization_id = ${orgId} AND m.status = 'active' AND r.revoked_at IS NULL AND r.role IN ('university_coordinator','company_coordinator')`, c);
  return rows.map((r) => r.user_id);
}
