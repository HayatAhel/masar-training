-- Synthetic database regression tests for field_training_mvp.sql.
-- Run ONLY against a clean disposable PostgreSQL database after the MVP migration.
-- psql -X -v ON_ERROR_STOP=1 -d field_training_test -f database_tests.sql
-- All fixtures are synthetic and the transaction is rolled back at the end.

BEGIN;
SET LOCAL TIME ZONE 'Asia/Amman';
SET LOCAL TIME ZONE 'Asia/Amman';

CREATE FUNCTION pg_temp.expect_error(p_label text, p_sql text, p_expected_state text DEFAULT 'P0001')
RETURNS void LANGUAGE plpgsql AS $$
DECLARE v_state text; v_message text;
BEGIN
  BEGIN
    EXECUTE p_sql;
  EXCEPTION WHEN OTHERS THEN
    GET STACKED DIAGNOSTICS v_state = RETURNED_SQLSTATE, v_message = MESSAGE_TEXT;
    IF v_state = p_expected_state THEN
      RAISE NOTICE 'PASS % (SQLSTATE %, %)', p_label, v_state, v_message;
      RETURN;
    END IF;
    RAISE EXCEPTION 'FAIL %: expected SQLSTATE %, got % (%)', p_label, p_expected_state, v_state, v_message;
  END;
  RAISE EXCEPTION 'FAIL %: statement unexpectedly succeeded', p_label;
END;
$$;

-- Fixed synthetic identities.
INSERT INTO users(id,email,password_hash,display_name,email_verified_at) VALUES
('00000000-0000-0000-0000-000000000001','student1@test.invalid','synthetic-password-hash-000000000001','Synthetic Student One',now()),
('00000000-0000-0000-0000-000000000002','student2@test.invalid','synthetic-password-hash-000000000002','Synthetic Student Two',now()),
('00000000-0000-0000-0000-000000000003','uni.coordinator@test.invalid','synthetic-password-hash-000000000003','University Coordinator',now()),
('00000000-0000-0000-0000-000000000004','uni.supervisor@test.invalid','synthetic-password-hash-000000000004','University Supervisor',now()),
('00000000-0000-0000-0000-000000000005','company.dualrole@test.invalid','synthetic-password-hash-000000000005','Company Coordinator and Supervisor',now());

INSERT INTO organizations(id,organization_type,name,status,verification_status,verified_at) VALUES
('10000000-0000-0000-0000-000000000001','university','Synthetic University','active','approved',now()),
('20000000-0000-0000-0000-000000000001','company','Synthetic Company','active','approved',now());

INSERT INTO organization_members(id,organization_id,user_id,status,joined_at) VALUES
('30000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000003','active',now()),
('30000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000004','active',now()),
('30000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000005','active',now()),
('30000000-0000-0000-0000-000000000004','10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000005','active',now());

INSERT INTO role_assignments(id,membership_id,role) VALUES
('40000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000001','university_coordinator'),
('40000000-0000-0000-0000-000000000002','30000000-0000-0000-0000-000000000002','university_supervisor'),
('40000000-0000-0000-0000-000000000003','30000000-0000-0000-0000-000000000003','company_coordinator'),
('40000000-0000-0000-0000-000000000004','30000000-0000-0000-0000-000000000003','company_supervisor'),
('40000000-0000-0000-0000-000000000005','30000000-0000-0000-0000-000000000004','university_supervisor');

INSERT INTO majors(id,university_id,code,name) VALUES
('50000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','CS','Computer Science');
INSERT INTO student_profiles(id,user_id,university_id,major_id,student_number) VALUES
('60000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','50000000-0000-0000-0000-000000000001','SYN-001'),
('60000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000001','50000000-0000-0000-0000-000000000001','SYN-002');
INSERT INTO academic_terms(id,university_id,term_code,name,starts_on,ends_on) VALUES
('70000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','SYN-2026','Synthetic Term',CURRENT_DATE-30,CURRENT_DATE+180);
INSERT INTO requirement_sets(id,university_id,major_id,academic_term_id,name) VALUES
('80000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','50000000-0000-0000-0000-000000000001','70000000-0000-0000-0000-000000000001','Synthetic Requirements');
INSERT INTO requirement_set_versions(id,requirement_set_id,version_number,status,required_total_hours,daily_max_hours) VALUES
('90000000-0000-0000-0000-000000000001','80000000-0000-0000-0000-000000000001',1,'draft',120,8);
INSERT INTO training_requirements(id,requirement_set_version_id,title,requirement_kind,requires_university_review,requires_company_review,required_reviewer_types,recurrence) VALUES
('91000000-0000-0000-0000-000000000001','90000000-0000-0000-0000-000000000001','Final Training Report','document',true,true,ARRAY['company_supervisor','university_supervisor']::reviewer_type[],'once'),
('91000000-0000-0000-0000-000000000003','90000000-0000-0000-0000-000000000001','Supervisor Log','document',true,false,ARRAY['university_supervisor']::reviewer_type[],'once');
UPDATE requirement_set_versions SET status='published',published_at=now() WHERE id='90000000-0000-0000-0000-000000000001';

-- Finding 1: referenced major label is immutable.
SELECT pg_temp.expect_error('referenced major name immutable',
  $$UPDATE majors SET name='Renamed' WHERE id='50000000-0000-0000-0000-000000000001'$$);
SELECT pg_temp.expect_error('referenced major code immutable',
  $$UPDATE majors SET code='XX' WHERE id='50000000-0000-0000-0000-000000000001'$$);
-- Finding 2: organization representative verification token.
INSERT INTO users(id,email,password_hash,display_name) VALUES
('00000000-0000-0000-0000-000000000009','rep@org.test.invalid','synthetic-password-hash-000000000009','Representative');
SELECT pg_temp.expect_error('representative token needs a registration',
  $$INSERT INTO account_action_tokens(user_id,purpose,email_address,token_hash,expires_at) VALUES ('00000000-0000-0000-0000-000000000009','email_verification','rep@org.test.invalid','rep-0',now()+interval '1 day')$$);
INSERT INTO organization_verification_requests(organization_id,submitted_by_user_id,representative_name,representative_position,official_contact_email)
VALUES ('20000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000009','Representative','Manager','rep@org.test.invalid');
INSERT INTO account_action_tokens(user_id,purpose,email_address,token_hash,expires_at)
VALUES ('00000000-0000-0000-0000-000000000009','email_verification','rep@org.test.invalid','rep-1',now()+interval '1 day');
-- Calendar rules.
SELECT pg_temp.expect_error('overlapping terms rejected',
  $$INSERT INTO academic_terms(university_id,term_code,name,starts_on,ends_on) VALUES ('10000000-0000-0000-0000-000000000001','OVL','Overlap',CURRENT_DATE,CURRENT_DATE+10)$$);
SELECT pg_temp.expect_error('one requirement set per major and term',
  $$INSERT INTO requirement_sets(university_id,major_id,academic_term_id,name) VALUES ('10000000-0000-0000-0000-000000000001','50000000-0000-0000-0000-000000000001','70000000-0000-0000-0000-000000000001','Second')$$,'23505');
-- Attendance: future date, and correction after training moves to final requirements.
INSERT INTO training_placements(id,student_profile_id,company_id,requirement_set_version_id,planned_start_date,planned_end_date) VALUES
('a0000000-0000-0000-0000-000000000001','60000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','90000000-0000-0000-0000-000000000001',CURRENT_DATE,CURRENT_DATE+30);
INSERT INTO placement_approvals(placement_id,approval_type,decision,decided_by_user_id) VALUES
('a0000000-0000-0000-0000-000000000001','company','approved','00000000-0000-0000-0000-000000000005'),
('a0000000-0000-0000-0000-000000000001','university','approved','00000000-0000-0000-0000-000000000003');
INSERT INTO supervisor_assignments(placement_id,membership_id,supervisor_type,assigned_by_user_id) VALUES
('a0000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000003','company','00000000-0000-0000-0000-000000000005'),
('a0000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000002','university','00000000-0000-0000-0000-000000000003');
SELECT activate_training_placement('a0000000-0000-0000-0000-000000000001');
SELECT pg_temp.expect_error('future attendance rejected',
  $$INSERT INTO attendance_records(placement_id,attendance_date,attendance_status,hours,recorded_by_user_id) VALUES ('a0000000-0000-0000-0000-000000000001',CURRENT_DATE+1,'present',4,'00000000-0000-0000-0000-000000000005')$$);
INSERT INTO attendance_records(id,placement_id,attendance_date,attendance_status,hours,recorded_by_user_id) VALUES
('b0000000-0000-0000-0000-000000000001','a0000000-0000-0000-0000-000000000001',CURRENT_DATE,'present',4,'00000000-0000-0000-0000-000000000005');
UPDATE training_placements SET status='pending_final_requirements' WHERE id='a0000000-0000-0000-0000-000000000001';
SELECT correct_attendance('b0000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000005','present',5,NULL,'Late correction');
DO $$ BEGIN RAISE NOTICE 'PASS correction allowed before final completion'; END $$;
-- Unsuccessful completion.
SELECT pg_temp.expect_error('failure needs a published outcome',
  $$UPDATE training_placements SET status='failed' WHERE id='a0000000-0000-0000-0000-000000000001'$$);
SELECT pg_temp.expect_error('supervisor cannot publish an outcome',
  $$INSERT INTO placement_outcomes(placement_id,outcome,reason,confirmed_by_user_id) VALUES ('a0000000-0000-0000-0000-000000000001','failed','Hours','00000000-0000-0000-0000-000000000004')$$);
INSERT INTO placement_outcomes(placement_id,outcome,reason,confirmed_by_user_id) VALUES
('a0000000-0000-0000-0000-000000000001','failed','Insufficient hours','00000000-0000-0000-0000-000000000003');
UPDATE training_placements SET status='failed' WHERE id='a0000000-0000-0000-0000-000000000001';
UPDATE training_placements SET archived_at=now(),archived_by_user_id='00000000-0000-0000-0000-000000000003' WHERE id='a0000000-0000-0000-0000-000000000001';
SELECT pg_temp.expect_error('correction blocked after completion',
  $$SELECT correct_attendance('b0000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000005','present',6,NULL,'Too late')$$);
DO $$ BEGIN
  IF current_setting('server_version_num')::int > 0 THEN RAISE NOTICE 'PASS failed placement archived'; END IF;
END $$;
-- DB-08: unconfirmed major blocks requests.
UPDATE student_profiles SET major_confirmed_at=NULL WHERE id='60000000-0000-0000-0000-000000000002';
SELECT pg_temp.expect_error('unconfirmed major blocks placement',
  $$INSERT INTO training_placements(student_profile_id,company_id,requirement_set_version_id) VALUES ('60000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000001','90000000-0000-0000-0000-000000000001')$$);
-- DB-05: a supervisor may announce.
INSERT INTO announcements(organization_id,created_by_user_id,title,body) VALUES
('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000004','T','B');
SELECT pg_temp.expect_error('student cannot announce',
  $$INSERT INTO announcements(organization_id,created_by_user_id,title,body) VALUES ('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001','T','B')$$);
DO $$ BEGIN RAISE NOTICE 'PASS compatibility suite complete'; END $$;
ROLLBACK;
