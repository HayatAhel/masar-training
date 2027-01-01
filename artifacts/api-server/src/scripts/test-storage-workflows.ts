import { createHash } from "node:crypto";
import { verifyPrivateBucket } from "../lib/storage";

type Account = { email: string; password: string; role: string };
type Session = Account & { cookie: string; context: string };
type Upload = { field: string; bytes: Buffer; name: string; type: string };

const accounts: Record<string, Account> = {
  student: { email: "student.document@masar.test.invalid", password: "Juniper-Cobalt-Path-96!", role: "student" },
  studentOne: { email: "student.one@masar.test.invalid", password: "Nahr-Cedar-Compass-71!", role: "student" },
  studentTwo: { email: "student.two@masar.test.invalid", password: "Olive-Quartz-Path-84!", role: "student" },
  studentThree: { email: "student.three@masar.test.invalid", password: "Maple-Lantern-Cove-53!", role: "student" },
  universityCoordinator: { email: "uni.coordinator@masar.test.invalid", password: "Amber-Lantern-Route-39!", role: "university_coordinator" },
  universitySupervisor: { email: "uni.supervisor@masar.test.invalid", password: "Cobalt-Garden-Maple-58!", role: "university_supervisor" },
  companyCoordinator: { email: "company.coordinator@masar.test.invalid", password: "Silver-Pomegranate-Path-62!", role: "company_coordinator" },
  platformAdmin: { email: "platform.admin@masar.test.invalid", password: "Violet-Canyon-Compass-83!", role: "platform_administrator" },
};

const ORIGIN = "http://localhost:80";
const STORAGE_BUCKET = "masar-private-files";
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const IDS = {
  documentPlacement: "b0000000-0000-4000-8000-000000000006",
  suspendedPlacement: "b0000000-0000-4000-8000-000000000003",
  seededPrivateFile: "d2000000-0000-4000-8000-000000000001",
};

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}
function hash(bytes: Buffer) {
  return createHash("sha256").update(bytes).digest("hex");
}
function makePdf(title: string) {
  const safeTitle = title.replace(/[()\\]/g, " ").replace(/[^\x20-\x7e]/g, " ");
  const stream = `BT /F1 16 Tf 72 720 Td (MASAR DEVELOPMENT QA) Tj 0 -28 Td /F1 12 Tf (${safeTitle}) Tj ET`;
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
function exactLimitPdf() {
  const base = makePdf("Exact ten mebibyte boundary");
  const marker = Buffer.from("%%EOF\n");
  const end = base.lastIndexOf(marker);
  const prefix = base.subarray(0, end);
  return Buffer.concat([prefix, Buffer.alloc(MAX_FILE_BYTES - prefix.length - marker.length, 0x20), marker]);
}

const docx = Buffer.from(
  "UEsDBBQAAAAIAI+mIV55bjPX6AAAAK0BAAATAAAAW0NvbnRlbnRfVHlwZXNdLnhtbH1QyU7DMBD9FWuuKHHggBCK0wPLETiUDxjZk8SqN3nc0v49Tlt6QIXjzFv1+tXeO7GjzDYGBbdtB4KCjsaGScHn+rV5AMEFg0EXAyk4EMNq6NeHRCyqNrCCuZT0KCXrmTxyGxOFiowxeyz1zJNMqDc4kbzrunupYygUSlMWDxj6Zxpx64p42df3qUcmxyCeTsQlSwGm5KzGUnG5C+ZXSnNOaKvyyOHZJr6pBJBXExbk74Cz7r0Ok60h8YG5vKGvLPkVs5Em6q2vyvZ/mys94zhaTRf94pZy1MRcF/euvSAebfjpL49zD99QSwMEFAAAAAgAj6YhXpv9N+qtAAAAKQEAAAsAAABfcmVscy8ucmVsc43POw7CMAwG4KtE3mlaBoRQ0y4IqSsqB7ASN61oHkrCo7cnAwNFDIy2f3+W6/ZpZnanECdnBVRFCYysdGqyWsClP232wGJCq3B2lgQsFKFt6jPNmPJKHCcfWTZsFDCm5A+cRzmSwVg4TzZPBhcMplwGzT3KK2ri27Lc8fBpwNpknRIQOlUB6xdP/9huGCZJRydvhmz6ceIrkWUMmpKAhwuKq3e7yCzwpuarF5sXUEsDBBQAAAAIAI+mIV4aU+yytAAAAPcAAAARAAAAd29yZC9kb2N1bWVudC54bWxFjs+KwjAQh18l5K6pHkRKW9nL3gQF9wHGZKyFZqbMRKtvv0ll2cs3zL+PX3N4xdE8UXRgau1mXVmD5DkM1Lf25/K92lujCSjAyIStfaPaQ9fMdWD/iEjJZAFpPbf2ntJUO6f+jhF0zRNS3t1YIqTcSu9mljAJe1TN/ji6bVXtXISBbFFeObxLnQqkIHVHUBBzG3zKAWHMWVigR3P+Mn8JGlcOC2Xh8q7o00ncMvh43X/m7hdQSwECFAMUAAAACACPpiFeeW4z1+gAAACtAQAAEwAAAAAAAAAAAAAAgAEAAAAAW0NvbnRlbnRfVHlwZXNdLnhtbFBLAQIUAxQAAAAIAI+mIV6b/TfqrQAAACkBAAALAAAAAAAAAAAAAACAARkBAABfcmVscy8ucmVsc1BLAQIUAxQAAAAIAI+mIV4aU+yytAAAAPcAAAARAAAAAAAAAAAAAACAAe8BAAB3b3JkL2RvY3VtZW50LnhtbFBLBQYAAAAAAwADALkAAADSAgAAAAA=",
  "base64",
);
const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAIAAAACAQMAAABIeJ9nAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAADUExURR9qhivJfK8AAAAHdElNRQfrAQEUNB5vgcoMAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDI3LTAxLTAxVDIwOjUyOjMwKzAwOjAwCoz2SgAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyNy0wMS0wMVQyMDo1MjozMCswMDowMHvRTvYAAAAodEVYdGRhdGU6dGltZXN0YW1wADIwMjctMDEtMDFUMjA6NTI6MzArMDA6MDAsxG8pAAAADElEQVQI12NgYGAAAAAEAAEnNCcKAAAAAElFTkSuQmCC",
  "base64",
);
const jpg = Buffer.from(
  "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/2wBDAQMDAwQDBAgEBAgQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/wAARCAACAAIDAREAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAABv/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAUAQEAAAAAAAAAAAAAAAAAAAAI/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8ARjuRD//Z",
  "base64",
);

function parseCookie(response: Response) {
  const value = response.headers.get("set-cookie")?.split(";")[0];
  if (!value) throw new Error("Login did not return a session cookie.");
  return value;
}

async function login(account: Account): Promise<Session> {
  const response = await fetch(`${ORIGIN}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-masar-request": "1" },
    body: JSON.stringify({ email: account.email, password: account.password }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Login failed for role ${account.role} (HTTP ${response.status}).`);
  const cookie = parseCookie(response);
  const meResponse = await fetch(`${ORIGIN}/api/auth/me`, { headers: { Cookie: cookie }, signal: AbortSignal.timeout(15_000) });
  if (!meResponse.ok) throw new Error(`Session check failed for role ${account.role}.`);
  const me = await meResponse.json() as { contexts?: { role: string; key: string }[] };
  const context = me.contexts?.find((item) => item.role === account.role)?.key;
  if (!context) throw new Error(`Test account is missing role ${account.role}.`);
  return { ...account, cookie, context };
}

async function apiRequest(session: Session, route: string, options: {
  method?: "GET" | "POST";
  body?: unknown;
  files?: Upload[];
  expectedStatus?: number;
  expectedCode?: string;
} = {}) {
  const method = options.method ?? "GET";
  const headers: Record<string, string> = {
    Cookie: session.cookie,
    "x-masar-context": session.context,
    "x-masar-request": "1",
  };
  let body: FormData | string | undefined;
  if (options.files?.length) {
    const form = new FormData();
    form.append("data", JSON.stringify(options.body ?? {}));
    for (const file of options.files) {
      form.append(file.field, new Blob([Uint8Array.from(file.bytes)], { type: file.type }), file.name);
    }
    body = form;
  } else if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(options.body);
  }
  const response = await fetch(`${ORIGIN}/api${route}`, { method, headers, body, signal: AbortSignal.timeout(90_000) });
  const raw = response.headers.get("content-type")?.includes("application/json") ? await response.json() as Record<string, any> : null;
  const expectedStatus = options.expectedStatus ?? 200;
  if (response.status !== expectedStatus) {
    throw new Error(`${session.role} ${method} ${route}: expected HTTP ${expectedStatus}, got ${response.status}${raw?.code ? ` (${raw.code})` : ""}.`);
  }
  if (options.expectedCode && raw?.code !== options.expectedCode) {
    throw new Error(`${session.role} ${method} ${route}: expected error ${options.expectedCode}, got ${String(raw?.code)}.`);
  }
  return { response, data: raw };
}

async function download(session: Session, route: string, expected: Buffer) {
  const { response } = await apiRequest(session, route);
  assert(response.headers.get("cache-control")?.includes("no-store"), `${route} did not use private no-store response caching.`);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert(hash(bytes) === hash(expected), `${route} returned bytes that do not match the uploaded file.`);
}

async function testDocumentPath(student: Session, supervisor: Session, suspendedStudent: Session) {
  const placement = IDS.documentPlacement;
  const list = await apiRequest(student, `/documents?placementId=${placement}`);
  const row = (list.data as any[]).find((item) => item.title === "Safety checklist");
  assert(row, "The active QA student is missing the Safety checklist obligation.");
  const filename = "fictional-storage-document.pdf";
  const pdf = makePdf("Private submission storage QA");
  const before = await apiRequest(student, `/documents/${row.id}`);
  let current = (before.data as any).versions?.find((version: any) => version.current);
  if (current?.file?.name !== filename) {
    assert(row.canSubmit, "The active QA student cannot submit the storage test document.");
    await apiRequest(student, `/documents/${row.id}/submit`, {
      method: "POST",
      files: [{ field: "file", bytes: pdf, name: filename, type: "application/pdf" }],
    });
  }
  const detail = await apiRequest(supervisor, `/documents/${row.id}`);
  current = (detail.data as any).versions?.find((version: any) => version.current);
  assert((detail.data as any).id === row.id && current, "Assigned supervisor cannot reach the current uploaded document.");
  assert(current.file.name === filename, "A different version became the current document during storage testing.");
  await download(supervisor, `/files/submission/${current.id}`, pdf);

  const notificationRows = await apiRequest(supervisor, "/notifications");
  assert((notificationRows.data as any[]).some((notice) => notice.type === "document_submitted" && notice.link === `/documents/${row.id}`),
    "The assigned supervisor has no notification linking to the submitted document.");

  if ((detail.data as any).canReview) {
    await apiRequest(supervisor, `/documents/${row.id}/review`, {
      method: "POST",
      body: { versionId: current.id, decision: "revision_requested", comments: "Fictional storage regression repeatability check." },
    });
  }
  const studentReady = (await apiRequest(student, `/documents/${row.id}`)).data as any;
  assert(studentReady.canSubmit, "The storage regression did not leave the QA obligation available for another test run.");
  const invalidBefore = studentReady;
  const invalid = await apiRequest(student, `/documents/${row.id}/submit`, {
    method: "POST",
    files: [{ field: "file", bytes: Buffer.from("not a PDF"), name: "invalid-storage-test.pdf", type: "application/pdf" }],
    expectedStatus: 400,
    expectedCode: "file_type",
  });
  assert(invalid.data?.code === "file_type", "Invalid file signature did not receive a clear validation error.");
  const invalidAfter = (await apiRequest(student, `/documents/${row.id}`)).data as any;
  assert(invalidBefore.versions.length === invalidAfter.versions.length, "A failed upload left a document version record.");

  const tooLarge = await apiRequest(student, `/documents/${row.id}/submit`, {
    method: "POST",
    files: [{ field: "file", bytes: Buffer.alloc(MAX_FILE_BYTES + 1), name: "over-limit.pdf", type: "application/pdf" }],
    expectedStatus: 413,
    expectedCode: "file_too_large",
  });
  assert(tooLarge.data?.code === "file_too_large", "An upload above 10 MiB was not rejected by the API.");
  const afterLimit = (await apiRequest(student, `/documents/${row.id}`)).data as any;
  assert(invalidAfter.versions.length === afterLimit.versions.length, "An over-limit upload left a document version record.");

  const suspended = await apiRequest(suspendedStudent, `/documents?placementId=${IDS.suspendedPlacement}`);
  const suspendedRow = (suspended.data as any[]).find((item) => item.title === "Safety checklist");
  assert(suspendedRow && !suspendedRow.canSubmit, "The suspended student unexpectedly has document submission permission.");
  await apiRequest(suspendedStudent, `/documents/${suspendedRow.id}/submit`, {
    method: "POST",
    files: [{ field: "file", bytes: pdf, name: "suspended-attempt.pdf", type: "application/pdf" }],
    expectedStatus: 409,
    expectedCode: "not_allowed",
  });
  process.stdout.write("PASS active PDF submission, assigned supervisor access, notification link, invalid and 10 MiB+1 rejection, and suspended-student denial\n");
}

async function testApplicationAttachment(student: Session, company: Session) {
  const opportunities = await apiRequest(student, "/opportunities");
  const opportunity = (opportunities.data as any[]).find((item) => item.title === "Fictional Junior Software Intern");
  assert(opportunity, "The seeded software opportunity is not available to the QA student.");
  const detail = await apiRequest(student, `/opportunities/${opportunity.id}`);
  const requirement = (detail.data as any).requirements?.find((item: any) => item.name === "Optional sample portfolio");
  assert(requirement, "The seeded opportunity is missing its optional portfolio requirement.");
  const filename = "masar-storage-exactly-10-mib.pdf";
  const pdf = exactLimitPdf();
  assert(pdf.length === MAX_FILE_BYTES, "The 10 MiB boundary fixture has an unexpected size.");
  const list = await apiRequest(student, "/applications");
  let app = (list.data as any[]).find((item) => item.opportunity.id === opportunity.id);
  if (!app) {
    const created = await apiRequest(student, `/opportunities/${opportunity.id}/apply`, {
      method: "POST",
      body: { coverNote: "Fictional storage regression attachment." },
      files: [{ field: requirement.id, bytes: pdf, name: filename, type: "application/pdf" }],
    });
    app = { id: created.data?.id };
  }
  assert(app?.id, "The QA application was not created or found.");
  const studentDetail = await apiRequest(student, `/applications/${app.id}`);
  const document = (studentDetail.data as any).documents?.find((item: any) => item.name === filename);
  assert(document, "The QA application does not contain the 10 MiB private attachment.");
  assert(document.size === MAX_FILE_BYTES, "The stored application attachment size differs from the 10 MiB boundary.");
  await download(student, `/files/application/${document.id}`, pdf);
  const companyDetail = await apiRequest(company, `/applications/${app.id}`);
  assert((companyDetail.data as any).documents?.some((item: any) => item.id === document.id),
    "The company coordinator cannot access the application attachment record.");
  await download(company, `/files/application/${document.id}`, pdf);
  process.stdout.write("PASS 10 MiB application attachment upload, database record, authorized student/company downloads, and byte-for-byte persistence\n");
}

async function testTemplate(universityCoordinator: Session, universitySupervisor: Session, student: Session) {
  const title = "Fictional Supabase storage QA template";
  const templates = await apiRequest(universityCoordinator, "/university/templates");
  let template = (templates.data as any[]).find((item) => item.title === title);
  if (!template) {
    const created = await apiRequest(universityCoordinator, "/university/templates", {
      method: "POST",
      body: { title },
      files: [{ field: "file", bytes: docx, name: "fictional-storage-template.docx", type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }],
    });
    const reloaded = await apiRequest(universityCoordinator, "/university/templates");
    template = (reloaded.data as any[]).find((item) => item.id === created.data?.id && item.title === title);
  }
  assert(template, "The university QA template was not persisted.");
  await download(universitySupervisor, `/files/template/${template.id}`, docx);
  await apiRequest(student, `/files/template/${template.id}`, { expectedStatus: 403 });
  process.stdout.write("PASS DOCX university template upload, assigned-organization review download, and student access restriction\n");
}

async function testMessageAttachment(student: Session, supervisor: Session) {
  const conversations = await apiRequest(student, "/conversations");
  const conversation = (conversations.data as any[]).find((item) => item.type === "training_group");
  assert(conversation, "The seeded student has no training-group conversation for attachment testing.");
  const marker = "Fictional Supabase storage QA attachment";
  let detail = await apiRequest(student, `/conversations/${conversation.id}`);
  let message = (detail.data as any).messages?.find((item: any) => item.body === marker);
  if (!message) {
    await apiRequest(student, `/conversations/${conversation.id}/messages`, {
      method: "POST",
      body: { body: marker },
      files: [{ field: "files", bytes: png, name: "fictional-storage-message.png", type: "image/png" }],
    });
    detail = await apiRequest(supervisor, `/conversations/${conversation.id}`);
    message = (detail.data as any).messages?.find((item: any) => item.body === marker);
  }
  const attachment = message?.attachments?.find((item: any) => item.name === "fictional-storage-message.png");
  assert(attachment, "The message attachment was not persisted for both conversation members.");
  await download(supervisor, `/files/message/${attachment.id}`, png);
  process.stdout.write("PASS PNG conversation attachment upload, member download, and content integrity\n");
}

async function testTicketAttachment(student: Session, otherStudent: Session, admin: Session) {
  const subject = "Fictional Supabase storage QA ticket";
  const tickets = await apiRequest(student, "/tickets");
  let ticket = (tickets.data as any[]).find((item) => item.subject === subject);
  if (!ticket) {
    const created = await apiRequest(student, "/tickets", {
      method: "POST",
      body: { category: "technical_issue", subject, description: "Fictional test of private ticket attachment storage." },
      files: [{ field: "files", bytes: jpg, name: "fictional-storage-ticket.jpg", type: "image/jpeg" }],
    });
    ticket = { id: created.data?.id };
  }
  assert(ticket?.id, "The support QA ticket was not created or found.");
  const detail = await apiRequest(student, `/tickets/${ticket.id}`);
  const attachment = (detail.data as any).attachments?.find((item: any) => item.name === "fictional-storage-ticket.jpg");
  assert(attachment, "The support QA ticket attachment was not persisted.");
  await download(student, `/files/ticket/${attachment.id}`, jpg);
  await download(admin, `/files/ticket/${attachment.id}`, jpg);
  await apiRequest(otherStudent, `/files/ticket/${attachment.id}`, { expectedStatus: 404 });
  process.stdout.write("PASS JPG support-ticket upload, requester/admin downloads, and non-owner denial\n");
}

async function verifyPrivateSeedObject() {
  const base = process.env.SUPABASE_URL;
  assert(base, "SUPABASE_URL is not configured.");
  const response = await fetch(`${new URL(base).origin}/storage/v1/object/public/${STORAGE_BUCKET}/${IDS.seededPrivateFile}`, {
    signal: AbortSignal.timeout(15_000),
  });
  await response.body?.cancel();
  assert(!response.ok, "A seeded private file is accessible without authentication.");
}

async function main() {
  if (process.argv[2] !== "--development-test-storage") throw new Error("Use the development-only storage regression command.");
  if (process.env.NODE_ENV === "production" || !process.env.REPLIT_DEV_DOMAIN
    || process.env.REPLIT_DEPLOYMENT_ID || process.env.REPLIT_DEPLOYMENT) {
    throw new Error("Refusing to run storage regressions outside the Replit development workspace.");
  }
  await verifyPrivateBucket();
  await verifyPrivateSeedObject();
  const sessions: Session[] = [];
  const session = async (name: keyof typeof accounts) => {
    let existing = sessions.find((item) => item.email === accounts[name].email);
    if (!existing) {
      existing = await login(accounts[name]);
      sessions.push(existing);
    }
    return existing;
  };
  try {
    await testDocumentPath(await session("student"), await session("universitySupervisor"), await session("studentThree"));
    await testApplicationAttachment(await session("student"), await session("companyCoordinator"));
    await testTemplate(await session("universityCoordinator"), await session("universitySupervisor"), await session("student"));
    await testMessageAttachment(await session("studentOne"), await session("universitySupervisor"));
    await testTicketAttachment(await session("student"), await session("studentTwo"), await session("platformAdmin"));
    process.stdout.write("Development Supabase storage integration tests passed. Fictional test artifacts remain available for repeat runs.\n");
  } finally {
    for (const item of sessions) {
      await fetch(`${ORIGIN}/api/auth/logout`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-masar-request": "1", Cookie: item.cookie },
        body: "{}",
        signal: AbortSignal.timeout(15_000),
      }).catch(() => undefined);
    }
  }
}

await main();
