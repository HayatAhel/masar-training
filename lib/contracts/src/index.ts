/**
 * Masar API contracts: the single definition shared by the Express server and the web app.
 * Paths are relative to /api. Every signed-in request sends the header `x-masar-context`
 * with one of the `Context.key` values returned by `auth.me`.
 */
import { z } from "zod";

// ── primitives ──────────────────────────────────────────────────────────────
const id = z.string().uuid();
const text = (max = 200) => z.string().trim().min(1).max(max);
const optText = (max = 200) => z.string().trim().max(max).optional();
const email = z.string().trim().email().max(254);
export const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const password = z.string().min(15).max(128);
const reason = text(1000);
const lang = z.enum(["en", "ar"]);
const orgRole = z.enum(["university_coordinator", "university_supervisor", "company_coordinator", "company_supervisor"]);
export type OrgRole = z.infer<typeof orgRole>;
export type Role = OrgRole | "student" | "platform_administrator";

export type ID = string;
export type DateStr = string; // YYYY-MM-DD
export type Instant = string; // ISO timestamp

export interface Named { id: ID; name: string; nameAr: string | null }
export interface Person { id: ID; name: string; email: string }
export interface FileRef { id: ID; name: string; size: number; contentType: string; uploadedAt: Instant }
export interface Ok { ok: true; id?: ID }

export type PlacementStatus =
  | "pending_company_approval" | "pending_university_approval" | "approved_awaiting_start"
  | "in_progress" | "pending_final_requirements" | "ready_for_university_approval"
  | "completed" | "failed" | "rejected" | "cancelled" | "suspended" | "withdrawn" | "draft";

// ── session ─────────────────────────────────────────────────────────────────
export interface Context { key: string; role: Role; organization: Named | null; membershipId: ID | null }
export interface Me {
  user: Person & { language: "en" | "ar" };
  contexts: Context[];
  student: null | { profileId: ID; university: Named; major: Named; majorConfirmed: boolean; studentNumber: string | null };
  unreadNotifications: number;
  unreadMessages: number;
}

// ── organizations and people ────────────────────────────────────────────────
export interface UniversityOption extends Named { majors: Named[] }
export interface InvitationInfo {
  type: "student" | "organization_staff" | "organization_coordinator";
  email: string; name: string | null; organization: Named | null; role: OrgRole | null;
  majors: Named[]; majorId: ID | null; existingAccount: boolean; status: "open" | "expired" | "used" | "revoked";
}
export interface VerificationRow {
  id: ID; organization: Named & { type: "university" | "company" };
  status: "submitted" | "under_review" | "more_information_required" | "approved" | "rejected" | "withdrawn";
  submittedAt: Instant; representativeName: string; emailConfirmed: boolean;
}
export interface VerificationDetail extends VerificationRow {
  website: string | null; officialEmail: string | null; registrationRef: string | null; city: string | null;
  representativePosition: string; contactEmail: string;
  decisions: { decision: string; notes: string | null; by: string; at: Instant }[];
}
export interface OrganizationRow extends Named {
  type: "university" | "company"; status: "active" | "suspended" | "inactive"; verification: string; city: string | null; members: number;
}
export interface OrganizationDetail extends OrganizationRow { website: string | null; officialEmail: string | null; registrationRef: string | null; staff: StaffRow[] }
export interface AccountRow extends Person { status: "active" | "suspended" | "inactive"; verified: boolean; roles: string[]; lastLoginAt: Instant | null; createdAt: Instant }
export interface ActivityRow { id: ID; action: string; actor: string | null; targetType: string; organization: string | null; reason: string | null; at: Instant }
export interface AdminOverview { pendingVerifications: number; organizations: number; accounts: number; openTickets: number; recent: ActivityRow[] }

export interface StaffRow {
  membershipId: ID | null; invitationId: ID | null; person: Person; roles: OrgRole[];
  status: "active" | "invited" | "revoked" | "suspended"; studentsNow: number;
}
export interface StudentRow extends Person {
  profileId: ID; major: Named; studentNumber: string | null; majorConfirmed: boolean;
  placement: null | { id: ID; status: PlacementStatus; company: Named };
}
export interface StudentDetail extends StudentRow { placements: PlacementSummary[] }
export interface RegistrationRow {
  id: ID; name: string; email: string; major: Named; status: "requested" | "email_verified" | "approved" | "rejected" | "cancelled"; createdAt: Instant;
}
export interface InvitationRow { id: ID; email: string; name: string | null; status: "waiting" | "accepted" | "expired" | "revoked"; majorToConfirm: boolean; profileId: ID | null; createdAt: Instant }

// ── academic configuration ──────────────────────────────────────────────────
export interface Major extends Named { code: string; active: boolean; inUse: boolean }
export interface Term { id: ID; code: string; name: string; startsOn: DateStr; endsOn: DateStr; active: boolean; inUse: boolean }
export type Recurrence = "once" | "daily" | "weekly" | "monthly";
export type ReviewerType = "university_supervisor" | "company_supervisor" | "university_coordinator" | "company_coordinator";
export type SubmitterType = "student" | ReviewerType;
export interface RequiredDocument {
  id: ID; title: string; instructions: string | null; mandatory: boolean; recurrence: Recurrence; interval: number;
  dueDate: DateStr | null; dueDayOfWeek: number | null; dueDayOfMonth: number | null;
  submitter: SubmitterType; reviewers: ReviewerType[]; templateId: ID | null; templateName: string | null;
}
export type ExtensionPolicy = "prohibited" | "within_term" | "beyond_term";
export interface RequirementVersion {
  id: ID; setId: ID; version: number; status: "draft" | "published" | "retired"; requiredHours: number; dailyMaxHours: number;
  extensionPolicy: ExtensionPolicy; publishedAt: Instant | null; major: Named; term: Term; documents: RequiredDocument[];
}
export interface RequirementSetRow {
  major: Named; term: { id: ID; name: string }; setId: ID | null;
  published: { id: ID; version: number; requiredHours: number; documents: number } | null;
  draft: { id: ID; version: number } | null;
  versions: { id: ID; version: number; status: string; publishedAt: Instant | null }[];
}
export interface Template { id: ID; title: string; file: FileRef; inUse: boolean }

// ── placements ──────────────────────────────────────────────────────────────
export interface HoursSummary { completed: number; required: number | null; remaining: number | null; dailyMax: number | null }
export interface PlacementSummary {
  id: ID; status: PlacementStatus; student: Person & { profileId: ID }; company: Named; university: Named; major: Named;
  term: string | null; plannedStart: DateStr | null; plannedEnd: DateStr | null; actualStart: DateStr | null;
  hours: HoursSummary; overdueDocuments: number; documentsToReview: number;
  companySupervisor: string | null; universitySupervisor: string | null;
  needsMyDecision: boolean; createdAt: Instant;
}
export interface StartCondition { key: "company" | "university" | "company_supervisor" | "university_supervisor" | "start_date"; done: boolean; detail: string | null }
export type PlacementAction =
  | "withdraw" | "resubmit" | "company_decide" | "university_decide" | "withdraw_approval"
  | "assign_company_supervisor" | "assign_university_supervisor" | "suspend" | "resume" | "cancel"
  | "complete" | "fail" | "recommend_failure" | "request_extension" | "confirm_extension" | "decide_extension" | "record_attendance";
export interface PlacementDetail extends PlacementSummary {
  note: string | null; conditions: StartCondition[]; actions: PlacementAction[];
  returnReason: string | null; closedReason: string | null;
  approvals: { side: "company" | "university"; decision: string; reason: string | null; by: string; at: Instant }[];
  events: { type: string; reason: string | null; by: string | null; at: Instant }[];
  suspensions: { side: "university" | "company"; reason: string; by: string; at: Instant; liftedAt: Instant | null }[];
  extension: null | { id: ID; newEndDate: DateStr; reason: string; status: "pending_company" | "pending_university" | "approved" | "rejected" };
  extensionPolicy: ExtensionPolicy | null;
  failureRecommendation: null | { reason: string; by: string; at: Instant };
  outcome: null | { result: "passed" | "failed"; reason: string | null; at: Instant };
  grade: null | { value: string; numeric: number | null; status: "draft" | "published" | "withheld" };
}
export interface SupervisorOption { membershipId: ID; name: string; studentsNow: number; current: boolean }

// ── attendance ──────────────────────────────────────────────────────────────
export type AttendanceStatus = "present" | "absent" | "excused_absence";
export interface AttendanceRecord {
  id: ID; date: DateStr; status: AttendanceStatus; hours: number; notes: string | null;
  corrections: { reason: string; oldStatus: AttendanceStatus; oldHours: number; newHours: number; by: string; at: Instant }[];
}
export interface AttendanceSheet { hours: HoursSummary; records: AttendanceRecord[]; canCorrect: boolean }
export interface TraineeDay {
  placementId: ID; student: Person; dailyMax: number; suspended: boolean; periodStart: DateStr; periodEnd: DateStr | null;
  records: { id: ID; date: DateStr; status: AttendanceStatus; hours: number }[];
}

// ── documents ───────────────────────────────────────────────────────────────
export type DocumentState = "not_submitted" | "under_review" | "resubmitted" | "revision_requested" | "approved" | "waived";
export interface DocumentRow {
  id: ID; placementId: ID; title: string; occurrence: number; dueDate: DateStr | null; mandatory: boolean;
  state: DocumentState; overdue: boolean; waitingFor: ReviewerType[]; student: Person;
  canSubmit: boolean; canReview: boolean;
}
export interface DocumentDetail extends DocumentRow {
  instructions: string | null; submitter: SubmitterType; reviewers: ReviewerType[]; templateId: ID | null;
  versions: {
    id: ID; version: number; current: boolean; file: FileRef; uploadedBy: string;
    /** Superseded files can never be downloaded. */
    downloadable: boolean;
    reviews: { reviewer: string; as: ReviewerType; decision: "approved" | "revision_requested" | "rejected"; comments: string | null; at: Instant }[];
  }[];
}

// ── messages and notifications ──────────────────────────────────────────────
export interface ConversationRow { id: ID; type: "private" | "training_group"; title: string; last: string | null; lastAt: Instant | null; unread: number; readOnly: boolean }
export interface Message { id: ID; mine: boolean; sender: string; body: string | null; at: Instant; attachments: FileRef[] }
export interface ConversationDetail extends ConversationRow { members: string[]; messages: Message[] }
export interface Contact { userId: ID; name: string; detail: string }
export interface Notification { id: ID; type: string; params: Record<string, string>; link: string | null; at: Instant; read: boolean }

// ── support ─────────────────────────────────────────────────────────────────
export type TicketCategory = "missing_company" | "missing_university" | "technical_issue" | "report_issue" | "other";
export type TicketStatus = "submitted" | "under_review" | "in_progress" | "resolved" | "closed";
export interface TicketRow { id: ID; subject: string; category: TicketCategory; status: TicketStatus; requester: string; createdAt: Instant; updatedAt: Instant; mine: boolean }
export interface TicketDetail extends TicketRow {
  description: string; company: null | { name: string | null; contactPerson: string | null; email: string | null; phone: string | null; website: string | null };
  attachments: FileRef[]; outreachRecordedAt: Instant | null; outreachNotes: string | null;
  messages: { id: ID; author: string; mine: boolean; body: string; internal: boolean; at: Instant; attachments: FileRef[] }[];
}

// ── companies, opportunities, applications, announcements ───────────────────
export interface CompanyCard extends Named { city: string | null; description: string | null; descriptionAr: string | null; acceptingInterns: boolean; openPlaces: number }
export interface CompanyProfile extends CompanyCard {
  website: string | null; trainingTopics: string | null; trainingTopicsAr: string | null;
  learningOutcomes: string | null; learningOutcomesAr: string | null; publicEmail: string | null; publicPhone: string | null;
  opportunities: OpportunityRow[];
}
export type FileFormat = "pdf" | "doc" | "docx" | "png" | "jpg";
export interface DocumentRequirement { id: ID; name: string; instructions: string | null; mandatory: boolean; formats: FileFormat[] }
export interface OpportunityRow {
  id: ID; title: string; company: Named; location: string | null; type: string | null; places: number | null;
  applyBy: Instant | null; status: "draft" | "published" | "paused" | "closed" | "archived"; applications: number;
}
export interface OpportunityDetail extends OpportunityRow { description: string; requirements: DocumentRequirement[]; myApplicationId: ID | null }
export type ApplicationStatus = "submitted" | "under_review" | "accepted" | "rejected" | "withdrawn" | "committed";
export interface ApplicationRow { id: ID; opportunity: { id: ID; title: string }; company: Named; student: Person; university: Named; major: Named; status: ApplicationStatus; submittedAt: Instant }
export interface ApplicationDetail extends ApplicationRow {
  coverNote: string | null; decisionNote: string | null; placementId: ID | null;
  documents: (FileRef & { requirement: string })[];
}
export interface AnnouncementRow { id: ID; title: string; body: string; from: Named; author: string; status: "draft" | "published" | "archived"; publishedAt: Instant | null; read: boolean; recipients: number; readCount: number }
export interface AnnouncementDetail extends AnnouncementRow {
  opportunity: { id: ID; title: string } | null; majors: string[]; goodToHave: string | null; mine: boolean;
  readers: { name: string; readAt: Instant | null }[];
}
export interface AnnouncementOptions {
  /** Organizations: everyone in the organization. Supervisors: assigned students only. */
  audience: "organization" | "my_students" | "my_trainees" | "company_students";
  opportunities: { id: ID; title: string }[]; majors: string[];
}

// ── endpoint table ──────────────────────────────────────────────────────────
export interface Endpoint<Res, Body extends z.ZodTypeAny | null = null> {
  method: "GET" | "POST" | "PATCH" | "DELETE";
  path: string;
  body: Body;
  /** multipart endpoints send FormData: field `data` holds the JSON body; files use the documented field names. */
  multipart: boolean;
  __res?: Res;
}
const ep = <Res>() => ({
  get: (path: string): Endpoint<Res> => ({ method: "GET", path, body: null, multipart: false }),
  post: <B extends z.ZodTypeAny>(path: string, body: B): Endpoint<Res, B> => ({ method: "POST", path, body, multipart: false }),
  patch: <B extends z.ZodTypeAny>(path: string, body: B): Endpoint<Res, B> => ({ method: "PATCH", path, body, multipart: false }),
  del: (path: string): Endpoint<Res> => ({ method: "DELETE", path, body: null, multipart: false }),
  upload: <B extends z.ZodTypeAny>(path: string, body: B): Endpoint<Res, B> => ({ method: "POST", path, body, multipart: true }),
});
const none = z.object({});
const withReason = z.object({ reason });
const dates = { startDate: isoDate, endDate: isoDate };

const documentInput = z.object({
  title: text(), instructions: optText(4000), mandatory: z.boolean(), recurrence: z.enum(["once", "daily", "weekly", "monthly"]),
  interval: z.number().int().min(1).max(12).default(1), dueDate: isoDate.nullable().optional(),
  dueDayOfWeek: z.number().int().min(1).max(7).nullable().optional(), dueDayOfMonth: z.number().int().min(1).max(31).nullable().optional(),
  submitter: z.enum(["student", "university_supervisor", "company_supervisor", "university_coordinator", "company_coordinator"]),
  reviewers: z.array(z.enum(["university_supervisor", "company_supervisor", "university_coordinator", "company_coordinator"])).min(1),
  templateId: id.nullable().optional(),
});
const opportunityInput = z.object({
  title: text(), description: text(5000), places: z.number().int().min(1).max(500), applyBy: isoDate,
  location: text(), type: text(60), publish: z.boolean(),
  requirements: z.array(z.object({ name: text(120), instructions: optText(1000), mandatory: z.boolean(), formats: z.array(z.enum(["pdf", "doc", "docx", "png", "jpg"])).min(1) })).max(10),
});
const announcementInput = z.object({
  title: text(), body: text(5000), publish: z.boolean(), opportunityId: id.nullable().optional(),
  majors: z.array(text(120)).max(30).optional(), goodToHave: optText(500),
});
const ticketInput = z.object({
  category: z.enum(["missing_company", "missing_university", "technical_issue", "report_issue", "other"]),
  subject: text(), description: text(5000),
  companyName: optText(), contactPerson: optText(), contactEmail: z.union([email, z.literal("")]).optional(), contactPhone: optText(40), contactWebsite: optText(),
});

export const api = {
  auth: {
    me: ep<Me>().get("/auth/me"),
    login: ep<Me>().post("/auth/login", z.object({ email, password: z.string().min(1).max(128) })),
    logout: ep<Ok>().post("/auth/logout", none),
    updateMe: ep<Ok>().patch("/auth/me", z.object({ name: optText(120), language: lang.optional() })),
    changePassword: ep<Ok>().post("/auth/password/change", z.object({ current: z.string().min(1), next: password })),
    forgot: ep<Ok>().post("/auth/password/forgot", z.object({ email })),
    reset: ep<Ok>().post("/auth/password/reset", z.object({ token: text(200), password })),
    verifyEmail: ep<{ kind: "student" | "organization" }>().post("/auth/verify-email", z.object({ token: text(200) })),
  },
  public: {
    universities: ep<UniversityOption[]>().get("/public/universities"),
    registerOrganization: ep<Ok>().post("/public/organizations", z.object({
      type: z.enum(["university", "company"]), name: text(), nameAr: optText(), website: text(), officialEmail: email,
      registrationRef: text(100), city: text(80), representativeName: text(120), representativePosition: text(120), contactEmail: email,
    })),
    registerStudent: ep<Ok>().post("/public/students", z.object({ universityId: id, majorId: id, name: text(120), email })),
    invitation: ep<InvitationInfo>().get("/public/invitations/:token"),
    acceptInvitation: ep<Ok>().post("/public/invitations/:token/accept", z.object({ name: optText(120), password: z.string().min(1).max(128), majorId: id.optional() })),
    /** Set the first password after an approval (same token type as password reset). */
    activate: ep<Ok>().post("/public/activate", z.object({ token: text(200), password })),
  },
  admin: {
    overview: ep<AdminOverview>().get("/admin/overview"),
    verifications: ep<VerificationRow[]>().get("/admin/verifications"),
    verification: ep<VerificationDetail>().get("/admin/verifications/:id"),
    decideVerification: ep<Ok>().post("/admin/verifications/:id/decision", z.object({ decision: z.enum(["approved", "rejected", "more_information_required"]), notes: optText(2000) })),
    organizations: ep<OrganizationRow[]>().get("/admin/organizations"),
    organization: ep<OrganizationDetail>().get("/admin/organizations/:id"),
    organizationStatus: ep<Ok>().post("/admin/organizations/:id/status", z.object({ status: z.enum(["active", "suspended"]), reason })),
    accounts: ep<AccountRow[]>().get("/admin/accounts"),
    accountStatus: ep<Ok>().post("/admin/accounts/:id/status", z.object({ status: z.enum(["active", "suspended"]), reason })),
    activity: ep<ActivityRow[]>().get("/admin/activity"),
  },
  staff: {
    list: ep<StaffRow[]>().get("/staff"),
    invite: ep<Ok>().post("/staff/invitations", z.object({ email, name: text(120), roles: z.array(orgRole).min(1).max(1) })),
    revokeInvitation: ep<Ok>().post("/staff/invitations/:id/revoke", none),
    addRole: ep<Ok>().post("/staff/:id/roles", z.object({ role: orgRole })),
    removeRole: ep<Ok>().post("/staff/:id/roles/remove", z.object({ role: orgRole })),
    /** Fails with code `has_students` unless emergency=true. */
    revoke: ep<Ok>().post("/staff/:id/revoke", z.object({ reason, emergency: z.boolean() })),
  },
  university: {
    students: ep<StudentRow[]>().get("/university/students"),
    student: ep<StudentDetail>().get("/university/students/:id"),
    changeMajor: ep<Ok>().post("/university/students/:id/major", z.object({ majorId: id })),
    confirmMajor: ep<Ok>().post("/university/students/:id/confirm-major", z.object({ majorId: id, studentNumber: text(40) })),
    registrations: ep<RegistrationRow[]>().get("/university/registrations"),
    decideRegistration: ep<Ok>().post("/university/registrations/:id/decision", z.object({ approve: z.boolean(), majorId: id.optional(), studentNumber: optText(40), reason: optText(1000) })),
    invitations: ep<InvitationRow[]>().get("/university/invitations"),
    /** Single and bulk invitations. */
    invite: ep<{ invited: number; skipped: { email: string; reason: string }[] }>().post("/university/invitations", z.object({ invites: z.array(z.object({ email, name: optText(120) })).min(1).max(200), majorId: id.optional() })),
    revokeInvitation: ep<Ok>().post("/university/invitations/:id/revoke", none),
    majors: ep<Major[]>().get("/university/majors"),
    createMajor: ep<Ok>().post("/university/majors", z.object({ code: text(20), name: text(), nameAr: text() })),
    updateMajor: ep<Ok>().patch("/university/majors/:id", z.object({ code: optText(20), name: optText(), nameAr: optText(), active: z.boolean().optional() })),
    terms: ep<Term[]>().get("/university/terms"),
    createTerm: ep<Ok>().post("/university/terms", z.object({ code: text(20), name: text(), startsOn: isoDate, endsOn: isoDate })),
    updateTerm: ep<Ok>().patch("/university/terms/:id", z.object({ code: optText(20), name: optText(), startsOn: isoDate.optional(), endsOn: isoDate.optional() })),
    requirements: ep<RequirementSetRow[]>().get("/university/requirements"),
    /** Creates the set if needed and returns the id of an editable draft version. */
    draft: ep<Ok>().post("/university/requirements/draft", z.object({ majorId: id, termId: id })),
    version: ep<RequirementVersion>().get("/university/versions/:id"),
    updateVersion: ep<Ok>().patch("/university/versions/:id", z.object({ requiredHours: z.number().min(1).max(5000), dailyMaxHours: z.number().min(0.5).max(24), extensionPolicy: z.enum(["prohibited", "within_term", "beyond_term"]) })),
    publish: ep<Ok>().post("/university/versions/:id/publish", none),
    addDocument: ep<Ok>().post("/university/versions/:id/documents", documentInput),
    updateDocument: ep<Ok>().patch("/university/documents/:id", documentInput),
    deleteDocument: ep<Ok>().del("/university/documents/:id"),
    templates: ep<Template[]>().get("/university/templates"),
    /** file field: `file` */
    uploadTemplate: ep<Ok>().upload("/university/templates", z.object({ title: text() })),
  },
  placements: {
    list: ep<PlacementSummary[]>().get("/placements"),
    get: ep<PlacementDetail>().get("/placements/:id"),
    /** Student: request an existing placement. Error codes: committed, no_term, no_requirements, major_unconfirmed, outside_term. */
    request: ep<Ok>().post("/placements", z.object({ companyId: id, ...dates, note: optText(1000) })),
    resubmit: ep<Ok>().post("/placements/:id/resubmit", z.object({ ...dates, note: optText(1000) })),
    withdraw: ep<Ok>().post("/placements/:id/withdraw", withReason),
    companyDecision: ep<Ok>().post("/placements/:id/company-decision", z.object({ decision: z.enum(["approved", "rejected", "returned_for_changes"]), reason: optText(1000), supervisorMembershipId: id.optional() })),
    universityDecision: ep<Ok>().post("/placements/:id/university-decision", z.object({ decision: z.enum(["approved", "rejected", "returned_for_changes"]), reason: optText(1000) })),
    withdrawApproval: ep<Ok>().post("/placements/:id/withdraw-approval", withReason),
    supervisorOptions: ep<SupervisorOption[]>().get("/placements/:id/supervisor-options"),
    /** Assigns or changes the supervisor of the caller's side. `reason` is required when changing. */
    assignSupervisor: ep<Ok>().post("/placements/:id/supervisor", z.object({ membershipId: id, reason: optText(1000) })),
    suspend: ep<Ok>().post("/placements/:id/suspend", withReason),
    resume: ep<Ok>().post("/placements/:id/resume", withReason),
    cancel: ep<Ok>().post("/placements/:id/cancel", withReason),
    complete: ep<Ok>().post("/placements/:id/complete", none),
    fail: ep<Ok>().post("/placements/:id/fail", withReason),
    recommendFailure: ep<Ok>().post("/placements/:id/recommend-failure", withReason),
    requestExtension: ep<Ok>().post("/placements/:id/extensions", z.object({ newEndDate: isoDate, reason })),
    confirmExtension: ep<Ok>().post("/extensions/:id/confirm", z.object({ confirm: z.boolean(), reason: optText(1000) })),
    decideExtension: ep<Ok>().post("/extensions/:id/decide", z.object({ approve: z.boolean(), reason })),
    grade: ep<Ok>().post("/placements/:id/grade", z.object({ value: text(20), numeric: z.number().min(0).max(100).nullable().optional(), publish: z.boolean() })),
  },
  attendance: {
    sheet: ep<AttendanceSheet>().get("/placements/:id/attendance"),
    /** Company supervisor: every assigned trainee with the records of the last 14 days. */
    trainees: ep<TraineeDay[]>().get("/attendance/trainees"),
    record: ep<Ok>().post("/attendance", z.object({ entries: z.array(z.object({ placementId: id, date: isoDate, status: z.enum(["present", "absent", "excused_absence"]), hours: z.number().min(0).max(24), notes: optText(500) })).min(1).max(100) })),
    correct: ep<Ok>().post("/attendance/:id/correct", z.object({ status: z.enum(["present", "absent", "excused_absence"]), hours: z.number().min(0).max(24), notes: optText(500), reason })),
  },
  documents: {
    /** Everything visible in the current context, optionally `?placementId=`. */
    list: ep<DocumentRow[]>().get("/documents"),
    get: ep<DocumentDetail>().get("/documents/:id"),
    /** file field: `file` */
    submit: ep<Ok>().upload("/documents/:id/submit", none),
    review: ep<Ok>().post("/documents/:id/review", z.object({ versionId: id, decision: z.enum(["approved", "revision_requested"]), comments: optText(4000) })),
  },
  messages: {
    list: ep<ConversationRow[]>().get("/conversations"),
    contacts: ep<Contact[]>().get("/conversations/contacts"),
    get: ep<ConversationDetail>().get("/conversations/:id"),
    start: ep<Ok>().post("/conversations", z.object({ userId: id })),
    /** file field: `files` (up to 5, 10 MB each). */
    send: ep<Ok>().upload("/conversations/:id/messages", z.object({ body: optText(5000) })),
  },
  notifications: {
    list: ep<Notification[]>().get("/notifications"),
    read: ep<Ok>().post("/notifications/:id/read", none),
    readAll: ep<Ok>().post("/notifications/read-all", none),
  },
  support: {
    list: ep<TicketRow[]>().get("/tickets"),
    get: ep<TicketDetail>().get("/tickets/:id"),
    /** file field: `files` */
    create: ep<Ok>().upload("/tickets", ticketInput),
    /** file field: `files` */
    reply: ep<Ok>().upload("/tickets/:id/messages", z.object({ body: text(5000), internal: z.boolean().optional() })),
    setStatus: ep<Ok>().post("/tickets/:id/status", z.object({ status: z.enum(["under_review", "in_progress", "resolved", "closed"]) })),
    outreach: ep<Ok>().post("/tickets/:id/outreach", z.object({ notes: text(2000) })),
  },
  companies: {
    list: ep<CompanyCard[]>().get("/companies"),
    get: ep<CompanyProfile>().get("/companies/:id"),
    profile: ep<CompanyProfile>().get("/company/profile"),
    updateProfile: ep<Ok>().patch("/company/profile", z.object({
      description: text(4000), descriptionAr: optText(4000), city: text(80), website: optText(),
      trainingTopics: optText(2000), trainingTopicsAr: optText(2000), learningOutcomes: optText(2000), learningOutcomesAr: optText(2000),
      publicEmail: z.union([email, z.literal("")]).optional(), publicPhone: optText(40),
    })),
  },
  opportunities: {
    /** Company context: own places. Student: open places. */
    list: ep<OpportunityRow[]>().get("/opportunities"),
    get: ep<OpportunityDetail>().get("/opportunities/:id"),
    create: ep<Ok>().post("/opportunities", opportunityInput),
    update: ep<Ok>().patch("/opportunities/:id", opportunityInput),
    setStatus: ep<Ok>().post("/opportunities/:id/status", z.object({ status: z.enum(["published", "paused", "closed", "archived"]) })),
    /** file fields: one per requirement, named by the requirement id. */
    apply: ep<Ok>().upload("/opportunities/:id/apply", z.object({ coverNote: optText(2000) })),
  },
  applications: {
    list: ep<ApplicationRow[]>().get("/applications"),
    get: ep<ApplicationDetail>().get("/applications/:id"),
    withdraw: ep<Ok>().post("/applications/:id/withdraw", none),
    reject: ep<Ok>().post("/applications/:id/reject", z.object({ note: optText(1000) })),
    accept: ep<Ok>().post("/applications/:id/accept", z.object({ ...dates, supervisorMembershipId: id, note: optText(1000) })),
  },
  announcements: {
    inbox: ep<AnnouncementRow[]>().get("/announcements"),
    authored: ep<AnnouncementRow[]>().get("/announcements/authored"),
    options: ep<AnnouncementOptions>().get("/announcements/options"),
    get: ep<AnnouncementDetail>().get("/announcements/:id"),
    create: ep<Ok>().post("/announcements", announcementInput),
    update: ep<Ok>().patch("/announcements/:id", announcementInput),
    archive: ep<Ok>().post("/announcements/:id/archive", none),
  },
} as const;

/** Download URLs (GET, cookie-authenticated; append `?context=<Context.key>`). */
export const fileUrl = {
  submissionVersion: (versionId: ID) => `/files/submission/${versionId}`,
  template: (templateId: ID) => `/files/template/${templateId}`,
  messageAttachment: (attachmentId: ID) => `/files/message/${attachmentId}`,
  ticketAttachment: (attachmentId: ID) => `/files/ticket/${attachmentId}`,
  applicationDocument: (documentId: ID) => `/files/application/${documentId}`,
};
