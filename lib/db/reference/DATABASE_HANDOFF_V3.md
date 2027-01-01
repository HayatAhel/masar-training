# DATABASE_HANDOFF_V2 — Jordanian University Field Training Management Platform

**Revision:** V3 focused correction candidate  
**Review date:** 2026-12-29  
**Database:** PostgreSQL  
**Selected ORM:** Drizzle ORM  
**Backend target:** Node.js, Express, TypeScript  
**Frontend target:** React, TypeScript  
**Deployment target:** Replit  
**Architecture:** Modular monolith  
**Target launch:** 2027-01-01  
**Hackathon deadline:** 2027-01-10  

> **Verification status: NOT EXECUTED.** The environment does not contain `psql`, `postgres`, `initdb`, Docker, or Podman. The revised SQL and tests have been statically inspected, but no PostgreSQL migration, fixture, negative test, concurrency test, or optional migration has been executed. Do not describe this package as production-ready.

## 1. Executive summary

This package revises the original PostgreSQL schema against the product owner's nine approved decisions B1–B9 and the fixed product scope. It preserves the modular-monolith approach and existing relational model rather than replacing the product design.

The core migration now includes database-side enforcement for committed-placement uniqueness (including suspended placements), approval withdrawal guards, activation and requirement freezing, organization/role-scoped supervisor assignments, configurable daily hour limits, audited attendance corrections, immutable published requirements, current/superseded document versions, required reviewer-role tracking, conversation membership periods, account-token binding, role/membership revocation effects, and archived-placement protection.

The optional migration remains separate and contains opportunities/applications, evaluations/criteria/answers, final grades, announcements and recipients. It is not a dependency of the core MVP migration.

The main remaining release blockers are listed in Section 13. Most importantly: recurring document-obligation scheduling semantics are not sufficiently defined to safely materialize all recurrence types; private object-storage authorization and revocation must be implemented; backend authorization and transaction boundaries do not yet exist in this database-only task; RLS is not implemented; and PostgreSQL execution evidence is absent.

## 2. Requirements and business rules

### 2.1 Approved B1–B9 decisions

| ID | Approved rule | Database implementation / boundary |
|---|---|---|
| B1 | One committed placement per student; suspended is committed; completed/rejected/cancelled/withdrawn do not block | Partial unique index `one_committed_placement_per_student_uq` covers `approved_awaiting_start`, `in_progress`, `pending_final_requirements`, `ready_for_university_approval`, `suspended`. The unique index is concurrency-safe; service must handle SQLSTATE `23505`. |
| B2 | Approval withdrawal only before official start, with reason; preserve old decisions and notify student | Append-only `placement_approvals`; `withdrawn` decision requires reason and is rejected after `actual_start_date` is set. Student notification is a backend transaction responsibility. |
| B3 | Activate only after both approvals, both supervisor assignments and agreed start date | `activate_training_placement(uuid)` locks placement, checks latest decisions and current assignments, freezes requirements, creates initial obligations atomically, and is idempotent. A scheduler/worker must call it; PostgreSQL does not wake itself at a date boundary. |
| B4 | One current major per student, university-controlled | Student/registration triggers validate university-major consistency; major university reassignment is blocked after references exist. Coordinator authorization remains backend-enforced. |
| B5 | Freeze requirements at official activation, not approval; immutable published content | Placement stores provisional `requirement_set_version_id` and immutable `frozen_requirement_set_version_id`. Activation freezes and creates obligations in one transaction. Published versions permit only published-to-retired metadata transition; child requirement definitions and template file identity are guarded. |
| B6 | Reassignment and membership termination revoke access but preserve history | Assignment history is ended, never deleted; role/membership revocation ends current assignments and closes placement-linked conversation membership periods. Account deactivation/session revocation occurs only if no other active membership roles, platform role or student profile remains. |
| B7 | All required reviewer roles approve the same current version; revision requires feedback and resets approvals | `required_reviewer_types`, one current version partial unique index, role-scoped review trigger, append-only reviews, version supersession and workflow reset. Backend/private-storage enforcement remains required. |
| B8 | Company supervisor records daily attendance; fractional hours; configurable max; corrections audited | Unique placement/date, non-negative numeric hours, absent=0, frozen version `daily_max_hours`, current assigned company supervisor check, correction function and append-only correction log. No universal 12-hour policy is imposed. |
| B9 | Completed records archived and read-only; no arbitrary deletion period | `archived_at` / `archived_by_user_id`, completed-only archive guard, placement no-delete trigger, and guards on attendance, documents and placement-linked messaging. Retention/deletion policy remains an institutional decision. |

### 2.2 Product scope

**Must-have:** authentication and multi-role permissions; organization registration/verification; university-controlled student registration; university/major requirements; company discovery; placement approvals; supervisor assignment; attendance/hours; private/group messaging; document submission/review; in-app notifications; support tickets; Arabic/English support.

**Should-have, separate migration:** opportunities/applications; final evaluations and grade publishing; coordinator announcements; bulk student invitations.

No advanced analytics, intelligent matching, external university integrations, custom form builder, or activity email notifications are added. Transactional authentication email remains distinct from activity notifications.

## 3. Architectural decisions

- PostgreSQL is the authoritative relational store.
- Drizzle ORM is selected. Raw SQL migrations are required for PostgreSQL enums, partial indexes, PL/pgSQL functions, triggers, exclusion-like range checks and deferred constraint triggers that are not fully represented by ordinary ORM schema declarations.
- Use one authoritative migration journal in the Drizzle migration workflow. Do not independently apply the same DDL through a second migration tool. Keep reviewed raw SQL migrations in the same ordered migration history.
- Keep a modular monolith: identity/access, organizations, academic requirements, placements, attendance, documents, messaging, notifications, support and audit modules.
- UUID primary keys; `timestamptz` for event timestamps; `date` for academic/training dates. Scheduled business dates must be interpreted in `Asia/Amman`.
- Organization isolation is logical and enforced by scoped membership/role checks and organization IDs. There is no schema-per-tenant model and no RLS policy in this revision.
- Files are stored outside PostgreSQL in private object storage. PostgreSQL stores private object keys and metadata, never public permanent URLs. Storage provider is not selected here.
- Password hashing, raw-token generation/hashing, session validation, upload scanning and signed-download issuance are backend responsibilities. Only token hashes are stored.
- The platform administrator role is global but does not grant automatic access to confidential academic evaluations, student documents or private conversations.

## 4. Complete ER diagram

The diagram includes core and optional tables. Field-level definitions, all constraints and referential actions are authoritative in the accompanying SQL migrations.

```mermaid
erDiagram
  users ||--o{ sessions : references
  users ||--o{ account_action_tokens : references
  organizations ||--o{ organization_members : references
  users ||--o{ organization_members : references
  users ||--o{ organization_members : references
  organization_members ||--o{ role_assignments : references
  users ||--o{ role_assignments : references
  users ||--o{ role_assignments : references
  users ||--o{ platform_role_assignments : references
  users ||--o{ platform_role_assignments : references
  users ||--o{ platform_role_assignments : references
  organizations ||--o{ invitations : references
  users ||--o{ invitations : references
  users ||--o{ invitations : references
  organizations ||--o{ organization_verification_requests : references
  users ||--o{ organization_verification_requests : references
  organization_verification_requests ||--o{ organization_verification_decisions : references
  users ||--o{ organization_verification_decisions : references
  organizations ||--o{ majors : references
  users ||--o{ student_profiles : references
  organizations ||--o{ student_profiles : references
  majors ||--o{ student_profiles : references
  users ||--o{ student_registration_requests : references
  organizations ||--o{ student_registration_requests : references
  majors ||--o{ student_registration_requests : references
  users ||--o{ student_registration_requests : references
  organizations ||--o{ academic_terms : references
  organizations ||--o{ requirement_sets : references
  majors ||--o{ requirement_sets : references
  academic_terms ||--o{ requirement_sets : references
  requirement_sets ||--o{ requirement_set_versions : references
  users ||--o{ requirement_set_versions : references
  organizations ||--o{ requirement_templates : references
  users ||--o{ requirement_templates : references
  requirement_set_versions ||--o{ training_requirements : references
  requirement_templates ||--o{ training_requirements : references
  student_profiles ||--o{ training_placements : references
  organizations ||--o{ training_placements : references
  requirement_set_versions ||--o{ training_placements : references
  requirement_set_versions ||--o{ training_placements : references
  users ||--o{ training_placements : references
  training_placements ||--o{ placement_approvals : references
  users ||--o{ placement_approvals : references
  training_placements ||--o{ supervisor_assignments : references
  organization_members ||--o{ supervisor_assignments : references
  users ||--o{ supervisor_assignments : references
  training_placements ||--o{ attendance_records : references
  users ||--o{ attendance_records : references
  attendance_records ||--o{ attendance_corrections : references
  users ||--o{ attendance_corrections : references
  training_placements ||--o{ document_obligations : references
  training_requirements ||--o{ document_obligations : references
  document_obligations ||--o{ document_submissions : references
  users ||--o{ document_submissions : references
  document_submissions ||--o{ submission_versions : references
  users ||--o{ submission_versions : references
  submission_versions ||--o{ document_reviews : references
  users ||--o{ document_reviews : references
  training_placements ||--o{ conversations : references
  users ||--o{ conversations : references
  conversations ||--o{ conversation_members : references
  users ||--o{ conversation_members : references
  users ||--o{ conversation_members : references
  conversations ||--o{ messages : references
  users ||--o{ messages : references
  messages ||--o{ message_attachments : references
  users ||--o{ message_attachments : references
  users ||--o{ notifications : references
  users ||--o{ support_tickets : references
  users ||--o{ support_tickets : references
  support_tickets ||--o{ support_ticket_messages : references
  users ||--o{ support_ticket_messages : references
  users ||--o{ audit_logs : references
  organizations ||--o{ audit_logs : references
  organizations ||--o{ opportunities : references
  users ||--o{ opportunities : references
  opportunities ||--o{ opportunity_applications : references
  student_profiles ||--o{ opportunity_applications : references
  users ||--o{ opportunity_applications : references
  organizations ||--o{ evaluation_templates : references
  evaluation_templates ||--o{ evaluation_criteria : references
  training_placements ||--o{ placement_evaluations : references
  evaluation_templates ||--o{ placement_evaluations : references
  users ||--o{ placement_evaluations : references
  placement_evaluations ||--o{ evaluation_answers : references
  evaluation_criteria ||--o{ evaluation_answers : references
  training_placements ||--o{ final_grades : references
  users ||--o{ final_grades : references
  organizations ||--o{ announcements : references
  users ||--o{ announcements : references
  announcements ||--o{ announcement_recipients : references
  users ||--o{ announcement_recipients : references
  student_registration_requests ||--o{ account_action_tokens : references
```

## 5. Complete data dictionary and schema inventory

The following is a complete field inventory extracted from the revised DDL. Each field is shown using its exact SQL column definition. Table-level primary keys, foreign keys, unique constraints, checks, partial indexes, trigger rules and delete actions are defined in `field_training_mvp.sql` and `field_training_optional.sql`; those files are authoritative if this narrative and the DDL ever diverge.

### 5.1 Core MVP tables

#### `users`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `email` | `text NOT NULL` |
| `email_normalized` | `text GENERATED ALWAYS AS (lower(btrim(email))) STORED` |
| `password_hash` | `text` |
| `display_name` | `text NOT NULL` |
| `preferred_language` | `text NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'ar'))` |
| `status` | `record_status NOT NULL DEFAULT 'active'` |
| `email_verified_at` | `timestamptz` |
| `last_login_at` | `timestamptz` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
| `updated_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `sessions`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE` |
| `token_hash` | `text NOT NULL UNIQUE` |
| `expires_at` | `timestamptz NOT NULL` |
| `revoked_at` | `timestamptz` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
| `last_seen_at` | `timestamptz` |

#### `account_action_tokens`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE` |
| `purpose` | `account_token_purpose NOT NULL` |
| `email_address` | `text` |
| `token_hash` | `text NOT NULL UNIQUE` |
| `expires_at` | `timestamptz NOT NULL` |
| `consumed_at` | `timestamptz` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `organizations`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `organization_type` | `organization_type NOT NULL` |
| `name` | `text NOT NULL` |
| `name_ar` | `text` |
| `official_website` | `text` |
| `official_email` | `text` |
| `official_email_normalized` | `text GENERATED ALWAYS AS ( CASE WHEN official_email IS NULL THEN NULL ELSE lower(btrim(official_email)) END ) STORED` |
| `approved_email_domain` | `text` |
| `registration_or_accreditation_reference` | `text` |
| `representative_position` | `text` |
| `description` | `text` |
| `city` | `text` |
| `status` | `record_status NOT NULL DEFAULT 'inactive'` |
| `verification_status` | `verification_status NOT NULL DEFAULT 'not_submitted'` |
| `verified_at` | `timestamptz` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
| `updated_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `organization_members`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `organization_id` | `uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT` |
| `user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `status` | `membership_status NOT NULL DEFAULT 'invited'` |
| `joined_at` | `timestamptz` |
| `revoked_at` | `timestamptz` |
| `revoked_by_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
| `updated_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `role_assignments`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `membership_id` | `uuid NOT NULL REFERENCES organization_members(id) ON DELETE RESTRICT` |
| `role` | `organization_role NOT NULL` |
| `granted_by_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |
| `granted_at` | `timestamptz NOT NULL DEFAULT now()` |
| `revoked_at` | `timestamptz` |
| `revoked_by_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |

#### `platform_role_assignments`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `role` | `platform_role NOT NULL` |
| `granted_by_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |
| `granted_at` | `timestamptz NOT NULL DEFAULT now()` |
| `revoked_at` | `timestamptz` |
| `revoked_by_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |

#### `invitations`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `organization_id` | `uuid REFERENCES organizations(id) ON DELETE RESTRICT` |
| `invitation_type` | `invitation_type NOT NULL` |
| `intended_role` | `organization_role` |
| `target_email` | `text NOT NULL` |
| `target_email_normalized` | `text GENERATED ALWAYS AS (lower(btrim(target_email))) STORED` |
| `token_hash` | `text NOT NULL UNIQUE` |
| `invited_by_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |
| `expires_at` | `timestamptz NOT NULL` |
| `accepted_at` | `timestamptz` |
| `accepted_by_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |
| `revoked_at` | `timestamptz` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `organization_verification_requests`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `organization_id` | `uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT` |
| `submitted_by_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `representative_name` | `text NOT NULL` |
| `representative_position` | `text NOT NULL` |
| `official_contact_email` | `text NOT NULL` |
| `evidence_object_key` | `text` |
| `evidence_description` | `text` |
| `status` | `verification_status NOT NULL DEFAULT 'submitted'` |
| `submitted_at` | `timestamptz NOT NULL DEFAULT now()` |
| `updated_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `organization_verification_decisions`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `request_id` | `uuid NOT NULL REFERENCES organization_verification_requests(id) ON DELETE RESTRICT` |
| `reviewer_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `decision` | `verification_status NOT NULL CHECK (decision IN ('under_review', 'more_information_required', 'approved', 'rejected'))` |
| `decision_notes` | `text` |
| `decided_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `majors`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `university_id` | `uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT` |
| `code` | `text NOT NULL` |
| `name` | `text NOT NULL` |
| `name_ar` | `text` |
| `status` | `record_status NOT NULL DEFAULT 'active'` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `student_profiles`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `uuid NOT NULL UNIQUE REFERENCES users(id) ON DELETE RESTRICT` |
| `university_id` | `uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT` |
| `major_id` | `uuid NOT NULL REFERENCES majors(id) ON DELETE RESTRICT` |
| `student_number` | `text` |
| `enrollment_status` | `text NOT NULL DEFAULT 'active' CHECK (enrollment_status IN ('active', 'inactive', 'graduated', 'suspended'))` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
| `updated_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `student_registration_requests`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `university_id` | `uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT` |
| `requested_major_id` | `uuid NOT NULL REFERENCES majors(id) ON DELETE RESTRICT` |
| `university_email` | `text NOT NULL` |
| `university_email_verified_at` | `timestamptz` |
| `status` | `registration_status NOT NULL DEFAULT 'requested'` |
| `decision_by_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |
| `decision_at` | `timestamptz` |
| `decision_reason` | `text` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
| `updated_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `academic_terms`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `university_id` | `uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT` |
| `term_code` | `text NOT NULL` |
| `name` | `text NOT NULL` |
| `starts_on` | `date NOT NULL` |
| `ends_on` | `date NOT NULL` |
| `status` | `record_status NOT NULL DEFAULT 'active'` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `requirement_sets`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `university_id` | `uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT` |
| `major_id` | `uuid NOT NULL REFERENCES majors(id) ON DELETE RESTRICT` |
| `academic_term_id` | `uuid NOT NULL REFERENCES academic_terms(id) ON DELETE RESTRICT` |
| `name` | `text NOT NULL` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `requirement_set_versions`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `requirement_set_id` | `uuid NOT NULL REFERENCES requirement_sets(id) ON DELETE RESTRICT` |
| `version_number` | `integer NOT NULL CHECK (version_number > 0)` |
| `status` | `text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'retired'))` |
| `required_total_hours` | `numeric(7,2) NOT NULL CHECK (required_total_hours >= 0)` |
| `daily_max_hours` | `numeric(5,2) NOT NULL CHECK (daily_max_hours > 0 AND daily_max_hours <= 24)` |
| `published_at` | `timestamptz` |
| `created_by_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `requirement_templates`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `university_id` | `uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT` |
| `title` | `text NOT NULL` |
| `object_key` | `text NOT NULL UNIQUE` |
| `original_filename` | `text NOT NULL` |
| `content_type` | `text NOT NULL` |
| `file_size_bytes` | `bigint NOT NULL CHECK (file_size_bytes > 0)` |
| `checksum_sha256` | `text` |
| `uploaded_by_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `training_requirements`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `requirement_set_version_id` | `uuid NOT NULL REFERENCES requirement_set_versions(id) ON DELETE RESTRICT` |
| `title` | `text NOT NULL` |
| `description` | `text` |
| `requirement_kind` | `text NOT NULL DEFAULT 'document' CHECK (requirement_kind IN ('document', 'hours', 'other'))` |
| `is_mandatory` | `boolean NOT NULL DEFAULT true` |
| `recurrence` | `requirement_recurrence NOT NULL DEFAULT 'once'` |
| `recurrence_interval` | `integer NOT NULL DEFAULT 1 CHECK (recurrence_interval > 0)` |
| `due_date` | `date` |
| `due_day_of_week` | `smallint CHECK (due_day_of_week BETWEEN 1 AND 7)` |
| `due_day_of_month` | `smallint CHECK (due_day_of_month BETWEEN 1 AND 31)` |
| `submitter` | `submitter_type NOT NULL DEFAULT 'student'` |
| `template_id` | `uuid REFERENCES requirement_templates(id) ON DELETE RESTRICT` |
| `template_object_key_snapshot` | `text` |
| `template_checksum_snapshot` | `text` |
| `template_title_snapshot` | `text` |
| `template_filename_snapshot` | `text` |
| `requires_university_review` | `boolean NOT NULL DEFAULT true` |
| `requires_company_review` | `boolean NOT NULL DEFAULT false` |
| `required_reviewer_types` | `reviewer_type[] NOT NULL DEFAULT ARRAY['university_supervisor']::reviewer_type[]` |
| `instructions` | `text` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `training_placements`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `student_profile_id` | `uuid NOT NULL REFERENCES student_profiles(id) ON DELETE RESTRICT` |
| `company_id` | `uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT` |
| `requirement_set_version_id` | `uuid NOT NULL REFERENCES requirement_set_versions(id) ON DELETE RESTRICT` |
| `frozen_requirement_set_version_id` | `uuid REFERENCES requirement_set_versions(id) ON DELETE RESTRICT` |
| `status` | `placement_status NOT NULL DEFAULT 'pending_company_approval'` |
| `planned_start_date` | `date` |
| `planned_end_date` | `date` |
| `actual_start_date` | `date` |
| `actual_end_date` | `date` |
| `archived_at` | `timestamptz` |
| `archived_by_user_id` | `uuid REFERENCES users(id) ON DELETE RESTRICT` |
| `student_note` | `text` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
| `updated_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `placement_approvals`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `placement_id` | `uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT` |
| `approval_type` | `approval_type NOT NULL` |
| `decision` | `approval_decision NOT NULL` |
| `decided_by_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `reason` | `text` |
| `decided_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `supervisor_assignments`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `placement_id` | `uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT` |
| `membership_id` | `uuid NOT NULL REFERENCES organization_members(id) ON DELETE RESTRICT` |
| `supervisor_type` | `supervisor_type NOT NULL` |
| `assigned_by_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `starts_at` | `timestamptz NOT NULL DEFAULT now()` |
| `ends_at` | `timestamptz` |
| `end_reason` | `text` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `attendance_records`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `placement_id` | `uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT` |
| `attendance_date` | `date NOT NULL` |
| `attendance_status` | `attendance_status NOT NULL` |
| `hours` | `numeric(5,2) NOT NULL DEFAULT 0` |
| `notes` | `text` |
| `recorded_by_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
| `updated_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `attendance_corrections`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `attendance_record_id` | `uuid NOT NULL REFERENCES attendance_records(id) ON DELETE RESTRICT` |
| `changed_by_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `old_status` | `attendance_status NOT NULL` |
| `new_status` | `attendance_status NOT NULL` |
| `old_hours` | `numeric(5,2) NOT NULL` |
| `new_hours` | `numeric(5,2) NOT NULL` |
| `old_notes` | `text` |
| `new_notes` | `text` |
| `reason` | `text NOT NULL` |
| `changed_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `document_obligations`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `placement_id` | `uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT` |
| `training_requirement_id` | `uuid NOT NULL REFERENCES training_requirements(id) ON DELETE RESTRICT` |
| `occurrence_number` | `integer NOT NULL DEFAULT 1 CHECK (occurrence_number > 0)` |
| `title` | `text NOT NULL` |
| `due_date` | `date` |
| `is_mandatory` | `boolean NOT NULL DEFAULT true` |
| `status` | `obligation_status NOT NULL DEFAULT 'not_submitted'` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
| `updated_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `document_submissions`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `obligation_id` | `uuid NOT NULL REFERENCES document_obligations(id) ON DELETE RESTRICT` |
| `submitted_by_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `status` | `submission_status NOT NULL DEFAULT 'submitted_under_review'` |
| `submitted_at` | `timestamptz NOT NULL DEFAULT now()` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `submission_versions`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `submission_id` | `uuid NOT NULL REFERENCES document_submissions(id) ON DELETE RESTRICT` |
| `version_number` | `integer NOT NULL CHECK (version_number > 0)` |
| `object_key` | `text NOT NULL UNIQUE` |
| `original_filename` | `text NOT NULL` |
| `content_type` | `text NOT NULL` |
| `file_size_bytes` | `bigint NOT NULL CHECK (file_size_bytes > 0)` |
| `checksum_sha256` | `text` |
| `uploaded_by_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `uploaded_at` | `timestamptz NOT NULL DEFAULT now()` |
| `is_current` | `boolean NOT NULL DEFAULT true` |
| `superseded_at` | `timestamptz` |

#### `document_reviews`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `submission_version_id` | `uuid NOT NULL REFERENCES submission_versions(id) ON DELETE RESTRICT` |
| `reviewer_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `reviewer_type` | `reviewer_type NOT NULL` |
| `decision` | `review_decision NOT NULL` |
| `comments` | `text` |
| `reviewed_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `conversations`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `conversation_type` | `conversation_type NOT NULL` |
| `placement_id` | `uuid REFERENCES training_placements(id) ON DELETE RESTRICT` |
| `title` | `text` |
| `created_by_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `conversation_members`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `conversation_id` | `uuid NOT NULL REFERENCES conversations(id) ON DELETE RESTRICT` |
| `user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `active_from` | `timestamptz NOT NULL DEFAULT now()` |
| `active_until` | `timestamptz` |
| `can_read_history` | `boolean NOT NULL DEFAULT false` |
| `last_read_at` | `timestamptz` |
| `added_by_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `messages`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `conversation_id` | `uuid NOT NULL REFERENCES conversations(id) ON DELETE RESTRICT` |
| `sender_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `body` | `text` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
| `edited_at` | `timestamptz` |

#### `message_attachments`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `message_id` | `uuid NOT NULL REFERENCES messages(id) ON DELETE RESTRICT` |
| `object_key` | `text NOT NULL UNIQUE` |
| `original_filename` | `text NOT NULL` |
| `content_type` | `text NOT NULL` |
| `file_size_bytes` | `bigint NOT NULL CHECK (file_size_bytes > 0)` |
| `checksum_sha256` | `text` |
| `uploaded_by_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `notifications`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `recipient_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE` |
| `event_type` | `text NOT NULL` |
| `title` | `text NOT NULL` |
| `body` | `text` |
| `target_type` | `text` |
| `target_id` | `uuid` |
| `dedupe_key` | `text NOT NULL` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
| `read_at` | `timestamptz` |

#### `support_tickets`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `requester_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `category` | `ticket_category NOT NULL DEFAULT 'other'` |
| `status` | `ticket_status NOT NULL DEFAULT 'submitted'` |
| `subject` | `text NOT NULL` |
| `description` | `text NOT NULL` |
| `suggested_company_name` | `text` |
| `contact_person` | `text` |
| `contact_email` | `text` |
| `contact_phone` | `text` |
| `contact_website` | `text` |
| `internal_notes` | `text` |
| `assigned_support_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
| `updated_at` | `timestamptz NOT NULL DEFAULT now()` |
| `resolved_at` | `timestamptz` |

#### `support_ticket_messages`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `ticket_id` | `uuid NOT NULL REFERENCES support_tickets(id) ON DELETE RESTRICT` |
| `author_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `body` | `text NOT NULL` |
| `is_internal` | `boolean NOT NULL DEFAULT false` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `audit_logs`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `actor_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |
| `action` | `text NOT NULL` |
| `target_type` | `text NOT NULL` |
| `target_id` | `uuid` |
| `organization_id` | `uuid REFERENCES organizations(id) ON DELETE SET NULL` |
| `before_data` | `jsonb` |
| `after_data` | `jsonb` |
| `reason` | `text` |
| `ip_address` | `inet` |
| `user_agent` | `text` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
### 5.2 Optional tables

Optional table inventory: `opportunities`, `opportunity_applications`, `evaluation_templates`, `evaluation_criteria`, `placement_evaluations`, `evaluation_answers`, `final_grades`, `announcements`, `announcement_recipients`.

#### `opportunities`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `company_id` | `uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT` |
| `title` | `text NOT NULL` |
| `description` | `text NOT NULL` |
| `location` | `text` |
| `employment_type` | `text` |
| `available_positions` | `integer CHECK (available_positions IS NULL OR available_positions > 0)` |
| `application_deadline` | `timestamptz` |
| `status` | `opportunity_status NOT NULL DEFAULT 'draft'` |
| `published_at` | `timestamptz` |
| `created_by_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |
| `updated_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `opportunity_applications`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `opportunity_id` | `uuid NOT NULL REFERENCES opportunities(id) ON DELETE RESTRICT` |
| `student_profile_id` | `uuid NOT NULL REFERENCES student_profiles(id) ON DELETE RESTRICT` |
| `status` | `application_status NOT NULL DEFAULT 'submitted'` |
| `cover_note` | `text` |
| `submitted_at` | `timestamptz NOT NULL DEFAULT now()` |
| `decided_at` | `timestamptz` |
| `decided_by_user_id` | `uuid REFERENCES users(id) ON DELETE SET NULL` |
| `decision_note` | `text` |

#### `evaluation_templates`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `university_id` | `uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT` |
| `name` | `text NOT NULL` |
| `version_number` | `integer NOT NULL DEFAULT 1 CHECK (version_number > 0)` |
| `is_active` | `boolean NOT NULL DEFAULT true` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `evaluation_criteria`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `template_id` | `uuid NOT NULL REFERENCES evaluation_templates(id) ON DELETE RESTRICT` |
| `criterion_text` | `text NOT NULL` |
| `criterion_text_ar` | `text` |
| `sort_order` | `integer NOT NULL DEFAULT 0` |
| `max_score` | `numeric(6,2) NOT NULL CHECK (max_score > 0)` |
| `weight` | `numeric(7,4) NOT NULL DEFAULT 1 CHECK (weight >= 0)` |

#### `placement_evaluations`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `placement_id` | `uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT` |
| `template_id` | `uuid NOT NULL REFERENCES evaluation_templates(id) ON DELETE RESTRICT` |
| `evaluator_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `evaluator_type` | `evaluator_type NOT NULL` |
| `status` | `evaluation_status NOT NULL DEFAULT 'draft'` |
| `submitted_at` | `timestamptz` |
| `published_at` | `timestamptz` |
| `confidential_comments` | `text` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `evaluation_answers`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `evaluation_id` | `uuid NOT NULL REFERENCES placement_evaluations(id) ON DELETE RESTRICT` |
| `criterion_id` | `uuid NOT NULL REFERENCES evaluation_criteria(id) ON DELETE RESTRICT` |
| `score` | `numeric(7,2) NOT NULL CHECK (score >= 0)` |
| `comments` | `text` |

#### `final_grades`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `placement_id` | `uuid NOT NULL UNIQUE REFERENCES training_placements(id) ON DELETE RESTRICT` |
| `entered_by_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `grade_value` | `text NOT NULL` |
| `grade_numeric` | `numeric(7,2)` |
| `published_at` | `timestamptz` |
| `publication_status` | `text NOT NULL DEFAULT 'draft' CHECK (publication_status IN ('draft', 'published', 'withheld'))` |
| `entered_at` | `timestamptz NOT NULL DEFAULT now()` |
| `updated_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `announcements`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `organization_id` | `uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT` |
| `created_by_user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `title` | `text NOT NULL` |
| `body` | `text NOT NULL` |
| `status` | `announcement_status NOT NULL DEFAULT 'draft'` |
| `published_at` | `timestamptz` |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` |

#### `announcement_recipients`
| Column | SQL definition |
|---|---|
| `id` | `uuid PRIMARY KEY DEFAULT gen_random_uuid()` |
| `announcement_id` | `uuid NOT NULL REFERENCES announcements(id) ON DELETE CASCADE` |
| `user_id` | `uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT` |
| `delivered_at` | `timestamptz` |
| `read_at` | `timestamptz` |


### 5.3 Core table groups

- Identity and authentication: `users`, `sessions`, `account_action_tokens`.
- Organizations and authorization: `organizations`, `organization_members`, `role_assignments`, `platform_role_assignments`, `invitations`.
- Verification and student onboarding: `organization_verification_requests`, `organization_verification_decisions`, `student_registration_requests`, `student_profiles`.
- Academic configuration: `majors`, `academic_terms`, `requirement_sets`, `requirement_set_versions`, `requirement_templates`, `training_requirements`.
- Placement lifecycle: `training_placements`, `placement_approvals`, `supervisor_assignments`.
- Attendance: `attendance_records`, `attendance_corrections`.
- Documents: `document_obligations`, `document_submissions`, `submission_versions`, `document_reviews`.
- Communication: `conversations`, `conversation_members`, `messages`, `message_attachments`, `notifications`.
- Support and audit: `support_tickets`, `support_ticket_messages`, `audit_logs`.

## 6. Complete PostgreSQL DDL and migration order

1. `field_training_mvp.sql` — complete ordered core migration. Apply to a new, empty disposable PostgreSQL database first.
2. `field_training_optional.sql` — separate optional migration; apply only after the core migration and only when the should-have features are accepted into the release scope.
3. `database_tests.sql` — synthetic fixture and assertion suite; it wraps all fixtures in a transaction and rolls them back.
4. `concurrency_placement_commit.sh` — separate-session test for the partial unique placement constraint. Requires a disposable database and pre-existing synthetic IDs supplied through environment variables.

Both migrations use explicit transactions. The SQL is not yet verified against a live PostgreSQL engine. `CREATE EXTENSION pgcrypto` is required for `gen_random_uuid()` on supported PostgreSQL versions; confirm extension privileges in the target Replit database.

## 7. Authorization and security

### 7.1 Roles

| Role | Scope | Key permitted actions | Explicit restrictions |
|---|---|---|---|
| Student | Own student profile and placements | View own placement, hours, documents, messages, notifications and published final grade | Cannot assign supervisors, approve placements, record attendance, change major or view confidential evaluations |
| University coordinator | One university membership | Manage majors/requirements; approve/withdraw university approval; assign university supervisor; configure document requirements; manage university-side records | Cannot operate outside own university; no unrestricted platform-wide access |
| University supervisor | Assigned placement(s) | Review required documents; access assigned placement records | Access ends on assignment end; cannot act as company supervisor absent a separate role/assignment |
| Company coordinator | One company membership | Approve/withdraw company approval; assign company supervisor; manage company-side placement actions | Cannot operate outside own company |
| Company supervisor | Assigned placement(s) | Record/correct attendance; review required documents; access assigned placement records | Access ends on assignment end; cannot access unrelated placements |
| Platform administrator | Global operational scope | Platform operations and organization verification/support actions | No automatic read access to confidential academic evaluations, private conversations or student documents |

A user may hold multiple roles, including roles in multiple organizations. Authorization is based on active membership + active role assignment + resource scope + current supervisor assignment where relevant. Do not infer authorization from a user ID or frontend role flag alone.

### 7.2 Enforcement boundaries

| Rule / action | PostgreSQL | Transactional service | Backend authorization | Private storage / policy |
|---|---|---|---|---|
| One committed placement | Partial unique index | Lock student/placement and handle unique conflict | Confirm student identity | — |
| Approval decisions | Scoped actor trigger; append-only history; withdrawal guard | Update placement state and create notification atomically | Verify coordinator membership and organization | — |
| Official activation | `activate_training_placement()` and row lock | Worker retries idempotently; schedule due placements | Worker service identity; prevent client invocation | — |
| Supervisor assignment | Organization/role/scope trigger; one current assignment | End old assignment and create new one in one transaction | Coordinator of same organization | Revoke prior supervisor's object access |
| Membership/role revocation | Triggers end assignments and conversation periods | Reconcile account/session state | Re-check authorization on every request | Revoke/expire access grants and signed URLs |
| Attendance | Unique date, nonnegative, frozen daily max, current company supervisor | Use `correct_attendance()` and transaction | Only assigned company supervisor | — |
| Documents | Version uniqueness/current state, required role, immutable review history | Lock submission; add next version; evaluate all roles | Submitter/reviewer authorization | Private object ACL; no download of superseded versions |
| Messaging | Membership period structure; attachment-only consistency | Message creation + attachments atomically | Active membership and placement access | Authorize every attachment fetch |
| Archive | Placement no-delete and read-only guards; child guards | Archive completed placement and audit it | Deny all ordinary writes | Keep archived objects private |
| Support | Referential integrity | Workflow and assignment | Internal notes/messages restricted to support staff | — |
| Audit | Append-only trigger | Write audit event in same business transaction | Restrict audit read access | Minimize sensitive payloads |

### 7.3 RLS and privilege limitation

Row-level security is **not implemented**. Do not claim that foreign keys, triggers or Drizzle relations enforce user permissions. Until RLS is deliberately designed and tested, the backend must apply organization/resource authorization to every read and write, use parameterized queries, avoid unrestricted database credentials, and expose only narrowly scoped repository/service methods. Table owner/superuser bypass and direct SQL access remain privileged operational risks.

The `correct_attendance()` function uses a transaction-local guard setting, but that setting is not a security boundary against a database role that can freely update the table or set arbitrary custom GUCs. The deployment database role must be denied direct attendance UPDATE and granted only the required function execution; the app role must not own the tables. Final GRANT/REVOKE statements must be authored after the actual Replit database role name is known.

### 7.4 Private storage requirements

- Use private buckets/containers only.
- Generate unguessable object keys; never use user-provided filenames as keys.
- Validate file size, content type and malware status before making an object available.
- Resolve object key to a resource, then authorize the requesting user on every upload/download.
- Do not issue long-lived public URLs. Use short-lived signed URLs or an authenticated streaming proxy.
- On supervisor reassignment, membership revocation, document supersession and archive, revoke or stop issuing access grants immediately. Previously issued signed URLs must have a sufficiently short lifetime or a revocable proxy layer.
- Superseded versions remain private and archived; normal UI/API paths must not return their keys or download URLs.

## 8. Workflow state machines

### 8.1 Placement

`draft → pending_company_approval → pending_university_approval → approved_awaiting_start → in_progress → pending_final_requirements → ready_for_university_approval → completed`.

Terminal/exception outcomes: `rejected`, `cancelled`, `withdrawn`; `suspended` pauses a committed placement and blocks another placement until formally closed. The exact transition matrix (including which actor can move from each state) must be implemented in the service layer; the SQL enum and unique index do not by themselves enforce every transition.

### 8.2 Approval

Each company/university approval decision is append-only: `approved`, `rejected`, `returned_for_changes`, or `withdrawn`. The latest decision per approval type controls activation. Withdrawal is allowed only before `actual_start_date` and requires a nonblank reason. The backend must update the placement's pending status and create the student's in-app notification in the same transaction.

### 8.3 Activation

A scheduled worker periodically selects due, eligible placements and calls `activate_training_placement(placement_id)`. The function locks the placement row, checks latest company and university decisions, checks both current supervisor assignments, checks the agreed start date in `Asia/Amman`, requires a published requirement version, sets actual start and frozen requirement version, creates the initial document obligations using `ON CONFLICT DO NOTHING`, and commits as one transaction. A repeated call returns `false` once activated. Worker retry is safe; duplicate obligations are constrained by a unique key.

**Operational requirement:** use a durable scheduled job/queue with retry, observability and a dead-letter/error path. Replit scheduler/cron mechanism is not selected in this database-only task.

### 8.4 Requirements

Draft versions can be edited. Publishing makes version content immutable. A published version may be retired without changing its historical content. Before activation, the placement's provisional version may be updated to the latest applicable published version. At activation, the highest published version number within the provisional requirement set is selected and frozen. Suspension does not clear the frozen version. A completed/archived placement keeps the same reference.

### 8.5 Documents

An obligation may receive one submission record. Submission versions are sequential and only one version is current. Uploading the next version locks the submission, supersedes the prior current version and resets the submission/obligation workflow. Reviews attach to a version, not the submission. All required reviewer roles must approve the same current version. One user cannot satisfy multiple reviewer-role requirements for the same version. `revision_requested` requires feedback. `rejected` is represented separately; product owner must confirm whether rejection is terminal or whether it should always lead to another revision.

### 8.6 Attendance

Only the currently assigned company supervisor may create/update a daily record. One row exists per placement/date. Absence is zero hours. The maximum is read from the frozen requirement version. Corrections must call `correct_attendance()` and preserve old/new status, hours, notes, actor and reason.

### 8.7 Membership and supervisor lifecycle

Supervisor reassignment ends the old assignment (timestamp + reason), closes all active membership periods for the old supervisor in placement-linked conversations, and creates a new assignment. Organization membership revocation/suspension ends affected assignments. Role revocation ends assignments for that role. Account deactivation and session revocation happen only when no other valid role/student profile remains.

### 8.8 Archive

Only completed placements can be archived. `archived_at` and `archived_by_user_id` are retained. Archived placements cannot be updated/deleted through ordinary database workflows; attendance, documents and placement-linked messaging are guarded. Backend must additionally deny ordinary reads/writes based on role and retention policy. Archive never restores access to former supervisors or superseded versions.

## 9. Data integrity and concurrency

- The partial unique index on committed placement statuses is the final concurrency arbiter. The service should lock the student profile row for a friendly pre-check, then rely on the unique index and translate SQLSTATE `23505` to a clear conflict response. A pre-check alone is not safe.
- Activation, approval withdrawal and supervisor assignment all lock the placement row to serialize competing lifecycle actions.
- Document version creation locks the submission row and uses a partial unique index to guarantee one current version.
- Conversation membership periods use a partial unique active-period index and an overlap trigger. Rejoining inserts a new period; it does not overwrite historical membership.
- Attendance uniqueness is `(placement_id, attendance_date)`. Numeric precision supports fractional hours. The frozen requirement version stores `daily_max_hours`; no universal 12-hour cap exists.
- Published requirement versions and their child definitions are immutable. Template object identity is snapshotted and referenced template file identity cannot be overwritten.
- `ON DELETE RESTRICT` is used for most academic/history relationships. User deletion is blocked; deactivation is preferred. Session/account token cascades are retained only where explicitly defined.
- Audit, approval, verification decision, attendance correction and document review history is append-only.
- Notifications use recipient + dedupe key uniqueness. The service must generate stable idempotency keys for event retries.

## 10. Requirements traceability

| Requirement | Schema / SQL object | Enforcement | Test coverage |
|---|---|---|---|
| B1 | `one_committed_placement_per_student_uq` | DB partial unique index | `database_tests.sql`; separate-session script |
| B2 | `placement_approvals`, withdrawal guard | DB trigger + service notification/state update | Pre-start and post-start withdrawal cases |
| B3 | `activate_training_placement`, supervisor assignments | DB function/locks + scheduled worker | Date, missing gate, success, idempotency |
| B4 | `majors`, `student_profiles`, registration scope trigger | DB scope trigger + coordinator auth | Scope constraints in test suite; coordinator authorization integration required |
| B5 | `requirement_set_versions`, `training_requirements`, frozen version | DB immutability triggers + atomic activation | Version immutability, freeze and obligation count |
| B6 | role/membership/assignment triggers, conversation periods | DB trigger + backend/storage revocation | Role revocation scenario; full membership/storage integration NOT RUN |
| B7 | `required_reviewer_types`, current version index, review triggers | DB + backend + storage | Dual reviewer, duplicate role, feedback, supersession |
| B8 | attendance and correction tables/functions | DB triggers/checks + restricted grants | Fractional, excessive, negative, duplicate, correction |
| B9 | placement archive fields/guards | DB + backend + retention policy | Archive and post-archive update rejection |
| Must-have 1 | users, sessions, role tables | DB structure + auth service | Auth integration NOT RUN |
| Must-have 2 | organizations, verification tables | DB structure + verification service | Organization workflow integration NOT RUN |
| Must-have 3 | registration requests, token binding, profiles | DB scope + backend approval | Token binding static test; profile creation integration NOT RUN |
| Must-have 4 | majors, terms, requirement sets/versions | DB scope/immutability | Version tests |
| Must-have 5 | verified company index | DB index + backend filtering | Search integration NOT RUN |
| Must-have 6–7 | placements, approvals, supervisor assignments | DB triggers/indexes + backend | Activation/scope tests |
| Must-have 8 | attendance | DB triggers/function | Attendance tests |
| Must-have 9 | conversations/messages/attachments | DB period/content constraints + backend | Rejoin and attachment-only tests |
| Must-have 10 | obligations/submissions/versions/reviews | DB triggers/indexes + storage | Review/version tests |
| Must-have 11 | notifications | DB dedupe + backend events | NOT RUN |
| Must-have 12 | support tickets/messages | DB tables + support authorization | NOT RUN |
| Must-have 13 | `preferred_language`, `_ar` fields | DB fields + frontend localization | UI/RTL tests NOT RUN |
| Should-have 1 | opportunities/applications | optional migration | NOT RUN |
| Should-have 2 | evaluations/final grades | optional migration | NOT RUN |
| Should-have 3 | announcements/recipients | optional migration | NOT RUN |
| Should-have 4 | invitation table | core migration + bulk invitation service | NOT RUN |

## 11. Testing and validation

### 11.1 Test execution evidence

| Artifact / check | Actual result | Status |
|---|---|---|
| Core migration applied to disposable PostgreSQL | No PostgreSQL server/client/container runtime available | NOT RUN |
| Core DDL object inventory from live catalog | Requires a successful migration first | NOT RUN |
| `database_tests.sql` synthetic fixtures and assertions | Script authored; not executed | NOT RUN |
| Concurrent placement commitment | `concurrency_placement_commit.sh` authored; not executed | NOT RUN |
| Optional migration application | Not executed | NOT RUN |
| Optional migration regression tests | Structural checks only in core test script; no execution | NOT RUN |
| Drizzle migration compatibility | Raw SQL is compatible in principle; no Drizzle project/journal present to verify | NOT RUN |
| Backend authorization tests | No backend implementation in scope | BLOCKED |
| Private storage revocation tests | Storage provider and backend implementation not selected | BLOCKED |

### 11.2 Test IDs and expected outcomes

All entries below are **NOT RUN**. The executable assertions are in `database_tests.sql` unless marked integration/concurrency.

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| DB-001 | Valid synthetic organization/member/role setup | Inserts succeed | NOT RUN |
| DB-002 | Invitation role does not match organization | Reject | NOT RUN |
| DB-003 | Expired invitation | Reject | NOT RUN |
| DB-004 | Student email verification token uses wrong email | Reject | NOT RUN |
| DB-005 | Coordinator and supervisor dual role | Valid self-assignment | NOT RUN |
| DB-006 | Cross-organization supervisor assignment | Reject | NOT RUN |
| DB-007 | Concurrent placement commitment | Exactly one transaction succeeds | NOT RUN |
| DB-008 | Suspended placement plus second committed placement | Reject second placement | NOT RUN |
| DB-009 | Pre-start approval withdrawal with reason | Accept and preserve history | NOT RUN |
| DB-010 | Post-start approval withdrawal | Reject | NOT RUN |
| DB-011 | Activation before agreed start date | Reject | NOT RUN |
| DB-012 | Activation missing approvals/supervisors | Reject | NOT RUN |
| DB-013 | Activation after all five conditions | Activate and freeze requirements | NOT RUN |
| DB-014 | Repeat activation call | No duplicate obligations; idempotent false | NOT RUN |
| DB-015 | Requirement version update before activation | Allowed when new version is published and scope matches | NOT RUN |
| DB-016 | Requirement version update after activation | Reject | NOT RUN |
| DB-017 | Published requirement mutation | Reject | NOT RUN |
| DB-018 | Duplicate obligation generation | Prevented by unique key/idempotent activation | NOT RUN |
| DB-019 | Fractional hours | Accept (e.g. 7.5) | NOT RUN |
| DB-020 | Negative or excessive hours | Reject | NOT RUN |
| DB-021 | Duplicate daily attendance | Reject | NOT RUN |
| DB-022 | Attendance correction without reason | Reject | NOT RUN |
| DB-023 | Valid attendance correction | Preserve old/new values | NOT RUN |
| DB-024 | Supervisor role revocation | End assignment and preserve account if other role remains | NOT RUN |
| DB-025 | Membership revocation and account deactivation | Integration/DB trigger behavior to be verified | NOT RUN |
| DB-026 | One reviewer role approves | Keep pending until all required roles approve | NOT RUN |
| DB-027 | One account attempts multiple reviewer roles | Reject duplicate user review | NOT RUN |
| DB-028 | Revision request without feedback | Reject | NOT RUN |
| DB-029 | New submission version | Supersede old version and reset workflow | NOT RUN |
| DB-030 | Review superseded version | Reject | NOT RUN |
| DB-031 | Conversation leave and rejoin | Preserve two non-overlapping periods | NOT RUN |
| DB-032 | NULL last-read timestamp | Unread query can identify it | NOT RUN |
| DB-033 | Attachment-only message | Accept when attachment is in same transaction | NOT RUN |
| DB-034 | Archived placement update | Reject | NOT RUN |
| DB-035 | Optional migration compatibility | Optional tables present after separate migration | NOT RUN |
| DB-036 | Referenced template identity and published child requirement immutability | Reject changes | NOT RUN |

### 11.3 Exact commands for independent reviewer

Create a new disposable database (example name only):

```bash
createdb field_training_test
psql -X -v ON_ERROR_STOP=1 -d field_training_test -f field_training_mvp.sql
psql -X -v ON_ERROR_STOP=1 -d field_training_test -f database_tests.sql
```

Apply optional features separately in a second clean database or after the core migration in a disposable database:

```bash
createdb field_training_optional_test
psql -X -v ON_ERROR_STOP=1 -d field_training_optional_test -f field_training_mvp.sql
psql -X -v ON_ERROR_STOP=1 -d field_training_optional_test -f field_training_optional.sql
```

Run concurrency testing only with a synthetic student who has no existing committed placement:

```bash
DATABASE_URL='postgresql://...' \
TEST_STUDENT_PROFILE_ID='00000000-0000-0000-0000-000000000001' \
TEST_COMPANY_ID='00000000-0000-0000-0000-000000000002' \
TEST_REQUIREMENT_VERSION_ID='00000000-0000-0000-0000-000000000003' \
./concurrency_placement_commit.sh
```

The concurrency script requires `psql`; replace example UUIDs with actual synthetic rows in the disposable database. Never use production or shared data.

## 12. Implementation sequence (database only)

1. Create a disposable PostgreSQL database and confirm extension privileges.
2. Apply core migration with `ON_ERROR_STOP`; resolve every error before proceeding.
3. Inspect `pg_catalog` / `information_schema` and compare object counts, columns, indexes, constraints and triggers against the SQL inventory.
4. Run `database_tests.sql`; fix failures and recreate the database from empty before rerunning.
5. Run concurrency script using synthetic committed-placement fixture.
6. Apply optional migration separately and verify all optional objects/guards.
7. Add reviewed migration files to Drizzle's single migration journal; verify `drizzle-kit migrate` against a disposable database. Do not let Drizzle schema generation overwrite custom trigger/function SQL.
8. Define least-privilege application/database roles and explicit grants after the actual deployment role names are known.
9. Implement backend authorization, transaction boundaries, activation worker, notification event writes, document/storage authorization and session revocation.
10. Run integration tests against the actual Express/Drizzle backend and private storage provider.
11. Only after all release blockers are closed, review production readiness separately. This package does not authorize deployment.

## 13. Adversarial review, risks and unresolved questions

### 13.1 Issues found and corrections

| Issue ID | Severity | Affected object | Failure scenario | Correction | Regression test |
|---|---|---|---|---|---|
| REV-001 | Critical | `one_committed_placement_per_student_uq` | Suspended placement was omitted, allowing a second commitment | Added `suspended` to partial unique predicate | DB-008 |
| REV-002 | High | `attendance_records` | Hard-coded 12-hour cap contradicted university-configurable limits | Removed 12-hour check; read `daily_max_hours` from frozen version | DB-019–021 |
| REV-003 | Critical | `training_placements` / activation | Requirements were attached at placement creation rather than frozen at start | Added provisional/frozen version fields and atomic activation function | DB-013–017 |
| REV-004 | High | Requirement immutability triggers | Published versions could not be retired; child changes could move across version IDs | Allow only published→retired metadata transition; check old and new parent status | DB-017 |
| REV-005 | High | `document_reviews` | Required reviewer roles and current-version approval were not enforced | Role array, current-version guard, role-specific review and completion trigger | DB-026–030 |
| REV-006 | High | `submission_versions` | Multiple current versions / old versions could remain reviewable | Sequential version guard, one-current partial index, supersession and immutable old versions | DB-029–030 |
| REV-007 | High | `conversation_members` | Unique conversation/user prevented leave-and-rejoin history | Membership periods + partial active uniqueness + overlap guard | DB-031–032 |
| REV-008 | High | `role_assignments` | Permanent unique constraint prevented role regrant after revocation | Partial unique index for active assignment; one-time revocation history | DB-024 |
| REV-009 | High | `organization_members` | Permanent unique constraint prevented a new membership period after revocation | Partial unique index for current membership states | Membership integration test required |
| REV-010 | High | `activate_training_placement` | Approval history check could treat an older approval as current after a later rejection | Activation now reads the latest decision per approval type | DB-012–014 |
| REV-011 | High | `supervisor_assignments` | Assignment actor could be outside the placement organization or lack coordinator role | Validate member org, supervisor role, coordinator actor and placement lock | DB-005–006 |
| REV-012 | High | `attendance_records` | Attendance could be entered before activation, outside dates or by an unassigned actor | Trigger checks status, date range, frozen daily max and current assigned company supervisor | DB-019–023 |
| REV-013 | High | `account_action_tokens` | Verification token could be detached from registration identity/email | Added registration request and email binding | DB-004 |
| REV-014 | High | `supervisor_assignments` / conversations | Role or membership revocation left stale assignment/conversation membership | End assignments and close placement-linked conversation membership periods | DB-024–025 |
| REV-015 | High | `training_placements` | Completed records could be updated/deleted without archive protection | Archive metadata, completed-only guard, no-delete and post-archive update rejection | DB-034 |
| REV-016 | Medium | `messages` | Attachment-only messages were impossible because body was required | Nullable body + deferred text-or-attachment check | DB-033 |
| REV-017 | High | `requirement_templates` | A referenced template object could be overwritten, changing historical requirements | Snapshot template identity fields and prevent mutation of referenced template metadata/file identity | DB-036 |
| REV-018 | High | Approval/review/correction/audit history | Historical decisions could be edited/deleted | Append-only triggers for key decision and audit tables | Static inspection; execution NOT RUN |
| REV-019 | High | `activate_training_placement` | Idempotent retry was checked after status eligibility, so a second call could error instead of returning false | Moved the already-activated check before eligible-state validation | DB-014 |

### 13.2 Remaining blockers / questions

1. **Recurring document obligations — product clarification required.** V3 generates occurrences upfront at activation using the provisional calendar policy in V3_REVIEW.md. Product-owner confirmation and executable tests remain required before enabling recurrence.
2. **Document rejection semantics — product clarification required.** `rejected` is distinct from `revision_requested`, but the product owner must confirm whether rejection is terminal, whether resubmission is allowed, and how it affects placement completion.
3. **Private storage provider — not selected.** Backend and storage-layer revocation behavior, short-lived URLs, malware scanning, retention and deletion need a provider-specific design and tests.
4. **RLS — not implemented.** Backend authorization is mandatory. Decide whether RLS is required for defense in depth before production; do not assume current SQL isolates tenants from direct database access.
5. **Drizzle migration journal — not present in this handoff.** Integrate these SQL files into the project's single Drizzle migration history and verify actual Drizzle tooling behavior.
6. **Replit scheduled worker — not selected.** Activation depends on a reliable scheduled worker or queue consumer. Specify cadence, retry/backoff, monitoring and dead-letter handling.
7. **Notification transactionality — backend work required.** Approval withdrawal, assignment changes and other events must insert notifications transactionally with the state change and use dedupe keys.
8. **Role/grant deployment names — unknown.** Final `GRANT`/`REVOKE` statements cannot safely name a database role until the actual Replit connection roles are known. Do not run the app as table owner/superuser.
9. **Retention/privacy policy — not approved.** No automatic deletion period is introduced. Exceptional deletion and legal retention must be handled under an approved institutional policy.
10. **Service transition matrix — backend work required.** SQL types and guards do not enforce every legal placement transition. The service must implement and test actor-specific transition rules.
11. **Membership revocation — test coverage incomplete.** Role revocation is represented in the synthetic SQL suite, but full membership revocation, account deactivation, session invalidation and storage/conversation access must be tested with the backend.
12. **Production readiness — not established.** No PostgreSQL execution, Drizzle migration, backend, storage, security, load or deployment test has been run.

## 14. Decision and change log

- The nine product-owner decisions B1–B9 in the request are treated as approved and supersede the prior assumptions.
- Drizzle ORM, Node.js/Express/TypeScript and React/TypeScript are accepted as fixed project constraints for this revision.
- The ORM selection is no longer unknown; it is Drizzle.
- The object-storage provider, Replit scheduler mechanism, RLS strategy and database runtime role names remain unselected.
- V3 proposes recurrence semantics explicitly in V3_REVIEW.md; they are not approved. Rejection semantics remain unresolved.
- Original source files remain separate as `field_training_mvp_original.sql`, `field_training_optional_original.sql`, `database_schema.sql` and the original `DATABASE_HANDOFF.md`. This V2 handoff and SQL files are new revised artifacts.
- No application code or Replit deployment was performed.

## 15. Final handoff checklist

- [x] Original SQL and documentation inspected as baseline.
- [x] Approved B1–B9 rules mapped to database objects and enforcement boundaries.
- [x] Revised core MVP SQL authored.
- [x] Optional feature SQL kept separate.
- [x] Synthetic SQL test suite authored with explicit expected-error assertions.
- [x] Separate-session concurrency test script authored.
- [x] ERD and field-level inventory included.
- [x] Adversarial findings and corrections recorded.
- [x] Unresolved product/technical blockers documented.
- [ ] Core migration executed on clean PostgreSQL.
- [ ] Catalog/schema inventory verified.
- [ ] Database regression tests executed and passed.
- [ ] Concurrency test executed.
- [ ] Optional migration executed and tested.
- [ ] Drizzle migration journal verified.
- [ ] Backend authorization and service integration tests passed.
- [ ] Private storage authorization/revocation tests passed.
- [ ] Institutional privacy/retention policy approved.
- [ ] Independent security and production-readiness review completed.

**Final verification statement:** this is a revised, statically reviewed database handoff package. It is suitable for independent PostgreSQL/Drizzle review and execution in a disposable environment. It is not yet validated by PostgreSQL and must not be represented as production-ready.
