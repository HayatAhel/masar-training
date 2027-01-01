import { createHash } from "node:crypto";
import { pool } from "@workspace/db";
import { checkPassword, hashPassword } from "../lib/auth";
import { ensureSeedObject } from "../lib/storage";

type Account = {
  id: string;
  email: string;
  password: string;
  name: string;
  language: "en" | "ar";
  role: string;
};

const ID = {
  users: {
    student1: "10000000-0000-4000-8000-000000000001",
    student2: "10000000-0000-4000-8000-000000000002",
    student3: "10000000-0000-4000-8000-000000000003",
    studentDocumentQa: "10000000-0000-4000-8000-000000000009",
    universityCoordinator: "10000000-0000-4000-8000-000000000004",
    universitySupervisor: "10000000-0000-4000-8000-000000000005",
    companyCoordinator: "10000000-0000-4000-8000-000000000006",
    companySupervisor: "10000000-0000-4000-8000-000000000007",
    platformAdmin: "10000000-0000-4000-8000-000000000008",
  },
  university: "20000000-0000-4000-8000-000000000001",
  company: "20000000-0000-4000-8000-000000000002",
  majors: {
    software: "30000000-0000-4000-8000-000000000001",
    data: "30000000-0000-4000-8000-000000000002",
  },
  term: "40000000-0000-4000-8000-000000000001",
  sets: {
    software: "50000000-0000-4000-8000-000000000001",
    data: "50000000-0000-4000-8000-000000000002",
  },
  versions: {
    software: "60000000-0000-4000-8000-000000000001",
    data: "60000000-0000-4000-8000-000000000002",
  },
  requirements: {
    trainingPlan: "70000000-0000-4000-8000-000000000001",
    monthlyJournal: "70000000-0000-4000-8000-000000000002",
    deliverable: "70000000-0000-4000-8000-000000000003",
    overdueChecklist: "70000000-0000-4000-8000-000000000004",
    dataPortfolio: "70000000-0000-4000-8000-000000000005",
  },
  orgRequests: {
    university: "71000000-0000-4000-8000-000000000001",
    company: "71000000-0000-4000-8000-000000000002",
  },
  orgDecisions: {
    university: "72000000-0000-4000-8000-000000000001",
    company: "72000000-0000-4000-8000-000000000002",
  },
  memberships: {
    universityCoordinator: "80000000-0000-4000-8000-000000000001",
    universitySupervisor: "80000000-0000-4000-8000-000000000002",
    companyCoordinator: "80000000-0000-4000-8000-000000000003",
    companySupervisor: "80000000-0000-4000-8000-000000000004",
  },
  roleAssignments: {
    universityCoordinator: "81000000-0000-4000-8000-000000000001",
    universitySupervisor: "81000000-0000-4000-8000-000000000002",
    companyCoordinator: "81000000-0000-4000-8000-000000000003",
    companySupervisor: "81000000-0000-4000-8000-000000000004",
    platformAdmin: "81000000-0000-4000-8000-000000000005",
  },
  students: {
    one: "90000000-0000-4000-8000-000000000001",
    two: "90000000-0000-4000-8000-000000000002",
    three: "90000000-0000-4000-8000-000000000003",
    documentQa: "90000000-0000-4000-8000-000000000004",
  },
  opportunities: {
    software: "a0000000-0000-4000-8000-000000000001",
    data: "a0000000-0000-4000-8000-000000000002",
  },
  opportunityRequirements: {
    portfolio: "a1000000-0000-4000-8000-000000000001",
    optionalSample: "a1000000-0000-4000-8000-000000000002",
  },
  applications: {
    review: "a2000000-0000-4000-8000-000000000001",
    accepted: "a2000000-0000-4000-8000-000000000002",
    secondStudent: "a2000000-0000-4000-8000-000000000003",
  },
  placements: {
    activeOne: "b0000000-0000-4000-8000-000000000001",
    activeTwo: "b0000000-0000-4000-8000-000000000002",
    suspended: "b0000000-0000-4000-8000-000000000003",
    pendingCompany: "b0000000-0000-4000-8000-000000000004",
    pendingUniversity: "b0000000-0000-4000-8000-000000000005",
    documentQa: "b0000000-0000-4000-8000-000000000006",
  },
  approvals: {
    activeOneCompany: "b1000000-0000-4000-8000-000000000001",
    activeOneUniversity: "b1000000-0000-4000-8000-000000000002",
    activeTwoCompany: "b1000000-0000-4000-8000-000000000003",
    activeTwoUniversity: "b1000000-0000-4000-8000-000000000004",
    suspendedCompany: "b1000000-0000-4000-8000-000000000005",
    suspendedUniversity: "b1000000-0000-4000-8000-000000000006",
    pendingUniversityCompany: "b1000000-0000-4000-8000-000000000007",
    documentQaCompany: "b1000000-0000-4000-8000-000000000008",
    documentQaUniversity: "b1000000-0000-4000-8000-000000000009",
  },
  suspensions: {
    suspended: "b2000000-0000-4000-8000-000000000001",
  },
  placementEvents: {
    activeOne: "b3000000-0000-4000-8000-000000000001",
    activeTwo: "b3000000-0000-4000-8000-000000000002",
    suspended: "b3000000-0000-4000-8000-000000000003",
    suspension: "b3000000-0000-4000-8000-000000000004",
    documentQa: "b3000000-0000-4000-8000-000000000005",
  },
  supervisorAssignments: {
    activeOneCompany: "b4000000-0000-4000-8000-000000000001",
    activeOneUniversity: "b4000000-0000-4000-8000-000000000002",
    activeTwoCompany: "b4000000-0000-4000-8000-000000000003",
    activeTwoUniversity: "b4000000-0000-4000-8000-000000000004",
    suspendedCompany: "b4000000-0000-4000-8000-000000000005",
    suspendedUniversity: "b4000000-0000-4000-8000-000000000006",
    pendingUniversityCompany: "b4000000-0000-4000-8000-000000000007",
    documentQaCompany: "b4000000-0000-4000-8000-000000000008",
    documentQaUniversity: "b4000000-0000-4000-8000-000000000009",
  },
  attendance: {
    one: "c0000000-0000-4000-8000-000000000001",
    two: "c0000000-0000-4000-8000-000000000002",
  },
  conversations: {
    activeOne: "c1000000-0000-4000-8000-000000000001",
    activeTwo: "c1000000-0000-4000-8000-000000000002",
  },
  messages: {
    activeOne: "c2000000-0000-4000-8000-000000000001",
    activeTwo: "c2000000-0000-4000-8000-000000000002",
  },
  submissions: {
    trainingPlan: "d0000000-0000-4000-8000-000000000001",
    journal: "d0000000-0000-4000-8000-000000000002",
    deliverable: "d0000000-0000-4000-8000-000000000003",
  },
  submissionVersions: {
    trainingPlan: "d1000000-0000-4000-8000-000000000001",
    journal: "d1000000-0000-4000-8000-000000000002",
    deliverable: "d1000000-0000-4000-8000-000000000003",
  },
  documentFiles: {
    trainingPlan: "d2000000-0000-4000-8000-000000000001",
    journal: "d2000000-0000-4000-8000-000000000002",
    deliverable: "d2000000-0000-4000-8000-000000000003",
  },
  reviews: {
    journal: "d3000000-0000-4000-8000-000000000001",
    deliverableCompany: "d3000000-0000-4000-8000-000000000002",
    deliverableUniversity: "d3000000-0000-4000-8000-000000000003",
  },
} as const;

const accounts: Account[] = [
  { id: ID.users.student1, email: "student.one@masar.test.invalid", password: "Nahr-Cedar-Compass-71!", name: "Fictional Student One", language: "en", role: "student" },
  { id: ID.users.student2, email: "student.two@masar.test.invalid", password: "Olive-Quartz-Path-84!", name: "Fictional Student Two", language: "ar", role: "student" },
  { id: ID.users.student3, email: "student.three@masar.test.invalid", password: "Maple-Lantern-Cove-53!", name: "Fictional Student Three", language: "en", role: "student" },
  { id: ID.users.studentDocumentQa, email: "student.document@masar.test.invalid", password: "Juniper-Cobalt-Path-96!", name: "Fictional Student Four", language: "en", role: "student" },
  { id: ID.users.universityCoordinator, email: "uni.coordinator@masar.test.invalid", password: "Amber-Lantern-Route-39!", name: "Fictional University Coordinator", language: "ar", role: "university_coordinator" },
  { id: ID.users.universitySupervisor, email: "uni.supervisor@masar.test.invalid", password: "Cobalt-Garden-Maple-58!", name: "Fictional University Supervisor", language: "en", role: "university_supervisor" },
  { id: ID.users.companyCoordinator, email: "company.coordinator@masar.test.invalid", password: "Silver-Pomegranate-Path-62!", name: "Fictional Company Coordinator", language: "ar", role: "company_coordinator" },
  { id: ID.users.companySupervisor, email: "company.supervisor@masar.test.invalid", password: "Indigo-Meadow-Crystal-47!", name: "Fictional Company Supervisor", language: "en", role: "company_supervisor" },
  { id: ID.users.platformAdmin, email: "platform.admin@masar.test.invalid", password: "Violet-Canyon-Compass-83!", name: "Fictional Platform Administrator", language: "en", role: "platform_administrator" },
];

const mode = process.argv[2];
function assertDevelopmentOnly() {
  if (mode !== "--development-seed" && mode !== "--development-verify" && mode !== "--development-test-documents") {
    throw new Error("Run only with a package development seed, login verification, or document regression command.");
  }
  if (process.env.NODE_ENV === "production") throw new Error("Refusing to run with NODE_ENV=production.");
  if (!process.env.REPLIT_DEV_DOMAIN) throw new Error("Refusing to run outside the Replit development workspace.");
  if (process.env.REPLIT_DEPLOYMENT_ID || process.env.REPLIT_DEPLOYMENT) {
    throw new Error("Refusing to run inside a published deployment.");
  }
  const raw = process.env.DATABASE_URL;
  if (!raw) throw new Error("DATABASE_URL is required.");
  const target = new URL(raw);
  if (target.protocol !== "postgres:" && target.protocol !== "postgresql:") {
    throw new Error("Refusing a non-PostgreSQL DATABASE_URL.");
  }
  if (process.env.PGHOST && target.hostname !== process.env.PGHOST) {
    throw new Error("DATABASE_URL and PGHOST point to different targets; refusing to seed.");
  }
  if (process.env.PGDATABASE && target.pathname.replace(/^\//, "") !== process.env.PGDATABASE) {
    throw new Error("DATABASE_URL and PGDATABASE point to different targets; refusing to seed.");
  }
}

function makePdf(title: string) {
  const safeTitle = title.replace(/[()\\]/g, " ").replace(/[^\x20-\x7e]/g, " ");
  const stream = `BT /F1 16 Tf 72 720 Td (MASAR DEVELOPMENT FIXTURE) Tj 0 -28 Td /F1 12 Tf (${safeTitle}) Tj 0 -24 Td (Fictional sample content. Do not use as a real student record.) Tj ET`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xref = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(pdf, "ascii");
}

async function ensureSeedObjects() {
  const docs = [
    [ID.documentFiles.trainingPlan, "fictional-training-plan.pdf", "Fictional training plan"],
    [ID.documentFiles.journal, "fictional-monthly-journal.pdf", "Fictional monthly progress journal"],
    [ID.documentFiles.deliverable, "fictional-project-deliverable.pdf", "Fictional project deliverable"],
  ] as const;
  for (const [id, , title] of docs) {
    await ensureSeedObject(id, makePdf(title), "application/pdf");
  }
}

async function ensureAccount(c: import("pg").PoolClient, a: Account) {
  const byId = await c.query("SELECT id, email_normalized, password_hash FROM users WHERE id = $1 FOR UPDATE", [a.id]);
  const byEmail = await c.query("SELECT id FROM users WHERE email_normalized = lower($1)", [a.email]);
  if (byEmail.rows.some((row: { id: string }) => row.id !== a.id)) {
    throw new Error(`Fixture email already belongs to a different account: ${a.email}`);
  }
  if (byId.rows[0] && byId.rows[0].email_normalized !== a.email.toLowerCase()) {
    throw new Error(`Fixture ID already belongs to a different email: ${a.id}`);
  }
  const existingHash = byId.rows[0]?.password_hash as string | null | undefined;
  const passwordHash = existingHash && await checkPassword(existingHash, a.password)
    ? existingHash
    : await hashPassword(a.password);
  const result = await c.query(
    `INSERT INTO users(id,email,password_hash,display_name,preferred_language,status,email_verified_at)
     VALUES ($1,$2,$3,$4,$5,'active',now())
     ON CONFLICT (id) DO UPDATE SET
       email=EXCLUDED.email, password_hash=EXCLUDED.password_hash, display_name=EXCLUDED.display_name,
       preferred_language=EXCLUDED.preferred_language, status='active',
       email_verified_at=COALESCE(users.email_verified_at,EXCLUDED.email_verified_at)
     WHERE users.email_normalized=EXCLUDED.email_normalized`,
    [a.id, a.email, passwordHash, a.name, a.language],
  );
  if (byId.rows[0] && result.rowCount === 0) throw new Error(`Could not safely update fixture account: ${a.email}`);
}

async function ensureOrganization(c: import("pg").PoolClient, values: {
  id: string; type: "university" | "company"; name: string; nameAr: string;
  officialEmail: string; website: string; city: string; description: string;
  trainingTopics?: string; learningOutcomes?: string;
}) {
  await c.query(
    `INSERT INTO organizations(
       id,organization_type,name,name_ar,official_website,official_email,
       registration_or_accreditation_reference,representative_position,
       description,city,status,verification_status,verified_at,
       training_topics,training_topics_ar,learning_outcomes,learning_outcomes_ar,
       public_contact_email,public_contact_phone
     ) VALUES ($1,$2,$3,$4,$5,$6,'MASAR-DEV-FICTIONAL','Training Coordinator',
       $7,$8,'active','approved',now(),$9,$10,$11,$12,$6,'+962-6-000-0000')
     ON CONFLICT (id) DO UPDATE SET
       name=EXCLUDED.name,name_ar=EXCLUDED.name_ar,official_website=EXCLUDED.official_website,
       official_email=EXCLUDED.official_email,registration_or_accreditation_reference=EXCLUDED.registration_or_accreditation_reference,
       representative_position=EXCLUDED.representative_position,description=EXCLUDED.description,city=EXCLUDED.city,
       status='active',verification_status='approved',verified_at=COALESCE(organizations.verified_at,EXCLUDED.verified_at),
       training_topics=EXCLUDED.training_topics,training_topics_ar=EXCLUDED.training_topics_ar,
       learning_outcomes=EXCLUDED.learning_outcomes,learning_outcomes_ar=EXCLUDED.learning_outcomes_ar,
       public_contact_email=EXCLUDED.public_contact_email,public_contact_phone=EXCLUDED.public_contact_phone
     WHERE organizations.organization_type=EXCLUDED.organization_type`,
    [values.id, values.type, values.name, values.nameAr, values.website, values.officialEmail,
      values.description, values.city, values.trainingTopics ?? null,
      values.type === "company" ? "مواضيع التدريب" : null,
      values.learningOutcomes ?? null,
      values.type === "company" ? "مخرجات التعلم" : null],
  );
  const verified = await c.query(
    "SELECT 1 FROM organizations WHERE id=$1 AND organization_type=$2 AND status='active' AND verification_status='approved' AND verified_at IS NOT NULL",
    [values.id, values.type],
  );
  if (verified.rowCount !== 1) throw new Error(`Fictional ${values.type} seed record conflicts with existing data.`);
}

async function addOrganizationVerification(c: import("pg").PoolClient, kind: "university" | "company", orgId: string, submitterId: string, email: string, requestId: string, decisionId: string) {
  await c.query(
    `INSERT INTO organization_verification_requests(
       id,organization_id,submitted_by_user_id,representative_name,representative_position,official_contact_email,status
     ) VALUES ($1,$2,$3,$4,'Training Coordinator',$5,'approved')
     ON CONFLICT (id) DO NOTHING`,
    [requestId, orgId, submitterId, kind === "university" ? "Fictional University Coordinator" : "Fictional Company Coordinator", email],
  );
  await c.query(
    `INSERT INTO organization_verification_decisions(id,request_id,reviewer_user_id,decision,decision_notes)
     VALUES ($1,$2,$3,'approved','Fictional development seed; verified test organization.')
     ON CONFLICT (id) DO NOTHING`,
    [decisionId, requestId, ID.users.platformAdmin],
  );
}

async function addMembership(c: import("pg").PoolClient, id: string, orgId: string, userId: string) {
  await c.query(
    `INSERT INTO organization_members(id,organization_id,user_id,status,joined_at)
     VALUES ($1,$2,$3,'active',now()) ON CONFLICT (id) DO NOTHING`,
    [id, orgId, userId],
  );
  const row = await c.query(
    `SELECT 1 FROM organization_members WHERE id=$1 AND organization_id=$2 AND user_id=$3 AND status='active'`,
    [id, orgId, userId],
  );
  if (row.rowCount !== 1) throw new Error(`Fixture membership conflicts with existing history: ${id}`);
}

async function addOrgRole(c: import("pg").PoolClient, id: string, membershipId: string, role: string, grantedBy: string) {
  await c.query(
    `INSERT INTO role_assignments(id,membership_id,role,granted_by_user_id)
     VALUES ($1,$2,$3::organization_role,$4) ON CONFLICT DO NOTHING`,
    [id, membershipId, role, grantedBy],
  );
  const row = await c.query(
    `SELECT 1 FROM role_assignments WHERE membership_id=$1 AND role=$2::organization_role AND revoked_at IS NULL`,
    [membershipId, role],
  );
  if (row.rowCount !== 1) throw new Error(`Required active test role is missing: ${role}`);
}

async function addPublishedRequirements(c: import("pg").PoolClient, majorId: string, setId: string, versionId: string, setName: string, versionNumber: number, hours: number, dailyMax: number) {
  await c.query(
    `INSERT INTO requirement_sets(id,university_id,major_id,academic_term_id,name)
     VALUES ($1,$2,$3,$4,$5) ON CONFLICT (id) DO NOTHING`,
    [setId, ID.university, majorId, ID.term, setName],
  );
  await c.query(
    `INSERT INTO requirement_set_versions(
       id,requirement_set_id,version_number,status,required_total_hours,daily_max_hours,
       created_by_user_id
     ) VALUES ($1,$2,$3,'draft',$4,$5,$6)
     ON CONFLICT (id) DO NOTHING`,
    [versionId, setId, versionNumber, hours, dailyMax, ID.users.universityCoordinator],
  );
}

async function addRequirement(c: import("pg").PoolClient, values: {
  id: string; versionId: string; title: string; recurrence: "once" | "monthly";
  due: "yesterday" | "week" | "quarter" | "fortnight" | null; dayOfMonth?: boolean;
  reviewers: string[]; submitter?: string;
}) {
  const existing = await c.query(
    `SELECT requirement_set_version_id,title,recurrence::text AS recurrence,
            required_reviewer_types::text[] AS reviewers
     FROM training_requirements WHERE id=$1`,
    [values.id],
  );
  if (existing.rows[0]) {
    const found = existing.rows[0];
    if (
      found.requirement_set_version_id !== values.versionId
      || found.title !== values.title
      || found.recurrence !== values.recurrence
      || [...found.reviewers].sort().join(",") !== [...values.reviewers].sort().join(",")
    ) throw new Error(`Existing training requirement conflicts with fixture identity: ${values.id}`);
    return;
  }
  const version = await c.query(
    "SELECT status FROM requirement_set_versions WHERE id=$1",
    [values.versionId],
  );
  if (version.rows[0]?.status !== "draft") {
    throw new Error(`Cannot add missing requirement ${values.id} to a non-draft version.`);
  }
  const businessDate = "(now() AT TIME ZONE 'Asia/Amman')::date";
  const dueExpression = values.due === "yesterday" ? `${businessDate} - 1`
    : values.due === "week" ? `${businessDate} + 7`
    : values.due === "quarter" ? `${businessDate} + 90`
    : values.due === "fortnight" ? `${businessDate} + 14` : "NULL";
  await c.query(
    `INSERT INTO training_requirements(
       id,requirement_set_version_id,title,description,requirement_kind,is_mandatory,
       recurrence,recurrence_interval,due_date,due_day_of_month,submitter,
       requires_university_review,requires_company_review,required_reviewer_types,instructions
     ) VALUES (
       $1,$2,$3,'Fictional example requirement','document',true,$4::requirement_recurrence,1,
        ${dueExpression},${values.dayOfMonth ? `EXTRACT(DAY FROM ${businessDate})::smallint` : "NULL"},
       $5::submitter_type,$6,$7,$8::reviewer_type[],'Fictional development-only testing content.'
     ) ON CONFLICT (id) DO NOTHING`,
    [values.id, values.versionId, values.title, values.recurrence, values.submitter ?? "student",
      values.reviewers.some((r) => r.startsWith("university")), values.reviewers.some((r) => r.startsWith("company")), values.reviewers],
  );
}

async function publishRequirements(c: import("pg").PoolClient, versionId: string) {
  await c.query(
    `UPDATE requirement_set_versions SET status='published',published_at=now()
     WHERE id=$1 AND status='draft'`,
    [versionId],
  );
  const row = await c.query(
    "SELECT 1 FROM requirement_set_versions WHERE id=$1 AND status='published' AND published_at IS NOT NULL",
    [versionId],
  );
  if (row.rowCount !== 1) throw new Error(`Could not publish requirement version ${versionId}.`);
}

async function addOpportunity(c: import("pg").PoolClient, id: string, title: string, description: string, createdBy: string, positions: number) {
  await c.query(
    `INSERT INTO opportunities(
       id,company_id,title,description,location,employment_type,available_positions,
       application_deadline,status,published_at,created_by_user_id
     ) VALUES ($1,$2,$3,$4,'Amman','internship',$5,'2099-12-31T23:59:00Z','published',now(),$6)
     ON CONFLICT (id) DO NOTHING`,
    [id, ID.company, title, description, positions, createdBy],
  );
}

async function addApplication(c: import("pg").PoolClient, values: {
  id: string; opportunityId: string; studentId: string; status: "under_review" | "accepted" | "submitted";
}) {
  await c.query(
    `INSERT INTO opportunity_applications(
       id,opportunity_id,student_profile_id,status,cover_note,decided_at,decided_by_user_id,decision_note
     ) VALUES (
       $1,$2,$3,$4::application_status,'Fictional development application.',
       CASE WHEN $4='accepted' THEN now() ELSE NULL END,
       CASE WHEN $4='accepted' THEN $5::uuid ELSE NULL END,
       CASE WHEN $4='accepted' THEN 'Accepted for seed workflow testing.' ELSE NULL END
     ) ON CONFLICT (id) DO NOTHING`,
    [values.id, values.opportunityId, values.studentId, values.status, ID.users.companyCoordinator],
  );
}

async function addPlacement(c: import("pg").PoolClient, values: {
  id: string; studentId: string; versionId: string; status?: "pending_company_approval" | "pending_university_approval";
  sourceApplicationId?: string;
  plannedStartOffsetDays?: number;
}) {
  const businessDate = "(now() AT TIME ZONE 'Asia/Amman')::date";
  await c.query(
    `INSERT INTO training_placements(
       id,student_profile_id,company_id,requirement_set_version_id,status,
       planned_start_date,planned_end_date,source_application_id,student_note
     ) VALUES (
       $1,$2,$3,$4,$5::placement_status,${businessDate} + $7::integer,${businessDate} + 180,$6,
       'Fictional development seed placement.'
     ) ON CONFLICT (id) DO NOTHING`,
    [values.id, values.studentId, ID.company, values.versionId, values.status ?? "pending_company_approval", values.sourceApplicationId ?? null, values.plannedStartOffsetDays ?? 14],
  );
}

async function addApproval(c: import("pg").PoolClient, id: string, placementId: string, type: "company" | "university", actorId: string) {
  await c.query(
    `INSERT INTO placement_approvals(id,placement_id,approval_type,decision,decided_by_user_id,reason)
     VALUES ($1,$2,$3::approval_type,'approved',$4,'Fictional development seed approval.')
     ON CONFLICT (id) DO NOTHING`,
    [id, placementId, type, actorId],
  );
}

async function addSupervisor(c: import("pg").PoolClient, values: {
  id: string; placementId: string; membershipId: string; type: "company" | "university"; assignedBy: string;
}) {
  await c.query(
    `INSERT INTO supervisor_assignments(id,placement_id,membership_id,supervisor_type,assigned_by_user_id)
     VALUES ($1,$2,$3,$4::supervisor_type,$5) ON CONFLICT DO NOTHING`,
    [values.id, values.placementId, values.membershipId, values.type, values.assignedBy],
  );
}

async function activate(c: import("pg").PoolClient, placementId: string, eventId: string, actorId: string, orgId: string) {
  let state = await c.query("SELECT status::text AS status,frozen_requirement_set_version_id FROM training_placements WHERE id=$1 FOR UPDATE", [placementId]);
  let activated = false;
  if (state.rows[0]?.status === "pending_company_approval" || state.rows[0]?.status === "pending_university_approval" || state.rows[0]?.status === "approved_awaiting_start") {
    const result = await c.query("SELECT activate_training_placement($1) AS activated", [placementId]);
    activated = result.rows[0]?.activated === true;
    state = await c.query("SELECT status::text AS status,frozen_requirement_set_version_id FROM training_placements WHERE id=$1", [placementId]);
  }
  if (!["in_progress", "suspended"].includes(state.rows[0]?.status) || !state.rows[0]?.frozen_requirement_set_version_id) {
    throw new Error(`Activation prerequisites were not met for ${placementId}.`);
  }
  if (activated || state.rows[0]?.status === "in_progress") {
    await c.query(
      `INSERT INTO placement_events(id,placement_id,event_type,actor_user_id,organization_id)
       VALUES ($1,$2,'activated',$3,$4) ON CONFLICT (id) DO NOTHING`,
      [eventId, placementId, actorId, orgId],
    );
  }
  return activated;
}

async function suspend(c: import("pg").PoolClient, placementId: string) {
  const row = await c.query("SELECT status::text AS status FROM training_placements WHERE id=$1 FOR UPDATE", [placementId]);
  if (row.rows[0]?.status === "in_progress") {
    await c.query(
      `INSERT INTO placement_suspensions(id,placement_id,side,previous_status,suspended_by_user_id,reason)
       VALUES ($1,$2,'company','in_progress',$3,'Fictional company-side suspension for workflow testing.')
       ON CONFLICT (id) DO NOTHING`,
      [ID.suspensions.suspended, placementId, ID.users.companyCoordinator],
    );
    await c.query("UPDATE training_placements SET status='suspended' WHERE id=$1", [placementId]);
    await c.query(
      `INSERT INTO placement_events(id,placement_id,event_type,actor_user_id,organization_id,reason)
       VALUES ($1,$2,'suspended',$3,$4,'Fictional company-side suspension for workflow testing.')
       ON CONFLICT (id) DO NOTHING`,
      [ID.placementEvents.suspension, placementId, ID.users.companyCoordinator, ID.company],
    );
  } else if (row.rows[0]?.status !== "suspended") {
    throw new Error(`Cannot seed suspension from unexpected placement status: ${row.rows[0]?.status ?? "missing"}`);
  }
}

async function addTrainingGroup(c: import("pg").PoolClient, placementId: string, conversationId: string, studentId: string, messageId: string, body: string) {
  await c.query(
    `INSERT INTO conversations(id,conversation_type,placement_id,title,created_by_user_id)
     VALUES ($1,'training_group',$2,NULL,$3)
     ON CONFLICT (placement_id) WHERE conversation_type='training_group' DO NOTHING`,
    [conversationId, placementId, studentId],
  );
  const conversation = await c.query(
    "SELECT id FROM conversations WHERE placement_id=$1 AND conversation_type='training_group'",
    [placementId],
  );
  const conversationIdActual = conversation.rows[0]?.id as string | undefined;
  if (!conversationIdActual) throw new Error(`Could not create training conversation for ${placementId}`);
  const members = [studentId, ID.users.companySupervisor, ID.users.universitySupervisor];
  for (const userId of members) {
    await c.query(
      `INSERT INTO conversation_members(id,conversation_id,user_id,can_read_history,added_by_user_id)
       VALUES ($1,$2,$3,true,$4) ON CONFLICT DO NOTHING`,
      [stableMemberId(conversationId, userId), conversationIdActual, userId, studentId],
    );
  }
  await c.query(
    `INSERT INTO messages(id,conversation_id,sender_user_id,body)
     VALUES ($1,$2,$3,$4) ON CONFLICT (id) DO NOTHING`,
    [messageId, conversationIdActual, studentId, body],
  );
}

function stableMemberId(conversationId: string, userId: string) {
  const hex = createHash("sha256").update(`${conversationId}:${userId}`).digest("hex").slice(0, 32);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

async function addSubmission(c: import("pg").PoolClient, values: {
  obligationId: string; submissionId: string; versionId: string; objectKey: string;
  studentId: string; filename: string; fileTitle: string;
}) {
  const existing = await c.query(
    `SELECT sv.id,sv.submission_id,sv.object_key FROM submission_versions sv WHERE sv.id=$1`,
    [values.versionId],
  );
  if (existing.rows[0]) {
    if (existing.rows[0].submission_id !== values.submissionId || existing.rows[0].object_key !== values.objectKey) {
      throw new Error(`Existing document version conflicts with fixture identity: ${values.versionId}`);
    }
    return;
  }
  await c.query(
    `INSERT INTO document_submissions(id,obligation_id,submitted_by_user_id)
     VALUES ($1,$2,$3) ON CONFLICT (id) DO NOTHING`,
    [values.submissionId, values.obligationId, values.studentId],
  );
  await c.query(
    `INSERT INTO submission_versions(
       id,submission_id,version_number,object_key,original_filename,content_type,
       file_size_bytes,checksum_sha256,uploaded_by_user_id
     ) VALUES ($1,$2,1,$3,$4,'application/pdf',$5,$6,$7)
     ON CONFLICT (id) DO NOTHING`,
    [values.versionId, values.submissionId, values.objectKey, values.filename,
      makePdf(values.fileTitle).length, createHash("sha256").update(makePdf(values.fileTitle)).digest("hex"), values.studentId],
  );
}

async function addReview(c: import("pg").PoolClient, values: {
  id: string; versionId: string; reviewerId: string; reviewerType: string;
  decision: string; comments: string;
}) {
  const existing = await c.query(
    `SELECT id FROM document_reviews
     WHERE id=$1 OR (submission_version_id=$2 AND reviewer_type=$3::reviewer_type)`,
    [values.id, values.versionId, values.reviewerType],
  );
  if (existing.rowCount) {
    if (existing.rows.some((row: { id: string }) => row.id !== values.id)) {
      throw new Error(`Existing review conflicts with fixture identity for ${values.versionId}.`);
    }
    return;
  }
  await c.query(
    `INSERT INTO document_reviews(id,submission_version_id,reviewer_user_id,reviewer_type,decision,comments)
     VALUES ($1,$2,$3,$4::reviewer_type,$5::review_decision,$6)`,
    [values.id, values.versionId, values.reviewerId, values.reviewerType, values.decision, values.comments],
  );
}

async function seed() {
  await ensureSeedObjects();
  const c = await pool.connect();
  try {
    await c.query("BEGIN");

    for (const account of accounts) await ensureAccount(c, account);
    await ensureOrganization(c, {
      id: ID.university, type: "university", name: "Masar Fictional University",
      nameAr: "جامعة مسار التجريبية", officialEmail: "university@masar.test.invalid",
      website: "https://university.masar.test.invalid", city: "Amman",
      description: "Fictional university for local development testing.",
    });
    await ensureOrganization(c, {
      id: ID.company, type: "company", name: "Masar Fictional Technology Company",
      nameAr: "شركة مسار التقنية التجريبية", officialEmail: "company@masar.test.invalid",
      website: "https://company.masar.test.invalid", city: "Amman",
      description: "Fictional field-training company for local development testing.",
      trainingTopics: "Software quality, accessible web applications, and data tools",
      learningOutcomes: "Practice teamwork, documentation, and applied problem solving",
    });
    await addOrganizationVerification(c, "university", ID.university, ID.users.universityCoordinator, "university@masar.test.invalid", ID.orgRequests.university, ID.orgDecisions.university);
    await addOrganizationVerification(c, "company", ID.company, ID.users.companyCoordinator, "company@masar.test.invalid", ID.orgRequests.company, ID.orgDecisions.company);

    const roles = [
      [ID.memberships.universityCoordinator, ID.university, ID.users.universityCoordinator, ID.roleAssignments.universityCoordinator, "university_coordinator", ID.users.platformAdmin],
      [ID.memberships.universitySupervisor, ID.university, ID.users.universitySupervisor, ID.roleAssignments.universitySupervisor, "university_supervisor", ID.users.universityCoordinator],
      [ID.memberships.companyCoordinator, ID.company, ID.users.companyCoordinator, ID.roleAssignments.companyCoordinator, "company_coordinator", ID.users.platformAdmin],
      [ID.memberships.companySupervisor, ID.company, ID.users.companySupervisor, ID.roleAssignments.companySupervisor, "company_supervisor", ID.users.companyCoordinator],
    ] as const;
    for (const [membershipId, orgId, userId, roleId, role, grantedBy] of roles) {
      await addMembership(c, membershipId, orgId, userId);
      await addOrgRole(c, roleId, membershipId, role, grantedBy);
    }
    await c.query(
      `INSERT INTO platform_role_assignments(id,user_id,role,granted_by_user_id)
       VALUES ($1,$2,'platform_administrator',$2) ON CONFLICT DO NOTHING`,
      [ID.roleAssignments.platformAdmin, ID.users.platformAdmin],
    );
    const adminRole = await c.query(
      `SELECT 1 FROM platform_role_assignments WHERE user_id=$1 AND role='platform_administrator' AND revoked_at IS NULL`,
      [ID.users.platformAdmin],
    );
    if (adminRole.rowCount !== 1) throw new Error("Platform administrator role fixture could not be verified.");

    await c.query(
      `INSERT INTO majors(id,university_id,code,name,name_ar,status)
       VALUES
         ($1,$3,'SWE','Software Engineering','هندسة البرمجيات','active'),
         ($2,$3,'DATA','Data Analytics','تحليل البيانات','active')
       ON CONFLICT (id) DO NOTHING`,
      [ID.majors.software, ID.majors.data, ID.university],
    );
    await c.query(
      `INSERT INTO academic_terms(id,university_id,term_code,name,starts_on,ends_on,status)
       VALUES ($1,$2,'MASAR-DEV-2027','Fictional Field Training 2026–2027','2026-09-01','2027-06-30','active')
       ON CONFLICT (id) DO NOTHING`,
      [ID.term, ID.university],
    );
    await addPublishedRequirements(c, ID.majors.software, ID.sets.software, ID.versions.software, "Fictional Software Engineering Training", 1, 160, 8);
    await addPublishedRequirements(c, ID.majors.data, ID.sets.data, ID.versions.data, "Fictional Data Analytics Training", 1, 140, 7);
    await addRequirement(c, {
      id: ID.requirements.trainingPlan, versionId: ID.versions.software, title: "Training plan",
      recurrence: "once", due: "week", reviewers: ["university_supervisor", "company_supervisor"],
    });
    await addRequirement(c, {
      id: ID.requirements.monthlyJournal, versionId: ID.versions.software, title: "Monthly progress journal",
      recurrence: "monthly", due: null, dayOfMonth: true, reviewers: ["university_supervisor", "company_supervisor"],
    });
    await addRequirement(c, {
      id: ID.requirements.deliverable, versionId: ID.versions.software, title: "Project deliverable",
      recurrence: "once", due: "quarter", reviewers: ["university_supervisor", "company_supervisor"],
    });
    await addRequirement(c, {
      id: ID.requirements.overdueChecklist, versionId: ID.versions.software, title: "Safety checklist",
      recurrence: "once", due: "yesterday", reviewers: ["university_supervisor"],
    });
    await addRequirement(c, {
      id: ID.requirements.dataPortfolio, versionId: ID.versions.data, title: "Data portfolio",
      recurrence: "once", due: "fortnight", reviewers: ["university_supervisor"],
    });
    await publishRequirements(c, ID.versions.software);
    await publishRequirements(c, ID.versions.data);

    const studentProfiles = [
      [ID.students.one, ID.users.student1, ID.majors.software, "MASAR-DEMO-001"],
      [ID.students.two, ID.users.student2, ID.majors.data, "MASAR-DEMO-002"],
      [ID.students.three, ID.users.student3, ID.majors.software, "MASAR-DEMO-003"],
      [ID.students.documentQa, ID.users.studentDocumentQa, ID.majors.software, "MASAR-DEMO-004"],
    ] as const;
    for (const [profileId, userId, majorId, number] of studentProfiles) {
      await c.query(
        `INSERT INTO student_profiles(
           id,user_id,university_id,major_id,student_number,enrollment_status,
           major_confirmed_at,major_confirmed_by_user_id
         ) VALUES ($1,$2,$3,$4,$5,'active',now(),$6)
         ON CONFLICT (id) DO UPDATE SET major_confirmed_at=COALESCE(student_profiles.major_confirmed_at,now()),
           major_confirmed_by_user_id=COALESCE(student_profiles.major_confirmed_by_user_id,EXCLUDED.major_confirmed_by_user_id)
         WHERE student_profiles.user_id=EXCLUDED.user_id AND student_profiles.university_id=EXCLUDED.university_id
           AND student_profiles.major_id=EXCLUDED.major_id`,
        [profileId, userId, ID.university, majorId, number, ID.users.universityCoordinator],
      );
    }

    await addOpportunity(c, ID.opportunities.software, "Fictional Junior Software Intern", "A fictional opportunity for testing applications and coordinator review.", ID.users.companyCoordinator, 3);
    await addOpportunity(c, ID.opportunities.data, "Fictional Data Mapping Assistant", "A fictional opportunity linked to a pending university placement.", ID.users.companyCoordinator, 2);
    await c.query(
      `INSERT INTO opportunity_document_requirements(id,opportunity_id,name,instructions,is_mandatory,accepted_formats,sort_order)
       VALUES
         ($1,$3,'Optional sample portfolio','Use only fictional content.',false,ARRAY['pdf']::text[],0),
         ($2,$4,'Optional sample note','Use only fictional content.',false,ARRAY['pdf']::text[],0)
       ON CONFLICT (id) DO NOTHING`,
      [ID.opportunityRequirements.portfolio, ID.opportunityRequirements.optionalSample, ID.opportunities.software, ID.opportunities.data],
    );
    await addApplication(c, { id: ID.applications.review, opportunityId: ID.opportunities.software, studentId: ID.students.one, status: "under_review" });
    await addApplication(c, { id: ID.applications.accepted, opportunityId: ID.opportunities.data, studentId: ID.students.two, status: "accepted" });
    await addApplication(c, { id: ID.applications.secondStudent, opportunityId: ID.opportunities.software, studentId: ID.students.three, status: "submitted" });

    await addPlacement(c, { id: ID.placements.activeOne, studentId: ID.students.one, versionId: ID.versions.software, plannedStartOffsetDays: -1 });
    await addPlacement(c, { id: ID.placements.activeTwo, studentId: ID.students.two, versionId: ID.versions.data, plannedStartOffsetDays: -1 });
    await addPlacement(c, { id: ID.placements.suspended, studentId: ID.students.three, versionId: ID.versions.software, plannedStartOffsetDays: -1 });
    await addPlacement(c, { id: ID.placements.pendingCompany, studentId: ID.students.one, versionId: ID.versions.software });
    await addPlacement(c, {
      id: ID.placements.pendingUniversity, studentId: ID.students.two, versionId: ID.versions.data,
      status: "pending_university_approval", sourceApplicationId: ID.applications.accepted,
    });
    await addPlacement(c, {
      id: ID.placements.documentQa, studentId: ID.students.documentQa, versionId: ID.versions.software,
      plannedStartOffsetDays: -1,
    });

    for (const [id, placementId, side, actor] of [
      [ID.approvals.activeOneCompany, ID.placements.activeOne, "company", ID.users.companyCoordinator],
      [ID.approvals.activeOneUniversity, ID.placements.activeOne, "university", ID.users.universityCoordinator],
      [ID.approvals.activeTwoCompany, ID.placements.activeTwo, "company", ID.users.companyCoordinator],
      [ID.approvals.activeTwoUniversity, ID.placements.activeTwo, "university", ID.users.universityCoordinator],
      [ID.approvals.suspendedCompany, ID.placements.suspended, "company", ID.users.companyCoordinator],
      [ID.approvals.suspendedUniversity, ID.placements.suspended, "university", ID.users.universityCoordinator],
      [ID.approvals.pendingUniversityCompany, ID.placements.pendingUniversity, "company", ID.users.companyCoordinator],
      [ID.approvals.documentQaCompany, ID.placements.documentQa, "company", ID.users.companyCoordinator],
      [ID.approvals.documentQaUniversity, ID.placements.documentQa, "university", ID.users.universityCoordinator],
    ] as const) await addApproval(c, id, placementId, side, actor);

    const assignments = [
      [ID.supervisorAssignments.activeOneCompany, ID.placements.activeOne, ID.memberships.companySupervisor, "company", ID.users.companyCoordinator],
      [ID.supervisorAssignments.activeOneUniversity, ID.placements.activeOne, ID.memberships.universitySupervisor, "university", ID.users.universityCoordinator],
      [ID.supervisorAssignments.activeTwoCompany, ID.placements.activeTwo, ID.memberships.companySupervisor, "company", ID.users.companyCoordinator],
      [ID.supervisorAssignments.activeTwoUniversity, ID.placements.activeTwo, ID.memberships.universitySupervisor, "university", ID.users.universityCoordinator],
      [ID.supervisorAssignments.suspendedCompany, ID.placements.suspended, ID.memberships.companySupervisor, "company", ID.users.companyCoordinator],
      [ID.supervisorAssignments.suspendedUniversity, ID.placements.suspended, ID.memberships.universitySupervisor, "university", ID.users.universityCoordinator],
      [ID.supervisorAssignments.pendingUniversityCompany, ID.placements.pendingUniversity, ID.memberships.companySupervisor, "company", ID.users.companyCoordinator],
      [ID.supervisorAssignments.documentQaCompany, ID.placements.documentQa, ID.memberships.companySupervisor, "company", ID.users.companyCoordinator],
      [ID.supervisorAssignments.documentQaUniversity, ID.placements.documentQa, ID.memberships.universitySupervisor, "university", ID.users.universityCoordinator],
    ] as const;
    for (const [id, placementId, membershipId, type, assignedBy] of assignments) {
      await addSupervisor(c, { id, placementId, membershipId, type, assignedBy });
    }

    await activate(c, ID.placements.activeOne, ID.placementEvents.activeOne, ID.users.universityCoordinator, ID.university);
    await activate(c, ID.placements.activeTwo, ID.placementEvents.activeTwo, ID.users.universityCoordinator, ID.university);
    await activate(c, ID.placements.suspended, ID.placementEvents.suspended, ID.users.universityCoordinator, ID.university);
    await suspend(c, ID.placements.suspended);
    await activate(c, ID.placements.documentQa, ID.placementEvents.documentQa, ID.users.universityCoordinator, ID.university);

    await c.query(
      `INSERT INTO attendance_records(id,placement_id,attendance_date,attendance_status,hours,notes,recorded_by_user_id)
       SELECT $1,p.id,p.actual_start_date,'present',4,'Fictional first training day.', $3
        FROM training_placements p WHERE p.id=$2 AND p.status='in_progress'
       ON CONFLICT (id) DO NOTHING`,
      [ID.attendance.one, ID.placements.activeOne, ID.users.companySupervisor],
    );
    await c.query(
      `INSERT INTO attendance_records(id,placement_id,attendance_date,attendance_status,hours,notes,recorded_by_user_id)
       SELECT $1,p.id,p.actual_start_date,'present',5,'Fictional first training day.', $3
        FROM training_placements p WHERE p.id=$2 AND p.status='in_progress'
       ON CONFLICT (id) DO NOTHING`,
      [ID.attendance.two, ID.placements.activeTwo, ID.users.companySupervisor],
    );

    await addTrainingGroup(c, ID.placements.activeOne, ID.conversations.activeOne, ID.users.student1, ID.messages.activeOne, "Hello, this is a fictional development training conversation.");
    await addTrainingGroup(c, ID.placements.activeTwo, ID.conversations.activeTwo, ID.users.student2, ID.messages.activeTwo, "مرحبًا، هذه محادثة تدريبية تجريبية.");

    const trainingPlan = await c.query(
      `SELECT id FROM document_obligations WHERE placement_id=$1 AND training_requirement_id=$2 AND occurrence_number=1`,
      [ID.placements.activeOne, ID.requirements.trainingPlan],
    );
    const journal = await c.query(
      `SELECT id FROM document_obligations WHERE placement_id=$1 AND training_requirement_id=$2 ORDER BY occurrence_number LIMIT 1`,
      [ID.placements.activeOne, ID.requirements.monthlyJournal],
    );
    const deliverable = await c.query(
      `SELECT id FROM document_obligations WHERE placement_id=$1 AND training_requirement_id=$2 AND occurrence_number=1`,
      [ID.placements.activeOne, ID.requirements.deliverable],
    );
    const overdue = await c.query(
      `SELECT id FROM document_obligations WHERE placement_id=$1 AND training_requirement_id=$2 AND occurrence_number=1`,
      [ID.placements.activeOne, ID.requirements.overdueChecklist],
    );
    if (!trainingPlan.rows[0] || !journal.rows[0] || !deliverable.rows[0] || !overdue.rows[0]) {
      throw new Error("Activation did not generate all expected development document obligations.");
    }
    await addSubmission(c, {
      obligationId: trainingPlan.rows[0].id, submissionId: ID.submissions.trainingPlan,
      versionId: ID.submissionVersions.trainingPlan, objectKey: ID.documentFiles.trainingPlan,
      studentId: ID.users.student1, filename: "fictional-training-plan.pdf", fileTitle: "Fictional training plan",
    });
    await addSubmission(c, {
      obligationId: journal.rows[0].id, submissionId: ID.submissions.journal,
      versionId: ID.submissionVersions.journal, objectKey: ID.documentFiles.journal,
      studentId: ID.users.student1, filename: "fictional-monthly-journal.pdf", fileTitle: "Fictional monthly progress journal",
    });
    await addSubmission(c, {
      obligationId: deliverable.rows[0].id, submissionId: ID.submissions.deliverable,
      versionId: ID.submissionVersions.deliverable, objectKey: ID.documentFiles.deliverable,
      studentId: ID.users.student1, filename: "fictional-project-deliverable.pdf", fileTitle: "Fictional project deliverable",
    });
    await addReview(c, {
      id: ID.reviews.journal, versionId: ID.submissionVersions.journal,
      reviewerId: ID.users.companySupervisor, reviewerType: "company_supervisor",
      decision: "revision_requested", comments: "Please add one more fictional progress detail.",
    });
    await addReview(c, {
      id: ID.reviews.deliverableCompany, versionId: ID.submissionVersions.deliverable,
      reviewerId: ID.users.companySupervisor, reviewerType: "company_supervisor",
      decision: "approved", comments: "Fictional company review complete.",
    });
    await addReview(c, {
      id: ID.reviews.deliverableUniversity, versionId: ID.submissionVersions.deliverable,
      reviewerId: ID.users.universitySupervisor, reviewerType: "university_supervisor",
      decision: "approved", comments: "Fictional university review complete.",
    });
    const documentStates = await c.query(
      `SELECT tr.id,ob.status::text AS obligation_status,ds.status::text AS submission_status,
              ob.due_date < (now() AT TIME ZONE 'Asia/Amman')::date AS is_overdue
       FROM document_obligations ob
       JOIN training_requirements tr ON tr.id=ob.training_requirement_id
       LEFT JOIN document_submissions ds ON ds.obligation_id=ob.id
       WHERE ob.placement_id=$1 AND ob.occurrence_number=1 AND tr.id=ANY($2::uuid[])`,
      [ID.placements.activeOne, [
        ID.requirements.trainingPlan,
        ID.requirements.monthlyJournal,
        ID.requirements.deliverable,
        ID.requirements.overdueChecklist,
      ]],
    );
    const byRequirement = new Map(documentStates.rows.map((row: {
      id: string; obligation_status: string; submission_status: string | null; is_overdue: boolean;
    }) => [row.id, row]));
    if (documentStates.rowCount !== 4 || byRequirement.get(ID.requirements.overdueChecklist)?.is_overdue !== true) {
      throw new Error("Seeded document workflow records are missing or the overdue fixture is no longer overdue.");
    }
    const workflowFixtures = await c.query(
      `SELECT
         EXISTS (SELECT 1 FROM supervisor_assignments s JOIN training_placements p ON p.id=s.placement_id
           WHERE s.placement_id=$1 AND s.membership_id=$2 AND s.supervisor_type='university' AND s.ends_at IS NULL AND p.status='in_progress') AS active_student_assigned,
         EXISTS (SELECT 1 FROM document_obligations ob WHERE ob.placement_id=$1 AND ob.training_requirement_id=$3) AS active_student_submission_case,
         EXISTS (SELECT 1 FROM training_placements p JOIN document_obligations ob ON ob.placement_id=p.id
           WHERE p.id=$4 AND p.status='suspended' AND ob.training_requirement_id=$3) AS suspended_student_submission_case,
         EXISTS (SELECT 1 FROM training_placements p JOIN document_obligations ob ON ob.placement_id=p.id
           WHERE p.id=$5 AND ob.training_requirement_id=$6) AS approval_case`,
      [ID.placements.documentQa, ID.memberships.universitySupervisor, ID.requirements.overdueChecklist,
        ID.placements.suspended, ID.placements.activeTwo, ID.requirements.dataPortfolio],
    );
    const workflow = workflowFixtures.rows[0];
    if (!workflow.active_student_assigned || !workflow.active_student_submission_case
      || !workflow.suspended_student_submission_case || !workflow.approval_case) {
      throw new Error("Document workflow regression fixtures are missing an active assignment or scenario.");
    }
    await c.query("COMMIT");
  } catch (error) {
    await c.query("ROLLBACK");
    throw error;
  } finally {
    c.release();
  }
  process.stdout.write("Development seed complete. Existing rows were preserved; fixture rows are stable across reruns.\n");
  for (const account of accounts) process.stdout.write(`${account.role}\t${account.email}\t${account.password}\n`);
}

function parseResponseCookie(response: Response) {
  const raw = response.headers.get("set-cookie");
  const cookie = raw?.split(";")[0];
  if (!cookie) throw new Error("Login response did not return a session cookie.");
  return cookie;
}

async function verifyLogins() {
  const origin = "http://localhost:80";
  for (const account of accounts) {
    let cookie: string | undefined;
    try {
      const login = await fetch(`${origin}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-masar-request": "1" },
        body: JSON.stringify({ email: account.email, password: account.password }),
        signal: AbortSignal.timeout(15000),
      });
      if (!login.ok) throw new Error(`Login failed with HTTP ${login.status}.`);
      cookie = parseResponseCookie(login);
      const response = await fetch(`${origin}/api/auth/me`, {
        headers: { Cookie: cookie },
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(`Session check failed with HTTP ${response.status}.`);
      const me = await response.json() as { contexts?: { role: string }[] };
      if (!me.contexts?.some((context) => context.role === account.role)) {
        throw new Error(`Authenticated account is missing role ${account.role}.`);
      }
      process.stdout.write(`PASS ${account.role} ${account.email}\n`);
    } finally {
      if (cookie) {
        await fetch(`${origin}/api/auth/logout`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-masar-request": "1", Cookie: cookie },
          body: "{}",
          signal: AbortSignal.timeout(15000),
        });
      }
    }
  }
  process.stdout.write(`Verified ${accounts.length} test accounts through the running API login and session endpoints.\n`);
}

type TestSession = { account: Account; cookie: string; context: string };

async function developmentSession(account: Account): Promise<TestSession> {
  const origin = "http://localhost:80";
  const login = await fetch(`${origin}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-masar-request": "1" },
    body: JSON.stringify({ email: account.email, password: account.password }),
    signal: AbortSignal.timeout(15000),
  });
  if (!login.ok) throw new Error(`Document regression login failed for role ${account.role} (HTTP ${login.status}).`);
  const cookie = parseResponseCookie(login);
  const response = await fetch(`${origin}/api/auth/me`, {
    headers: { Cookie: cookie },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Document regression session check failed for role ${account.role}.`);
  const me = await response.json() as { contexts?: { key: string; role: string }[] };
  const context = me.contexts?.find((x) => x.role === account.role)?.key;
  if (!context) throw new Error(`Document regression account is missing role ${account.role}.`);
  return { account, cookie, context };
}

async function documentTestRequest(session: TestSession, route: string, options: {
  method?: "GET" | "POST";
  expectedStatus?: number;
  body?: unknown;
  file?: { bytes: Buffer; name: string };
} = {}) {
  const method = options.method ?? "GET";
  const headers: Record<string, string> = {
    Cookie: session.cookie,
    "x-masar-context": session.context,
    "x-masar-request": "1",
  };
  let body: FormData | string | undefined;
  if (options.file) {
    const form = new FormData();
    form.append("data", JSON.stringify(options.body ?? {}));
    form.append("file", new Blob([Uint8Array.from(options.file.bytes)], { type: "application/pdf" }), options.file.name);
    body = form;
  } else if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(options.body);
  }
  const response = await fetch(`http://localhost:80/api${route}`, {
    method, headers, body, signal: AbortSignal.timeout(20000),
  });
  const expected = options.expectedStatus ?? 200;
  if (response.status !== expected) {
    throw new Error(`${session.account.role} ${method} ${route}: expected HTTP ${expected}, received ${response.status}.`);
  }
  const contentType = response.headers.get("content-type") ?? "";
  const data = contentType.includes("application/json") ? await response.json() as Record<string, any> : null;
  return { response, data };
}

async function regressionUpload(session: TestSession, obligationId: string, pdf: Buffer) {
  return documentTestRequest(session, `/documents/${obligationId}/submit`, {
    method: "POST", file: { bytes: pdf, name: "fictional-document-regression.pdf" },
  });
}

async function testDevelopmentDocumentWorkflow() {
  const studentOne = accounts.find((x) => x.id === ID.users.studentDocumentQa)!;
  const studentTwo = accounts.find((x) => x.id === ID.users.student2)!;
  const studentThree = accounts.find((x) => x.id === ID.users.student3)!;
  const universitySupervisor = accounts.find((x) => x.role === "university_supervisor")!;
  const companySupervisor = accounts.find((x) => x.role === "company_supervisor")!;
  const sessions: TestSession[] = [];
  const sessionFor = async (account: Account) => {
    const found = sessions.find((s) => s.account.id === account.id);
    if (found) return found;
    const created = await developmentSession(account);
    sessions.push(created);
    return created;
  };
  const pdf = makePdf("Document workflow regression upload");
  const isRows = (x: unknown): x is Record<string, any>[] => Array.isArray(x);
  const docRows = async (session: TestSession, placementId: string) => {
    const { data } = await documentTestRequest(session, `/documents?placementId=${encodeURIComponent(placementId)}`);
    if (!isRows(data)) throw new Error("Documents list returned an unexpected response.");
    return data;
  };
  const notifications = async (session: TestSession) => {
    const { data } = await documentTestRequest(session, "/notifications");
    if (!isRows(data)) throw new Error("Notifications list returned an unexpected response.");
    return data;
  };
  const requireDoc = (rows: Record<string, any>[], title: string) => {
    const doc = rows.find((x) => x.title === title);
    if (!doc) throw new Error(`Development fixture is missing the ${title} obligation.`);
    return doc;
  };
  const assert: (condition: unknown, message: string) => asserts condition = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const newNotification = (rows: Record<string, any>[], before: Set<string>, type: string, title: string) =>
    rows.find((n) => !before.has(n.id) && n.type === type && n.params?.title === title);

  try {
    const student = await sessionFor(studentOne);
    const supervisor = await sessionFor(universitySupervisor);
    const company = await sessionFor(companySupervisor);
    let safety = requireDoc(await docRows(student, ID.placements.documentQa), "Safety checklist");
    if (!safety.canSubmit && ["under_review", "resubmitted"].includes(safety.state)) {
      const pendingDetail = await documentTestRequest(supervisor, `/documents/${safety.id}`);
      const pendingVersion = (pendingDetail.data as any)?.versions?.find((v: Record<string, any>) => v.current);
      assert(pendingDetail.data?.canReview && pendingVersion,
        "The QA student has a pending safety document but its assigned supervisor cannot review it.");
      await documentTestRequest(supervisor, `/documents/${safety.id}/review`, {
        method: "POST",
        body: { versionId: pendingVersion.id, decision: "revision_requested", comments: "Restore the fictional QA submission case for repeat testing." },
      });
      safety = requireDoc(await docRows(student, ID.placements.documentQa), "Safety checklist");
    }
    assert(safety.canSubmit && ["not_submitted", "revision_requested"].includes(safety.state),
      `The dedicated QA student's safety checklist is not submittable (state ${String(safety.state)}, canSubmit ${String(safety.canSubmit)}).`);
    const oldNotifications = new Set((await notifications(supervisor)).map((n) => n.id));
    await regressionUpload(student, safety.id, pdf);

    const reviewRow = (await docRows(supervisor, ID.placements.documentQa)).find((x) => x.id === safety.id);
    assert(reviewRow?.canReview && reviewRow.waitingFor.includes("university_supervisor"),
      "The assigned university supervisor did not receive the active document in the review queue.");
    const detail = (await documentTestRequest(supervisor, `/documents/${safety.id}`)).data;
    const current = detail?.versions?.find((v: Record<string, any>) => v.current);
    assert(detail?.canReview && current, "The supervisor could not open the submitted document's current version.");
    const file = await documentTestRequest(supervisor, `/files/submission/${current.id}`);
    assert(file.response.headers.get("content-type")?.toLowerCase().startsWith("application/pdf"),
      "The supervisor's current document version did not download as a PDF.");
    const fileBytes = Buffer.from(await file.response.arrayBuffer());
    assert(fileBytes.subarray(0, 4).toString() === "%PDF", "The downloaded current version is not a valid PDF.");
    await documentTestRequest(company, `/documents/${safety.id}`, { expectedStatus: 404 });

    const notification = newNotification(await notifications(supervisor), oldNotifications, "document_submitted", "Safety checklist");
    assert(notification?.link === `/documents/${safety.id}`,
      "The submission notification did not link directly to its document record.");
    const placement = await documentTestRequest(supervisor, `/placements/${ID.placements.documentQa}`);
    assert(placement.data?.id === ID.placements.documentQa,
      "The active student placement is not accessible to its assigned supervisor.");

    const trainingPlan = requireDoc(await docRows(student, ID.placements.documentQa), "Training plan");
    if (trainingPlan.canSubmit) await regressionUpload(student, trainingPlan.id, pdf);
    const universityPlan = (await docRows(supervisor, ID.placements.documentQa)).find((x) => x.id === trainingPlan.id);
    const companyPlan = (await docRows(company, ID.placements.documentQa)).find((x) => x.id === trainingPlan.id);
    assert(universityPlan?.canReview && companyPlan?.canReview,
      "Both assigned supervisors did not receive the dual-review document in their queues.");
    const [universityNotices, companyNotices] = await Promise.all([notifications(supervisor), notifications(company)]);
    assert(universityNotices.some((n) => n.type === "document_submitted" && n.params?.title === "Training plan" && n.link === `/documents/${trainingPlan.id}`)
      && companyNotices.some((n) => n.type === "document_submitted" && n.params?.title === "Training plan" && n.link === `/documents/${trainingPlan.id}`),
    "The dual-review submission did not notify both assigned supervisors with its document link.");
    const companyPlanDetail = (await documentTestRequest(company, `/documents/${trainingPlan.id}`)).data;
    assert(companyPlanDetail?.canReview && companyPlanDetail.versions?.some((v: Record<string, any>) => v.current),
      "The assigned company supervisor could not access the dual-review document's current version.");

    await documentTestRequest(supervisor, `/documents/${safety.id}/review`, {
      method: "POST",
      body: { versionId: current.id, decision: "revision_requested", comments: "Add one fictional safety detail." },
    });
    const revision = requireDoc(await docRows(student, ID.placements.documentQa), "Safety checklist");
    assert(revision.state === "revision_requested" && revision.canSubmit,
      "The student did not receive the revision request and resubmission permission.");

    const studentTwoSession = await sessionFor(studentTwo);
    const approvalCase = requireDoc(await docRows(studentTwoSession, ID.placements.activeTwo), "Data portfolio");
    if (approvalCase.state !== "approved") {
      if (approvalCase.canSubmit) await regressionUpload(studentTwoSession, approvalCase.id, pdf);
      const pending = (await docRows(supervisor, ID.placements.activeTwo)).find((x) => x.id === approvalCase.id);
      assert(pending?.canReview, "The assigned university supervisor could not review Student Two's approval-path document.");
      const pendingDetail = (await documentTestRequest(supervisor, `/documents/${approvalCase.id}`)).data;
      const approvalVersion = pendingDetail?.versions?.find((v: Record<string, any>) => v.current);
      assert(approvalVersion, "The approval-path document has no current version.");
      await documentTestRequest(supervisor, `/documents/${approvalCase.id}/review`, {
        method: "POST", body: { versionId: approvalVersion.id, decision: "approved" },
      });
    }
    const approved = requireDoc(await docRows(studentTwoSession, ID.placements.activeTwo), "Data portfolio");
    assert(approved.state === "approved" && !approved.canSubmit,
      "The authorized supervisor's approval was not reflected in the student record.");

    const suspendedStudent = await sessionFor(studentThree);
    const suspendedSafety = requireDoc(await docRows(suspendedStudent, ID.placements.suspended), "Safety checklist");
    assert(!suspendedSafety.canSubmit, "Suspended Student Three unexpectedly has document-submission permission.");
    const suspendedResult = await documentTestRequest(suspendedStudent, `/documents/${suspendedSafety.id}/submit`, {
      method: "POST", file: { bytes: pdf, name: "fictional-suspended-attempt.pdf" }, expectedStatus: 409,
    });
    assert(suspendedResult.data?.code === "not_allowed",
      "The suspended document submission was not rejected by the workflow rule.");
    process.stdout.write("PASS active submission and both assigned-supervisor notifications and review queues\n");
    process.stdout.write("PASS document link, current-version download and revision request\n");
    process.stdout.write("PASS authorized supervisor approval and student record update\n");
    process.stdout.write("PASS wrong-role access remains 404; suspended submission remains blocked\n");
    process.stdout.write("Development document workflow regression passed.\n");
  } finally {
    for (const session of sessions) {
      await fetch("http://localhost:80/api/auth/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-masar-request": "1", Cookie: session.cookie },
        body: "{}",
        signal: AbortSignal.timeout(15000),
      }).catch(() => undefined);
    }
  }
}

assertDevelopmentOnly();
try {
  if (mode === "--development-seed") await seed();
  else if (mode === "--development-verify") await verifyLogins();
  else await testDevelopmentDocumentWorkflow();
} finally {
  await pool.end();
}
