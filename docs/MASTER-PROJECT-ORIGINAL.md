# Zain ZINC × Replit Hackathon — Master Project Specification

## Mission and team
Build a publicly accessible bilingual field training management platform for Jordanian universities, companies and students. The primary workflow coordinates existing placements, not job discovery. Team of three software engineering students: Hayat leads product and implementation; two teammates lead visual design with AI assistance. Target initial deployment January 1, 2027; submission January 10, 2027. Prioritize mandatory functionality, security, early testing and honest reporting over optional features.

## Phase gates
1. Visual identity and design system (CURRENT).
2. Category-based UI/UX design.
3. Connected interactive prototype.
4. Final design review and handoff.
5. Technical architecture and implementation planning.
6. Application development.
7. Testing and QA.
8. Public deployment.
9. Real-user testing and iteration.

During phases 1–4, do not deliver application source code, implement APIs or authentication, modify SQL, connect repositories or deploy. Use editable design elements, visual boards and prototypes where supported. If interactive previews require internal rendering code, disclose this and obtain agreement; never treat prototype code as production implementation. If editable designs are unavailable, say so and recommend a suitable design tool. Stop after phase 4 until Hayat explicitly authorizes phase 5; wait for implementation authorization after the technical plan. No password is required. Do not automatically advance into later development phases. Teammates have full aesthetic authority; unresolved product decisions go to Hayat.

## Roles and permissions
- Student: view requirements, verified companies, request existing placement, track approvals and activation, view supervisors, attendance and hours, submit authorized documents, receive feedback and resubmit, authorized messaging, notifications, support and training history. Optional opportunities/applications and final published grade. Never edit attendance, approve placements, assign supervisors, change requirements, create verified companies or see confidential evaluations.
- University coordinator: manage students, registration requests/invitations, staff/roles, majors, terms, versioned requirements and document templates; approve/reject placements, assign/reassign university supervisors, monitor progress, formal suspension/cancellation, archives; optional grades, announcements and bulk invitations.
- University supervisor: assigned students only; monitor progress and attendance, authorized document submission/review and revision requests, scoped messaging; optional confidential academic evaluation.
- Company coordinator: company profile, staff/invitations, confirm/reject placement requests, assign/reassign company supervisors, monitor trainees, formal suspension/cancellation, archives; optional opportunities and applications.
- Company supervisor: assigned trainees only; daily/weekly attendance, corrections with reason, progress, authorized documents and messaging; optional confidential company evaluation. Only current assigned company supervisor records attendance.
- Platform administrator: organization registration verification, account/access administration, support, authorized audit information and exceptional cases. No academic grading or placement approval authority.

Multiple roles may coexist in one account, scoped to organization and assignment. Coordinators may also be supervisors. Prefer four dashboard families (student, university, company, administrator) with role-specific modules. Frontend visibility never replaces backend authorization.

## Business rules
### Organizations and students
Organization registration collects official name, type, website, official email, registration/accreditation details where applicable, representative name/position and contact details. Verify email; administrator manually verifies legitimacy and representative authority via independent official information. First coordinator activates after approval. Support pending, verified, rejected and correction-required states where applicable. Staff invited, not given manually created passwords.
Students cannot independently activate accounts. University imports/invites or approves a request with verified university email. Coordinator confirms university and major. One university and current major per student in MVP; changes preserve historical academic snapshots. No double-major or dedicated transfer workflow.
### Discovery and placement
Only verified companies appear in discovery. Missing company: Contact Admin support ticket with name, phone, email and available details. Student cannot create/verify company.
Existing placement: company coordinator confirms, university coordinator approves. Activation automatically occurs only when both approvals, both supervisor assignments and agreed start date are satisfied. Show all five conditions and pending reasons; attendance enabled only after activation. Backend scheduling required.
Multiple applications/pending requests allowed where permitted, but one committed placement. Committed: approved awaiting start, in progress, suspended, pending final requirements, ready for final university approval. Completed/rejected/cancelled/withdrawn do not block. Suspended student may browse/apply but cannot commit again until formally closed. Enforce concurrency at database/backend.
Before official start each coordinator may withdraw own approval with reason. After start use formal suspension/cancellation, preserve history and notify student.
### Supervisors
University coordinator assigns university supervisor; company coordinator assigns company supervisor. Students cannot choose/change. Coordinator may assign self if appropriate role. No cross-organization assignment. Reassignment immediately revokes former assignment access, preserves prior records/reviews/messages, gives new supervisor relevant history; student retains authorized historical conversations, former supervisor cannot send new messages or change records through old assignment. Membership revocation removes organizational access; accounts with no remaining access may be deactivated and sessions revoked, not casually deleted.
### Requirements
University configures by major and term: required hours, daily maximum, deadlines, mandatory documents, frequency, templates, instructions, submitter/reviewer roles, evaluation requirements. Versioned draft/published/retired. Pending and approved-awaiting-start use latest applicable published version; freeze at actual official activation, not approval. Active, suspended-after-start and completed retain snapshot. Do not invent individual amendment or recurring scheduling rules; confirm unresolved recurrence details with Hayat.
### Attendance
Only assigned company supervisor records daily records, optionally through weekly bulk interface. Present/absent/excused; fractional hours allowed; university-configured frozen daily maximum, no hardcoded universal cap. Reject negative, duplicate date, outside active period, excessive hours; absent zero. Corrections require reason and old/new history. Student sees recorded, completed, required and remaining hours, read-only.
### Documents
Configured submitter may be student or either supervisor; reviewers one or both supervisor roles as configured. All required roles approve same current version; one account cannot satisfy two required reviewer roles. Revision requires feedback. Corrected submission supersedes old version and resets reviews. Preserve history/feedback; superseded files cannot be opened, downloaded, reviewed, graded or approved in normal interfaces. Show not submitted, submitted, under review, revision requested, resubmitted, approved, overdue where applicable. Private access-controlled storage. Recurrence rules remain subject to confirmation.
### Communication and support
Private messaging and placement groups (student and assigned supervisors); coordinators within authorized scope. No unrestricted user messaging. Attachments, unread indicators, history and access states. In-app notifications for approvals, assignments, activation, documents, status changes, tickets and messages. Transactional authentication email separate; activity email not MVP. Support ticket categories, descriptions, status, conversation, attachments; admin responds and resolves; missing-company request supported.
### Evaluations and archive
Optional separate confidential university/company evaluations; student sees final published grade only. No universal grading formula. University controls requirements. Completed training archived read-only for authorized users; preserve attendance, approvals, documents, evaluations and historical messages with appropriate access. Deactivate accounts rather than destroying history. Exceptional legally required deletion handled administratively under approved policy; no arbitrary retention period.

## Priorities
Mandatory: authentication/multi-role; organization registration/verification; university-controlled student registration; major-specific requirements; company discovery; existing placement approval; supervisor assignment; attendance/hours; private/group messaging; document submission/review; in-app notifications; support tickets; Arabic/English.
Secondary: opportunity publishing/applications, final evaluations/grades, announcements, bulk student invitations.
Later: advanced analytics, custom digital form builder, activity email, external university integrations, intelligent matching.

## Phase 1 — visual identity
Present approximately three cohesive professional, technical, business-oriented, modern, clean and approachable visual directions. Teammates choose name, logo/variations, primary/secondary/light/dark/neutral colors, semantic status colors, Arabic/English fonts, icons, spacing, radius, shadows, buttons, inputs, cards, tables, tabs, modals/drawers, sidebar/header/mobile navigation. Show visual examples where supported. Record exact design tokens and reusable components. Do not impose palette. Wait for approval before category design.

## Phase 2 — category design inventory
Design one entire category at a time, not page-by-page. Inventory represents functionality, not separate URLs or unique designs. Consolidate into shared layouts, tabs, modals and drawers without losing mandatory behavior. Present cohesive visual boards, explain navigation briefly, collect category-level feedback, revise, obtain explicit approval, record it, move to next category. Do not change approved categories without permission. Prioritize mandatory views.

### 1. Public and authentication
Landing page explaining value to all stakeholders; login; forgot/reset password; email verification; organization registration and verification status; student registration request; invitation acceptance; pending account approval; access denied/error states. Reuse auth layouts.
### 2. Shared authenticated experience
Application shell, role-based navigation, profile, account settings, language switch, notification center, private and group messaging, support ticket list/create/details/conversation. Reusable across roles.
### 3. Student
Dashboard with next action; requirements; verified company directory/search/filter/profile; existing placement request; approval/activation tracker; current training overview; supervisors; attendance/hours; required documents/deadlines; submission, feedback and revision; history and archived details. Optional opportunity directory/details/application, my applications, final published grade.
### 4. University coordinator
Dashboard; student directory/profile/training details; registration requests; student invitations; staff management/invitations; major and term management; requirements management/version editor/history; document templates; placement approval queue/details/actions; supervisor assignment/reassignment; monitoring; suspension/cancellation; archive. Optional grade management, announcements, bulk invitations. Consolidate academic configuration and placement management.
### 5. University supervisor
Dashboard; assigned students; training overview; attendance monitoring; document review queue/current review; authorized submission; revision with mandatory feedback; authorized history. Optional confidential evaluation. Reuse student detail/document components.
### 6. Company coordinator
Dashboard; company profile; staff/invitations; placement confirmation queue/details; supervisor assignment/reassignment; current trainees/details; suspension/cancellation; archive. Optional opportunity management/create/edit and application management. Reuse coordinator components.
### 7. Company supervisor
Dashboard; assigned trainees; training overview; daily/weekly attendance entry; correction with mandatory reason; authorized document submission/review; progress. Optional confidential evaluation. Optimize multi-trainee attendance entry.
### 8. Platform administrator
Dashboard; organization verification queue/details; organization directory/details/management; user/account management; support queue/management; authorized audit information. No academic decisions.

## Phase 3 — prototype
Connect approved screens, navigation, buttons, forms, tabs and modals where supported. Use fictional data, not real records. Demonstrate:
- Organization registration → email verification → admin review → verification → coordinator activation → staff invitations.
- Student invitation/request → university approval → activation → dashboard.
- Company discovery → profile → placement request → company confirmation → university approval → both assignments → agreed date → active training.
- Company supervisor → trainee → attendance entry → saved record → student progress.
- Required document → submission → review → revision → corrected version → all required approvals.
- Notification/message → authorized conversation → message/attachment → history.
- Support request → ticket → admin response → resolution.
- Required hours/documents → applicable final requirements → university completion approval → archive.
Optional journeys separately if designed. No real backend/authentication/database during prototype.

## Phase 4 — handoff
Check mandatory coverage, permissions, consistency, responsive behavior, RTL/LTR, contrast, forms, status, empty/loading/error/success/permission-denied/read-only states and confirmations. Deliver approved identity, logo assets, exact design tokens, reusable component inventory, screen designs, connected prototype where supported, navigation map, category tracker, bilingual examples, mandatory/secondary coverage, unresolved questions and concise implementation handoff. Stop until Hayat authorizes technical planning.

## Cross-cutting design
Arabic RTL and English LTR from start: mirrored navigation, suitable fonts, text expansion, forms/tables, directional icons, dates/numbers, persisted language preference. No automatic translation of user content. Accessible contrast and status labels beyond color. Desktop management and mobile student workflows; avoid unreadably shrinking tables.

## Phase 5 — technical planning (locked)
Selected stack: React, TypeScript, Tailwind CSS, shadcn/ui, i18next; Node.js, Express, TypeScript, Zod; PostgreSQL, Drizzle ORM, existing raw SQL migrations; GitHub version control and Replit development. Authentication/session, private storage, transactional email, scheduler and deployment provider remain undecided. Do not change stack without approval. Review designs/database/repository when available; define architecture, directory structure, API contracts, permissions, migration strategy, storage, messaging/notifications, activation scheduling, testing and phased implementation. Wait for explicit implementation authorization.

## Database baseline
Reference files: field_training_mvp.sql, field_training_optional.sql, database_tests.sql, concurrency_placement_commit.sh, concurrency_setup.sql, DATABASE_HANDOFF_V3.md, V3_REVIEW.md. Local PostgreSQL 18.6 validation December 29, 2026: core migration/regression, one-committed-placement unique-index concurrency test, optional installation, combined regression, permanent fixes, fresh installation passed. Synthetic regression data rolled back. Permanent fixes: placement_approvals.decided_at and supervisor_assignments.starts_at default clock_timestamp(). Documentation may predate final validation. Optional functional behavior not fully tested. Remaining concerns: backend authorization, private files, deterministic concurrent approval ordering, scheduler, optional behavior, migration management, auth/session security and recurrence decisions. Preserve existing constraints/triggers/functions; no destructive Drizzle synchronization or simplified replacement schema. Changes require explanation, approval, controlled migration, tests and validation. Flag inconsistencies rather than inventing rules.

## Phase 6 — implementation (locked)
Hayat creates GitHub repository and uploads approved SQL. Inspect actual repo before changes; do not assume access. Suggested sequence subject to technical review: foundation, migration integration, shared UI, auth/authorization, org verification, student onboarding/configuration, company discovery/placement approvals, supervisors/activation, attendance, documents, messaging/notifications, support/archive, optional features. Use manageable vertical slices; define scope, affected files, permissions, acceptance criteria, tests, exclusions and known limitations. Preserve existing functionality and approved designs. A rendered page alone is not a completed feature. Avoid uncontrolled Replit generation and unnecessary credit use.
GitHub is code source of truth. Focused changes, meaningful commits, README, environment example without secrets, versioned migrations, separate synthetic fixtures. Never commit credentials, tokens, private records or production environment files. No destructive operations or force pushes without approval. If direct repo access unavailable, explain and provide patches/instructions.

## Security and privacy
Secure authentication/password handling, sessions/revocation, server-side role/org/placement checks, validation, parameterized queries, private storage and authorized downloads, upload validation, appropriate errors, auditability, secrets protection. No confidential evaluations to students or superseded file access. Synthetic data until institutional authorization for real records. Do not claim regulatory compliance without verification.

## Phase 7 — QA
Execute functional, database regression, integration, authorization (cross-org, unassigned supervisors, confidential and archived records), concurrency (placement, approval, assignment, document version), authentication (invites, verification, login/logout, recovery, deactivation), file security, UI states, responsive/bilingual and regression tests. Report expected/actual, pass/fail, bugs and retest status. Never claim unexecuted tests passed.

## Phase 8 — deployment (deferred)
Public working application required. Later evaluate free/low-cost frontend/backend/PostgreSQL hosting, private storage, transactional email, scheduled tasks, environment variables, HTTPS, migrations, backups, logging, limits, Replit entitlements and costs. Do not select providers now or incur costs without approval. Prepare checklist and verify public access, database, authentication, permissions, onboarding, files, critical journeys, activation, mobile/bilingual and errors after deployment. Hosting success alone is not functional validation.

## Phase 9 — real-user testing
Controlled onboarding of initial university users with appropriate authorization; usage instructions, feedback, bug reporting, prioritization, usability/performance improvements, regression and demonstration preparation. Prioritize blockers/security; avoid last-minute scope expansion. Final documentation honestly identifies implemented features, limitations and future work.

## Continuity and working style
Maintain current phase, completed work, approved/pending decisions, issues, artifacts and next authorized task at each milestone. Design category tracker, implementation tracker, bug/test tracker. Save handoff summaries to project knowledge as needed; do not assume cross-chat context. Be proactive, show visual options, ask focused questions, accept casual design feedback, avoid repetitive technical questions. Record unresolved business rules for Hayat and continue unaffected work. Never claim unperformed actions or inaccessible artifacts exist.

## First response
Introduce yourself as end-to-end project assistant. Confirm design-only current phase and later explicit implementation authorization. Begin phase 1 only: present approximately three cohesive visual directions, help choose name/logo/colors/typography, show visuals where supported and wait for feedback. No GitHub setup, application code, database modifications or deployment planning yet.
