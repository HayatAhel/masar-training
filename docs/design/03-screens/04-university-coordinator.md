# University coordinator experience

**Who:** University coordinators. One person can also be a supervisor.

**Goal:** Manage students, requirements, approvals, supervisors and staff of one university.

31 pages, 73 screens. All approved.

A page is one thing to build. Its other screens are states, versions or dialogs of it.

## Layout

Signed-in frame. Lists on the web are tables with search and filters, and details have a side column with the actions.

## Rules

- Approving an account needs a confirmed major and a student number.
- The coordinator sees a placement request only after the company confirmed it.
- Return, reject, withdraw, suspend, cancel and supervisor change need a reason.
- An approval can be withdrawn only before the training starts. After that: suspend or cancel.
- Published requirement versions are locked. A change makes a new draft version.
- A training keeps the version that was valid on its first day.
- The final approval is possible only when hours and documents are complete. It closes the training for good.
- A supervisor with students cannot lose access until the students have another supervisor.

## Pages

| Page | Screens |
|---|---|
| [Overview](#page-overview) | `Coordinator-Home`, `Coordinator-HomeQuiet` |
| [Students](#page-students) | `Coordinator-Students` |
| [Registration requests](#page-registration-requests) | `Coordinator-Registrations`, `Coordinator-NoRegistrations` |
| [One registration request](#page-one-registration-request) | `Coordinator-Registration`, `Coordinator-RegistrationReject` |
| [Student invitations](#page-student-invitations) | `Coordinator-Invitations`, `Coordinator-Invite`, `Coordinator-InvitedStudent` |
| [Student profile](#page-student-profile) | `Coordinator-Student`, `Coordinator-ChangeMajor` |
| [Placement requests](#page-placement-requests) | `Coordinator-Queue` |
| [One placement request](#page-one-placement-request) | `Coordinator-Request`, `Coordinator-Return`, `Coordinator-Reject` |
| [Supervisor assignment](#page-supervisor-assignment) | `Coordinator-Assign`, `Coordinator-Reassign` |
| [Before start](#page-before-start) | `Coordinator-Before` |
| [Start conditions](#page-start-conditions) | `Coordinator-BeforeOne`, `Coordinator-Withdraw` |
| [Trainings in progress](#page-trainings-in-progress) | `Coordinator-Active` |
| [Training](#page-training) | `Coordinator-Training`, `Coordinator-Suspend`, `Coordinator-Suspended`, `Coordinator-Cancel`, `Coordinator-Finish`, `Coordinator-Complete` |
| [Training, attendance](#page-training-attendance) | `Coordinator-TrainingAttendance`, `Coordinator-SuspendedAttendance`, `Coordinator-FinishAttendance` |
| [Training, documents](#page-training-documents) | `Coordinator-TrainingDocuments`, `Coordinator-SuspendedDocuments`, `Coordinator-FinishDocuments` |
| [Training, approval history](#page-training-approval-history) | `Coordinator-TrainingApprovals`, `Coordinator-SuspendedApprovals`, `Coordinator-FinishApprovals` |
| [Site visit report review](#page-site-visit-report-review) | `Coordinator-SiteVisit`, `Coordinator-SiteVisitChanges`, `Coordinator-SiteVisitEmpty` |
| [Requirements](#page-requirements) | `Coordinator-Requirements` |
| [Requirements editor](#page-requirements-editor) | `Coordinator-EditRequirements`, `Coordinator-AddDocument`, `Coordinator-Publish` |
| [Requirement versions](#page-requirement-versions) | `Coordinator-Versions` |
| [Document templates](#page-document-templates) | `Coordinator-Templates`, `Coordinator-UploadTemplate` |
| [Majors](#page-majors) | `Coordinator-Majors`, `Coordinator-AddMajor`, `Coordinator-EditMajor` |
| [Terms](#page-terms) | `Coordinator-Terms`, `Coordinator-AddTerm`, `Coordinator-EditTerm` |
| [One term](#page-one-term) | `Coordinator-Term`, `Coordinator-TermEnded` |
| [Staff](#page-staff) | `Coordinator-Staff`, `Coordinator-InviteStaff` |
| [Staff member](#page-staff-member) | `Coordinator-StaffMember`, `Coordinator-StopAccess` |
| [Announcements](#page-announcements) | `Coordinator-Announcements`, `Coordinator-AnnouncementsEmpty`, `Coordinator-AnnouncementDrafts`, `Coordinator-AnnouncementsArchived` |
| [Announcement form](#page-announcement-form) | `Coordinator-NewAnnouncement`, `Coordinator-AnnouncementNoTitle`, `Coordinator-AnnouncementSent` |
| [One announcement](#page-one-announcement) | `Coordinator-Announcement`, `Coordinator-AnnouncementReaders`, `Coordinator-AnnouncementArchive`, `Coordinator-AnnouncementOld` |
| [Archive](#page-archive) | `Coordinator-Archive`, `Coordinator-NoArchive` |
| [Archived training](#page-archived-training) | `Coordinator-Archived` |

Names, dates and numbers in the screens are sample data. Exact sizes: `../02-components/components.md` and the HTML files.

## Page: Overview

### 258. Overview (`Coordinator-Home`)

Overview: requests waiting, student numbers, items that need attention.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Huda / أهلًا هدى
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Home--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Home--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Home--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Home--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Home--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Home--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Home--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Home--phone-ar.html)
- Sections: 4 training requests are waiting / 4 طلبات تدريب بانتظار القرار; Needs your attention / بحاجة إلى متابعة; Falling behind / متأخرون عن الخطة

| Control | Arabic | Result |
|---|---|---|
| Review requests | مراجعة الطلبات | Open Requests waiting for approval (`Coordinator-Queue`) |
| Registration requests 3 | طلبات التسجيل 3 | Open Registration requests (`Coordinator-Registrations`) |
| No university supervisor 1 | بلا مشرف جامعي 1 | Open Approved, before the start (`Coordinator-Before`) |
| Ready to complete 1 | جاهزة للإنهاء 1 | Open Ready for final approval (`Coordinator-Finish`) |
| Site visit reports 1 | تقارير الزيارات الميدانية 1 | Open Review a site visit report (`Coordinator-SiteVisit`) |
| Open | فتح | Menu page "Placements" |
| Registration requests Students waiting for an account 3 (phone only) | طلبات التسجيل طلبة بانتظار تفعيل الحساب 3 | Open Registration requests (`Coordinator-Registrations`) |
| No university supervisor Approved trainings 1 (phone only) | بلا مشرف جامعي تدريبات تمت الموافقة عليها 1 | Open Approved, before the start (`Coordinator-Before`) |
| Ready to complete Hours and documents are done 1 (phone only) | جاهزة للإنهاء اكتملت الساعات والوثائق 1 | Open Ready for final approval (`Coordinator-Finish`) |
| Site visit reports Sent by university supervisors 1 (phone only) | تقارير الزيارات الميدانية مُرسلة من مشرفي الجامعة 1 | Open Review a site visit report (`Coordinator-SiteVisit`) |

### 259. Overview, nothing waiting (`Coordinator-HomeQuiet`)

The overview when nothing is waiting.

- **Approved**. Page state that appears by itself. Menu item: Overview.
- Title: Welcome, Huda / أهلًا هدى
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-HomeQuiet--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-HomeQuiet--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-HomeQuiet--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-HomeQuiet--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-HomeQuiet--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-HomeQuiet--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-HomeQuiet--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-HomeQuiet--phone-ar.html)
- Sections: All requests are answered / تم الرد على كل الطلبات; Coming up / المواعيد القادمة; Falling behind / متأخرون عن الخطة

| Control | Arabic | Result |
|---|---|---|
| See trainings | عرض التدريبات | Open Trainings in progress (`Coordinator-Active`) |

## Page: Students

### 267. Student list (`Coordinator-Students`)

All students with major, company and status.

- **Approved**. Page. Menu item: Students.
- Title: Students / الطلبة
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Students--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Students--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Students--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Students--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Students--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Students--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Students--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Students--phone-ar.html)
- Table columns: Student, Major, Company, Status, (action)
- Status labels: In training / في التدريب (success), Request waiting / طلب بانتظار القرار (warning), Waiting to start / بانتظار البدء (information), No placement / بلا تدريب (neutral), Suspended / موقوف (error)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by name or number | بحث بالاسم أو الرقم | search | No | Placeholder: Search by name or number |
| Major | التخصص | select | No |  |
| Status | الحالة | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| Students | الطلبة | Menu page "Students" |
| Requests (3) | الطلبات (3) | Open Registration requests (`Coordinator-Registrations`) |
| Invitations | الدعوات | Open Student invitations (`Coordinator-Invitations`) |
| Invite students | دعوة طلبة | Open Invite students (`Coordinator-Invite`) |
| Open | فتح | Open Student profile (`Coordinator-Student`) |
| Open | فتح | Open the same kind of page for this row |

## Page: Registration requests

### 260. Registration requests (`Coordinator-Registrations`)

Students waiting for an account.

- **Approved**. Page. Menu item: Students.
- Title: Students / الطلبة
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Registrations--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Registrations--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Registrations--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Registrations--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Registrations--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Registrations--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Registrations--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Registrations--phone-ar.html)
- Table columns: Student, Major, Email, Sent, (action)

| Control | Arabic | Result |
|---|---|---|
| Students | الطلبة | Menu page "Students" |
| Requests (3) | الطلبات (3) | Open Registration requests (`Coordinator-Registrations`) |
| Invitations | الدعوات | Open Student invitations (`Coordinator-Invitations`) |
| Invite students | دعوة طلبة | Open Invite students (`Coordinator-Invite`) |
| Review | مراجعة | Open Review a registration (`Coordinator-Registration`) |
| Review | مراجعة | Open the same kind of page for this row |

### 261. No registration requests (`Coordinator-NoRegistrations`)

Registration requests with nothing in the list.

- **Approved**. Page state that appears by itself. Menu item: Students.
- Title: Students / الطلبة
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-NoRegistrations--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-NoRegistrations--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-NoRegistrations--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-NoRegistrations--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-NoRegistrations--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-NoRegistrations--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-NoRegistrations--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-NoRegistrations--phone-ar.html)
- Sections: No registration requests / لا توجد طلبات تسجيل

| Control | Arabic | Result |
|---|---|---|
| Students | الطلبة | Menu page "Students" |
| Requests | الطلبات | Open Registration requests (`Coordinator-Registrations`) |
| Invitations | الدعوات | Open Student invitations (`Coordinator-Invitations`) |
| Invite students | دعوة طلبة | Open Invite students (`Coordinator-Invite`) |

## Page: One registration request

### 262. Review a registration (`Coordinator-Registration`)

One request, to confirm the major, enter the student number and approve.

- **Approved**. Page. Menu item: Students.
- Title: Registration request / طلب تسجيل
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Registration--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Registration--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Registration--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Registration--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Registration--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Registration--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Registration--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Registration--phone-ar.html)
- Sections: Nour Saleh / نور صالح; Confirm the student / تأكيد بيانات الطالب
- Status labels: Waiting / بالانتظار (warning), Verified / تم التحقق (success)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Major | التخصص | select | Yes | Hint: Requested by the student. Correct it here if needed. / اختيار الطالب. يمكن تصحيحه هنا. |
| Student number | الرقم الجامعي | text | Yes | Hint: Enter it from the university records. / يُدخل من سجلات الجامعة. |
| This person is a student at Sindyan University. | صاحب الطلب مسجّل في جامعة السنديان. | checkbox | - |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Approve account | الموافقة على الحساب | Open Registration requests (`Coordinator-Registrations`), with the message "The account is approved" |
| Reject | رفض | Open Reject a registration (`Coordinator-RegistrationReject`) |

### 263. Reject a registration (`Coordinator-RegistrationReject`)

Rejection with a reason.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-Registration`. Menu item: Students.
- Title: Reject this request? / رفض هذا الطلب؟
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-RegistrationReject--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-RegistrationReject--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-RegistrationReject--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-RegistrationReject--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-RegistrationReject--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-RegistrationReject--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-RegistrationReject--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-RegistrationReject--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: The student will see this reason. / سيظهر السبب للطالب. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Review a registration (`Coordinator-Registration`) |
| Reject request | رفض الطلب | Open Registration requests (`Coordinator-Registrations`), with the message "Rejected. The reason was sent" |
| Cancel | إلغاء | Open Review a registration (`Coordinator-Registration`) |

## Page: Student invitations

### 264. Student invitations (`Coordinator-Invitations`)

Invitations: waiting, accepted and expired.

- **Approved**. Page. Menu item: Students.
- Title: Students / الطلبة
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Invitations--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Invitations--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Invitations--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Invitations--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Invitations--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Invitations--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Invitations--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Invitations--phone-ar.html)
- Table columns: Email, Sent, Ends, Status, (action)
- Status labels: Waiting / بالانتظار (warning), Accepted / مقبولة (success), Expired / منتهية (neutral)

| Control | Arabic | Result |
|---|---|---|
| Students | الطلبة | Menu page "Students" |
| Requests (3) | الطلبات (3) | Open Registration requests (`Coordinator-Registrations`) |
| Invitations | الدعوات | Open Student invitations (`Coordinator-Invitations`) |
| Invite students | دعوة طلبة | Open Invite students (`Coordinator-Invite`) |
| Cancel | إلغاء | Stay on the page and show the message "Cancelled" |
| Confirm major | تأكيد التخصص | Open Confirm the major of an invited student (`Coordinator-InvitedStudent`) |
| Send again | إعادة الإرسال | Stay on the page and show the message "Sent" |
| Cancel invitation (phone only) | إلغاء الدعوة | Stay on the page and show the message "Cancelled" |

### 265. Invite students (`Coordinator-Invite`)

Form to invite students by email.

- **Approved**. Page. Menu item: Students.
- Title: Invite students / دعوة طلبة
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Invite--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Invite--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Invite--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Invite--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Invite--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Invite--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Invite--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Invite--phone-ar.html)
- Alert (information): Each person gets an email with a link. They choose a password and their major, then you confirm the major. / يصل إلى كل شخص بريد فيه رابط لاختيار كلمة المرور والتخصص، ثم يتم تأكيد التخصص من هنا.

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| University emails | عناوين البريد الجامعي | text area | Yes | Hint: One email on each line. / عنوان واحد في كل سطر. |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Send 2 invitations | إرسال دعوتين | Open Student invitations (`Coordinator-Invitations`), with the message "Sent" |
| Cancel | إلغاء | Open Student invitations (`Coordinator-Invitations`) |

### 266. Confirm the major of an invited student (`Coordinator-InvitedStudent`)

Confirmation of the major an invited student chose, with the student number.

- **Approved**. Page. Menu item: Students.
- Title: Invited student / طالبة مدعوة
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-InvitedStudent--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-InvitedStudent--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-InvitedStudent--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-InvitedStudent--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-InvitedStudent--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-InvitedStudent--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-InvitedStudent--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-InvitedStudent--phone-ar.html)
- Sections: Reem Khatib / ريم الخطيب; Confirm the student / تأكيد بيانات الطالبة
- Status labels: Major to confirm / التخصص بانتظار التأكيد (warning)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Major | التخصص | select | Yes | Hint: Correct it here if needed. / يمكن تصحيحه هنا عند الحاجة. |
| Student number | الرقم الجامعي | text | Yes | Hint: Enter it from the university records. / يُدخل من سجلات الجامعة. |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Confirm major | تأكيد التخصص | Open Student invitations (`Coordinator-Invitations`), with the message "The major is confirmed" |

## Page: Student profile

### 268. Student profile (`Coordinator-Student`)

One student: account, current training, earlier trainings.

- **Approved**. Page. Menu item: Students.
- Title: Student / ملف الطالبة
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Student--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Student--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Student--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Student--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Student--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Student--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Student--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Student--phone-ar.html)
- Sections: Lina Haddad / لينا حداد; Earlier trainings / تدريبات سابقة; Current training / التدريب الحالي
- Status labels: Active account / حساب فعّال (success), Completed / مكتمل (success), In progress / جارٍ (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Send message | إرسال رسالة | Open the private conversation with this person |
| Change major | تغيير التخصص | Open Change the major of a student (`Coordinator-ChangeMajor`) |
| Open training | فتح التدريب | Open Training details (`Coordinator-Training`) |

### 269. Change the major of a student (`Coordinator-ChangeMajor`)

Form for a new major, which applies to the next training.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-Student`. Menu item: Students.
- Title: Change the major of Lina Haddad / تغيير تخصص لينا حداد
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-ChangeMajor--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-ChangeMajor--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-ChangeMajor--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-ChangeMajor--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-ChangeMajor--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-ChangeMajor--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-ChangeMajor--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-ChangeMajor--phone-ar.html)
- Alert (information): The training in progress keeps its requirements. The new major applies to the next training. / يبقى التدريب الجاري على متطلباته، ويُطبق التخصص الجديد على التدريب القادم.

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| New major | التخصص الجديد | select | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Student profile (`Coordinator-Student`) |
| Change major | تغيير التخصص | Open Student profile (`Coordinator-Student`), with the message "Saved" |
| Cancel | إلغاء | Open Student profile (`Coordinator-Student`) |

## Page: Placement requests

### 270. Requests waiting for approval (`Coordinator-Queue`)

Requests the companies confirmed.

- **Approved**. Page. Menu item: Placements.
- Title: Placements / التدريبات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Queue--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Queue--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Queue--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Queue--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Queue--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Queue--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Queue--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Queue--phone-ar.html)
- Table columns: Student, Company, Planned start, Company confirmed, (action)

| Control | Arabic | Result |
|---|---|---|
| Requests (4) | الطلبات (4) | Open Requests waiting for approval (`Coordinator-Queue`) |
| Before start | قبل البدء | Open Approved, before the start (`Coordinator-Before`) |
| In training | في التدريب | Open Trainings in progress (`Coordinator-Active`) |
| Review | مراجعة | Open Review a training request (`Coordinator-Request`) |
| Review | مراجعة | Open the same kind of page for this row |

## Page: One placement request

### 271. Review a training request (`Coordinator-Request`)

One request with dates, requirements and decision buttons.

- **Approved**. Page. Menu item: Placements.
- Title: Training request / طلب تدريب
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Request--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Request--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Request--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Request--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Request--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Request--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Request--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Request--phone-ar.html)
- Sections: Yousef Qasem / يوسف قاسم; Your decision / القرار
- Status labels: Needs your decision / بانتظار القرار (warning), Done / مكتمل (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| View | عرض | Open Version history (`Coordinator-Versions`) |
| Approve training | الموافقة على التدريب | Open Assign a supervisor (`Coordinator-Assign`) |
| Return for changes | إعادة للتعديل | Open Return for changes (`Coordinator-Return`) |
| Reject | رفض | Open Reject a training (`Coordinator-Reject`) |

### 272. Return for changes (`Coordinator-Return`)

Return to the student with what should change.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-Request`. Menu item: Placements.
- Title: Return for changes / إعادة الطلب للتعديل
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Return--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Return--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Return--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Return--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Return--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Return--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Return--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Return--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should change? | ما المطلوب تعديله؟ | text area | Yes | Hint: The student will see this and can send the request again. / سيظهر للطالب، ويمكنه إعادة إرسال الطلب. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Review a training request (`Coordinator-Request`) |
| Return request | إعادة الطلب | Open Requests waiting for approval (`Coordinator-Queue`), with the message "Returned with your note" |
| Cancel | إلغاء | Open Review a training request (`Coordinator-Request`) |

### 273. Reject a training (`Coordinator-Reject`)

Rejection with a reason.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-Request`. Menu item: Placements.
- Title: Reject this training? / رفض هذا التدريب؟
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Reject--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Reject--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Reject--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Reject--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Reject--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Reject--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Reject--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Reject--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: The student and the company will see this reason. / سيظهر السبب للطالب والشركة. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Review a training request (`Coordinator-Request`) |
| Reject training | رفض التدريب | Open Requests waiting for approval (`Coordinator-Queue`), with the message "Rejected. The reason was sent" |
| Cancel | إلغاء | Open Review a training request (`Coordinator-Request`) |

## Page: Supervisor assignment

### 274. Assign a supervisor (`Coordinator-Assign`)

Choice of the university supervisor.

- **Approved**. Page. Menu item: Placements.
- Title: Assign a supervisor / تعيين مشرف
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Assign--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Assign--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Assign--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Assign--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Assign--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Assign--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Assign--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Assign--phone-ar.html)
- Sections: Training / التدريب
- Alert (success): You approved this training. It cannot start without a university supervisor. / تمت الموافقة على التدريب، ولا يبدأ دون مشرف جامعي.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Assign supervisor | تعيين المشرف | Save the supervisor and open `Coordinator-Before`, with the message "Saved" |
| Later | لاحقًا | Open Approved, before the start (`Coordinator-Before`) |

### 283. Change supervisor (`Coordinator-Reassign`)

New university supervisor, with the reason for the change.

- **Approved**. Page. Menu item: Placements.
- Title: Change supervisor / تغيير المشرف
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Reassign--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Reassign--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Reassign--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Reassign--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Reassign--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Reassign--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Reassign--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Reassign--phone-ar.html)
- Sections: Training / التدريب
- Alert (information): The new supervisor sees the training from today. Earlier reviews stay in the history. / يطّلع المشرف الجديد على التدريب من اليوم، وتبقى المراجعات السابقة في السجل.

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason for the change | سبب التغيير | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Change supervisor | تغيير المشرف | Close, or go back to the page before |
| Cancel | إلغاء | Close, or go back to the page before |

## Page: Before start

### 275. Approved, before the start (`Coordinator-Before`)

Approved trainings that have not started and what each one lacks.

- **Approved**. Page. Menu item: Placements.
- Title: Placements / التدريبات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Before--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Before--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Before--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Before--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Before--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Before--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Before--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Before--phone-ar.html)
- Table columns: Student, Company, Start, What is missing, (action)
- Status labels: No supervisor / بلا مشرف (warning), Ready to start / جاهز للبدء (success), No company supervisor / بلا مشرف من الشركة (warning)

| Control | Arabic | Result |
|---|---|---|
| Requests (4) | الطلبات (4) | Open Requests waiting for approval (`Coordinator-Queue`) |
| Before start | قبل البدء | Open Approved, before the start (`Coordinator-Before`) |
| In training | في التدريب | Open Trainings in progress (`Coordinator-Active`) |
| Assign | تعيين | Open Assign a supervisor (`Coordinator-Assign`) |
| Open | فتح | Open Start conditions (`Coordinator-BeforeOne`) |
| Open | فتح | Open the same kind of page for this row |

## Page: Start conditions

### 276. Start conditions (`Coordinator-BeforeOne`)

The five start conditions of one training.

- **Approved**. Page. Menu item: Placements.
- Title: Before the training starts / قبل بدء التدريب
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-BeforeOne--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-BeforeOne--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-BeforeOne--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-BeforeOne--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-BeforeOne--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-BeforeOne--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-BeforeOne--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-BeforeOne--phone-ar.html)
- Sections: 4 of 5 ready / جاهز 4 من 5; Dana Awad / دانا عوض
- Status labels: Done / مكتمل (success), Not yet / لاحقًا (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Change supervisor | تغيير المشرف | Open Change supervisor (`Coordinator-Reassign`) |
| Withdraw approval | سحب الموافقة | Open Withdraw approval (`Coordinator-Withdraw`) |

### 277. Withdraw approval (`Coordinator-Withdraw`)

Withdrawal of the university's approval, with a reason.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-BeforeOne`. Menu item: Placements.
- Title: Withdraw your approval? / سحب الموافقة؟
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Withdraw--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Withdraw--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Withdraw--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Withdraw--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Withdraw--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Withdraw--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Withdraw--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Withdraw--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: The student and the company will see this reason. / سيظهر السبب للطالب والشركة. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Start conditions (`Coordinator-BeforeOne`) |
| Withdraw approval | سحب الموافقة | Open Requests waiting for approval (`Coordinator-Queue`), with the message "The approval was withdrawn" |
| Cancel | إلغاء | Open Start conditions (`Coordinator-BeforeOne`) |

## Page: Trainings in progress

### 278. Trainings in progress (`Coordinator-Active`)

Trainings in progress with supervisor, hours and late documents.

- **Approved**. Page. Menu item: Placements.
- Title: Placements / التدريبات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Active--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Active--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Active--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Active--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Active--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Active--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Active--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Active--phone-ar.html)
- Table columns: Student, Company, Supervisor, Hours, Status, (action)
- Status labels: 1 overdue / وثيقة متأخرة (warning), 2 overdue / وثيقتان متأخرتان (warning), Suspended / موقوف (error), Ready to complete / جاهز للإنهاء (success), On track / ضمن الخطة (information)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by student or company | بحث بالطالب أو الشركة | search | No | Placeholder: Search by student or company |
| Status | الحالة | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| Requests (4) | الطلبات (4) | Open Requests waiting for approval (`Coordinator-Queue`) |
| Before start | قبل البدء | Open Approved, before the start (`Coordinator-Before`) |
| In training | في التدريب | Open Trainings in progress (`Coordinator-Active`) |
| Open | فتح | Open Training details (`Coordinator-Training`) |
| Open | فتح | Open the same kind of page for this row |
| Open | فتح | Open Suspended training (`Coordinator-Suspended`) |
| Open | فتح | Open Ready for final approval (`Coordinator-Finish`) |

## Page: Training

### 279. Training details (`Coordinator-Training`)

One training: hours, documents, supervisors, suspend and cancel.

- **Approved**. Page. Menu item: Placements.
- Title: Training / التدريب
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Training--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Training--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Training--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Training--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Training--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Training--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Training--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Training--phone-ar.html)
- Sections: Lina Haddad / لينا حداد; Documents / الوثائق; Manage training / إدارة التدريب; Supervisors / المشرفون
- Status labels: In progress / جارٍ (success), Approved / معتمدة (success), Overdue / متأخرة (error), Revision requested / مطلوب تعديل (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Attendance | الحضور | Open Training, attendance (`Coordinator-TrainingAttendance`) |
| All documents | كل الوثائق | Open Training, documents (`Coordinator-TrainingDocuments`) |
| Approval history | سجل الموافقات | Open Training, approval history (`Coordinator-TrainingApprovals`) |
| Suspend training | إيقاف التدريب مؤقتًا | Open Suspend a training (`Coordinator-Suspend`) |
| Cancel training | إلغاء التدريب | Open Cancel a training (`Coordinator-Cancel`) |
| Change | تغيير | Open Change supervisor (`Coordinator-Reassign`) |

### 284. Suspend a training (`Coordinator-Suspend`)

Suspension with a reason.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-Training`. Menu item: Placements.
- Title: Suspend this training? / إيقاف هذا التدريب مؤقتًا؟
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Suspend--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Suspend--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Suspend--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Suspend--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Suspend--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Suspend--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Suspend--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Suspend--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: The student, the company and both supervisors will be told. / سيصل إشعار إلى الطالبة والشركة والمشرفين. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Training details (`Coordinator-Training`) |
| Suspend training | إيقاف التدريب مؤقتًا | Open Trainings in progress (`Coordinator-Active`), with the message "Suspended" |
| Cancel | إلغاء | Open Training details (`Coordinator-Training`) |

### 285. Suspended training (`Coordinator-Suspended`)

Suspended training, with resume and cancel.

- **Approved**. Page. Menu item: Placements.
- Title: Training / التدريب
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Suspended--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Suspended--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Suspended--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Suspended--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Suspended--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Suspended--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Suspended--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Suspended--phone-ar.html)
- Sections: Tariq Hamdan / طارق حمدان; Documents / الوثائق; Training is suspended / التدريب موقوف; Supervisors / المشرفون
- Status labels: Suspended / موقوف (error), Approved / معتمدة (success), Overdue / متأخرة (error), Revision requested / مطلوب تعديل (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Attendance | الحضور | Open Suspended training, attendance (`Coordinator-SuspendedAttendance`) |
| All documents | كل الوثائق | Open Suspended training, documents (`Coordinator-SuspendedDocuments`) |
| Approval history | سجل الموافقات | Open Suspended training, approval history (`Coordinator-SuspendedApprovals`) |
| Resume training | استئناف التدريب | Open Trainings in progress (`Coordinator-Active`), with the message "The training continues" |
| Cancel training | إلغاء التدريب | Open Cancel a training (`Coordinator-Cancel`) |
| Change | تغيير | Open Change supervisor (`Coordinator-Reassign`) |

### 289. Cancel a training (`Coordinator-Cancel`)

Final cancellation with a reason.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-Training`. Menu item: Placements.
- Title: Cancel this training? / إلغاء هذا التدريب؟
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Cancel--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Cancel--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Cancel--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Cancel--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Cancel--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Cancel--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Cancel--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Cancel--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: The student, the company and both supervisors will be told. / سيصل إشعار إلى الطالبة والشركة والمشرفين. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Training details (`Coordinator-Training`) |
| Cancel training | إلغاء التدريب | Open Trainings in progress (`Coordinator-Active`), with the message "Cancelled" |
| Keep training | إبقاء التدريب | Open Training details (`Coordinator-Training`) |

### 304. Ready for final approval (`Coordinator-Finish`)

Training with all hours and documents approved.

- **Approved**. Page. Menu item: Placements.
- Title: Training / التدريب
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Finish--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Finish--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Finish--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Finish--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Finish--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Finish--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Finish--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Finish--phone-ar.html)
- Sections: Sara Halabi / سارة حلبي; Documents / الوثائق; Final university approval / الموافقة النهائية للجامعة; Supervisors / المشرفون
- Status labels: Ready to complete / جاهز للإنهاء (information), Approved / معتمدة (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Attendance | الحضور | Open Training ready to complete, attendance (`Coordinator-FinishAttendance`) |
| All documents | كل الوثائق | Open Training ready to complete, documents (`Coordinator-FinishDocuments`) |
| Approval history | سجل الموافقات | Open Training ready to complete, approval history (`Coordinator-FinishApprovals`) |
| Complete training | إنهاء التدريب | Open Complete a training (`Coordinator-Complete`) |

### 308. Complete a training (`Coordinator-Complete`)

Confirmation of the final university approval.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-Finish`. Menu item: Placements.
- Title: Complete this training? / إنهاء هذا التدريب؟
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Complete--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Complete--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Complete--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Complete--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Complete--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Complete--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Complete--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Complete--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Ready for final approval (`Coordinator-Finish`) |
| Complete training | إنهاء التدريب | Open Archive (`Coordinator-Archive`), with the message "The training is completed and archived" |
| Cancel | إلغاء | Open Ready for final approval (`Coordinator-Finish`) |

## Page: Training, attendance

### 280. Training, attendance (`Coordinator-TrainingAttendance`)

Recorded days of the student, read-only.

- **Approved**. Page. Menu item: Placements.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-TrainingAttendance--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-TrainingAttendance--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-TrainingAttendance--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-TrainingAttendance--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-TrainingAttendance--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-TrainingAttendance--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-TrainingAttendance--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-TrainingAttendance--phone-ar.html)
- Sections: Lina Haddad / لينا حداد
- Table columns: Day, Status, Hours, Note
- Status labels: In progress / جارٍ (success), Present / حضور (success), Excused / غياب بعذر (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

### 286. Suspended training, attendance (`Coordinator-SuspendedAttendance`)

Recorded days before the suspension, read-only.

- **Approved**. Page. Menu item: Placements.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-SuspendedAttendance--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-SuspendedAttendance--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-SuspendedAttendance--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-SuspendedAttendance--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-SuspendedAttendance--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-SuspendedAttendance--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-SuspendedAttendance--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-SuspendedAttendance--phone-ar.html)
- Sections: Tariq Hamdan / طارق حمدان
- Table columns: Day, Status, Hours, Note
- Status labels: Suspended / موقوف (error), Present / حضور (success), Excused / غياب بعذر (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

### 305. Training ready to complete, attendance (`Coordinator-FinishAttendance`)

All recorded days, read-only.

- **Approved**. Page. Menu item: Placements.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-FinishAttendance--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-FinishAttendance--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-FinishAttendance--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-FinishAttendance--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-FinishAttendance--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-FinishAttendance--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-FinishAttendance--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-FinishAttendance--phone-ar.html)
- Sections: Sara Halabi / سارة حلبي
- Table columns: Day, Status, Hours, Note
- Status labels: Ready to complete / جاهز للإنهاء (information), Present / حضور (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

## Page: Training, documents

### 281. Training, documents (`Coordinator-TrainingDocuments`)

Documents of the student with status, read-only.

- **Approved**. Page. Menu item: Placements.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-TrainingDocuments--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-TrainingDocuments--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-TrainingDocuments--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-TrainingDocuments--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-TrainingDocuments--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-TrainingDocuments--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-TrainingDocuments--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-TrainingDocuments--phone-ar.html)
- Sections: Lina Haddad / لينا حداد
- Table columns: Document, Due, Sent by, Status, (action)
- Status labels: In progress / جارٍ (success), Approved / معتمدة (success), Revision requested / مطلوب تعديل (warning), Overdue / متأخرة (error), Under review / قيد المراجعة (information), Not submitted / لم تُرسل (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |

### 287. Suspended training, documents (`Coordinator-SuspendedDocuments`)

Documents of the suspended training, read-only.

- **Approved**. Page. Menu item: Placements.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-SuspendedDocuments--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-SuspendedDocuments--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-SuspendedDocuments--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-SuspendedDocuments--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-SuspendedDocuments--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-SuspendedDocuments--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-SuspendedDocuments--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-SuspendedDocuments--phone-ar.html)
- Sections: Tariq Hamdan / طارق حمدان
- Table columns: Document, Due, Sent by, Status, (action)
- Status labels: Suspended / موقوف (error), Approved / معتمدة (success), Under review / قيد المراجعة (information), Not submitted / لم تُرسل (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |

### 306. Training ready to complete, documents (`Coordinator-FinishDocuments`)

All approved documents, read-only.

- **Approved**. Page. Menu item: Placements.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-FinishDocuments--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-FinishDocuments--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-FinishDocuments--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-FinishDocuments--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-FinishDocuments--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-FinishDocuments--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-FinishDocuments--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-FinishDocuments--phone-ar.html)
- Sections: Sara Halabi / سارة حلبي
- Table columns: Document, Due, Sent by, Status, (action)
- Status labels: Ready to complete / جاهز للإنهاء (information), Approved / معتمدة (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |

## Page: Training, approval history

### 282. Training, approval history (`Coordinator-TrainingApprovals`)

Every decision on the training, newest first.

- **Approved**. Page. Menu item: Placements.
- Title: Approval history / سجل الموافقات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-TrainingApprovals--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-TrainingApprovals--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-TrainingApprovals--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-TrainingApprovals--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-TrainingApprovals--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-TrainingApprovals--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-TrainingApprovals--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-TrainingApprovals--phone-ar.html)
- Sections: Lina Haddad / لينا حداد
- Table columns: Decision, By, Date, Details
- Status labels: In progress / جارٍ (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

### 288. Suspended training, approval history (`Coordinator-SuspendedApprovals`)

Every decision, with the suspension first.

- **Approved**. Page. Menu item: Placements.
- Title: Approval history / سجل الموافقات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-SuspendedApprovals--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-SuspendedApprovals--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-SuspendedApprovals--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-SuspendedApprovals--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-SuspendedApprovals--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-SuspendedApprovals--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-SuspendedApprovals--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-SuspendedApprovals--phone-ar.html)
- Sections: Tariq Hamdan / طارق حمدان
- Table columns: Decision, By, Date, Details
- Status labels: Suspended / موقوف (error)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

### 307. Training ready to complete, approval history (`Coordinator-FinishApprovals`)

Every decision on the training, newest first.

- **Approved**. Page. Menu item: Placements.
- Title: Approval history / سجل الموافقات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-FinishApprovals--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-FinishApprovals--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-FinishApprovals--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-FinishApprovals--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-FinishApprovals--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-FinishApprovals--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-FinishApprovals--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-FinishApprovals--phone-ar.html)
- Sections: Sara Halabi / سارة حلبي
- Table columns: Decision, By, Date, Details
- Status labels: Ready to complete / جاهز للإنهاء (information)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

## Page: Site visit report review

### 290. Review a site visit report (`Coordinator-SiteVisit`)

Site visit report from the university supervisor, to approve or return.

- **Approved**. Page. Menu item: Overview.
- Title: Review document / مراجعة وثيقة
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-SiteVisit--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-SiteVisit--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-SiteVisit--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-SiteVisit--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-SiteVisit--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-SiteVisit--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-SiteVisit--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-SiteVisit--phone-ar.html)
- Sections: Site visit report / تقرير الزيارة الميدانية; Your decision / القرار
- Status labels: Your review / بانتظار المراجعة (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |
| Download | تنزيل | Open or download the file |
| Approve | الموافقة | Open Overview (`Coordinator-Home`), with the message "The document is approved" |
| Ask for changes | طلب تعديل | Open Site visit report, ask for changes (`Coordinator-SiteVisitChanges`) |

### 291. Site visit report, ask for changes (`Coordinator-SiteVisitChanges`)

Feedback to the supervisor on the report.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-SiteVisit`. Menu item: Overview.
- Title: Ask for changes / طلب تعديل
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-SiteVisitChanges--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-SiteVisitChanges--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-SiteVisitChanges--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-SiteVisitChanges--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-SiteVisitChanges--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-SiteVisitChanges--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-SiteVisitChanges--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-SiteVisitChanges--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should change? | ما المطلوب تعديله؟ | text area | Yes | Hint: Required. The university supervisor will see it. / مطلوب، وسيظهر لمشرف الجامعة. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Review a site visit report (`Coordinator-SiteVisit`) |
| Send feedback | إرسال الملاحظات | Text is required. If empty: Site visit report, feedback is required (`Coordinator-SiteVisitEmpty`). Otherwise: Open Overview (`Coordinator-Home`), with the message "Sent" |
| Cancel | إلغاء | Open Review a site visit report (`Coordinator-SiteVisit`) |

### 292. Site visit report, feedback is required (`Coordinator-SiteVisitEmpty`)

The feedback with an error because it is empty.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-SiteVisit`. Menu item: Overview.
- Title: Ask for changes / طلب تعديل
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-SiteVisitEmpty--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-SiteVisitEmpty--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-SiteVisitEmpty--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-SiteVisitEmpty--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-SiteVisitEmpty--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-SiteVisitEmpty--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-SiteVisitEmpty--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-SiteVisitEmpty--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should change? | ما المطلوب تعديله؟ | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Review a site visit report (`Coordinator-SiteVisit`) |
| Send feedback | إرسال الملاحظات | Text is required. If empty: Site visit report, feedback is required (`Coordinator-SiteVisitEmpty`). Otherwise: Open Overview (`Coordinator-Home`), with the message "Sent" |
| Cancel | إلغاء | Open Review a site visit report (`Coordinator-SiteVisit`) |

## Page: Requirements

### 249. Requirements by major and term (`Coordinator-Requirements`)

Requirements of each major in each term.

- **Approved**. Page. Menu item: Requirements.
- Title: Requirements / المتطلبات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Requirements--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Requirements--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Requirements--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Requirements--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Requirements--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Requirements--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Requirements--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Requirements--phone-ar.html)
- Table columns: Major, Term, Hours, Documents, Status, (action)
- Status labels: Published / منشورة (success), Draft / مسودة (warning), Retired / متوقفة (neutral)

| Control | Arabic | Result |
|---|---|---|
| Requirements | المتطلبات | Open Requirements by major and term (`Coordinator-Requirements`) |
| Templates | النماذج | Open Document templates (`Coordinator-Templates`) |
| Majors | التخصصات | Open Majors (`Coordinator-Majors`) |
| Terms | الفصول | Open Terms (`Coordinator-Terms`) |
| New requirements | متطلبات جديدة | Open Edit a draft version (`Coordinator-EditRequirements`) |
| Open | فتح | Open Version history (`Coordinator-Versions`) |
| Open | فتح | Open the same kind of page for this row |
| Open | فتح | Open Edit a draft version (`Coordinator-EditRequirements`) |

## Page: Requirements editor

### 250. Edit a draft version (`Coordinator-EditRequirements`)

Draft version: hours, daily limit and documents.

- **Approved**. Page. Menu item: Requirements.
- Title: Edit requirements / تعديل المتطلبات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-EditRequirements--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-EditRequirements--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-EditRequirements--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-EditRequirements--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-EditRequirements--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-EditRequirements--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-EditRequirements--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-EditRequirements--phone-ar.html)
- Sections: Documents / الوثائق
- Table columns: Document, When, Sent by, Reviewed by, (action)
- Status labels: Draft / مسودة (warning)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Training hours | ساعات التدريب | text | Yes |  |
| Most hours in a day | الحد الأقصى في اليوم | text | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Publish | نشر | Open Publish a version (`Coordinator-Publish`) |
| Save draft | حفظ المسودة | Open Version history (`Coordinator-Versions`), with the message "Saved" |
| Add document | إضافة وثيقة | Open Add a required document (`Coordinator-AddDocument`) |
| Edit | تعديل | Open Add a required document (`Coordinator-AddDocument`) |

### 251. Add a required document (`Coordinator-AddDocument`)

Required document: how often, due day, sender, reviewers.

- **Approved**. Page. Menu item: Requirements.
- Title: Add a document / إضافة وثيقة
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AddDocument--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AddDocument--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AddDocument--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AddDocument--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-AddDocument--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AddDocument--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-AddDocument--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AddDocument--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Document name | اسم الوثيقة | text | Yes |  |
| Template | النموذج | select | Yes |  |
| How often | التكرار | select | Yes |  |
| Due day | يوم التسليم | select | Yes |  |
| Sent by | المُرسِل | select | Yes |  |
| University supervisor | مشرف الجامعة | checkbox | - |  |
| Company supervisor | مشرف الشركة | checkbox | - |  |
| Instructions | التعليمات | text area | Yes |  |
| Required to complete the training | مطلوبة لإنهاء التدريب | checkbox | - |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Add document | إضافة الوثيقة | Open Edit a draft version (`Coordinator-EditRequirements`), with the message "Saved" |
| Cancel | إلغاء | Open Edit a draft version (`Coordinator-EditRequirements`) |

### 252. Publish a version (`Coordinator-Publish`)

Confirmation before a version is published.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-EditRequirements`. Menu item: Requirements.
- Title: Publish version 4? / نشر النسخة 4؟
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Publish--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Publish--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Publish--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Publish--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Publish--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Publish--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Publish--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Publish--phone-ar.html)
- Alert (information): 5 students who did not start yet will follow version 4. 22 students in training stay on their version. / يتبع النسخة 4 الطلبة الذين لم يبدؤوا التدريب، وعددهم 5. يبقى 22 متدربًا على نسختهم.

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Edit a draft version (`Coordinator-EditRequirements`) |
| Publish | نشر | Open Version history (`Coordinator-Versions`), with the message "Published" |
| Cancel | إلغاء | Open Edit a draft version (`Coordinator-EditRequirements`) |

## Page: Requirement versions

### 253. Version history (`Coordinator-Versions`)

Draft, published and retired versions.

- **Approved**. Page. Menu item: Requirements.
- Title: Version history / سجل النسخ
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Versions--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Versions--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Versions--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Versions--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Versions--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Versions--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Versions--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Versions--phone-ar.html)
- Table columns: Version, Published, Students, Status, (action)
- Status labels: Draft / مسودة (warning), Published / تاريخ النشر (success), Retired / متوقفة (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Edit | تعديل | Open Edit a draft version (`Coordinator-EditRequirements`) |
| Open | فتح | Open the same kind of page for this row |

## Page: Document templates

### 247. Document templates (`Coordinator-Templates`)

Template files that students download.

- **Approved**. Page. Menu item: Requirements.
- Title: Requirements / المتطلبات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Templates--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Templates--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Templates--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Templates--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Templates--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Templates--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Templates--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Templates--phone-ar.html)
- Table columns: Template, File, Added, Status, (action)
- Status labels: In use / مستخدم (information), Not used / غير مستخدم (neutral)

| Control | Arabic | Result |
|---|---|---|
| Requirements | المتطلبات | Open Requirements by major and term (`Coordinator-Requirements`) |
| Templates | النماذج | Open Document templates (`Coordinator-Templates`) |
| Majors | التخصصات | Open Majors (`Coordinator-Majors`) |
| Terms | الفصول | Open Terms (`Coordinator-Terms`) |
| Upload template | رفع نموذج | Open Upload a template (`Coordinator-UploadTemplate`) |
| Download | تنزيل | Open or download the file |

### 248. Upload a template (`Coordinator-UploadTemplate`)

Name and file of a new template.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-Templates`. Menu item: Requirements.
- Title: Upload a template / رفع نموذج
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-UploadTemplate--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-UploadTemplate--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-UploadTemplate--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-UploadTemplate--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-UploadTemplate--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-UploadTemplate--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-UploadTemplate--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-UploadTemplate--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Template name | اسم النموذج | text | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Document templates (`Coordinator-Templates`) |
| Choose file | اختيار ملف | Choose a file |
| Upload template | رفع نموذج | A file is required. Save and return to `Coordinator-Templates`, with the message "Saved" |
| Cancel | إلغاء | Open Document templates (`Coordinator-Templates`) |

## Page: Majors

### 239. Majors (`Coordinator-Majors`)

Majors with code, number of students and status.

- **Approved**. Page. Menu item: Requirements.
- Title: Requirements / المتطلبات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Majors--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Majors--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Majors--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Majors--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Majors--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Majors--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Majors--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Majors--phone-ar.html)
- Table columns: Major, Code, Students, Status, (action)
- Status labels: Active / فعّال (success), Not active / غير فعّال (neutral)

| Control | Arabic | Result |
|---|---|---|
| Requirements | المتطلبات | Open Requirements by major and term (`Coordinator-Requirements`) |
| Templates | النماذج | Open Document templates (`Coordinator-Templates`) |
| Majors | التخصصات | Open Majors (`Coordinator-Majors`) |
| Terms | الفصول | Open Terms (`Coordinator-Terms`) |
| Add major | إضافة تخصص | Open Add a major (`Coordinator-AddMajor`) |
| Edit | تعديل | Open Edit a major (`Coordinator-EditMajor`) |
| Edit | تعديل | Open the same kind of page for this row |

### 240. Add a major (`Coordinator-AddMajor`)

Form for a new major.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-Majors`. Menu item: Requirements.
- Title: Add a major / إضافة تخصص
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AddMajor--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AddMajor--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AddMajor--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AddMajor--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-AddMajor--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AddMajor--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-AddMajor--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AddMajor--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Name in English | الاسم بالإنجليزية | text | Yes |  |
| Name in Arabic | الاسم بالعربية | text | Yes |  |
| Code | الرمز | text | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Majors (`Coordinator-Majors`) |
| Add major | إضافة تخصص | Open Majors (`Coordinator-Majors`), with the message "Saved" |
| Cancel | إلغاء | Open Majors (`Coordinator-Majors`) |

### 241. Edit a major (`Coordinator-EditMajor`)

Form to change a major or stop using it.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-Majors`. Menu item: Requirements.
- Title: Edit major / تعديل التخصص
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-EditMajor--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-EditMajor--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-EditMajor--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-EditMajor--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-EditMajor--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-EditMajor--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-EditMajor--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-EditMajor--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Name in English | الاسم بالإنجليزية | text | Yes |  |
| Name in Arabic | الاسم بالعربية | text | Yes |  |
| Code | الرمز | text | Yes |  |
| Active. New students can choose it. | فعّال، ويمكن للطلبة الجدد اختياره. | checkbox | - |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Majors (`Coordinator-Majors`) |
| Save changes | حفظ التغييرات | Open Majors (`Coordinator-Majors`), with the message "Saved" |
| Cancel | إلغاء | Open Majors (`Coordinator-Majors`) |

## Page: Terms

### 242. Terms (`Coordinator-Terms`)

Terms with dates and status.

- **Approved**. Page. Menu item: Requirements.
- Title: Requirements / المتطلبات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Terms--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Terms--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Terms--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Terms--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Terms--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Terms--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Terms--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Terms--phone-ar.html)
- Table columns: Term, Code, Dates, Status, (action)
- Status labels: Current / الحالي (success), Next / القادم (information), Ended / منتهٍ (neutral)

| Control | Arabic | Result |
|---|---|---|
| Requirements | المتطلبات | Open Requirements by major and term (`Coordinator-Requirements`) |
| Templates | النماذج | Open Document templates (`Coordinator-Templates`) |
| Majors | التخصصات | Open Majors (`Coordinator-Majors`) |
| Terms | الفصول | Open Terms (`Coordinator-Terms`) |
| Add term | إضافة فصل | Open Add a term (`Coordinator-AddTerm`) |
| Open | فتح | Open Current term, read-only (`Coordinator-Term`) |
| Edit | تعديل | Open Edit a term without requirements (`Coordinator-EditTerm`) |
| Open | فتح | Open Ended term, read-only (`Coordinator-TermEnded`) |

### 243. Add a term (`Coordinator-AddTerm`)

Form for a new term with its dates.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-Terms`. Menu item: Requirements.
- Title: Add a term / إضافة فصل
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AddTerm--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AddTerm--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AddTerm--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AddTerm--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-AddTerm--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AddTerm--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-AddTerm--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AddTerm--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Name in English | الاسم بالإنجليزية | text | Yes |  |
| Name in Arabic | الاسم بالعربية | text | Yes |  |
| Code | الرمز | text | Yes |  |
| Start date | تاريخ البدء | text | Yes |  |
| End date | تاريخ الانتهاء | text | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Terms (`Coordinator-Terms`) |
| Add term | إضافة فصل | Open Terms (`Coordinator-Terms`), with the message "Saved" |
| Cancel | إلغاء | Open Terms (`Coordinator-Terms`) |

### 244. Edit a term without requirements (`Coordinator-EditTerm`)

Form for a term that has no requirements yet.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-Terms`. Menu item: Requirements.
- Title: Edit term / تعديل الفصل
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-EditTerm--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-EditTerm--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-EditTerm--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-EditTerm--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-EditTerm--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-EditTerm--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-EditTerm--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-EditTerm--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Name in English | الاسم بالإنجليزية | text | Yes |  |
| Name in Arabic | الاسم بالعربية | text | Yes |  |
| Code | الرمز | text | Yes |  |
| Start date | تاريخ البدء | text | Yes |  |
| End date | تاريخ الانتهاء | text | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Terms (`Coordinator-Terms`) |
| Save changes | حفظ التغييرات | Open Terms (`Coordinator-Terms`), with the message "Saved" |
| Cancel | إلغاء | Open Terms (`Coordinator-Terms`) |

## Page: One term

### 245. Current term, read-only (`Coordinator-Term`)

Current term with locked dates and its requirements.

- **Approved**. Page. Menu item: Requirements.
- Title: Term / الفصل
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Term--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Term--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Term--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Term--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Term--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Term--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Term--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Term--phone-ar.html)
- Sections: Requirements in this term / متطلبات هذا الفصل; Winter 2027 / شتاء 2027
- Table columns: Major, Hours, Documents, Status
- Status labels: Published / منشورة (success), Draft / مسودة (warning), Current / الحالي (success)
- Alert (information): Dates are locked because this term has requirements. / التواريخ مقفلة لأن للفصل متطلبات.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

### 246. Ended term, read-only (`Coordinator-TermEnded`)

Ended term with its requirements, read-only.

- **Approved**. Page. Menu item: Requirements.
- Title: Term / الفصل
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-TermEnded--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-TermEnded--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-TermEnded--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-TermEnded--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-TermEnded--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-TermEnded--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-TermEnded--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-TermEnded--phone-ar.html)
- Sections: Requirements in this term / متطلبات هذا الفصل; Summer 2026 / صيف 2026
- Table columns: Major, Hours, Documents, Status
- Status labels: Retired / متوقفة (neutral), Ended / منتهٍ (neutral)
- Alert (information): Dates are locked because this term has requirements. / التواريخ مقفلة لأن للفصل متطلبات.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

## Page: Staff

### 254. Staff list (`Coordinator-Staff`)

Staff list with roles and number of students.

- **Approved**. Page. Menu item: Staff.
- Title: Staff / الموظفون
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Staff--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Staff--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Staff--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Staff--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Staff--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Staff--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Staff--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Staff--phone-ar.html)
- Table columns: Name, Role, Students, Status, (action)
- Status labels: Active / فعّال (success), Invited / مدعو (warning)

| Control | Arabic | Result |
|---|---|---|
| Invite staff | دعوة موظف | Open Invite staff (`Coordinator-InviteStaff`) |
| Open | فتح | Open the same kind of page for this row |
| Open | فتح | Open Staff member and roles (`Coordinator-StaffMember`) |
| Send again | إعادة الإرسال | Stay on the page and show the message "Sent" |

### 255. Invite staff (`Coordinator-InviteStaff`)

Invitation form with university email and role.

- **Approved**. Page. Menu item: Staff.
- Title: Invite staff / دعوة موظف
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-InviteStaff--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-InviteStaff--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-InviteStaff--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-InviteStaff--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-InviteStaff--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-InviteStaff--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-InviteStaff--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-InviteStaff--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| University email | البريد الجامعي | text | Yes |  |
| University supervisor Follows students and reviews documents | مشرف الجامعة متابعة الطلبة ومراجعة الوثائق | checkbox | - |  |
| University coordinator Approves trainings and manages students, staff and requirements | منسق الجامعة الموافقة على التدريبات وإدارة الطلبة والموظفين والمتطلبات | checkbox | - |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Send invitation | إرسال الدعوة | Open Staff list (`Coordinator-Staff`), with the message "Sent" |
| Cancel | إلغاء | Open Staff list (`Coordinator-Staff`) |

## Page: Staff member

### 256. Staff member and roles (`Coordinator-StaffMember`)

One staff member: roles, students and stop access.

- **Approved**. Page. Menu item: Staff.
- Title: Staff member / ملف الموظف
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-StaffMember--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-StaffMember--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-StaffMember--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-StaffMember--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-StaffMember--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-StaffMember--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-StaffMember--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-StaffMember--phone-ar.html)
- Sections: Hadi Saleh / هادي صالح; Students (5) / الطلبة (5)
- Status labels: Active / فعّال (success)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| University supervisor | مشرف الجامعة | checkbox | - |  |
| University coordinator | منسقة الجامعة | checkbox | - |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Save roles | حفظ الأدوار | Stay on the page and show the message "Saved" |
| Stop access | إيقاف الوصول | Open Access cannot stop yet (`Coordinator-StopAccess`) |
| Open | فتح | Open the same kind of page for this row |
| See all | عرض الكل | Open Trainings in progress (`Coordinator-Active`) |

### 257. Access cannot stop yet (`Coordinator-StopAccess`)

Message that a supervisor with students cannot be stopped yet.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-StaffMember`. Menu item: Staff.
- Title: Hadi still has 5 students / ما زال لدى هادي 5 طلبة
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-StopAccess--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-StopAccess--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-StopAccess--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-StopAccess--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-StopAccess--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-StopAccess--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-StopAccess--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-StopAccess--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Staff member and roles (`Coordinator-StaffMember`) |
| Change supervisors | تغيير المشرفين | Open Change supervisor (`Coordinator-Reassign`) |

## Page: Announcements

### 293. Announcements (`Coordinator-Announcements`)

Announcements to students, with how many read them.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Announcements--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Announcements--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Announcements--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Announcements--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Announcements--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Announcements--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Announcements--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Announcements--phone-ar.html)
- Table columns: Title, Sent to, Date, Read by, (action)

| Control | Arabic | Result |
|---|---|---|
| Published | المنشورة | Open Announcements (`Coordinator-Announcements`) |
| Drafts (1) | المسودات (1) | Open Announcement drafts (`Coordinator-AnnouncementDrafts`) |
| Archived | المؤرشفة | Open Archived announcements (`Coordinator-AnnouncementsArchived`) |
| New announcement | إعلان جديد | Open New announcement (`Coordinator-NewAnnouncement`) |
| Open | فتح | Open One announcement and who read it (`Coordinator-Announcement`) |
| Open | فتح | Open the same kind of page for this row |

### 294. No announcements yet (`Coordinator-AnnouncementsEmpty`)

Announcements page before the first one.

- **Approved**. Page state that appears by itself. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementsEmpty--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementsEmpty--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementsEmpty--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementsEmpty--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementsEmpty--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementsEmpty--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementsEmpty--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementsEmpty--phone-ar.html)
- Sections: No announcements yet / لا توجد إعلانات بعد

| Control | Arabic | Result |
|---|---|---|
| New announcement | إعلان جديد | Open New announcement (`Coordinator-NewAnnouncement`) |

### 301. Announcement drafts (`Coordinator-AnnouncementDrafts`)

Announcements saved but not published.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementDrafts--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementDrafts--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementDrafts--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementDrafts--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementDrafts--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementDrafts--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementDrafts--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementDrafts--phone-ar.html)
- Table columns: Title, Sent to, Saved on, Status, (action)
- Status labels: Draft / مسودة (warning)

| Control | Arabic | Result |
|---|---|---|
| Published | المنشورة | Open Announcements (`Coordinator-Announcements`) |
| Drafts (1) | المسودات (1) | Open Announcement drafts (`Coordinator-AnnouncementDrafts`) |
| Archived | المؤرشفة | Open Archived announcements (`Coordinator-AnnouncementsArchived`) |
| New announcement | إعلان جديد | Open New announcement (`Coordinator-NewAnnouncement`) |
| Edit | تعديل | Open New announcement (`Coordinator-NewAnnouncement`) |

### 302. Archived announcements (`Coordinator-AnnouncementsArchived`)

Announcements that students no longer see.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementsArchived--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementsArchived--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementsArchived--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementsArchived--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementsArchived--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementsArchived--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementsArchived--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementsArchived--phone-ar.html)
- Table columns: Title, Sent to, Date, Read by, (action)

| Control | Arabic | Result |
|---|---|---|
| Published | المنشورة | Open Announcements (`Coordinator-Announcements`) |
| Drafts (1) | المسودات (1) | Open Announcement drafts (`Coordinator-AnnouncementDrafts`) |
| Archived | المؤرشفة | Open Archived announcements (`Coordinator-AnnouncementsArchived`) |
| New announcement | إعلان جديد | Open New announcement (`Coordinator-NewAnnouncement`) |
| Open | فتح | Open One archived announcement, read-only (`Coordinator-AnnouncementOld`) |

## Page: Announcement form

### 295. New announcement (`Coordinator-NewAnnouncement`)

Form for all students in training or one major.

- **Approved**. Page. Menu item: Announcements.
- Title: New announcement / إعلان جديد
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-NewAnnouncement--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-NewAnnouncement--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-NewAnnouncement--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-NewAnnouncement--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-NewAnnouncement--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-NewAnnouncement--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-NewAnnouncement--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-NewAnnouncement--phone-ar.html)
- Sections: What happens next / بعد النشر

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Send to | المستلمون | select | Yes | Hint: You can also choose one major. / يمكن أيضًا اختيار تخصص واحد. |
| Title | العنوان | text | Yes |  |
| Message | نص الإعلان | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Publish | نشر الإعلان | A title is required (if empty, show the "title is missing" state). Publish and open the "announcement published" page |
| Save as draft | حفظ كمسودة | Open Announcement drafts (`Coordinator-AnnouncementDrafts`), with the message "Saved" |

### 296. Title is missing (`Coordinator-AnnouncementNoTitle`)

The form with an error because the title is empty.

- **Approved**. Page. Menu item: Announcements.
- Title: New announcement / إعلان جديد
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementNoTitle--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementNoTitle--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementNoTitle--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementNoTitle--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementNoTitle--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementNoTitle--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementNoTitle--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementNoTitle--phone-ar.html)
- Sections: What happens next / بعد النشر

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Send to | المستلمون | select | Yes | Hint: You can also choose one major. / يمكن أيضًا اختيار تخصص واحد. |
| Title | العنوان | text | Yes | Error: Write a title. / يرجى كتابة العنوان. |
| Message | نص الإعلان | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Publish | نشر الإعلان | A title is required (if empty, show the "title is missing" state). Publish and open the "announcement published" page |
| Save as draft | حفظ كمسودة | Open Announcement drafts (`Coordinator-AnnouncementDrafts`), with the message "Saved" |

### 297. Announcement published (`Coordinator-AnnouncementSent`)

Confirmation that the announcement is published.

- **Approved**. Page. Menu item: Announcements.
- Title: New announcement / إعلان جديد
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementSent--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementSent--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementSent--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementSent--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementSent--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementSent--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementSent--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementSent--phone-ar.html)
- Sections: Your announcement is published / تم نشر الإعلان

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| See announcement | عرض الإعلان | Open One announcement and who read it (`Coordinator-Announcement`) |

## Page: One announcement

### 298. One announcement and who read it (`Coordinator-Announcement`)

One announcement and who has not read it.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcement / الإعلان
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Announcement--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Announcement--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Announcement--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Announcement--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Announcement--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Announcement--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Announcement--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Announcement--phone-ar.html)
- Sections: Safety workshop on 24 January / ورشة السلامة في 24 كانون الثاني; Read by 21 of 38 / قرأه 21 من 38
- Status labels: Published / منشور (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Edit | تعديل | Open New announcement (`Coordinator-NewAnnouncement`) |
| Archive | الأرشيف | Open Archive an announcement (`Coordinator-AnnouncementArchive`) |
| See all | عرض الكل | Open Students who did not read an announcement (`Coordinator-AnnouncementReaders`) |

### 299. Students who did not read an announcement (`Coordinator-AnnouncementReaders`)

Full list of students who did not read the announcement yet.

- **Approved**. Page. Menu item: Announcements.
- Title: Not read yet (17) / لم يقرأه بعد (17)
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementReaders--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementReaders--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementReaders--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementReaders--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementReaders--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementReaders--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementReaders--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementReaders--phone-ar.html)
- Table columns: Student, Company

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by name | بحث بالاسم | search | No | Placeholder: Search by name |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

### 300. Archive an announcement (`Coordinator-AnnouncementArchive`)

Confirmation before archiving an announcement.

- **Approved**. Dialog (phone: sheet). Opens over `Coordinator-Announcement`. Menu item: Announcements.
- Title: Archive this announcement? / أرشفة هذا الإعلان؟
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementArchive--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementArchive--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementArchive--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementArchive--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementArchive--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementArchive--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementArchive--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementArchive--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open One announcement and who read it (`Coordinator-Announcement`) |
| Archive | الأرشيف | Open Archived announcements (`Coordinator-AnnouncementsArchived`), with the message "Archived" |
| Cancel | إلغاء | Open One announcement and who read it (`Coordinator-Announcement`) |

### 303. One archived announcement, read-only (`Coordinator-AnnouncementOld`)

Full text and results of one archived announcement.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcement / الإعلان
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementOld--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementOld--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementOld--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-AnnouncementOld--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementOld--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementOld--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementOld--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-AnnouncementOld--phone-ar.html)
- Sections: Registration for training closes soon / قرب انتهاء التسجيل للتدريب; Read by 36 of 38 / قرأه 36 من 38
- Status labels: Archived / مؤرشف (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

## Page: Archive

### 309. Archive (`Coordinator-Archive`)

Completed and cancelled trainings by term.

- **Approved**. Page. Menu item: Archive.
- Title: Archive / الأرشيف
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Archive--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Archive--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Archive--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Archive--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Archive--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Archive--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Archive--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Archive--phone-ar.html)
- Table columns: Student, Company, Term, Hours, Status, (action)
- Status labels: Completed / مكتمل (success), Cancelled / ملغى (error)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by student or company | بحث بالطالب أو الشركة | search | No | Placeholder: Search by student or company |
| Term | الفصل | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| Open | فتح | Open the archived training (`Coordinator-Archived`) |
| Open | فتح | Open Archived training, read-only (`Coordinator-Archived`) |
| Open | فتح | Open the same kind of page for this row |

### 311. Empty archive (`Coordinator-NoArchive`)

Archive with nothing in it.

- **Approved**. Page state that appears by itself. Menu item: Archive.
- Title: Archive / الأرشيف
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-NoArchive--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-NoArchive--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-NoArchive--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-NoArchive--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-NoArchive--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-NoArchive--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-NoArchive--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-NoArchive--phone-ar.html)
- Sections: The archive is empty / الأرشيف فارغ

## Page: Archived training

### 310. Archived training, read-only (`Coordinator-Archived`)

One closed training, read-only.

- **Approved**. Page. Menu item: Archive.
- Title: Archived training / تدريب مؤرشف
- Pictures: [Web, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Archived--web-en.png) · [Web, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Archived--web-ar.png) · [Phone, English](../06-visual-references/screens/04-university-coordinator/Coordinator-Archived--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/04-university-coordinator/Coordinator-Archived--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/04-university-coordinator/Coordinator-Archived--web-en.html) · [Web, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Archived--web-ar.html) · [Phone, English](../06-visual-references/html/04-university-coordinator/Coordinator-Archived--phone-en.html) · [Phone, Arabic](../06-visual-references/html/04-university-coordinator/Coordinator-Archived--phone-ar.html)
- Sections: Jad Mansour / جاد منصور; Records / السجلات
- Status labels: Completed / مكتمل (success)
- Alert (information): This training is closed. Everything here is read-only. / هذا التدريب مغلق، وكل ما فيه للقراءة فقط.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
