-- Optional features migration — revision V2: opportunities, applications, evaluations,
-- final grades and coordinator announcements.
-- Apply only after product approval and after field_training_mvp.sql.
-- Not required for the MVP pilot.

BEGIN;

CREATE TYPE opportunity_status AS ENUM ('draft', 'published', 'paused', 'closed', 'archived');
CREATE TYPE application_status AS ENUM (
  'submitted', 'under_review', 'accepted', 'rejected', 'withdrawn', 'committed'
);
CREATE TYPE evaluation_status AS ENUM ('draft', 'submitted', 'published', 'voided');
CREATE TYPE evaluator_type AS ENUM ('university_supervisor', 'company_supervisor');
CREATE TYPE announcement_status AS ENUM ('draft', 'published', 'archived');

CREATE TABLE opportunities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  title text NOT NULL,
  description text NOT NULL,
  location text,
  employment_type text,
  available_positions integer CHECK (available_positions IS NULL OR available_positions > 0),
  application_deadline timestamptz,
  status opportunity_status NOT NULL DEFAULT 'draft',
  published_at timestamptz,
  created_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT opportunity_title_not_blank CHECK (length(btrim(title)) > 0),
  CONSTRAINT opportunity_description_not_blank CHECK (length(btrim(description)) > 0)
);
CREATE INDEX opportunities_company_status_idx ON opportunities(company_id, status);
CREATE INDEX opportunities_published_deadline_idx
  ON opportunities(status, application_deadline)
  WHERE status = 'published';

CREATE TABLE opportunity_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  opportunity_id uuid NOT NULL REFERENCES opportunities(id) ON DELETE RESTRICT,
  student_profile_id uuid NOT NULL REFERENCES student_profiles(id) ON DELETE RESTRICT,
  status application_status NOT NULL DEFAULT 'submitted',
  cover_note text,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  decided_at timestamptz,
  decided_by_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  decision_note text,
  CONSTRAINT opportunity_application_student_uq UNIQUE (opportunity_id, student_profile_id)
);
CREATE INDEX opportunity_applications_student_status_idx
  ON opportunity_applications(student_profile_id, status, submitted_at DESC);
CREATE INDEX opportunity_applications_opportunity_status_idx
  ON opportunity_applications(opportunity_id, status, submitted_at);

CREATE TABLE evaluation_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  university_id uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  name text NOT NULL,
  version_number integer NOT NULL DEFAULT 1 CHECK (version_number > 0),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT evaluation_template_version_uq UNIQUE (university_id, name, version_number)
);

CREATE TABLE evaluation_criteria (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id uuid NOT NULL REFERENCES evaluation_templates(id) ON DELETE RESTRICT,
  criterion_text text NOT NULL,
  criterion_text_ar text,
  sort_order integer NOT NULL DEFAULT 0,
  max_score numeric(6,2) NOT NULL CHECK (max_score > 0),
  weight numeric(7,4) NOT NULL DEFAULT 1 CHECK (weight >= 0),
  CONSTRAINT evaluation_criteria_order_uq UNIQUE (template_id, sort_order)
);

CREATE TABLE placement_evaluations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES training_placements(id) ON DELETE RESTRICT,
  template_id uuid NOT NULL REFERENCES evaluation_templates(id) ON DELETE RESTRICT,
  evaluator_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  evaluator_type evaluator_type NOT NULL,
  status evaluation_status NOT NULL DEFAULT 'draft',
  submitted_at timestamptz,
  published_at timestamptz,
  confidential_comments text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT placement_evaluation_once_uq UNIQUE (placement_id, evaluator_type),
  CONSTRAINT evaluation_submit_time CHECK (
    status = 'draft' OR submitted_at IS NOT NULL
  ),
  CONSTRAINT evaluation_publish_time CHECK (
    status <> 'published' OR published_at IS NOT NULL
  )
);
CREATE INDEX placement_evaluations_placement_idx
  ON placement_evaluations(placement_id, status);

CREATE TABLE evaluation_answers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  evaluation_id uuid NOT NULL REFERENCES placement_evaluations(id) ON DELETE RESTRICT,
  criterion_id uuid NOT NULL REFERENCES evaluation_criteria(id) ON DELETE RESTRICT,
  score numeric(7,2) NOT NULL CHECK (score >= 0),
  comments text,
  CONSTRAINT evaluation_answer_criterion_uq UNIQUE (evaluation_id, criterion_id)
);

CREATE TABLE final_grades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL UNIQUE REFERENCES training_placements(id) ON DELETE RESTRICT,
  entered_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  grade_value text NOT NULL,
  grade_numeric numeric(7,2),
  published_at timestamptz,
  publication_status text NOT NULL DEFAULT 'draft'
    CHECK (publication_status IN ('draft', 'published', 'withheld')),
  entered_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT final_grade_publication_time CHECK (
    publication_status <> 'published' OR published_at IS NOT NULL
  )
);

CREATE TABLE announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  created_by_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  title text NOT NULL,
  body text NOT NULL,
  status announcement_status NOT NULL DEFAULT 'draft',
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE announcement_recipients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  announcement_id uuid NOT NULL REFERENCES announcements(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  delivered_at timestamptz,
  read_at timestamptz,
  CONSTRAINT announcement_recipient_uq UNIQUE (announcement_id, user_id)
);
CREATE INDEX announcement_recipients_user_unread_idx
  ON announcement_recipients(user_id, delivered_at DESC)
  WHERE read_at IS NULL;

-- Optional feature integrity and confidentiality guards.
CREATE FUNCTION validate_opportunity_company() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_type organization_type;
BEGIN
  SELECT organization_type INTO v_type FROM organizations WHERE id=NEW.company_id;
  IF v_type IS DISTINCT FROM 'company' THEN RAISE EXCEPTION 'Opportunity owner must be a company'; END IF;
  IF NEW.status='published' AND NOT EXISTS (SELECT 1 FROM organizations o WHERE o.id=NEW.company_id
    AND o.status='active' AND o.verification_status='approved') THEN
    RAISE EXCEPTION 'Only verified active companies may publish opportunities';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER opportunities_company_guard BEFORE INSERT OR UPDATE ON opportunities
FOR EACH ROW EXECUTE FUNCTION validate_opportunity_company();

CREATE FUNCTION validate_evaluation_scope() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_university uuid; v_template_university uuid; v_member_ok boolean;
BEGIN
  SELECT sp.university_id INTO v_university FROM training_placements p
    JOIN student_profiles sp ON sp.id=p.student_profile_id WHERE p.id=NEW.placement_id;
  SELECT university_id INTO v_template_university FROM evaluation_templates WHERE id=NEW.template_id;
  IF v_university IS NULL OR v_university IS DISTINCT FROM v_template_university THEN
    RAISE EXCEPTION 'Evaluation template must belong to the placement university';
  END IF;
  SELECT EXISTS (SELECT 1 FROM supervisor_assignments sa JOIN organization_members m ON m.id=sa.membership_id
    WHERE sa.placement_id=NEW.placement_id AND sa.ends_at IS NULL AND m.user_id=NEW.evaluator_user_id
      AND ((NEW.evaluator_type='company_supervisor' AND sa.supervisor_type='company') OR
           (NEW.evaluator_type='university_supervisor' AND sa.supervisor_type='university'))) INTO v_member_ok;
  IF NOT v_member_ok THEN RAISE EXCEPTION 'Evaluator must be the currently assigned supervisor of the declared type'; END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER placement_evaluations_scope_guard BEFORE INSERT OR UPDATE ON placement_evaluations
FOR EACH ROW EXECUTE FUNCTION validate_evaluation_scope();

CREATE FUNCTION validate_evaluation_answer_score() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_max numeric(6,2); v_template uuid;
BEGIN
  SELECT c.max_score, c.template_id INTO v_max, v_template FROM evaluation_criteria c WHERE c.id=NEW.criterion_id;
  IF NEW.score > v_max THEN RAISE EXCEPTION 'Evaluation score exceeds criterion maximum'; END IF;
  IF NOT EXISTS (SELECT 1 FROM placement_evaluations e WHERE e.id=NEW.evaluation_id AND e.template_id=v_template) THEN
    RAISE EXCEPTION 'Evaluation answer criterion must belong to the evaluation template';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER evaluation_answers_scope_guard BEFORE INSERT OR UPDATE ON evaluation_answers
FOR EACH ROW EXECUTE FUNCTION validate_evaluation_answer_score();

CREATE FUNCTION guard_published_grade() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.publication_status='published' AND NEW.published_at IS NULL THEN
    RAISE EXCEPTION 'Published grade requires publication timestamp';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER final_grades_publish_guard BEFORE INSERT OR UPDATE ON final_grades
FOR EACH ROW EXECUTE FUNCTION guard_published_grade();

CREATE FUNCTION validate_announcement_organization() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_org_type organization_type; v_required_role organization_role;
BEGIN
  SELECT organization_type INTO v_org_type FROM organizations WHERE id=NEW.organization_id;
  v_required_role := CASE WHEN v_org_type='university' THEN 'university_coordinator'::organization_role
                          WHEN v_org_type='company' THEN 'company_coordinator'::organization_role END;
  IF v_required_role IS NULL OR NOT EXISTS (SELECT 1 FROM organization_members m JOIN role_assignments r ON r.membership_id=m.id
    WHERE m.organization_id=NEW.organization_id AND m.user_id=NEW.created_by_user_id
      AND m.status='active' AND r.role=v_required_role AND r.revoked_at IS NULL) THEN
    RAISE EXCEPTION 'Only a coordinator of the target organization may create announcements';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER announcements_org_guard BEFORE INSERT OR UPDATE ON announcements
FOR EACH ROW EXECUTE FUNCTION validate_announcement_organization();

COMMIT;
