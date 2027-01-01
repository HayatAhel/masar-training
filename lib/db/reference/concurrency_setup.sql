BEGIN;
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

COMMIT;
