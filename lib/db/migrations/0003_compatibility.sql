-- Approved compatibility changes (2027-01-01): DB-01..DB-14, four review findings,
-- academic-term rule, extension policies and unsuccessful completion.

-- ── Finding 1 / DB-09: protect referenced major identity ─────────────────────
-- The original trigger fired only on UPDATE OF university_id, so name/code edits
-- of referenced majors were never checked.
DROP TRIGGER majors_university_scope_guard ON majors;
CREATE TRIGGER majors_university_scope_guard BEFORE UPDATE ON majors
FOR EACH ROW EXECUTE FUNCTION guard_major_university_change();

CREATE FUNCTION guard_inactive_major_assignment() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF (SELECT status FROM majors WHERE id = NEW.major_id) <> 'active' THEN
    RAISE EXCEPTION 'An inactive major cannot receive new assignments';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER student_profile_active_major BEFORE INSERT OR UPDATE OF major_id ON student_profiles
FOR EACH ROW EXECUTE FUNCTION guard_inactive_major_assignment();

-- ── Finding 2: organization representatives can verify email ─────────────────
ALTER TABLE account_action_tokens DROP CONSTRAINT email_verification_token_binding_check;
ALTER TABLE account_action_tokens ADD CONSTRAINT email_verification_token_binding_check CHECK (
  purpose <> 'email_verification' OR email_address IS NOT NULL
);
CREATE OR REPLACE FUNCTION validate_registration_email_token() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_email text;
BEGIN
  IF NEW.purpose = 'email_verification' THEN
    IF NEW.student_registration_request_id IS NOT NULL THEN
      SELECT lower(btrim(university_email)) INTO v_email FROM student_registration_requests
        WHERE id = NEW.student_registration_request_id AND user_id = NEW.user_id;
    ELSE
      -- Organization representative: bound to the account email and an organization registration.
      SELECT u.email_normalized INTO v_email FROM users u WHERE u.id = NEW.user_id
        AND EXISTS (SELECT 1 FROM organization_verification_requests r WHERE r.submitted_by_user_id = u.id);
    END IF;
    IF v_email IS NULL OR v_email <> lower(btrim(NEW.email_address)) THEN
      RAISE EXCEPTION 'Email verification token does not match the registration identity and address';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

-- ── Findings 3 and 4: attendance corrections until completion; no future dates ─
CREATE OR REPLACE FUNCTION validate_attendance_record()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_p training_placements%ROWTYPE; v_max numeric(5,2); v_actor_matches boolean;
BEGIN
  IF TG_OP='UPDATE' AND current_setting('app.attendance_correction', true) IS DISTINCT FROM 'on' THEN
    RAISE EXCEPTION 'Attendance changes must use correct_attendance()';
  END IF;
  SELECT * INTO v_p FROM training_placements WHERE id=NEW.placement_id FOR UPDATE;
  IF NOT FOUND OR v_p.archived_at IS NOT NULL
     OR v_p.status::text NOT IN ('in_progress','pending_final_requirements','ready_for_university_approval') THEN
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
-- AFTER trigger so the existing CHECK and uniqueness errors keep precedence.
CREATE FUNCTION reject_future_attendance() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.attendance_date > (now() AT TIME ZONE 'Asia/Amman')::date THEN
    RAISE EXCEPTION 'Attendance cannot be recorded for a future date';
  END IF;
  RETURN NULL;
END;
$$;
CREATE TRIGGER attendance_no_future_date AFTER INSERT OR UPDATE OF attendance_date ON attendance_records
FOR EACH ROW EXECUTE FUNCTION reject_future_attendance();

-- ── Academic calendar: one term per date, one requirement set per major/term ──
CREATE FUNCTION prevent_academic_term_overlap() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  PERFORM 1 FROM organizations WHERE id = NEW.university_id FOR UPDATE;
  IF NEW.status = 'active' AND EXISTS (
    SELECT 1 FROM academic_terms t WHERE t.university_id = NEW.university_id AND t.id IS DISTINCT FROM NEW.id
      AND t.status = 'active' AND daterange(t.starts_on, t.ends_on, '[]') && daterange(NEW.starts_on, NEW.ends_on, '[]')
  ) THEN
    RAISE EXCEPTION 'Academic terms of one university cannot overlap';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER academic_terms_no_overlap BEFORE INSERT OR UPDATE ON academic_terms
FOR EACH ROW EXECUTE FUNCTION prevent_academic_term_overlap();
CREATE UNIQUE INDEX requirement_sets_one_per_major_term_uq ON requirement_sets(major_id, academic_term_id);

-- ── Extensions and unsuccessful completion ───────────────────────────────────
ALTER TABLE requirement_set_versions ADD COLUMN extension_policy text NOT NULL DEFAULT 'prohibited'
  CHECK (extension_policy IN ('prohibited','within_term','beyond_term'));

CREATE TABLE placement_extensions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT,
  previous_end_date date NOT NULL,
  new_end_date date NOT NULL,
  reason text NOT NULL CHECK (length(btrim(reason)) > 0),
  requested_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  company_confirmed_by_user_id uuid REFERENCES users(id) ON DELETE RESTRICT,
  company_confirmed_at timestamptz,
  status text NOT NULL DEFAULT 'pending_company' CHECK (status IN ('pending_company','pending_university','approved','rejected')),
  decided_by_user_id uuid REFERENCES users(id) ON DELETE RESTRICT,
  decided_at timestamptz,
  decision_reason text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT extension_moves_forward CHECK (new_end_date > previous_end_date),
  CONSTRAINT extension_approval_complete CHECK (
    status <> 'approved' OR (company_confirmed_at IS NOT NULL AND decided_by_user_id IS NOT NULL AND decided_at IS NOT NULL))
);
CREATE UNIQUE INDEX placement_extensions_one_open_uq ON placement_extensions(placement_id)
  WHERE status IN ('pending_company','pending_university');

CREATE TABLE failure_recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT,
  recommended_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  reason text NOT NULL CHECK (length(btrim(reason)) > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE placement_outcomes (
  placement_id uuid PRIMARY KEY REFERENCES training_placements(id) ON DELETE RESTRICT,
  outcome text NOT NULL CHECK (outcome IN ('passed','failed')),
  reason text,
  confirmed_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  published_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  CONSTRAINT failed_outcome_requires_reason CHECK (outcome <> 'failed' OR length(btrim(COALESCE(reason,''))) > 0)
);
CREATE FUNCTION guard_outcome_actor() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP <> 'INSERT' THEN RAISE EXCEPTION 'Published outcomes are append-only'; END IF;
  IF NOT EXISTS (
    SELECT 1 FROM training_placements p JOIN student_profiles sp ON sp.id=p.student_profile_id
    JOIN organization_members m ON m.organization_id=sp.university_id AND m.user_id=NEW.confirmed_by_user_id AND m.status='active'
    JOIN role_assignments r ON r.membership_id=m.id AND r.revoked_at IS NULL AND r.role='university_coordinator'
    WHERE p.id=NEW.placement_id
  ) THEN
    RAISE EXCEPTION 'Only the university coordinator may publish a training outcome';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER placement_outcome_guard BEFORE INSERT OR UPDATE OR DELETE ON placement_outcomes
FOR EACH ROW EXECUTE FUNCTION guard_outcome_actor();

CREATE FUNCTION require_outcome_for_failure() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.status::text = 'failed' AND NOT EXISTS (
    SELECT 1 FROM placement_outcomes WHERE placement_id=NEW.id AND outcome='failed') THEN
    RAISE EXCEPTION 'A failed placement requires a published failing outcome';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER placement_failure_requires_outcome BEFORE INSERT OR UPDATE OF status ON training_placements
FOR EACH ROW EXECUTE FUNCTION require_outcome_for_failure();

CREATE OR REPLACE FUNCTION guard_placement_archive_and_freeze()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF OLD.archived_at IS NOT NULL THEN
    RAISE EXCEPTION 'Archived placements are read-only';
  END IF;
  IF OLD.archived_at IS NULL AND NEW.archived_at IS NOT NULL THEN
    IF OLD.status::text NOT IN ('completed','failed') OR NEW.archived_by_user_id IS NULL THEN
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

-- ── DB-11: independent organization suspensions and placement history ────────
CREATE TABLE placement_suspensions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT,
  side organization_type NOT NULL,
  previous_status placement_status NOT NULL,
  suspended_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  reason text NOT NULL CHECK (length(btrim(reason)) > 0),
  suspended_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  lifted_by_user_id uuid REFERENCES users(id) ON DELETE RESTRICT,
  lift_reason text,
  lifted_at timestamptz,
  CONSTRAINT suspension_lift_complete CHECK (
    (lifted_at IS NULL AND lifted_by_user_id IS NULL AND lift_reason IS NULL) OR
    (lifted_at IS NOT NULL AND lifted_by_user_id IS NOT NULL AND length(btrim(COALESCE(lift_reason,''))) > 0))
);
CREATE UNIQUE INDEX placement_suspensions_one_active_uq ON placement_suspensions(placement_id, side) WHERE lifted_at IS NULL;

CREATE TABLE placement_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT,
  event_type text NOT NULL,
  actor_user_id uuid REFERENCES users(id) ON DELETE RESTRICT,
  organization_id uuid REFERENCES organizations(id) ON DELETE RESTRICT,
  reason text,
  created_at timestamptz NOT NULL DEFAULT clock_timestamp()
);
CREATE INDEX placement_events_idx ON placement_events(placement_id, created_at);
CREATE TRIGGER placement_events_append_only BEFORE UPDATE OR DELETE ON placement_events
FOR EACH ROW EXECUTE FUNCTION prevent_history_mutation();

-- ── DB-08: major confirmation for invited students ───────────────────────────
ALTER TABLE student_profiles ADD COLUMN major_confirmed_at timestamptz DEFAULT now();
ALTER TABLE student_profiles ADD COLUMN major_confirmed_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE invitations ADD COLUMN major_id uuid REFERENCES majors(id) ON DELETE RESTRICT;
ALTER TABLE invitations ADD COLUMN display_name text;
CREATE FUNCTION require_confirmed_major() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF (SELECT major_confirmed_at FROM student_profiles WHERE id=NEW.student_profile_id) IS NULL THEN
    RAISE EXCEPTION 'The student major must be confirmed by the university first';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER placement_requires_confirmed_major BEFORE INSERT ON training_placements
FOR EACH ROW EXECUTE FUNCTION require_confirmed_major();
CREATE TRIGGER application_requires_confirmed_major BEFORE INSERT ON opportunity_applications
FOR EACH ROW EXECUTE FUNCTION require_confirmed_major();

-- ── DB-07: company profile ───────────────────────────────────────────────────
ALTER TABLE organizations
  ADD COLUMN description_ar text,
  ADD COLUMN training_topics text,
  ADD COLUMN training_topics_ar text,
  ADD COLUMN learning_outcomes text,
  ADD COLUMN learning_outcomes_ar text,
  ADD COLUMN public_contact_email text,
  ADD COLUMN public_contact_phone text;

-- ── DB-01 and DB-12: support attachments and missing-company outreach ────────
CREATE TABLE support_ticket_attachments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id uuid NOT NULL REFERENCES support_tickets(id) ON DELETE RESTRICT,
  message_id uuid REFERENCES support_ticket_messages(id) ON DELETE RESTRICT,
  object_key text NOT NULL UNIQUE,
  original_filename text NOT NULL,
  content_type text NOT NULL,
  file_size_bytes bigint NOT NULL CHECK (file_size_bytes > 0 AND file_size_bytes <= 10485760),
  uploaded_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX support_ticket_attachments_ticket_idx ON support_ticket_attachments(ticket_id);
ALTER TABLE support_tickets
  ADD COLUMN outreach_recorded_at timestamptz,
  ADD COLUMN outreach_recorded_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  ADD COLUMN outreach_notes text;

-- ── DB-03: application document requirements and private uploads ─────────────
CREATE TABLE opportunity_document_requirements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  opportunity_id uuid NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE,
  name text NOT NULL CHECK (length(btrim(name)) > 0),
  instructions text,
  is_mandatory boolean NOT NULL DEFAULT true,
  accepted_formats text[] NOT NULL CHECK (cardinality(accepted_formats) > 0
    AND accepted_formats <@ ARRAY['pdf','doc','docx','png','jpg']::text[]),
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE application_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES opportunity_applications(id) ON DELETE RESTRICT,
  requirement_id uuid NOT NULL REFERENCES opportunity_document_requirements(id) ON DELETE RESTRICT,
  object_key text NOT NULL UNIQUE,
  original_filename text NOT NULL,
  content_type text NOT NULL,
  file_size_bytes bigint NOT NULL CHECK (file_size_bytes > 0 AND file_size_bytes <= 10485760),
  uploaded_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT application_document_once_uq UNIQUE (application_id, requirement_id)
);

-- ── DB-04: an accepted application converts to at most one placement ─────────
ALTER TABLE training_placements ADD COLUMN source_application_id uuid
  REFERENCES opportunity_applications(id) ON DELETE RESTRICT;
CREATE UNIQUE INDEX training_placements_source_application_uq ON training_placements(source_application_id)
  WHERE source_application_id IS NOT NULL;

-- ── DB-05 and DB-06: announcements ───────────────────────────────────────────
CREATE OR REPLACE FUNCTION validate_announcement_organization() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_org_type organization_type; v_roles organization_role[];
BEGIN
  SELECT organization_type INTO v_org_type FROM organizations WHERE id=NEW.organization_id;
  v_roles := CASE WHEN v_org_type='university' THEN ARRAY['university_coordinator','university_supervisor']::organization_role[]
                  WHEN v_org_type='company' THEN ARRAY['company_coordinator','company_supervisor']::organization_role[] END;
  IF v_roles IS NULL OR NOT EXISTS (SELECT 1 FROM organization_members m JOIN role_assignments r ON r.membership_id=m.id
    WHERE m.organization_id=NEW.organization_id AND m.user_id=NEW.created_by_user_id
      AND m.status='active' AND r.role = ANY(v_roles) AND r.revoked_at IS NULL) THEN
    RAISE EXCEPTION 'Only a coordinator or supervisor of the organization may create announcements';
  END IF;
  RETURN NEW;
END;
$$;
ALTER TABLE announcements ADD COLUMN opportunity_id uuid REFERENCES opportunities(id) ON DELETE RESTRICT;
ALTER TABLE announcements ADD COLUMN good_to_have text;
CREATE TABLE announcement_target_majors (
  announcement_id uuid NOT NULL REFERENCES announcements(id) ON DELETE CASCADE,
  major_name text NOT NULL,
  PRIMARY KEY (announcement_id, major_name)
);

-- ── Application support tables ───────────────────────────────────────────────
CREATE TABLE auth_rate_limits (
  bucket text PRIMARY KEY,
  attempts integer NOT NULL,
  window_started_at timestamptz NOT NULL
);
-- Development-only capture of outgoing email. Never exposed over HTTP.
CREATE TABLE dev_email_outbox (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient text NOT NULL,
  subject text NOT NULL,
  body text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
