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

INSERT INTO training_placements(id,student_profile_id,company_id,requirement_set_version_id,planned_start_date,planned_end_date) VALUES
('a0000000-0000-0000-0000-000000000001','60000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','90000000-0000-0000-0000-000000000001',CURRENT_DATE-1,CURRENT_DATE+90),
('a0000000-0000-0000-0000-000000000002','60000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000001','90000000-0000-0000-0000-000000000001',CURRENT_DATE+10,CURRENT_DATE+100);

-- Approvals are recorded by the correctly scoped coordinators.
INSERT INTO placement_approvals(placement_id,approval_type,decision,decided_by_user_id) VALUES
('a0000000-0000-0000-0000-000000000001','company','approved','00000000-0000-0000-0000-000000000005'),
('a0000000-0000-0000-0000-000000000001','university','approved','00000000-0000-0000-0000-000000000003');
-- The company coordinator and supervisor are the same account (dual-role test).
INSERT INTO supervisor_assignments(placement_id,membership_id,supervisor_type,assigned_by_user_id) VALUES
('a0000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000003','company','00000000-0000-0000-0000-000000000005'),
('a0000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000004','university','00000000-0000-0000-0000-000000000003');

-- B3: successful activation freezes the requirement version and creates obligations.
DO $$ BEGIN
  IF activate_training_placement('a0000000-0000-0000-0000-000000000001') IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'FAIL activation should succeed';
  END IF;
  IF activate_training_placement('a0000000-0000-0000-0000-000000000001') IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'FAIL repeated activation should be idempotent';
  END IF;
  IF (SELECT frozen_requirement_set_version_id FROM training_placements WHERE id='a0000000-0000-0000-0000-000000000001') <> '90000000-0000-0000-0000-000000000001' THEN
    RAISE EXCEPTION 'FAIL frozen requirement version mismatch';
  END IF;
  IF (SELECT count(*) FROM document_obligations WHERE placement_id='a0000000-0000-0000-0000-000000000001') <> 2 THEN
    RAISE EXCEPTION 'FAIL expected exactly one generated obligation';
  END IF;
  RAISE NOTICE 'PASS activation, freeze and idempotent obligation generation';
END $$;

SELECT pg_temp.expect_error('published requirement version immutable',
  $$UPDATE requirement_set_versions SET required_total_hours=999 WHERE id='90000000-0000-0000-0000-000000000001'$$,'P0001');
-- A second published version verifies provisional changes before activation.
INSERT INTO requirement_set_versions(id,requirement_set_id,version_number,status,required_total_hours,daily_max_hours) VALUES
('90000000-0000-0000-0000-000000000002','80000000-0000-0000-0000-000000000001',2,'draft',130,7.5);
UPDATE requirement_set_versions SET status='published',published_at=now() WHERE id='90000000-0000-0000-0000-000000000002';

UPDATE requirement_set_versions SET status='retired' WHERE id='90000000-0000-0000-0000-000000000001';
SELECT pg_temp.expect_error('frozen placement version cannot change',
  $$UPDATE training_placements SET requirement_set_version_id='90000000-0000-0000-0000-000000000002' WHERE id='a0000000-0000-0000-0000-000000000001'$$,'P0001');

-- B8: fractional hours accepted; excessive, negative and duplicate daily entries rejected.
INSERT INTO attendance_records(id,placement_id,attendance_date,attendance_status,hours,recorded_by_user_id) VALUES
('b0000000-0000-0000-0000-000000000001','a0000000-0000-0000-0000-000000000001',CURRENT_DATE,'present',7.5,'00000000-0000-0000-0000-000000000005');
SELECT pg_temp.expect_error('excessive hours rejected',
  $$INSERT INTO attendance_records(placement_id,attendance_date,attendance_status,hours,recorded_by_user_id) VALUES ('a0000000-0000-0000-0000-000000000001',CURRENT_DATE+1,'present',8.5,'00000000-0000-0000-0000-000000000005')$$,'P0001');
SELECT pg_temp.expect_error('negative hours rejected',
  $$INSERT INTO attendance_records(placement_id,attendance_date,attendance_status,hours,recorded_by_user_id) VALUES ('a0000000-0000-0000-0000-000000000001',CURRENT_DATE+1,'present',-1,'00000000-0000-0000-0000-000000000005')$$,'23514');
SELECT pg_temp.expect_error('duplicate daily attendance rejected',
  $$INSERT INTO attendance_records(placement_id,attendance_date,attendance_status,hours,recorded_by_user_id) VALUES ('a0000000-0000-0000-0000-000000000001',CURRENT_DATE,'present',1,'00000000-0000-0000-0000-000000000005')$$,'23505');
SELECT pg_temp.expect_error('absent day must have zero hours',
  $$INSERT INTO attendance_records(placement_id,attendance_date,attendance_status,hours,recorded_by_user_id) VALUES ('a0000000-0000-0000-0000-000000000001',CURRENT_DATE+2,'absent',1,'00000000-0000-0000-0000-000000000005')$$,'23514');
SELECT pg_temp.expect_error('attendance outside planned period rejected',
  $$INSERT INTO attendance_records(placement_id,attendance_date,attendance_status,hours,recorded_by_user_id) VALUES ('a0000000-0000-0000-0000-000000000001',CURRENT_DATE+100,'present',1,'00000000-0000-0000-0000-000000000005')$$,'P0001');
SELECT pg_temp.expect_error('attendance correction requires reason',
  $$SELECT correct_attendance('b0000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000005','present',6.5,NULL,' ')$$,'P0001');
DO $$ DECLARE v_id uuid; BEGIN
  v_id := correct_attendance('b0000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000005','present',6.5,'Corrected synthetic entry','Supervisor correction');
  IF v_id IS NULL OR (SELECT hours FROM attendance_records WHERE id='b0000000-0000-0000-0000-000000000001') <> 6.5
     OR (SELECT count(*) FROM attendance_corrections WHERE attendance_record_id='b0000000-0000-0000-0000-000000000001') <> 1
     OR (SELECT old_hours FROM attendance_corrections WHERE attendance_record_id='b0000000-0000-0000-0000-000000000001') <> 7.5
     OR (SELECT new_hours FROM attendance_corrections WHERE attendance_record_id='b0000000-0000-0000-0000-000000000001') <> 6.5 THEN
    RAISE EXCEPTION 'FAIL attendance correction audit';
  END IF;
  RAISE NOTICE 'PASS attendance correction records old/new values';
END $$;

-- B7: one current version; required reviewer roles both approve; new version resets approval.
INSERT INTO document_submissions(id,obligation_id,submitted_by_user_id) VALUES
('c0000000-0000-0000-0000-000000000001',(SELECT id FROM document_obligations WHERE placement_id='a0000000-0000-0000-0000-000000000001' AND training_requirement_id='91000000-0000-0000-0000-000000000001'),'00000000-0000-0000-0000-000000000001');
INSERT INTO submission_versions(id,submission_id,version_number,object_key,original_filename,content_type,file_size_bytes,uploaded_by_user_id) VALUES
('d0000000-0000-0000-0000-000000000001','c0000000-0000-0000-0000-000000000001',1,'synthetic/private/v1','report-v1.pdf','application/pdf',100,'00000000-0000-0000-0000-000000000001');
INSERT INTO document_reviews(submission_version_id,reviewer_user_id,reviewer_type,decision) VALUES
('d0000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000005','company_supervisor','approved');
SELECT pg_temp.expect_error('one account cannot satisfy two reviewer roles',
  $$INSERT INTO document_reviews(submission_version_id,reviewer_user_id,reviewer_type,decision) VALUES ('d0000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000005','university_supervisor','approved')$$,'23505');
UPDATE supervisor_assignments SET ends_at=clock_timestamp(),end_reason='Synthetic reviewer separation'
WHERE placement_id='a0000000-0000-0000-0000-000000000001' AND supervisor_type='university' AND ends_at IS NULL;
INSERT INTO supervisor_assignments(placement_id,membership_id,supervisor_type,assigned_by_user_id,starts_at) VALUES
('a0000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000002','university','00000000-0000-0000-0000-000000000003',clock_timestamp()+interval '1 microsecond');
INSERT INTO document_reviews(submission_version_id,reviewer_user_id,reviewer_type,decision) VALUES
('d0000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000004','university_supervisor','approved');
DO $$ BEGIN
  IF (SELECT status FROM document_submissions WHERE id='c0000000-0000-0000-0000-000000000001') <> 'approved' THEN
    RAISE EXCEPTION 'FAIL dual-review approval completion';
  END IF;
  RAISE NOTICE 'PASS all required reviewer roles approved the same current version';
END $$;
INSERT INTO document_submissions(id,obligation_id,submitted_by_user_id) VALUES
('c0000000-0000-0000-0000-000000000002',(SELECT id FROM document_obligations WHERE placement_id='a0000000-0000-0000-0000-000000000001' AND training_requirement_id='91000000-0000-0000-0000-000000000003'),'00000000-0000-0000-0000-000000000001');
INSERT INTO submission_versions(id,submission_id,version_number,object_key,original_filename,content_type,file_size_bytes,uploaded_by_user_id) VALUES
('d0000000-0000-0000-0000-000000000004','c0000000-0000-0000-0000-000000000002',1,'synthetic/private/single-review','log.pdf','application/pdf',80,'00000000-0000-0000-0000-000000000001');
INSERT INTO document_reviews(submission_version_id,reviewer_user_id,reviewer_type,decision) VALUES
('d0000000-0000-0000-0000-000000000004','00000000-0000-0000-0000-000000000004','university_supervisor','approved');
DO $$ BEGIN
  IF (SELECT status FROM document_submissions WHERE id='c0000000-0000-0000-0000-000000000002') <> 'approved' THEN
    RAISE EXCEPTION 'FAIL single-review approval';
  END IF;
  RAISE NOTICE 'PASS single-review requirement approved by its one required role';
END $$;
INSERT INTO submission_versions(id,submission_id,version_number,object_key,original_filename,content_type,file_size_bytes,uploaded_by_user_id) VALUES
('d0000000-0000-0000-0000-000000000002','c0000000-0000-0000-0000-000000000001',2,'synthetic/private/v2','report-v2.pdf','application/pdf',120,'00000000-0000-0000-0000-000000000001');
DO $$ BEGIN
  IF (SELECT is_current FROM submission_versions WHERE id='d0000000-0000-0000-0000-000000000002') IS DISTINCT FROM true
     OR (SELECT is_current FROM submission_versions WHERE id='d0000000-0000-0000-0000-000000000001') IS DISTINCT FROM false
     OR (SELECT status FROM document_submissions WHERE id='c0000000-0000-0000-0000-000000000001') <> 'submitted_under_review' THEN
    RAISE EXCEPTION 'FAIL new document version did not supersede/reset workflow';
  END IF;
  RAISE NOTICE 'PASS new document version supersedes prior version and resets review';
END $$;
SELECT pg_temp.expect_error('direct supersession rejected', $$UPDATE submission_versions SET is_current=false,superseded_at=now() WHERE id='d0000000-0000-0000-0000-000000000002'$$,'P0001');
SELECT pg_temp.expect_error('revision feedback is mandatory',
  $$INSERT INTO document_reviews(submission_version_id,reviewer_user_id,reviewer_type,decision,comments) VALUES ('d0000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000004','university_supervisor','revision_requested',' ')$$,'P0001');
SELECT pg_temp.expect_error('superseded version cannot be reviewed',
  $$INSERT INTO document_reviews(submission_version_id,reviewer_user_id,reviewer_type,decision) VALUES ('d0000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000004','university_supervisor','approved')$$,'P0001');
INSERT INTO document_reviews(submission_version_id,reviewer_user_id,reviewer_type,decision,comments) VALUES
('d0000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000004','university_supervisor','revision_requested','Please correct the date range.');
DO $$ BEGIN
  IF (SELECT status FROM document_submissions WHERE id='c0000000-0000-0000-0000-000000000001') <> 'revision_requested' THEN
    RAISE EXCEPTION 'FAIL revision request status';
  END IF;
  RAISE NOTICE 'PASS revision request with feedback';
END $$;
INSERT INTO submission_versions(id,submission_id,version_number,object_key,original_filename,content_type,file_size_bytes,uploaded_by_user_id) VALUES
('d0000000-0000-0000-0000-000000000003','c0000000-0000-0000-0000-000000000001',3,'synthetic/private/v3','report-v3.pdf','application/pdf',140,'00000000-0000-0000-0000-000000000001');
DO $$ BEGIN
  IF (SELECT status FROM document_submissions WHERE id='c0000000-0000-0000-0000-000000000001') <> 'submitted_under_review' THEN
    RAISE EXCEPTION 'FAIL corrected version did not reset review';
  END IF;
  RAISE NOTICE 'PASS corrected document version resets review workflow';
END $$;

-- Published requirement templates and child requirement definitions are immutable.
INSERT INTO requirement_templates(id,university_id,title,object_key,original_filename,content_type,file_size_bytes,uploaded_by_user_id) VALUES
('92000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','Synthetic Template','synthetic/templates/template-v1','template.pdf','application/pdf',200,'00000000-0000-0000-0000-000000000003');
INSERT INTO requirement_set_versions(id,requirement_set_id,version_number,status,required_total_hours,daily_max_hours) VALUES
('90000000-0000-0000-0000-000000000003','80000000-0000-0000-0000-000000000001',3,'draft',120,8);
INSERT INTO training_requirements(id,requirement_set_version_id,title,requirement_kind,template_id) VALUES
('91000000-0000-0000-0000-000000000002','90000000-0000-0000-0000-000000000003','Template-backed report','document','92000000-0000-0000-0000-000000000001');
INSERT INTO training_requirements(requirement_set_version_id,title,recurrence) VALUES ('90000000-0000-0000-0000-000000000003','Weekly report','weekly');
UPDATE requirement_set_versions SET status='published',published_at=now() WHERE id='90000000-0000-0000-0000-000000000003';
SELECT pg_temp.expect_error('referenced template file identity immutable',
  $$UPDATE requirement_templates SET object_key='synthetic/templates/replaced' WHERE id='92000000-0000-0000-0000-000000000001'$$,'P0001');
SELECT pg_temp.expect_error('published child requirement immutable',
  $$UPDATE training_requirements SET title='Changed title' WHERE id='91000000-0000-0000-0000-000000000002'$$,'P0001');

-- B2/B3: withdrawal before start is preserved; activation before date or without all gates fails.
INSERT INTO placement_approvals(placement_id,approval_type,decision,decided_by_user_id,reason) VALUES
('a0000000-0000-0000-0000-000000000002','company','approved','00000000-0000-0000-0000-000000000005',NULL),
('a0000000-0000-0000-0000-000000000002','company','withdrawn','00000000-0000-0000-0000-000000000005','Synthetic pre-start withdrawal');
SELECT pg_temp.expect_error('activation before agreed start date rejected',
  $$SELECT activate_training_placement('a0000000-0000-0000-0000-000000000002')$$,'P0001');
UPDATE training_placements SET requirement_set_version_id='90000000-0000-0000-0000-000000000002', planned_start_date=CURRENT_DATE-1
WHERE id='a0000000-0000-0000-0000-000000000002';
SELECT pg_temp.expect_error('activation without current approvals and supervisors rejected',
  $$SELECT activate_training_placement('a0000000-0000-0000-0000-000000000002')$$,'P0001');
SELECT pg_temp.expect_error('cross-organization supervisor assignment rejected',
  $$INSERT INTO supervisor_assignments(placement_id,membership_id,supervisor_type,assigned_by_user_id) VALUES ('a0000000-0000-0000-0000-000000000002','30000000-0000-0000-0000-000000000002','company','00000000-0000-0000-0000-000000000005')$$,'P0001');
INSERT INTO placement_approvals(placement_id,approval_type,decision,decided_by_user_id) VALUES
('a0000000-0000-0000-0000-000000000002','company','approved','00000000-0000-0000-0000-000000000005'),
('a0000000-0000-0000-0000-000000000002','university','approved','00000000-0000-0000-0000-000000000003');
INSERT INTO supervisor_assignments(placement_id,membership_id,supervisor_type,assigned_by_user_id) VALUES
('a0000000-0000-0000-0000-000000000002','30000000-0000-0000-0000-000000000003','company','00000000-0000-0000-0000-000000000005'),
('a0000000-0000-0000-0000-000000000002','30000000-0000-0000-0000-000000000002','university','00000000-0000-0000-0000-000000000003');
DO $$ BEGIN
  IF activate_training_placement('a0000000-0000-0000-0000-000000000002') IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'FAIL second placement should activate after all gates';
  END IF;
  IF (SELECT frozen_requirement_set_version_id FROM training_placements WHERE id='a0000000-0000-0000-0000-000000000002') IS DISTINCT FROM '90000000-0000-0000-0000-000000000003'::uuid THEN RAISE EXCEPTION 'FAIL latest published version'; END IF;
  IF (SELECT count(*) FROM document_obligations WHERE placement_id='a0000000-0000-0000-0000-000000000002' AND title='Weekly report') <> 15 THEN RAISE EXCEPTION 'FAIL weekly occurrences'; END IF;
  RAISE NOTICE 'PASS activation after both approvals, both supervisors and date';
END $$;

-- B1: suspended is committed and blocks another committed placement.
UPDATE training_placements SET status='suspended' WHERE id='a0000000-0000-0000-0000-000000000001';
SELECT pg_temp.expect_error('suspended placement blocks second commitment',
  $$INSERT INTO training_placements(student_profile_id,company_id,requirement_set_version_id,status,planned_start_date) VALUES ('60000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','90000000-0000-0000-0000-000000000003','approved_awaiting_start',CURRENT_DATE+30)$$,'23505');
SELECT pg_temp.expect_error('attendance blocked while placement suspended',
  $$INSERT INTO attendance_records(placement_id,attendance_date,attendance_status,hours,recorded_by_user_id) VALUES ('a0000000-0000-0000-0000-000000000001',CURRENT_DATE+2,'present',1,'00000000-0000-0000-0000-000000000005')$$,'P0001');
SELECT pg_temp.expect_error('approval withdrawal after official start rejected',
  $$INSERT INTO placement_approvals(placement_id,approval_type,decision,decided_by_user_id,reason) VALUES ('a0000000-0000-0000-0000-000000000002','company','withdrawn','00000000-0000-0000-0000-000000000005','Too late')$$,'P0001');

-- B6: role revocation ends the assignment; membership revocation ends any remaining assignments.
UPDATE role_assignments SET revoked_at=now(),revoked_by_user_id='00000000-0000-0000-0000-000000000003'
WHERE id='40000000-0000-0000-0000-000000000004';
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM supervisor_assignments WHERE membership_id='30000000-0000-0000-0000-000000000003' AND ends_at IS NULL) THEN
    RAISE EXCEPTION 'FAIL role revocation did not end current supervisor assignments';
  END IF;
  IF (SELECT status FROM users WHERE id='00000000-0000-0000-0000-000000000005') <> 'active' THEN
    RAISE EXCEPTION 'FAIL user with remaining coordinator role was deactivated';
  END IF;
  RAISE NOTICE 'PASS supervisor role revocation ends assignment but preserves remaining coordinator account';
END $$;

-- Full membership revocation: reassignment, conversation-period closure, account and session handling.
INSERT INTO users(id,email,password_hash,display_name,email_verified_at) VALUES
('00000000-0000-0000-0000-000000000006','company.supervisor2@test.invalid','synthetic-password-hash-000000000006','Company Supervisor Two',now());
INSERT INTO organization_members(id,organization_id,user_id,status,joined_at) VALUES
('30000000-0000-0000-0000-000000000005','20000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000006','active',now());
INSERT INTO role_assignments(id,membership_id,role) VALUES
('40000000-0000-0000-0000-000000000006','30000000-0000-0000-0000-000000000005','company_supervisor');
INSERT INTO sessions(user_id,token_hash,expires_at) VALUES
('00000000-0000-0000-0000-000000000006','synthetic-session-token-hash-6',now()+interval '1 day');
INSERT INTO supervisor_assignments(placement_id,membership_id,supervisor_type,assigned_by_user_id) VALUES
('a0000000-0000-0000-0000-000000000002','30000000-0000-0000-0000-000000000005','company','00000000-0000-0000-0000-000000000005');
INSERT INTO conversations(id,conversation_type,placement_id,created_by_user_id) VALUES
('e0000000-0000-0000-0000-000000000002','private','a0000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000005');
INSERT INTO conversation_members(conversation_id,user_id) VALUES
('e0000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000006');
UPDATE organization_members SET status='revoked',revoked_at=now(),revoked_by_user_id='00000000-0000-0000-0000-000000000005'
WHERE id='30000000-0000-0000-0000-000000000005';
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM supervisor_assignments WHERE membership_id='30000000-0000-0000-0000-000000000005' AND ends_at IS NULL) THEN
    RAISE EXCEPTION 'FAIL membership revocation did not end assignment';
  END IF;
  IF EXISTS (SELECT 1 FROM conversation_members WHERE conversation_id='e0000000-0000-0000-0000-000000000002' AND user_id='00000000-0000-0000-0000-000000000006' AND active_until IS NULL) THEN
    RAISE EXCEPTION 'FAIL membership revocation did not close conversation membership';
  END IF;
  IF (SELECT status FROM users WHERE id='00000000-0000-0000-0000-000000000006') <> 'inactive' OR
     (SELECT revoked_at IS NULL FROM sessions WHERE user_id='00000000-0000-0000-0000-000000000006') THEN
    RAISE EXCEPTION 'FAIL membership revocation did not deactivate user/revoke session';
  END IF;
  RAISE NOTICE 'PASS membership revocation ends assignment, closes conversation, deactivates account and revokes session';
END $$;

-- Conversation membership periods permit leave and rejoin without erasing history.
INSERT INTO conversations(id,conversation_type,placement_id,created_by_user_id) VALUES
('e0000000-0000-0000-0000-000000000001','training_group','a0000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000003');
INSERT INTO conversation_members(conversation_id,user_id,can_read_history,last_read_at) VALUES
('e0000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001',false,NULL);
UPDATE conversation_members SET active_until=clock_timestamp()+interval '1 second'
WHERE conversation_id='e0000000-0000-0000-0000-000000000001' AND user_id='00000000-0000-0000-0000-000000000001' AND active_until IS NULL;
INSERT INTO conversation_members(conversation_id,user_id,active_from,can_read_history,last_read_at) VALUES
('e0000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001',clock_timestamp()+interval '2 seconds',true,NULL);
DO $$ BEGIN
  IF (SELECT count(*) FROM conversation_members WHERE conversation_id='e0000000-0000-0000-0000-000000000001' AND user_id='00000000-0000-0000-0000-000000000001') <> 2 THEN
    RAISE EXCEPTION 'FAIL conversation rejoin did not preserve membership periods';
  END IF;
  IF (SELECT count(*) FROM conversation_members WHERE conversation_id='e0000000-0000-0000-0000-000000000001' AND active_until IS NULL AND last_read_at IS NULL) <> 1 THEN
    RAISE EXCEPTION 'FAIL NULL last_read_at unread case';
  END IF;
  RAISE NOTICE 'PASS conversation leave/rejoin history and NULL unread timestamp';
END $$;

-- Attachment-only messages are accepted when message and attachment are inserted atomically.
INSERT INTO messages(id,conversation_id,sender_user_id,body) VALUES
('f0000000-0000-0000-0000-000000000001','e0000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001',NULL);
INSERT INTO message_attachments(message_id,object_key,original_filename,content_type,file_size_bytes,uploaded_by_user_id) VALUES
('f0000000-0000-0000-0000-000000000001','synthetic/messages/attachment-1','attachment.pdf','application/pdf',100,'00000000-0000-0000-0000-000000000001');
SET CONSTRAINTS messages_content_check, message_attachments_content_check IMMEDIATE;
SET CONSTRAINTS messages_content_check, message_attachments_content_check DEFERRED;

-- Invitation and registration token binding checks.
SELECT pg_temp.expect_error('invitation role must match organization type',
  $$INSERT INTO invitations(organization_id,invitation_type,intended_role,target_email,token_hash,expires_at) VALUES ('10000000-0000-0000-0000-000000000001','organization_staff','company_supervisor','bad-role@test.invalid','synthetic-token-hash-1',now()+interval '1 day')$$,'P0001');
SELECT pg_temp.expect_error('expired invitation rejected',
  $$INSERT INTO invitations(organization_id,invitation_type,intended_role,target_email,token_hash,expires_at) VALUES ('10000000-0000-0000-0000-000000000001','organization_staff','university_supervisor','expired@test.invalid','synthetic-token-hash-2',now()-interval '1 day')$$,'23514');
INSERT INTO student_registration_requests(id,user_id,university_id,requested_major_id,university_email,status) VALUES
('11000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000001','50000000-0000-0000-0000-000000000001','student2@university.test.invalid','requested');
SELECT pg_temp.expect_error('verification token bound to exact registration email',
  $$INSERT INTO account_action_tokens(user_id,purpose,email_address,student_registration_request_id,token_hash,expires_at) VALUES ('00000000-0000-0000-0000-000000000002','email_verification','wrong@university.test.invalid','11000000-0000-0000-0000-000000000001','synthetic-email-token-hash',now()+interval '1 day')$$,'P0001');

-- Archive completed records and reject subsequent ordinary updates.
UPDATE training_placements SET status='completed',actual_end_date=CURRENT_DATE WHERE id='a0000000-0000-0000-0000-000000000001';
UPDATE training_placements SET archived_at=now(),archived_by_user_id='00000000-0000-0000-0000-000000000003'
WHERE id='a0000000-0000-0000-0000-000000000001';
SELECT pg_temp.expect_error('archived placement is read-only',
  $$UPDATE training_placements SET student_note='changed after archive' WHERE id='a0000000-0000-0000-0000-000000000001'$$,'P0001');
SELECT pg_temp.expect_error('archived document submission is read-only',
  $$UPDATE document_submissions SET status='approved' WHERE id='c0000000-0000-0000-0000-000000000001'$$,'P0001');

-- Optional migration compatibility: report presence, but do not require it for MVP tests.
DO $$ BEGIN
  IF to_regclass('public.opportunities') IS NULL THEN
    RAISE NOTICE 'BLOCKED optional migration compatibility checks: apply field_training_optional.sql to a separate disposable DB or after MVP';
  ELSE
    IF to_regclass('public.final_grades') IS NULL OR to_regclass('public.announcements') IS NULL THEN
      RAISE EXCEPTION 'FAIL optional migration is incomplete';
    END IF;
    RAISE NOTICE 'PASS optional migration tables detected';
  END IF;
END $$;

SET CONSTRAINTS ALL IMMEDIATE;
ROLLBACK;
