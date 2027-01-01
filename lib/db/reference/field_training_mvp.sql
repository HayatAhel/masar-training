-- Jordanian University Field Training Platform
-- MVP PostgreSQL migration — revision V3 (focused review)
-- Requirements baseline: original design plus approved B1-B9 decisions (2026-12-29).
-- Stack target: PostgreSQL + Drizzle ORM; Node.js/Express/TypeScript backend.
-- Apply to an EMPTY disposable database first.
-- NOT EXECUTED: no PostgreSQL server/client/container runtime is available in this environment.

BEGIN;

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- =========================================================
-- 1. ENUM TYPES
-- =========================================================

CREATE TYPE organization_type AS ENUM ('university', 'company');
CREATE TYPE record_status AS ENUM ('active', 'suspended', 'inactive');
CREATE TYPE verification_status AS ENUM (
  'not_submitted', 'submitted', 'under_review',
  'more_information_required', 'approved', 'rejected', 'withdrawn'
);
CREATE TYPE membership_status AS ENUM ('invited', 'active', 'suspended', 'revoked');
CREATE TYPE organization_role AS ENUM (
  'university_coordinator', 'university_supervisor',
  'company_coordinator', 'company_supervisor'
);
CREATE TYPE platform_role AS ENUM ('platform_administrator');
CREATE TYPE invitation_type AS ENUM ('organization_coordinator', 'organization_staff', 'student');
CREATE TYPE registration_status AS ENUM (
  'requested', 'email_verified', 'approved', 'rejected', 'cancelled'
);
CREATE TYPE requirement_recurrence AS ENUM ('once', 'daily', 'weekly', 'monthly');
CREATE TYPE submitter_type AS ENUM ('student', 'university_supervisor', 'company_supervisor', 'university_coordinator', 'company_coordinator');
CREATE TYPE reviewer_type AS ENUM ('university_supervisor', 'company_supervisor', 'university_coordinator', 'company_coordinator');
CREATE TYPE placement_status AS ENUM (
  'draft', 'pending_company_approval', 'pending_university_approval',
  'approved_awaiting_start', 'in_progress', 'pending_final_requirements',
  'ready_for_university_approval', 'completed',
  'rejected', 'cancelled', 'suspended', 'withdrawn'
);
CREATE TYPE approval_type AS ENUM ('company', 'university');
CREATE TYPE approval_decision AS ENUM ('approved', 'rejected', 'returned_for_changes', 'withdrawn');
CREATE TYPE supervisor_type AS ENUM ('university', 'company');
CREATE TYPE attendance_status AS ENUM ('present', 'absent', 'excused_absence');
CREATE TYPE obligation_status AS ENUM (
  'not_submitted', 'submitted_under_review', 'revision_requested', 'rejected', 'approved', 'waived'
);
CREATE TYPE submission_status AS ENUM ('submitted_under_review', 'revision_requested', 'rejected', 'approved');
CREATE TYPE review_decision AS ENUM ('approved', 'revision_requested', 'rejected');
CREATE TYPE conversation_type AS ENUM ('private', 'training_group');
CREATE TYPE ticket_category AS ENUM ('missing_company', 'missing_university', 'technical_issue', 'report_issue', 'other');
CREATE TYPE ticket_status AS ENUM ('submitted', 'under_review', 'in_progress', 'resolved', 'closed');
CREATE TYPE account_token_purpose AS ENUM ('email_verification', 'password_recovery');

-- =========================================================
-- 2. COMMON UPDATED_AT TRIGGER
-- =========================================================

CREATE FUNCTION set_updated_at()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

-- =========================================================
-- 3. USERS, SESSIONS AND ORGANIZATIONS
-- =========================================================

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  email_normalized text GENERATED ALWAYS AS (lower(btrim(email))) STORED,
  password_hash text,
  display_name text NOT NULL,
  preferred_language text NOT NULL DEFAULT 'en'
    CHECK (preferred_language IN ('en', 'ar')),
  status record_status NOT NULL DEFAULT 'active',
  email_verified_at timestamptz,
  last_login_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT users_email_not_blank CHECK (length(btrim(email)) > 3),
  CONSTRAINT users_display_name_not_blank CHECK (length(btrim(display_name)) > 0),
  CONSTRAINT users_password_hash_not_blank CHECK (password_hash IS NULL OR length(password_hash) > 20)
);

CREATE UNIQUE INDEX users_email_normalized_uq ON users(email_normalized);
CREATE FUNCTION prevent_user_hard_delete() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN RAISE EXCEPTION 'User accounts are deactivated, not hard-deleted'; END;
$$;
CREATE TRIGGER users_no_hard_delete BEFORE DELETE ON users
FOR EACH ROW EXECUTE FUNCTION prevent_user_hard_delete();

CREATE TABLE sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash text NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz,
  CONSTRAINT sessions_expiry_after_creation CHECK (expires_at > created_at)
);
CREATE INDEX sessions_user_active_idx ON sessions(user_id, expires_at) WHERE revoked_at IS NULL;

-- One-time account action tokens; raw tokens are sent to the user, only hashes are stored.
CREATE TABLE account_action_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  purpose account_token_purpose NOT NULL,
  email_address text,
  token_hash text NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  consumed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT account_action_token_expiry CHECK (expires_at > created_at)
);
CREATE INDEX account_action_tokens_user_purpose_idx
  ON account_action_tokens(user_id, purpose, expires_at)
  WHERE consumed_at IS NULL;

CREATE TABLE organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_type organization_type NOT NULL,
  name text NOT NULL,
  name_ar text,
  official_website text,
  official_email text,
  official_email_normalized text GENERATED ALWAYS AS (
    CASE WHEN official_email IS NULL THEN NULL ELSE lower(btrim(official_email)) END
  ) STORED,
  approved_email_domain text,
  registration_or_accreditation_reference text,
  representative_position text,
  description text,
  city text,
  status record_status NOT NULL DEFAULT 'inactive',
  verification_status verification_status NOT NULL DEFAULT 'not_submitted',
  verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT organizations_name_not_blank CHECK (length(btrim(name)) > 0),
  CONSTRAINT organizations_approved_requires_verified_at CHECK (
    verification_status <> 'approved' OR verified_at IS NOT NULL
  )
);
CREATE INDEX organizations_verified_company_name_idx
  ON organizations(lower(name))
  WHERE organization_type = 'company'
    AND status = 'active'
    AND verification_status = 'approved';
CREATE INDEX organizations_verified_company_name_ar_idx
  ON organizations(name_ar)
  WHERE organization_type = 'company'
    AND status = 'active'
    AND verification_status = 'approved';
CREATE FUNCTION guard_organization_type_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.organization_type IS DISTINCT FROM OLD.organization_type AND (
    EXISTS (SELECT 1 FROM organization_members WHERE organization_id=OLD.id) OR
    EXISTS (SELECT 1 FROM majors WHERE university_id=OLD.id) OR
    EXISTS (SELECT 1 FROM academic_terms WHERE university_id=OLD.id) OR
    EXISTS (SELECT 1 FROM training_placements WHERE company_id=OLD.id)
  ) THEN
    RAISE EXCEPTION 'Organization type cannot change after scoped records exist';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER organizations_type_immutable BEFORE UPDATE OF organization_type ON organizations
FOR EACH ROW EXECUTE FUNCTION guard_organization_type_change();

-- =========================================================
-- 4. MEMBERSHIPS AND ROLE ASSIGNMENTS
-- =========================================================

CREATE TABLE organization_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  status membership_status NOT NULL DEFAULT 'invited',
  joined_at timestamptz,
  revoked_at timestamptz,
  revoked_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT organization_members_joined_consistency CHECK (
    (status = 'active' AND joined_at IS NOT NULL AND revoked_at IS NULL)
    OR status <> 'active'
  ),
  CONSTRAINT organization_members_revocation_consistency CHECK (
    (status='revoked' AND revoked_at IS NOT NULL AND revoked_by_user_id IS NOT NULL) OR
    (status<>'revoked' AND revoked_at IS NULL AND revoked_by_user_id IS NULL)
  )
);
CREATE UNIQUE INDEX organization_members_one_current_uq ON organization_members(organization_id, user_id) WHERE status IN ('invited','active','suspended');
CREATE INDEX organization_members_user_status_idx ON organization_members(user_id, status);
CREATE INDEX organization_members_org_status_idx ON organization_members(organization_id, status);
CREATE FUNCTION guard_membership_history() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF OLD.status='revoked' OR NEW.organization_id IS DISTINCT FROM OLD.organization_id
     OR NEW.user_id IS DISTINCT FROM OLD.user_id OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'Membership identity/history is immutable; create a new membership period';
  END IF;
  IF NEW.status='revoked' AND (NEW.revoked_at IS NULL OR NEW.revoked_by_user_id IS NULL) THEN
    RAISE EXCEPTION 'Membership revocation requires timestamp and actor';
  END IF;
  IF NEW.status<>'revoked' AND (NEW.revoked_at IS NOT NULL OR NEW.revoked_by_user_id IS NOT NULL) THEN
    RAISE EXCEPTION 'Only revoked memberships may carry revocation metadata';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER organization_members_history_guard BEFORE UPDATE ON organization_members
FOR EACH ROW EXECUTE FUNCTION guard_membership_history();

CREATE TABLE role_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  membership_id uuid NOT NULL REFERENCES organization_members(id) ON DELETE RESTRICT,
  role organization_role NOT NULL,
  granted_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  granted_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz,
  revoked_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT role_assignments_revocation_consistency CHECK (
    (revoked_at IS NULL AND revoked_by_user_id IS NULL)
    OR (revoked_at IS NOT NULL AND revoked_by_user_id IS NOT NULL)
  )
);
CREATE UNIQUE INDEX role_assignments_active_membership_role_uq
  ON role_assignments(membership_id, role) WHERE revoked_at IS NULL;
CREATE INDEX role_assignments_active_membership_idx
  ON role_assignments(membership_id, role) WHERE revoked_at IS NULL;

-- Platform administrators are global and are not organization-scoped.
CREATE TABLE platform_role_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  role platform_role NOT NULL,
  granted_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  granted_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz,
  revoked_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT platform_role_revocation_consistency CHECK (
    (revoked_at IS NULL AND revoked_by_user_id IS NULL) OR (revoked_at IS NOT NULL AND revoked_by_user_id IS NOT NULL)
  )
);
CREATE UNIQUE INDEX platform_role_assignments_active_uq ON platform_role_assignments(user_id, role) WHERE revoked_at IS NULL;
CREATE INDEX platform_role_assignments_active_idx
  ON platform_role_assignments(user_id) WHERE revoked_at IS NULL;

-- Enforce that organization roles match the organization's type.
CREATE FUNCTION validate_organization_role_type()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
  v_type organization_type;
  v_membership_status membership_status;
BEGIN
  SELECT o.organization_type, m.status
    INTO v_type, v_membership_status
  FROM organization_members m
  JOIN organizations o ON o.id = m.organization_id
  WHERE m.id = NEW.membership_id;

  IF v_type IS NULL THEN
    RAISE EXCEPTION 'Membership or organization not found';
  END IF;
  IF v_membership_status <> 'active' THEN RAISE EXCEPTION 'Roles can only be assigned to active memberships'; END IF;

  IF v_type = 'university'
     AND NEW.role NOT IN ('university_coordinator', 'university_supervisor') THEN
    RAISE EXCEPTION 'Company role cannot be assigned to a university membership';
  END IF;

  IF v_type = 'company'
     AND NEW.role NOT IN ('company_coordinator', 'company_supervisor') THEN
    RAISE EXCEPTION 'University role cannot be assigned to a company membership';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER role_assignments_validate_org_type
BEFORE INSERT OR UPDATE OF membership_id, role ON role_assignments
FOR EACH ROW EXECUTE FUNCTION validate_organization_role_type();
CREATE FUNCTION guard_role_assignment_history() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF OLD.revoked_at IS NOT NULL OR NEW.membership_id IS DISTINCT FROM OLD.membership_id
     OR NEW.role IS DISTINCT FROM OLD.role OR NEW.granted_at IS DISTINCT FROM OLD.granted_at
     OR NEW.granted_by_user_id IS DISTINCT FROM OLD.granted_by_user_id THEN
    RAISE EXCEPTION 'Role assignment history is immutable except for one-time revocation';
  END IF;
  IF NEW.revoked_at IS NULL OR NEW.revoked_by_user_id IS NULL THEN
    RAISE EXCEPTION 'Role revocation requires timestamp and actor';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER role_assignment_history_guard BEFORE UPDATE ON role_assignments
FOR EACH ROW EXECUTE FUNCTION guard_role_assignment_history();
CREATE FUNCTION guard_platform_role_assignment_history() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF OLD.revoked_at IS NOT NULL OR NEW.user_id IS DISTINCT FROM OLD.user_id OR NEW.role IS DISTINCT FROM OLD.role
     OR NEW.granted_at IS DISTINCT FROM OLD.granted_at OR NEW.granted_by_user_id IS DISTINCT FROM OLD.granted_by_user_id
     OR NEW.revoked_at IS NULL OR NEW.revoked_by_user_id IS NULL THEN
    RAISE EXCEPTION 'Platform role history is immutable except for one-time revocation';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER platform_role_assignment_history_guard BEFORE UPDATE ON platform_role_assignments
FOR EACH ROW EXECUTE FUNCTION guard_platform_role_assignment_history();

-- =========================================================
-- 5. INVITATIONS AND ORGANIZATION VERIFICATION
-- =========================================================

CREATE TABLE invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id) ON DELETE RESTRICT,
  invitation_type invitation_type NOT NULL,
  intended_role organization_role,
  target_email text NOT NULL,
  target_email_normalized text GENERATED ALWAYS AS (lower(btrim(target_email))) STORED,
  token_hash text NOT NULL UNIQUE,
  invited_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  expires_at timestamptz NOT NULL,
  accepted_at timestamptz,
  accepted_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  revoked_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT invitations_expiry CHECK (expires_at > created_at),
  CONSTRAINT invitations_org_requirement CHECK (
    invitation_type = 'student' OR organization_id IS NOT NULL
  ),
  CONSTRAINT invitations_role_requirement CHECK (
    (invitation_type = 'student' AND intended_role IS NULL) OR
    (invitation_type <> 'student' AND intended_role IS NOT NULL)
  ),
  CONSTRAINT invitations_acceptance_consistency CHECK (
    ((accepted_at IS NULL AND accepted_by_user_id IS NULL) OR (accepted_at IS NOT NULL AND accepted_by_user_id IS NOT NULL))
    AND NOT (accepted_at IS NOT NULL AND revoked_at IS NOT NULL)
  )
);
CREATE INDEX invitations_target_email_idx ON invitations(target_email_normalized);
CREATE INDEX invitations_active_expiry_idx ON invitations(expires_at)
  WHERE accepted_at IS NULL AND revoked_at IS NULL;

CREATE TABLE organization_verification_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  submitted_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  representative_name text NOT NULL,
  representative_position text NOT NULL,
  official_contact_email text NOT NULL,
  evidence_object_key text,
  evidence_description text,
  status verification_status NOT NULL DEFAULT 'submitted',
  submitted_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX org_verification_queue_idx
  ON organization_verification_requests(status, submitted_at);

CREATE TABLE organization_verification_decisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id uuid NOT NULL REFERENCES organization_verification_requests(id) ON DELETE RESTRICT,
  reviewer_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  decision verification_status NOT NULL
    CHECK (decision IN ('under_review', 'more_information_required', 'approved', 'rejected')),
  decision_notes text,
  decided_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX org_verification_decisions_request_idx
  ON organization_verification_decisions(request_id, decided_at DESC);

-- =========================================================
-- 6. STUDENT REGISTRATION AND ACADEMIC STRUCTURE
-- =========================================================

CREATE FUNCTION validate_university_organization(p_org_id uuid) RETURNS boolean LANGUAGE plpgsql AS $$
DECLARE v_type organization_type;
BEGIN
  SELECT organization_type INTO v_type FROM organizations WHERE id=p_org_id;
  IF v_type IS DISTINCT FROM 'university' THEN RAISE EXCEPTION 'Academic structure must belong to a university organization'; END IF;
  RETURN true;
END;
$$;

CREATE TABLE majors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  university_id uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  code text NOT NULL,
  name text NOT NULL,
  name_ar text,
  status record_status NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT majors_university_code_uq UNIQUE (university_id, code),
  CONSTRAINT majors_name_not_blank CHECK (length(btrim(name)) > 0)
);

CREATE FUNCTION guard_major_university_type() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  PERFORM validate_university_organization(NEW.university_id);
  RETURN NEW;
END;
$$;
CREATE TRIGGER majors_university_type_guard BEFORE INSERT OR UPDATE OF university_id ON majors
FOR EACH ROW EXECUTE FUNCTION guard_major_university_type();

CREATE TABLE student_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES users(id) ON DELETE RESTRICT,
  university_id uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  major_id uuid NOT NULL REFERENCES majors(id) ON DELETE RESTRICT,
  student_number text,
  enrollment_status text NOT NULL DEFAULT 'active'
    CHECK (enrollment_status IN ('active', 'inactive', 'graduated', 'suspended')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX student_profiles_university_number_uq
  ON student_profiles(university_id, student_number)
  WHERE student_number IS NOT NULL;
CREATE INDEX student_profiles_university_major_idx
  ON student_profiles(university_id, major_id);

CREATE FUNCTION guard_major_university_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF (NEW.university_id IS DISTINCT FROM OLD.university_id OR NEW.code IS DISTINCT FROM OLD.code
      OR NEW.name IS DISTINCT FROM OLD.name OR NEW.name_ar IS DISTINCT FROM OLD.name_ar) AND EXISTS (
    SELECT 1 FROM student_profiles WHERE major_id=OLD.id
    UNION ALL SELECT 1 FROM requirement_sets WHERE major_id=OLD.id
  ) THEN
    RAISE EXCEPTION 'A referenced major identity/label is immutable; create a new major version/record';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER majors_university_scope_guard BEFORE UPDATE OF university_id ON majors
FOR EACH ROW EXECUTE FUNCTION guard_major_university_change();

CREATE FUNCTION validate_invitation_role_scope() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_type organization_type;
BEGIN
  IF NEW.invitation_type='student' THEN RETURN NEW; END IF;
  SELECT organization_type INTO v_type FROM organizations WHERE id=NEW.organization_id;
  IF (v_type='university' AND NEW.intended_role NOT IN ('university_coordinator','university_supervisor')) OR
     (v_type='company' AND NEW.intended_role NOT IN ('company_coordinator','company_supervisor')) OR v_type IS NULL THEN
    RAISE EXCEPTION 'Invitation role does not match target organization type';
  END IF;
  IF NEW.invitation_type='organization_coordinator' AND NEW.intended_role NOT IN ('university_coordinator','company_coordinator') THEN
    RAISE EXCEPTION 'Coordinator invitation must carry a coordinator role';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER invitations_role_scope_guard BEFORE INSERT OR UPDATE ON invitations
FOR EACH ROW EXECUTE FUNCTION validate_invitation_role_scope();

CREATE FUNCTION validate_student_major_university()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
  v_university uuid;
  v_type organization_type;
BEGIN
  SELECT university_id INTO v_university FROM majors WHERE id = NEW.major_id;
  SELECT organization_type INTO v_type FROM organizations WHERE id = NEW.university_id;

  IF v_type IS DISTINCT FROM 'university' THEN
    RAISE EXCEPTION 'Student university_id must reference a university organization';
  END IF;
  IF v_university IS DISTINCT FROM NEW.university_id THEN
    RAISE EXCEPTION 'Student major must belong to the same university';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER student_profile_validate_major
BEFORE INSERT OR UPDATE OF university_id, major_id ON student_profiles
FOR EACH ROW EXECUTE FUNCTION validate_student_major_university();

CREATE TABLE student_registration_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  university_id uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  requested_major_id uuid NOT NULL REFERENCES majors(id) ON DELETE RESTRICT,
  university_email text NOT NULL,
  university_email_verified_at timestamptz,
  status registration_status NOT NULL DEFAULT 'requested',
  decision_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  decision_at timestamptz,
  decision_reason text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT student_registration_decision_consistency CHECK (
    (status IN ('approved', 'rejected') AND decision_at IS NOT NULL AND decision_by_user_id IS NOT NULL)
    OR status NOT IN ('approved', 'rejected')
  )
);
CREATE INDEX student_registration_queue_idx
  ON student_registration_requests(university_id, status, created_at);
CREATE FUNCTION validate_student_registration_scope() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_major_university uuid; v_org_type organization_type;
BEGIN
  SELECT university_id INTO v_major_university FROM majors WHERE id=NEW.requested_major_id;
  SELECT organization_type INTO v_org_type FROM organizations WHERE id=NEW.university_id;
  IF v_org_type IS DISTINCT FROM 'university' OR v_major_university IS DISTINCT FROM NEW.university_id THEN
    RAISE EXCEPTION 'Registration university and requested major must match';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER student_registration_scope_guard BEFORE INSERT OR UPDATE OF university_id,requested_major_id
ON student_registration_requests FOR EACH ROW EXECUTE FUNCTION validate_student_registration_scope();

-- =========================================================
-- 7. ACADEMIC TERMS AND VERSIONED REQUIREMENTS
-- =========================================================

CREATE TABLE academic_terms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  university_id uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  term_code text NOT NULL,
  name text NOT NULL,
  starts_on date NOT NULL,
  ends_on date NOT NULL,
  status record_status NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT academic_terms_university_code_uq UNIQUE (university_id, term_code),
  CONSTRAINT academic_terms_dates CHECK (ends_on >= starts_on)
);

CREATE TRIGGER academic_terms_university_type_guard BEFORE INSERT OR UPDATE OF university_id ON academic_terms
FOR EACH ROW EXECUTE FUNCTION guard_major_university_type();
CREATE FUNCTION guard_academic_term_history() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM requirement_sets WHERE academic_term_id=OLD.id) AND
     (NEW.university_id IS DISTINCT FROM OLD.university_id OR NEW.term_code IS DISTINCT FROM OLD.term_code
      OR NEW.starts_on IS DISTINCT FROM OLD.starts_on OR NEW.ends_on IS DISTINCT FROM OLD.ends_on) THEN
    RAISE EXCEPTION 'Academic term identity/dates are immutable after requirement sets reference it';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER academic_term_history_guard BEFORE UPDATE ON academic_terms
FOR EACH ROW EXECUTE FUNCTION guard_academic_term_history();

CREATE TABLE requirement_sets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  university_id uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  major_id uuid NOT NULL REFERENCES majors(id) ON DELETE RESTRICT,
  academic_term_id uuid NOT NULL REFERENCES academic_terms(id) ON DELETE RESTRICT,
  name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT requirement_sets_scope_uq UNIQUE (university_id, major_id, academic_term_id, name)
);

CREATE FUNCTION validate_requirement_set_scope()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
  v_major_university uuid;
  v_term_university uuid;
  v_org_type organization_type;
BEGIN
  SELECT university_id INTO v_major_university FROM majors WHERE id = NEW.major_id;
  SELECT university_id INTO v_term_university FROM academic_terms WHERE id = NEW.academic_term_id;
  SELECT organization_type INTO v_org_type FROM organizations WHERE id=NEW.university_id;
  IF v_org_type IS DISTINCT FROM 'university' OR v_major_university IS DISTINCT FROM NEW.university_id
     OR v_term_university IS DISTINCT FROM NEW.university_id THEN
    RAISE EXCEPTION 'Requirement set major and term must belong to its university';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER requirement_sets_validate_scope
BEFORE INSERT OR UPDATE OF university_id, major_id, academic_term_id ON requirement_sets
FOR EACH ROW EXECUTE FUNCTION validate_requirement_set_scope();
CREATE FUNCTION guard_requirement_set_historical_scope() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM requirement_set_versions WHERE requirement_set_id=OLD.id) AND
     (NEW.university_id IS DISTINCT FROM OLD.university_id OR NEW.major_id IS DISTINCT FROM OLD.major_id
      OR NEW.academic_term_id IS DISTINCT FROM OLD.academic_term_id OR NEW.name IS DISTINCT FROM OLD.name) THEN
    RAISE EXCEPTION 'Requirement set academic scope is immutable after its first version exists';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER requirement_set_historical_scope_guard BEFORE UPDATE ON requirement_sets
FOR EACH ROW EXECUTE FUNCTION guard_requirement_set_historical_scope();

CREATE TABLE requirement_set_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requirement_set_id uuid NOT NULL REFERENCES requirement_sets(id) ON DELETE RESTRICT,
  version_number integer NOT NULL CHECK (version_number > 0),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'retired')),
  required_total_hours numeric(7,2) NOT NULL CHECK (required_total_hours >= 0),
  daily_max_hours numeric(5,2) NOT NULL CHECK (daily_max_hours > 0 AND daily_max_hours <= 24),
  published_at timestamptz,
  created_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT requirement_set_version_uq UNIQUE (requirement_set_id, version_number),
  CONSTRAINT requirement_version_publish_consistency CHECK (
    status <> 'published' OR published_at IS NOT NULL
  )
);

CREATE FUNCTION prevent_published_requirement_version_change()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'DELETE' AND OLD.status IN ('published', 'retired') THEN
    RAISE EXCEPTION 'Published requirement versions cannot be deleted';
  END IF;
  IF TG_OP = 'UPDATE' AND OLD.status IN ('published', 'retired') THEN
    -- Retirement is the sole permitted metadata transition; content and publication
    -- identity remain unchanged. A retired version is still historically immutable.
    IF NOT (OLD.status = 'published' AND NEW.status = 'retired'
      AND (to_jsonb(NEW) - 'status') = (to_jsonb(OLD) - 'status')) THEN
      RAISE EXCEPTION 'Published requirement content is immutable; only published-to-retired is allowed';
    END IF;
  END IF;
  IF TG_OP='DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER requirement_version_immutable
BEFORE UPDATE OR DELETE ON requirement_set_versions
FOR EACH ROW EXECUTE FUNCTION prevent_published_requirement_version_change();

CREATE TABLE requirement_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  university_id uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  title text NOT NULL,
  object_key text NOT NULL UNIQUE,
  original_filename text NOT NULL,
  content_type text NOT NULL,
  file_size_bytes bigint NOT NULL CHECK (file_size_bytes > 0),
  checksum_sha256 text,
  uploaded_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE FUNCTION guard_referenced_requirement_template() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM training_requirements WHERE template_id=OLD.id) THEN
    IF TG_OP='DELETE' THEN RAISE EXCEPTION 'Referenced requirement templates cannot be deleted'; END IF;
    IF NEW.object_key IS DISTINCT FROM OLD.object_key OR NEW.checksum_sha256 IS DISTINCT FROM OLD.checksum_sha256
       OR NEW.file_size_bytes IS DISTINCT FROM OLD.file_size_bytes OR NEW.title IS DISTINCT FROM OLD.title
       OR NEW.original_filename IS DISTINCT FROM OLD.original_filename OR NEW.content_type IS DISTINCT FROM OLD.content_type THEN
      RAISE EXCEPTION 'Referenced template file identity is immutable; upload a new template';
    END IF;
  END IF;
  IF TG_OP='DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER requirement_template_identity_guard BEFORE UPDATE OR DELETE ON requirement_templates
FOR EACH ROW EXECUTE FUNCTION guard_referenced_requirement_template();

CREATE FUNCTION reviewer_type_array_is_unique(p_values reviewer_type[]) RETURNS boolean
LANGUAGE sql IMMUTABLE PARALLEL SAFE AS $$
  SELECT cardinality(p_values) = (SELECT count(DISTINCT value) FROM unnest(p_values) AS x(value))
$$;

CREATE TABLE training_requirements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requirement_set_version_id uuid NOT NULL REFERENCES requirement_set_versions(id) ON DELETE RESTRICT,
  title text NOT NULL,
  description text,
  requirement_kind text NOT NULL DEFAULT 'document'
    CHECK (requirement_kind IN ('document', 'hours', 'other')),
  is_mandatory boolean NOT NULL DEFAULT true,
  recurrence requirement_recurrence NOT NULL DEFAULT 'once',
  recurrence_interval integer NOT NULL DEFAULT 1 CHECK (recurrence_interval > 0),
  due_date date,
  due_day_of_week smallint CHECK (due_day_of_week BETWEEN 1 AND 7),
  due_day_of_month smallint CHECK (due_day_of_month BETWEEN 1 AND 31),
  submitter submitter_type NOT NULL DEFAULT 'student',
  template_id uuid REFERENCES requirement_templates(id) ON DELETE RESTRICT,
  template_object_key_snapshot text,
  template_checksum_snapshot text,
  template_title_snapshot text,
  template_filename_snapshot text,
  requires_university_review boolean NOT NULL DEFAULT true,
  requires_company_review boolean NOT NULL DEFAULT false,
  required_reviewer_types reviewer_type[] NOT NULL DEFAULT ARRAY['university_supervisor']::reviewer_type[],
  instructions text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT training_requirement_template_snapshot_consistency CHECK (
    (template_id IS NULL AND template_object_key_snapshot IS NULL AND template_checksum_snapshot IS NULL
      AND template_title_snapshot IS NULL AND template_filename_snapshot IS NULL) OR
    (template_id IS NOT NULL AND template_object_key_snapshot IS NOT NULL
      AND template_title_snapshot IS NOT NULL AND template_filename_snapshot IS NOT NULL)
  ),
  CONSTRAINT training_requirement_reviewer_present CHECK (
    requirement_kind <> 'document'
    OR (cardinality(required_reviewer_types) > 0
      AND reviewer_type_array_is_unique(required_reviewer_types)
      AND requires_university_review = (('university_supervisor'::reviewer_type = ANY(required_reviewer_types)) OR ('university_coordinator'::reviewer_type = ANY(required_reviewer_types)))
      AND requires_company_review = (('company_supervisor'::reviewer_type = ANY(required_reviewer_types)) OR ('company_coordinator'::reviewer_type = ANY(required_reviewer_types))))
  )
);
CREATE INDEX training_requirements_version_idx
  ON training_requirements(requirement_set_version_id);

-- Freeze template object identity into the requirement definition when configured.
CREATE FUNCTION snapshot_requirement_template()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.template_id IS NOT NULL THEN
    SELECT object_key, checksum_sha256 INTO NEW.template_object_key_snapshot, NEW.template_checksum_snapshot
    FROM requirement_templates WHERE id=NEW.template_id AND university_id=(
      SELECT rs.university_id FROM requirement_set_versions rsv
      JOIN requirement_sets rs ON rs.id=rsv.requirement_set_id
      WHERE rsv.id=NEW.requirement_set_version_id
    );
    SELECT title, original_filename INTO NEW.template_title_snapshot, NEW.template_filename_snapshot
    FROM requirement_templates WHERE id=NEW.template_id;
    IF NEW.template_object_key_snapshot IS NULL THEN
      RAISE EXCEPTION 'Template must belong to the same university as the requirement version';
    END IF;
  ELSE
    NEW.template_object_key_snapshot := NULL; NEW.template_checksum_snapshot := NULL;
    NEW.template_title_snapshot := NULL; NEW.template_filename_snapshot := NULL;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER training_requirement_template_snapshot
BEFORE INSERT OR UPDATE OF template_id, requirement_set_version_id ON training_requirements
FOR EACH ROW EXECUTE FUNCTION snapshot_requirement_template();

-- Published versions cannot have their child requirement definitions edited.
CREATE FUNCTION prevent_published_requirement_definition_change()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_old_status text; v_new_status text; v_old_id uuid; v_new_id uuid;
BEGIN
  IF TG_OP <> 'INSERT' THEN
    v_old_id := OLD.requirement_set_version_id;
    SELECT status INTO v_old_status FROM requirement_set_versions WHERE id=v_old_id;
  END IF;
  IF TG_OP <> 'DELETE' THEN
    v_new_id := NEW.requirement_set_version_id;
    SELECT status INTO v_new_status FROM requirement_set_versions WHERE id=v_new_id;
  END IF;
  IF v_old_status IN ('published','retired') OR v_new_status IN ('published','retired') THEN
    RAISE EXCEPTION 'Requirements in published or retired versions are immutable';
  END IF;
  IF TG_OP='DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER training_requirements_immutable_after_publish
BEFORE INSERT OR UPDATE OR DELETE ON training_requirements
FOR EACH ROW EXECUTE FUNCTION prevent_published_requirement_definition_change();

-- =========================================================
-- 8. PLACEMENTS, APPROVALS AND SUPERVISOR ASSIGNMENTS
-- =========================================================

CREATE TABLE training_placements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_profile_id uuid NOT NULL REFERENCES student_profiles(id) ON DELETE RESTRICT,
  company_id uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  requirement_set_version_id uuid NOT NULL REFERENCES requirement_set_versions(id) ON DELETE RESTRICT,
  frozen_requirement_set_version_id uuid REFERENCES requirement_set_versions(id) ON DELETE RESTRICT,
  status placement_status NOT NULL DEFAULT 'pending_company_approval',
  planned_start_date date,
  planned_end_date date,
  actual_start_date date,
  actual_end_date date,
  archived_at timestamptz,
  archived_by_user_id uuid REFERENCES users(id) ON DELETE RESTRICT,
  student_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT placement_planned_dates CHECK (
    planned_start_date IS NULL OR planned_end_date IS NULL OR planned_end_date >= planned_start_date
  ),
  CONSTRAINT placement_actual_dates CHECK (
    actual_start_date IS NULL OR actual_end_date IS NULL OR actual_end_date >= actual_start_date
  )
);

-- Approved B1 committed statuses include suspended placements.
CREATE UNIQUE INDEX one_committed_placement_per_student_uq
ON training_placements(student_profile_id)
WHERE status IN (
  'approved_awaiting_start', 'in_progress',
  'pending_final_requirements', 'ready_for_university_approval', 'suspended'
);

CREATE INDEX placements_student_status_idx
  ON training_placements(student_profile_id, status, created_at DESC);
CREATE INDEX placements_company_status_idx
  ON training_placements(company_id, status, created_at DESC);

CREATE FUNCTION validate_placement_scope()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
  v_company_type organization_type;
  v_company_status record_status;
  v_company_verification verification_status;
  v_student_university uuid;
  v_set_university uuid;
  v_set_major uuid;
  v_student_major uuid;
  v_version_status text;
BEGIN
  SELECT organization_type, status, verification_status INTO v_company_type, v_company_status, v_company_verification
  FROM organizations WHERE id = NEW.company_id;
  IF v_company_type IS DISTINCT FROM 'company' THEN
    RAISE EXCEPTION 'Placement company_id must reference a company';
  END IF;
  IF v_company_status IS DISTINCT FROM 'active' OR v_company_verification IS DISTINCT FROM 'approved' THEN
    RAISE EXCEPTION 'Placement company must be active and verified';
  END IF;

  SELECT university_id, major_id INTO v_student_university, v_student_major
  FROM student_profiles WHERE id = NEW.student_profile_id;

  SELECT rs.university_id, rs.major_id
  INTO v_set_university, v_set_major
  FROM requirement_set_versions rsv
  JOIN requirement_sets rs ON rs.id = rsv.requirement_set_id
  WHERE rsv.id = NEW.requirement_set_version_id;

  IF v_student_university IS DISTINCT FROM v_set_university
     OR v_student_major IS DISTINCT FROM v_set_major THEN
    RAISE EXCEPTION 'Requirement set version must match student university and major';
  END IF;
  SELECT status INTO v_version_status FROM requirement_set_versions WHERE id=NEW.requirement_set_version_id;
  IF NEW.frozen_requirement_set_version_id IS NULL AND v_version_status <> 'published' THEN
    RAISE EXCEPTION 'Pre-activation placement must reference a published requirement version';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER placements_validate_scope
BEFORE INSERT OR UPDATE OF student_profile_id, company_id, requirement_set_version_id
ON training_placements
FOR EACH ROW EXECUTE FUNCTION validate_placement_scope();

CREATE TABLE placement_approvals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT,
  approval_type approval_type NOT NULL,
  decision approval_decision NOT NULL,
  decided_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  reason text,
  decided_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  CONSTRAINT withdrawn_approval_requires_reason CHECK (decision <> 'withdrawn' OR length(btrim(COALESCE(reason, ''))) > 0)
);
CREATE INDEX placement_approvals_history_idx
  ON placement_approvals(placement_id, approval_type, decided_at DESC);

CREATE TABLE supervisor_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT,
  membership_id uuid NOT NULL REFERENCES organization_members(id) ON DELETE RESTRICT,
  supervisor_type supervisor_type NOT NULL,
  assigned_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  starts_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  ends_at timestamptz,
  end_reason text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT supervisor_assignment_dates CHECK (ends_at IS NULL OR ends_at > starts_at)
);
CREATE UNIQUE INDEX one_current_supervisor_per_placement_type_uq
  ON supervisor_assignments(placement_id, supervisor_type)
  WHERE ends_at IS NULL;
CREATE INDEX supervisor_assignments_current_member_idx
  ON supervisor_assignments(membership_id, supervisor_type)
  WHERE ends_at IS NULL;
CREATE INDEX supervisor_assignments_placement_current_idx
  ON supervisor_assignments(placement_id, supervisor_type)
  WHERE ends_at IS NULL;

CREATE FUNCTION validate_supervisor_assignment()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
  v_org_id uuid;
  v_org_type organization_type;
  v_membership_status membership_status;
  v_role_exists boolean;
  v_company_id uuid;
  v_university_id uuid;
  v_archived_at timestamptz;
BEGIN
  SELECT archived_at INTO v_archived_at FROM training_placements WHERE id=NEW.placement_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Placement not found'; END IF;
  IF v_archived_at IS NOT NULL THEN RAISE EXCEPTION 'Archived placement cannot change supervisor assignments'; END IF;
  SELECT m.organization_id, o.organization_type, m.status
    INTO v_org_id, v_org_type, v_membership_status
  FROM organization_members m
  JOIN organizations o ON o.id = m.organization_id
  WHERE m.id = NEW.membership_id;

  IF v_membership_status IS DISTINCT FROM 'active' THEN
    RAISE EXCEPTION 'Supervisor must have an active organization membership';
  END IF;

  IF NEW.supervisor_type = 'company' THEN
    IF v_org_type IS DISTINCT FROM 'company' THEN
      RAISE EXCEPTION 'Company supervisor assignment requires company membership';
    END IF;
    SELECT company_id INTO v_company_id FROM training_placements WHERE id = NEW.placement_id;
    IF v_org_id IS DISTINCT FROM v_company_id THEN
      RAISE EXCEPTION 'Company supervisor must belong to the placement company';
    END IF;
    SELECT EXISTS (
      SELECT 1 FROM role_assignments
      WHERE membership_id = NEW.membership_id
        AND role = 'company_supervisor' AND revoked_at IS NULL
    ) INTO v_role_exists;
  ELSE
    IF v_org_type IS DISTINCT FROM 'university' THEN
      RAISE EXCEPTION 'University supervisor assignment requires university membership';
    END IF;
    SELECT sp.university_id INTO v_university_id
    FROM training_placements p
    JOIN student_profiles sp ON sp.id = p.student_profile_id
    WHERE p.id = NEW.placement_id;
    IF v_org_id IS DISTINCT FROM v_university_id THEN
      RAISE EXCEPTION 'University supervisor must belong to the student university';
    END IF;
    SELECT EXISTS (
      SELECT 1 FROM role_assignments
      WHERE membership_id = NEW.membership_id
        AND role = 'university_supervisor' AND revoked_at IS NULL
    ) INTO v_role_exists;
  END IF;

  IF NOT v_role_exists THEN
    RAISE EXCEPTION 'Membership does not have the required active supervisor role';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM organization_members actor_m JOIN role_assignments actor_r ON actor_r.membership_id=actor_m.id
    WHERE actor_m.user_id=NEW.assigned_by_user_id AND actor_m.organization_id=v_org_id
      AND actor_m.status='active' AND actor_r.revoked_at IS NULL
      AND actor_r.role=CASE WHEN NEW.supervisor_type='company' THEN 'company_coordinator'::organization_role
                            ELSE 'university_coordinator'::organization_role END
  ) THEN
    RAISE EXCEPTION 'Only the matching organization coordinator may assign this supervisor';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER supervisor_assignment_validate
BEFORE INSERT OR UPDATE OF placement_id, membership_id, supervisor_type, assigned_by_user_id
ON supervisor_assignments
FOR EACH ROW EXECUTE FUNCTION validate_supervisor_assignment();
CREATE FUNCTION guard_supervisor_assignment_history() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF OLD.ends_at IS NOT NULL OR NEW.placement_id IS DISTINCT FROM OLD.placement_id
     OR NEW.membership_id IS DISTINCT FROM OLD.membership_id
     OR NEW.supervisor_type IS DISTINCT FROM OLD.supervisor_type
     OR NEW.assigned_by_user_id IS DISTINCT FROM OLD.assigned_by_user_id
     OR NEW.starts_at IS DISTINCT FROM OLD.starts_at THEN
    RAISE EXCEPTION 'Supervisor assignment history is immutable except for ending a current assignment';
  END IF;
  IF NEW.ends_at IS NULL OR NEW.end_reason IS NULL OR length(btrim(NEW.end_reason))=0 THEN
    RAISE EXCEPTION 'Ending an assignment requires a timestamp and reason';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER supervisor_assignment_history_guard BEFORE UPDATE ON supervisor_assignments
FOR EACH ROW EXECUTE FUNCTION guard_supervisor_assignment_history();
CREATE FUNCTION prevent_supervisor_assignment_overlap() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM supervisor_assignments sa WHERE sa.placement_id=NEW.placement_id
    AND sa.supervisor_type=NEW.supervisor_type AND sa.id IS DISTINCT FROM NEW.id
    AND tstzrange(sa.starts_at,COALESCE(sa.ends_at,'infinity'::timestamptz),'[)') &&
        tstzrange(NEW.starts_at,COALESCE(NEW.ends_at,'infinity'::timestamptz),'[)')) THEN
    RAISE EXCEPTION 'Supervisor assignment periods for a placement/type cannot overlap';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER supervisor_assignment_period_guard BEFORE INSERT OR UPDATE ON supervisor_assignments
FOR EACH ROW EXECUTE FUNCTION prevent_supervisor_assignment_overlap();

-- =========================================================
-- 9. ATTENDANCE AND CORRECTION HISTORY
-- =========================================================

CREATE TABLE attendance_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT,
  attendance_date date NOT NULL,
  attendance_status attendance_status NOT NULL,
  hours numeric(5,2) NOT NULL DEFAULT 0,
  notes text,
  recorded_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT attendance_placement_date_uq UNIQUE (placement_id, attendance_date),
  CONSTRAINT attendance_hours_nonnegative CHECK (hours >= 0),
  CONSTRAINT attendance_absence_hours CHECK (
    attendance_status = 'present' OR hours = 0
  )
);
CREATE INDEX attendance_placement_date_idx
  ON attendance_records(placement_id, attendance_date);
CREATE INDEX attendance_recorded_by_idx
  ON attendance_records(recorded_by_user_id, created_at DESC);

CREATE TABLE attendance_corrections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  attendance_record_id uuid NOT NULL REFERENCES attendance_records(id) ON DELETE RESTRICT,
  changed_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  old_status attendance_status NOT NULL,
  new_status attendance_status NOT NULL,
  old_hours numeric(5,2) NOT NULL,
  new_hours numeric(5,2) NOT NULL,
  old_notes text,
  new_notes text,
  reason text NOT NULL,
  changed_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT attendance_correction_reason_not_blank CHECK (length(btrim(reason)) > 0),
  CONSTRAINT attendance_correction_hours CHECK (
    old_hours >= 0 AND new_hours >= 0
  )
);
CREATE INDEX attendance_corrections_record_idx
  ON attendance_corrections(attendance_record_id, changed_at DESC);

-- =========================================================
-- 10. DOCUMENT OBLIGATIONS, SUBMISSIONS, VERSIONS AND REVIEWS
-- =========================================================

CREATE TABLE document_obligations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT,
  training_requirement_id uuid NOT NULL REFERENCES training_requirements(id) ON DELETE RESTRICT,
  occurrence_number integer NOT NULL DEFAULT 1 CHECK (occurrence_number > 0),
  title text NOT NULL,
  due_date date,
  is_mandatory boolean NOT NULL DEFAULT true,
  status obligation_status NOT NULL DEFAULT 'not_submitted',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT document_obligation_occurrence_uq
    UNIQUE (placement_id, training_requirement_id, occurrence_number)
);
CREATE INDEX document_obligations_placement_status_due_idx
  ON document_obligations(placement_id, status, due_date);

CREATE TABLE document_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  obligation_id uuid NOT NULL REFERENCES document_obligations(id) ON DELETE RESTRICT,
  submitted_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  status submission_status NOT NULL DEFAULT 'submitted_under_review',
  submitted_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT document_submissions_one_per_obligation_uq UNIQUE (obligation_id)
);
CREATE INDEX document_submissions_obligation_idx
  ON document_submissions(obligation_id, submitted_at DESC);
CREATE FUNCTION guard_document_submission_archive() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_archived timestamptz;
BEGIN
  PERFORM 1 FROM document_obligations WHERE id=NEW.obligation_id FOR UPDATE;
  SELECT p.archived_at INTO v_archived FROM document_obligations ob
    JOIN training_placements p ON p.id=ob.placement_id WHERE ob.id=NEW.obligation_id;
  IF v_archived IS NOT NULL THEN RAISE EXCEPTION 'Archived placement submissions are read-only'; END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER document_submission_archive_guard BEFORE INSERT OR UPDATE ON document_submissions
FOR EACH ROW EXECUTE FUNCTION guard_document_submission_archive();
CREATE FUNCTION mark_obligation_submitted() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  UPDATE document_obligations SET status='submitted_under_review' WHERE id=NEW.obligation_id;
  RETURN NEW;
END;
$$;
CREATE TRIGGER document_submission_mark_obligation AFTER INSERT ON document_submissions
FOR EACH ROW EXECUTE FUNCTION mark_obligation_submitted();

CREATE TABLE submission_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL REFERENCES document_submissions(id) ON DELETE RESTRICT,
  version_number integer NOT NULL CHECK (version_number > 0),
  object_key text NOT NULL UNIQUE,
  original_filename text NOT NULL,
  content_type text NOT NULL,
  file_size_bytes bigint NOT NULL CHECK (file_size_bytes > 0),
  checksum_sha256 text,
  uploaded_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  uploaded_at timestamptz NOT NULL DEFAULT now(),
  is_current boolean NOT NULL DEFAULT true,
  superseded_at timestamptz,
  CONSTRAINT submission_version_uq UNIQUE (submission_id, version_number)
);
CREATE INDEX submission_versions_submission_idx
  ON submission_versions(submission_id, version_number DESC);
CREATE UNIQUE INDEX submission_versions_one_current_uq
  ON submission_versions(submission_id) WHERE is_current;

CREATE TABLE document_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_version_id uuid NOT NULL REFERENCES submission_versions(id) ON DELETE RESTRICT,
  reviewer_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  reviewer_type reviewer_type NOT NULL,
  decision review_decision NOT NULL,
  comments text,
  reviewed_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT document_review_reviewer_version_uq UNIQUE (submission_version_id, reviewer_user_id),
  CONSTRAINT document_review_role_version_uq UNIQUE (submission_version_id, reviewer_type)
);
CREATE INDEX document_reviews_version_idx
  ON document_reviews(submission_version_id, reviewed_at DESC);

-- =========================================================
-- 11. CONVERSATIONS, MEMBERS, MESSAGES AND ATTACHMENTS
-- =========================================================

CREATE TABLE conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_type conversation_type NOT NULL,
  placement_id uuid REFERENCES training_placements(id) ON DELETE RESTRICT,
  title text,
  created_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT conversation_placement_type_check CHECK (
    (conversation_type = 'training_group' AND placement_id IS NOT NULL)
    OR conversation_type = 'private'
  )
);
CREATE UNIQUE INDEX one_training_group_per_placement_uq
  ON conversations(placement_id)
  WHERE conversation_type = 'training_group';

CREATE TABLE conversation_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid NOT NULL REFERENCES conversations(id) ON DELETE RESTRICT,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  active_from timestamptz NOT NULL DEFAULT now(),
  active_until timestamptz,
  can_read_history boolean NOT NULL DEFAULT false,
  last_read_at timestamptz,
  added_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT conversation_member_period CHECK (
    active_until IS NULL OR active_until > active_from
  )
);
CREATE UNIQUE INDEX conversation_members_one_active_uq ON conversation_members(conversation_id, user_id) WHERE active_until IS NULL;
CREATE INDEX conversation_members_user_active_idx
  ON conversation_members(user_id, conversation_id)
  WHERE active_until IS NULL;

CREATE TABLE messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid NOT NULL REFERENCES conversations(id) ON DELETE RESTRICT,
  sender_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  body text,
  created_at timestamptz NOT NULL DEFAULT now(),
  edited_at timestamptz,
  CONSTRAINT message_body_not_blank CHECK (body IS NULL OR length(btrim(body)) > 0)
);
CREATE INDEX messages_conversation_created_idx
  ON messages(conversation_id, created_at DESC);

CREATE TABLE message_attachments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id uuid NOT NULL REFERENCES messages(id) ON DELETE RESTRICT,
  object_key text NOT NULL UNIQUE,
  original_filename text NOT NULL,
  content_type text NOT NULL,
  file_size_bytes bigint NOT NULL CHECK (file_size_bytes > 0),
  checksum_sha256 text,
  uploaded_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE FUNCTION validate_message_has_content() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_message_id uuid; v_body text; v_has_attachment boolean; v_archived timestamptz;
BEGIN
  IF TG_TABLE_NAME='messages' THEN v_message_id := COALESCE(NEW.id, OLD.id);
  ELSE v_message_id := COALESCE(NEW.message_id, OLD.message_id); END IF;
  SELECT body INTO v_body FROM messages WHERE id=v_message_id;
  IF NOT FOUND THEN RETURN NULL; END IF;
  SELECT p.archived_at INTO v_archived FROM messages m JOIN conversations c ON c.id=m.conversation_id
    LEFT JOIN training_placements p ON p.id=c.placement_id WHERE m.id=v_message_id;
  IF v_archived IS NOT NULL THEN RAISE EXCEPTION 'Archived placement conversations are read-only'; END IF;
  SELECT EXISTS(SELECT 1 FROM message_attachments WHERE message_id=v_message_id) INTO v_has_attachment;
  IF length(btrim(COALESCE(v_body,'')))=0 AND NOT v_has_attachment THEN
    RAISE EXCEPTION 'A message must contain text or at least one attachment';
  END IF;
  RETURN NULL;
END;
$$;
CREATE CONSTRAINT TRIGGER messages_content_check AFTER INSERT OR UPDATE ON messages
DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION validate_message_has_content();
CREATE CONSTRAINT TRIGGER message_attachments_content_check AFTER INSERT OR UPDATE OR DELETE ON message_attachments
DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION validate_message_has_content();

-- =========================================================
-- 12. IN-APP NOTIFICATIONS
-- =========================================================

CREATE TABLE notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  event_type text NOT NULL,
  title text NOT NULL,
  body text,
  target_type text,
  target_id uuid,
  dedupe_key text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  read_at timestamptz,
  CONSTRAINT notifications_recipient_dedupe_uq UNIQUE (recipient_user_id, dedupe_key),
  CONSTRAINT notifications_event_type_not_blank CHECK (length(btrim(event_type)) > 0)
);
CREATE INDEX notifications_unread_recipient_idx
  ON notifications(recipient_user_id, created_at DESC)
  WHERE read_at IS NULL;

-- target_type/target_id is a controlled reference, not an authorization grant.
-- The service must allowlist target types and authorize the target on every open.

-- =========================================================
-- 13. SUPPORT TICKETS
-- =========================================================

CREATE TABLE support_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  category ticket_category NOT NULL DEFAULT 'other',
  status ticket_status NOT NULL DEFAULT 'submitted',
  subject text NOT NULL,
  description text NOT NULL,
  suggested_company_name text,
  contact_person text,
  contact_email text,
  contact_phone text,
  contact_website text,
  internal_notes text,
  assigned_support_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz,
  CONSTRAINT support_subject_not_blank CHECK (length(btrim(subject)) > 0),
  CONSTRAINT support_description_not_blank CHECK (length(btrim(description)) > 0)
);
CREATE INDEX support_tickets_queue_idx
  ON support_tickets(status, created_at);
CREATE INDEX support_tickets_requester_idx
  ON support_tickets(requester_user_id, created_at DESC);

CREATE TABLE support_ticket_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id uuid NOT NULL REFERENCES support_tickets(id) ON DELETE RESTRICT,
  author_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  body text NOT NULL,
  is_internal boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT support_ticket_message_not_blank CHECK (length(btrim(body)) > 0)
);
CREATE INDEX support_ticket_messages_ticket_idx
  ON support_ticket_messages(ticket_id, created_at);

-- =========================================================
-- 14. AUDIT LOG
-- =========================================================

CREATE TABLE audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  action text NOT NULL,
  target_type text NOT NULL,
  target_id uuid,
  organization_id uuid REFERENCES organizations(id) ON DELETE SET NULL,
  before_data jsonb,
  after_data jsonb,
  reason text,
  ip_address inet,
  user_agent text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT audit_action_not_blank CHECK (length(btrim(action)) > 0),
  CONSTRAINT audit_target_type_not_blank CHECK (length(btrim(target_type)) > 0)
);
CREATE INDEX audit_logs_target_idx ON audit_logs(target_type, target_id, created_at DESC);
CREATE INDEX audit_logs_actor_idx ON audit_logs(actor_user_id, created_at DESC);
CREATE INDEX audit_logs_org_idx ON audit_logs(organization_id, created_at DESC);
CREATE FUNCTION prevent_audit_log_mutation() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN RAISE EXCEPTION 'Audit logs are append-only'; END;
$$;
CREATE TRIGGER audit_logs_append_only BEFORE UPDATE OR DELETE ON audit_logs
FOR EACH ROW EXECUTE FUNCTION prevent_audit_log_mutation();


CREATE FUNCTION guard_one_time_token_history() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF OLD.accepted_at IS NOT NULL OR OLD.revoked_at IS NOT NULL THEN
    RAISE EXCEPTION 'Invitation acceptance/revocation is final';
  END IF;
  IF NEW.token_hash IS DISTINCT FROM OLD.token_hash OR NEW.target_email_normalized IS DISTINCT FROM OLD.target_email_normalized
     OR NEW.organization_id IS DISTINCT FROM OLD.organization_id OR NEW.intended_role IS DISTINCT FROM OLD.intended_role
     OR NEW.invitation_type IS DISTINCT FROM OLD.invitation_type THEN
    RAISE EXCEPTION 'Invitation identity and token are immutable';
  END IF;
  IF (NEW.accepted_at IS NULL AND NEW.revoked_at IS NULL) OR
     (NEW.accepted_at IS NOT NULL AND NEW.revoked_at IS NOT NULL) THEN
    RAISE EXCEPTION 'Invitation update must perform exactly one terminal action';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER invitation_one_time_guard BEFORE UPDATE ON invitations
FOR EACH ROW EXECUTE FUNCTION guard_one_time_token_history();

CREATE FUNCTION guard_account_token_consumption() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF OLD.consumed_at IS NOT NULL THEN RAISE EXCEPTION 'Account action token has already been consumed'; END IF;
  IF NEW.token_hash IS DISTINCT FROM OLD.token_hash OR NEW.user_id IS DISTINCT FROM OLD.user_id
     OR NEW.purpose IS DISTINCT FROM OLD.purpose OR NEW.email_address IS DISTINCT FROM OLD.email_address
     OR NEW.student_registration_request_id IS DISTINCT FROM OLD.student_registration_request_id THEN
    RAISE EXCEPTION 'Account action token identity is immutable';
  END IF;
  IF NEW.consumed_at IS NULL THEN RAISE EXCEPTION 'Token update must consume the token'; END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER account_action_token_consumption_guard BEFORE UPDATE ON account_action_tokens
FOR EACH ROW EXECUTE FUNCTION guard_account_token_consumption();

CREATE FUNCTION close_former_supervisor_conversation_memberships() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_user uuid;
BEGIN
  IF OLD.ends_at IS NULL AND NEW.ends_at IS NOT NULL THEN
    SELECT user_id INTO v_user FROM organization_members WHERE id=NEW.membership_id;
    UPDATE conversation_members cm SET active_until=GREATEST(clock_timestamp(), cm.active_from + interval '1 microsecond')
    FROM conversations c
    WHERE c.id=cm.conversation_id AND c.placement_id=NEW.placement_id
      AND cm.user_id=v_user AND cm.active_until IS NULL;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER supervisor_assignment_close_conversations AFTER UPDATE OF ends_at ON supervisor_assignments
FOR EACH ROW EXECUTE FUNCTION close_former_supervisor_conversation_memberships();

CREATE FUNCTION prevent_conversation_membership_overlap() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM conversation_members cm WHERE cm.conversation_id=NEW.conversation_id
    AND cm.user_id=NEW.user_id AND cm.id IS DISTINCT FROM NEW.id
    AND tstzrange(cm.active_from,COALESCE(cm.active_until,'infinity'::timestamptz),'[)') &&
        tstzrange(NEW.active_from,COALESCE(NEW.active_until,'infinity'::timestamptz),'[)')) THEN
    RAISE EXCEPTION 'Conversation membership periods cannot overlap';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER conversation_membership_period_guard BEFORE INSERT OR UPDATE ON conversation_members
FOR EACH ROW EXECUTE FUNCTION prevent_conversation_membership_overlap();

-- =========================================================
-- 14A. APPROVED BUSINESS-RULE ENFORCEMENT (B1-B9)
-- =========================================================

-- Registration email-verification tokens are bound to the exact registration request
-- and normalized email. This FK is added after the request table exists.
ALTER TABLE account_action_tokens
  ADD COLUMN student_registration_request_id uuid;
ALTER TABLE account_action_tokens
  ADD CONSTRAINT account_action_token_registration_fk
  FOREIGN KEY (student_registration_request_id)
  REFERENCES student_registration_requests(id) ON DELETE RESTRICT;
ALTER TABLE account_action_tokens ADD CONSTRAINT email_verification_token_binding_check CHECK (
  purpose <> 'email_verification' OR (email_address IS NOT NULL AND student_registration_request_id IS NOT NULL)
);
CREATE FUNCTION validate_registration_email_token() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_email text;
BEGIN
  IF NEW.purpose='email_verification' THEN
    SELECT lower(btrim(university_email)) INTO v_email FROM student_registration_requests
      WHERE id=NEW.student_registration_request_id AND user_id=NEW.user_id;
    IF v_email IS NULL OR v_email <> lower(btrim(NEW.email_address)) THEN
      RAISE EXCEPTION 'Email verification token does not match the registration identity and address';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER account_action_token_registration_guard BEFORE INSERT OR UPDATE ON account_action_tokens
FOR EACH ROW EXECUTE FUNCTION validate_registration_email_token();

-- A placement keeps its provisional version in requirement_set_version_id until
-- activation; frozen_requirement_set_version_id is set exactly once at activation.
ALTER TABLE training_placements
  ADD CONSTRAINT placement_frozen_version_matches_selected CHECK (
    (frozen_requirement_set_version_id IS NULL AND actual_start_date IS NULL) OR
    (frozen_requirement_set_version_id = requirement_set_version_id AND actual_start_date IS NOT NULL)
  );

CREATE FUNCTION guard_placement_archive_and_freeze()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF OLD.archived_at IS NOT NULL THEN
    RAISE EXCEPTION 'Archived placements are read-only';
  END IF;
  IF OLD.archived_at IS NULL AND NEW.archived_at IS NOT NULL THEN
    IF OLD.status <> 'completed' OR NEW.archived_by_user_id IS NULL THEN
      RAISE EXCEPTION 'Only completed placements may be archived and an archiving actor is required';
    END IF;
  END IF;
  IF OLD.frozen_requirement_set_version_id IS NOT NULL
     AND NEW.frozen_requirement_set_version_id IS DISTINCT FROM OLD.frozen_requirement_set_version_id THEN
    RAISE EXCEPTION 'Frozen requirement version cannot be changed';
  END IF;
  IF OLD.actual_start_date IS NOT NULL
     AND NEW.requirement_set_version_id IS DISTINCT FROM OLD.requirement_set_version_id THEN
    RAISE EXCEPTION 'Requirement version cannot change after training starts';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER placement_archive_freeze_guard
BEFORE UPDATE ON training_placements FOR EACH ROW
EXECUTE FUNCTION guard_placement_archive_and_freeze();
CREATE FUNCTION prevent_training_placement_delete() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN RAISE EXCEPTION 'Training placements are retained; archive completed records instead'; END;
$$;
CREATE TRIGGER training_placement_no_delete BEFORE DELETE ON training_placements
FOR EACH ROW EXECUTE FUNCTION prevent_training_placement_delete();

CREATE FUNCTION guard_placement_approval_withdrawal()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_started date; v_archived timestamptz; v_org uuid; v_expected_role organization_role;
BEGIN
  PERFORM 1 FROM training_placements WHERE id=NEW.placement_id FOR UPDATE;
  SELECT CASE WHEN NEW.approval_type='company' THEN p.company_id ELSE sp.university_id END, p.actual_start_date, p.archived_at
    INTO v_org, v_started, v_archived FROM training_placements p JOIN student_profiles sp ON sp.id=p.student_profile_id
    WHERE p.id=NEW.placement_id;
  v_expected_role := CASE WHEN NEW.approval_type='company' THEN 'company_coordinator'::organization_role
                          ELSE 'university_coordinator'::organization_role END;
  IF NOT EXISTS (SELECT 1 FROM organization_members m JOIN role_assignments r ON r.membership_id=m.id
    WHERE m.user_id=NEW.decided_by_user_id AND m.organization_id=v_org AND m.status='active'
      AND r.role=v_expected_role AND r.revoked_at IS NULL) THEN
    RAISE EXCEPTION 'Approval actor lacks the correct active coordinator role';
  END IF;
  IF v_archived IS NOT NULL THEN RAISE EXCEPTION 'Archived placement cannot receive approval decisions'; END IF;
  IF NEW.decision = 'withdrawn' THEN
    PERFORM 1 FROM training_placements WHERE id = NEW.placement_id FOR UPDATE;
    IF v_started IS NOT NULL THEN
      RAISE EXCEPTION 'Approval cannot be withdrawn after official training start';
    END IF;
    IF length(btrim(COALESCE(NEW.reason, ''))) = 0 THEN
      RAISE EXCEPTION 'Approval withdrawal reason is required';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER placement_approval_withdrawal_guard
BEFORE INSERT ON placement_approvals FOR EACH ROW
EXECUTE FUNCTION guard_placement_approval_withdrawal();
CREATE FUNCTION prevent_history_mutation() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN RAISE EXCEPTION 'Historical decision and correction records are append-only'; END;
$$;
CREATE TRIGGER placement_approvals_append_only BEFORE UPDATE OR DELETE ON placement_approvals
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER organization_verification_decisions_append_only BEFORE UPDATE OR DELETE ON organization_verification_decisions
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER attendance_corrections_append_only BEFORE UPDATE OR DELETE ON attendance_corrections
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER document_reviews_append_only BEFORE UPDATE OR DELETE ON document_reviews
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER supervisor_assignments_no_delete BEFORE DELETE ON supervisor_assignments
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER document_submissions_no_delete BEFORE DELETE ON document_submissions
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER document_obligations_no_delete BEFORE DELETE ON document_obligations
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER messages_no_delete BEFORE DELETE ON messages
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER conversation_members_no_delete BEFORE DELETE ON conversation_members
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER message_attachments_no_delete BEFORE DELETE ON message_attachments
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER support_ticket_messages_no_delete BEFORE DELETE ON support_ticket_messages
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER attendance_records_no_delete BEFORE DELETE ON attendance_records
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER organization_members_no_delete BEFORE DELETE ON organization_members
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER role_assignments_no_delete BEFORE DELETE ON role_assignments
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();
CREATE TRIGGER platform_role_assignments_no_delete BEFORE DELETE ON platform_role_assignments
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();

-- Activation is called by an idempotent scheduled worker / queue consumer. PostgreSQL
-- does not wake itself on a date boundary. The function locks the placement, validates
-- both latest approvals and current supervisor assignments, freezes the published
-- requirement version, and creates obligations in one transaction.
CREATE FUNCTION lock_requirement_set_for_version_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP='DELETE' THEN
    PERFORM 1 FROM requirement_sets WHERE id=OLD.requirement_set_id FOR UPDATE;
    RETURN OLD;
  END IF;
  PERFORM 1 FROM requirement_sets WHERE id=NEW.requirement_set_id FOR UPDATE;
  RETURN NEW;
END;
$$;
CREATE TRIGGER a_requirement_version_set_lock BEFORE INSERT OR UPDATE OR DELETE ON requirement_set_versions
FOR EACH ROW EXECUTE FUNCTION lock_requirement_set_for_version_change();

CREATE FUNCTION activate_training_placement(p_placement_id uuid)
RETURNS boolean LANGUAGE plpgsql AS $$
DECLARE
  v_p training_placements%ROWTYPE;
  v_company_ok boolean;
  v_university_ok boolean;
  v_company_supervisor boolean;
  v_university_supervisor boolean;
  v_version_id uuid;
  v_set_id uuid;
  v_start date;
BEGIN
  SELECT * INTO v_p FROM training_placements WHERE id = p_placement_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Placement not found'; END IF;
  IF v_p.archived_at IS NOT NULL THEN RAISE EXCEPTION 'Archived placement cannot activate'; END IF;
  IF v_p.status = 'in_progress' AND v_p.frozen_requirement_set_version_id IS NOT NULL THEN
    RETURN false;
  END IF;
  IF v_p.status NOT IN ('pending_company_approval','pending_university_approval','approved_awaiting_start') THEN
    RAISE EXCEPTION 'Placement status is not eligible for activation';
  END IF;
  IF v_p.planned_start_date IS NULL OR v_p.planned_start_date > (now() AT TIME ZONE 'Asia/Amman')::date THEN
    RAISE EXCEPTION 'Agreed start date has not arrived';
  END IF;
  SELECT requirement_set_id INTO v_set_id FROM requirement_set_versions WHERE id=v_p.requirement_set_version_id;
  PERFORM 1 FROM requirement_sets WHERE id=v_set_id FOR UPDATE;
  SELECT id INTO v_version_id FROM requirement_set_versions
    WHERE requirement_set_id=v_set_id AND status='published'
    ORDER BY version_number DESC LIMIT 1;
  IF v_version_id IS NULL THEN RAISE EXCEPTION 'Activation requires a published requirement version'; END IF;
  v_start := (now() AT TIME ZONE 'Asia/Amman')::date;
  IF v_p.planned_end_date IS NOT NULL AND v_p.planned_end_date < v_start THEN
    RAISE EXCEPTION 'Training end date has passed';
  END IF;
  IF v_p.planned_end_date IS NULL AND EXISTS (SELECT 1 FROM training_requirements WHERE requirement_set_version_id=v_version_id AND requirement_kind='document' AND recurrence<>'once') THEN
    RAISE EXCEPTION 'Recurring documents require an agreed end date';
  END IF;

  SELECT COALESCE((SELECT a.decision='approved' FROM placement_approvals a
    WHERE a.placement_id=p_placement_id AND a.approval_type='company'
    ORDER BY a.decided_at DESC, a.id DESC LIMIT 1), false) INTO v_company_ok;
  SELECT COALESCE((SELECT a.decision='approved' FROM placement_approvals a
    WHERE a.placement_id=p_placement_id AND a.approval_type='university'
    ORDER BY a.decided_at DESC, a.id DESC LIMIT 1), false) INTO v_university_ok;
  SELECT EXISTS (SELECT 1 FROM supervisor_assignments WHERE placement_id=p_placement_id AND supervisor_type='company' AND ends_at IS NULL) INTO v_company_supervisor;
  SELECT EXISTS (SELECT 1 FROM supervisor_assignments WHERE placement_id=p_placement_id AND supervisor_type='university' AND ends_at IS NULL) INTO v_university_supervisor;
  IF NOT (v_company_ok AND v_university_ok AND v_company_supervisor AND v_university_supervisor) THEN
    RAISE EXCEPTION 'Activation requires both approvals and both current supervisor assignments';
  END IF;

  UPDATE training_placements SET requirement_set_version_id=v_version_id, frozen_requirement_set_version_id=v_version_id,
    status='in_progress', actual_start_date=v_start
  WHERE id=p_placement_id;

  INSERT INTO document_obligations(placement_id, training_requirement_id, occurrence_number, title, due_date, is_mandatory)
  SELECT p_placement_id, tr.id, dates.n::integer, tr.title, dates.due, tr.is_mandatory
  FROM training_requirements tr
  CROSS JOIN LATERAL (
    SELECT 1::bigint AS n, tr.due_date AS due WHERE tr.recurrence='once'
    UNION ALL
    SELECT row_number() OVER (ORDER BY x.day), x.day::date
    FROM generate_series(v_start::timestamp, v_p.planned_end_date::timestamp, interval '1 day') AS x(day)
    WHERE tr.recurrence <> 'once' AND CASE tr.recurrence
      WHEN 'daily' THEN (x.day::date-v_start) % tr.recurrence_interval=0
      WHEN 'weekly' THEN ((x.day::date-v_start)/7) % tr.recurrence_interval=0
        AND extract(isodow FROM x.day)=COALESCE(tr.due_day_of_week,extract(isodow FROM v_start)::integer)
      WHEN 'monthly' THEN ((extract(year FROM x.day)::integer-extract(year FROM v_start)::integer)*12 + extract(month FROM x.day)::integer-extract(month FROM v_start)::integer) % tr.recurrence_interval=0
        AND extract(day FROM x.day)=LEAST(COALESCE(tr.due_day_of_month,extract(day FROM v_start)::integer),extract(day FROM date_trunc('month',x.day)+interval '1 month - 1 day')::integer)
      ELSE false END
  ) dates
  WHERE tr.requirement_set_version_id=v_version_id AND tr.requirement_kind='document'
  ON CONFLICT (placement_id, training_requirement_id, occurrence_number) DO NOTHING;
  RETURN true;
END;
$$;

-- Attendance checks use the frozen version's configured daily maximum. The assigned
-- company supervisor identity is checked here; organization/role authorization is
-- additionally required in the backend transaction.
CREATE FUNCTION validate_attendance_record()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_p training_placements%ROWTYPE; v_max numeric(5,2); v_actor_matches boolean;
BEGIN
  IF TG_OP='UPDATE' AND current_setting('app.attendance_correction', true) IS DISTINCT FROM 'on' THEN
    RAISE EXCEPTION 'Attendance changes must use correct_attendance()';
  END IF;
  SELECT * INTO v_p FROM training_placements WHERE id=NEW.placement_id FOR UPDATE;
  IF NOT FOUND OR v_p.status <> 'in_progress' OR v_p.archived_at IS NOT NULL THEN
    RAISE EXCEPTION 'Attendance requires an active, non-archived placement';
  END IF;
  IF NEW.attendance_date < v_p.actual_start_date OR
     (v_p.planned_end_date IS NOT NULL AND NEW.attendance_date > v_p.planned_end_date) OR
     (v_p.actual_end_date IS NOT NULL AND NEW.attendance_date > v_p.actual_end_date) THEN
    RAISE EXCEPTION 'Attendance date is outside the active training period';
  END IF;
  SELECT daily_max_hours INTO v_max FROM requirement_set_versions WHERE id=v_p.frozen_requirement_set_version_id;
  IF NEW.hours > v_max THEN RAISE EXCEPTION 'Hours exceed the frozen daily maximum of %', v_max; END IF;
  SELECT EXISTS (
    SELECT 1 FROM supervisor_assignments sa JOIN organization_members om ON om.id=sa.membership_id
    WHERE sa.placement_id=NEW.placement_id AND sa.supervisor_type='company' AND sa.ends_at IS NULL
      AND om.user_id=NEW.recorded_by_user_id AND om.status='active'
  ) INTO v_actor_matches;
  IF NOT v_actor_matches THEN RAISE EXCEPTION 'Only the current assigned company supervisor may record attendance'; END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER attendance_record_guard BEFORE INSERT OR UPDATE ON attendance_records
FOR EACH ROW EXECUTE FUNCTION validate_attendance_record();

-- Updates to attendance are only allowed through correct_attendance(), which records
-- the before/after values and mandatory reason atomically. The trigger guard above
-- validates the resulting row; direct UPDATE access must also be revoked from app role.
CREATE FUNCTION correct_attendance(
  p_record_id uuid, p_actor uuid, p_status attendance_status,
  p_hours numeric(5,2), p_notes text, p_reason text
) RETURNS uuid LANGUAGE plpgsql AS $$
DECLARE v_old attendance_records%ROWTYPE; v_correction_id uuid;
BEGIN
  IF length(btrim(COALESCE(p_reason,'')))=0 THEN RAISE EXCEPTION 'Correction reason is required'; END IF;
  SELECT * INTO v_old FROM attendance_records WHERE id=p_record_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Attendance record not found'; END IF;
  PERFORM set_config('app.attendance_correction','on',true);
  INSERT INTO attendance_corrections(attendance_record_id, changed_by_user_id, old_status, new_status,
    old_hours, new_hours, old_notes, new_notes, reason)
  VALUES (p_record_id,p_actor,v_old.attendance_status,p_status,v_old.hours,p_hours,v_old.notes,p_notes,p_reason)
  RETURNING id INTO v_correction_id;
  UPDATE attendance_records SET attendance_status=p_status, hours=p_hours, notes=p_notes, recorded_by_user_id=p_actor WHERE id=p_record_id;
  RETURN v_correction_id;
END;
$$;

-- A superseded document version is immutable and cannot receive further reviews.
CREATE FUNCTION maintain_submission_current_version()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_current_id uuid; v_next integer; v_archived timestamptz;
BEGIN
  IF TG_OP='INSERT' THEN
    PERFORM 1 FROM document_submissions WHERE id=NEW.submission_id FOR UPDATE;
    SELECT p.archived_at INTO v_archived FROM document_submissions ds JOIN document_obligations ob ON ob.id=ds.obligation_id
      JOIN training_placements p ON p.id=ob.placement_id WHERE ds.id=NEW.submission_id;
    IF v_archived IS NOT NULL THEN RAISE EXCEPTION 'Archived placement documents are read-only'; END IF;
    SELECT COALESCE(max(version_number),0)+1 INTO v_next FROM submission_versions WHERE submission_id=NEW.submission_id;
    IF NEW.version_number <> v_next THEN RAISE EXCEPTION 'Submission version number must be the next sequential version'; END IF;
    SELECT id INTO v_current_id FROM submission_versions WHERE submission_id=NEW.submission_id AND is_current FOR UPDATE;
    IF v_current_id IS NOT NULL THEN
      UPDATE submission_versions SET is_current=false, superseded_at=now() WHERE id=v_current_id;
    END IF;
    NEW.is_current := true; NEW.superseded_at := NULL;
    RETURN NEW;
  ELSIF TG_OP='UPDATE' THEN
    IF pg_trigger_depth()>1 AND OLD.is_current AND NEW.is_current=false AND NEW.superseded_at IS NOT NULL
       AND (to_jsonb(NEW) - 'is_current' - 'superseded_at') = (to_jsonb(OLD) - 'is_current' - 'superseded_at') THEN
      RETURN NEW;
    END IF;
    RAISE EXCEPTION 'Document version metadata is immutable';
  ELSE
    RAISE EXCEPTION 'Document version deletion is prohibited';
  END IF;
END;
$$;
CREATE TRIGGER submission_version_current_guard
BEFORE INSERT OR UPDATE OR DELETE ON submission_versions
FOR EACH ROW EXECUTE FUNCTION maintain_submission_current_version();

CREATE FUNCTION assert_submission_current_version() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE sid uuid;
BEGIN
  IF TG_TABLE_NAME='document_submissions' THEN sid := NEW.id; ELSE sid := NEW.submission_id; END IF;
  IF (SELECT count(*) FROM submission_versions WHERE submission_id=sid AND is_current) <> 1 THEN
    RAISE EXCEPTION 'Submission must have exactly one current version';
  END IF;
  RETURN NULL;
END;
$$;
CREATE CONSTRAINT TRIGGER submission_has_current_version AFTER INSERT ON document_submissions
DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION assert_submission_current_version();
CREATE CONSTRAINT TRIGGER submission_version_has_current AFTER INSERT OR UPDATE ON submission_versions
DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION assert_submission_current_version();

CREATE FUNCTION guard_document_review_current()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_current boolean;
BEGIN
  SELECT is_current INTO v_current FROM submission_versions WHERE id=NEW.submission_version_id;
  IF v_current IS DISTINCT FROM true THEN RAISE EXCEPTION 'Reviews may only target the current document version'; END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER document_review_current_guard BEFORE INSERT OR UPDATE ON document_reviews
FOR EACH ROW EXECUTE FUNCTION guard_document_review_current();

CREATE FUNCTION validate_document_review_role() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_required reviewer_type[]; v_status submission_status; v_obligation uuid; v_placement uuid; v_authorized boolean; v_archived timestamptz;
BEGIN
  SELECT tr.required_reviewer_types, ds.status, ds.obligation_id, ob.placement_id INTO v_required, v_status, v_obligation, v_placement
  FROM submission_versions sv JOIN document_submissions ds ON ds.id=sv.submission_id
  JOIN document_obligations ob ON ob.id=ds.obligation_id
  JOIN training_requirements tr ON tr.id=ob.training_requirement_id
  WHERE sv.id=NEW.submission_version_id;
  SELECT archived_at INTO v_archived FROM training_placements WHERE id=v_placement;
  IF v_archived IS NOT NULL THEN RAISE EXCEPTION 'Archived placement documents are read-only'; END IF;
  IF v_status IS DISTINCT FROM 'submitted_under_review' THEN
    RAISE EXCEPTION 'Only submissions currently under review may receive reviews';
  END IF;
  IF NOT (NEW.reviewer_type = ANY(v_required)) THEN
    RAISE EXCEPTION 'Reviewer role is not required for this obligation';
  END IF;
  IF NEW.reviewer_type IN ('company_supervisor','university_supervisor') THEN
    SELECT EXISTS (SELECT 1 FROM supervisor_assignments sa JOIN organization_members m ON m.id=sa.membership_id
      WHERE sa.placement_id=v_placement AND sa.ends_at IS NULL AND m.user_id=NEW.reviewer_user_id
        AND m.status='active' AND ((NEW.reviewer_type='company_supervisor' AND sa.supervisor_type='company') OR
                                   (NEW.reviewer_type='university_supervisor' AND sa.supervisor_type='university'))) INTO v_authorized;
  ELSE
    SELECT EXISTS (SELECT 1 FROM training_placements p JOIN student_profiles sp ON sp.id=p.student_profile_id
      JOIN organization_members m ON m.user_id=NEW.reviewer_user_id
      JOIN role_assignments ra ON ra.membership_id=m.id
      WHERE p.id=v_placement AND m.status='active' AND ra.revoked_at IS NULL
        AND ((NEW.reviewer_type='company_coordinator' AND m.organization_id=p.company_id AND ra.role='company_coordinator') OR
             (NEW.reviewer_type='university_coordinator' AND m.organization_id=sp.university_id AND ra.role='university_coordinator'))) INTO v_authorized;
  END IF;
  IF NOT v_authorized THEN RAISE EXCEPTION 'Reviewer does not hold the required active placement-scoped role'; END IF;
  IF NEW.decision='revision_requested' AND length(btrim(COALESCE(NEW.comments,'')))=0 THEN
    RAISE EXCEPTION 'Revision feedback is mandatory';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER document_review_role_guard BEFORE INSERT ON document_reviews
FOR EACH ROW EXECUTE FUNCTION validate_document_review_role();

CREATE FUNCTION update_document_review_workflow() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_submission uuid; v_obligation uuid; v_required reviewer_type[]; v_all_approved boolean;
BEGIN
  SELECT sv.submission_id, ds.obligation_id, tr.required_reviewer_types
    INTO v_submission, v_obligation, v_required
  FROM submission_versions sv JOIN document_submissions ds ON ds.id=sv.submission_id
  JOIN document_obligations ob ON ob.id=ds.obligation_id
  JOIN training_requirements tr ON tr.id=ob.training_requirement_id
  WHERE sv.id=NEW.submission_version_id;
  IF NEW.decision='revision_requested' THEN
    UPDATE document_submissions SET status='revision_requested' WHERE id=v_submission;
    UPDATE document_obligations SET status='revision_requested' WHERE id=v_obligation;
  ELSIF NEW.decision='rejected' THEN
    UPDATE document_submissions SET status='rejected' WHERE id=v_submission;
    UPDATE document_obligations SET status='rejected' WHERE id=v_obligation;
  ELSE
    SELECT NOT EXISTS (SELECT 1 FROM unnest(v_required) r(role) WHERE NOT EXISTS (
      SELECT 1 FROM document_reviews dr WHERE dr.submission_version_id=NEW.submission_version_id
        AND dr.reviewer_type=r.role AND dr.decision='approved')) INTO v_all_approved;
    IF v_all_approved THEN
      UPDATE document_submissions SET status='approved' WHERE id=v_submission;
      UPDATE document_obligations SET status='approved' WHERE id=v_obligation;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER document_review_workflow AFTER INSERT ON document_reviews
FOR EACH ROW EXECUTE FUNCTION update_document_review_workflow();

CREATE FUNCTION reset_document_workflow_on_new_version() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_obligation uuid;
BEGIN
  SELECT obligation_id INTO v_obligation FROM document_submissions WHERE id=NEW.submission_id;
  UPDATE document_submissions SET status='submitted_under_review' WHERE id=NEW.submission_id;
  UPDATE document_obligations SET status='submitted_under_review' WHERE id=v_obligation;
  RETURN NEW;
END;
$$;
CREATE TRIGGER submission_version_reset_workflow AFTER INSERT ON submission_versions
FOR EACH ROW EXECUTE FUNCTION reset_document_workflow_on_new_version();

CREATE FUNCTION validate_document_obligation_frozen_version() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_frozen uuid; v_requirement_version uuid; v_archived timestamptz;
BEGIN
  SELECT frozen_requirement_set_version_id, archived_at INTO v_frozen, v_archived FROM training_placements WHERE id=NEW.placement_id;
  IF v_archived IS NOT NULL THEN RAISE EXCEPTION 'Archived placement obligations are read-only'; END IF;
  SELECT requirement_set_version_id INTO v_requirement_version FROM training_requirements WHERE id=NEW.training_requirement_id;
  IF v_frozen IS NULL OR v_frozen IS DISTINCT FROM v_requirement_version THEN
    RAISE EXCEPTION 'Document obligation must reference the placement frozen requirement version';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER document_obligation_frozen_guard BEFORE INSERT OR UPDATE ON document_obligations
FOR EACH ROW EXECUTE FUNCTION validate_document_obligation_frozen_version();

-- Membership revocation immediately ends assignments tied to that membership and
-- invalidates sessions only when the user has no remaining student or role access.
CREATE FUNCTION revoke_membership_access()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_user uuid;
BEGIN
  IF NEW.status IN ('revoked','suspended') AND OLD.status NOT IN ('revoked','suspended') THEN
    SELECT user_id INTO v_user FROM organization_members WHERE id=NEW.id;
    UPDATE supervisor_assignments SET ends_at=GREATEST(clock_timestamp(), starts_at + interval '1 microsecond'), end_reason='organization_membership_access_ended'
      WHERE membership_id=NEW.id AND ends_at IS NULL;
    IF NOT EXISTS (SELECT 1 FROM organization_members m JOIN role_assignments r ON r.membership_id=m.id
      WHERE m.user_id=v_user AND m.status='active' AND r.revoked_at IS NULL)
      AND NOT EXISTS (SELECT 1 FROM platform_role_assignments p WHERE p.user_id=v_user AND p.revoked_at IS NULL)
      AND NOT EXISTS (SELECT 1 FROM student_profiles sp WHERE sp.user_id=v_user) THEN
      UPDATE users SET status='inactive' WHERE id=v_user;
      UPDATE sessions SET revoked_at=COALESCE(revoked_at,now()) WHERE user_id=v_user;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER organization_members_revoke_access
AFTER UPDATE OF status ON organization_members FOR EACH ROW
EXECUTE FUNCTION revoke_membership_access();

CREATE FUNCTION end_assignment_on_supervisor_role_revocation()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_user uuid; v_role organization_role;
BEGIN
  IF NEW.revoked_at IS NOT NULL AND OLD.revoked_at IS NULL THEN
    SELECT m.user_id, NEW.role INTO v_user, v_role FROM organization_members m WHERE m.id=NEW.membership_id;
    IF v_role IN ('company_supervisor','university_supervisor') AND NOT EXISTS (
      SELECT 1 FROM role_assignments r WHERE r.membership_id=NEW.membership_id AND r.role=v_role AND r.revoked_at IS NULL
    ) THEN
      UPDATE supervisor_assignments SET ends_at=GREATEST(clock_timestamp(), starts_at + interval '1 microsecond'), end_reason='supervisor_role_revoked'
      WHERE membership_id=NEW.membership_id AND ends_at IS NULL;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM organization_members m JOIN role_assignments r ON r.membership_id=m.id
      WHERE m.user_id=v_user AND m.status='active' AND r.revoked_at IS NULL)
      AND NOT EXISTS (SELECT 1 FROM platform_role_assignments p WHERE p.user_id=v_user AND p.revoked_at IS NULL)
      AND NOT EXISTS (SELECT 1 FROM student_profiles sp WHERE sp.user_id=v_user) THEN
      UPDATE users SET status='inactive' WHERE id=v_user;
      UPDATE sessions SET revoked_at=COALESCE(revoked_at,now()) WHERE user_id=v_user;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER role_assignments_revoke_access
AFTER UPDATE OF revoked_at ON role_assignments FOR EACH ROW
EXECUTE FUNCTION end_assignment_on_supervisor_role_revocation();

-- Rejoining creates a new conversation_members row; active period uniqueness is partial.
-- Backend authorization must require active_until IS NULL and current placement access.

-- =========================================================
-- 14B. INDEXES / GUARDS FOR HISTORICAL ACCESS
-- =========================================================
CREATE INDEX placements_archived_idx ON training_placements(archived_at) WHERE archived_at IS NOT NULL;
CREATE INDEX document_versions_current_idx ON submission_versions(submission_id) WHERE is_current;

-- =========================================================
-- 15. UPDATED_AT TRIGGERS
-- =========================================================

CREATE TRIGGER users_set_updated_at
BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER organizations_set_updated_at
BEFORE UPDATE ON organizations FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER organization_members_set_updated_at
BEFORE UPDATE ON organization_members FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER student_profiles_set_updated_at
BEFORE UPDATE ON student_profiles FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER student_registration_requests_set_updated_at
BEFORE UPDATE ON student_registration_requests FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER organization_verification_requests_set_updated_at
BEFORE UPDATE ON organization_verification_requests FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER training_placements_set_updated_at
BEFORE UPDATE ON training_placements FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER attendance_records_set_updated_at
BEFORE UPDATE ON attendance_records FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER document_obligations_set_updated_at
BEFORE UPDATE ON document_obligations FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER support_tickets_set_updated_at
BEFORE UPDATE ON support_tickets FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- =========================================================
-- 16. IMPORTANT APPLICATION-LEVEL RULES
-- =========================================================
-- The following MUST be enforced by server-side services and authorization:
-- * Verify every actor's active role assignment and organization scope.
-- * Verify organization status/verification before company discovery or placement.
-- * Verify student registration approval before creating student_profiles.
-- * Verify approval actor belongs to the correct organization.
-- * Require both company and university approvals before training starts.
-- * Require required supervisor assignments before training starts.
-- * Lock student row and rely on the partial unique index (including suspended) for placement commitment.
-- * Call activate_training_placement() from a reliable scheduled worker; retry safely (idempotent).
-- * Use correct_attendance() only; revoke direct UPDATE on attendance_records from the app role.
-- * Archive by setting archived_at/archived_by_user_id; ordinary writes are blocked by trigger.
-- * Only assigned company supervisors can insert/update attendance.
-- * Insert attendance_corrections and update attendance_records atomically.
-- * Generate document_obligations from the placement's immutable requirement version.
-- * Check submitter/reviewer eligibility and multi-reviewer approval completion.
-- * Authorize every private file upload/download.
-- * Authorize conversation creation and membership; do not permit unrelated messaging.
-- * Revoke conversation access when a supervisor assignment ends unless historical
--   access has been explicitly granted.
-- * Do not include confidential evaluation content in notification payloads.
-- * Restrict support internal_notes and is_internal messages to support staff.
-- * Keep audit_logs append-only using database grants and service policy.
-- * Never log passwords, raw tokens, private file URLs or unnecessary personal data.

COMMIT;
