# Company coordinator experience

**Who:** Company coordinators of a verified company.

**Goal:** Open training places, answer applications and requests, and look after trainees and staff.

23 pages, 54 screens. All approved.

A page is one thing to build. Its other screens are states, versions or dialogs of it.

## Layout

Same patterns as the university coordinator.

## Rules

- Accepting an application sets the dates and the supervisor, counts as the company's confirmation, and sends the request to the university.
- The answer to a student who is not selected is kind and neutral.
- Agreed requests can be confirmed, returned for changes or rejected.
- Students see the "Accepting interns" label as long as a training place is open and its deadline has not passed.
- The verified company name changes only through support.
- Withdraw, suspend, cancel and supervisor change need a reason.
- The company sees attendance, documents and approval history read only.

## Pages

| Page | Screens |
|---|---|
| [Overview](#page-overview) | `Company-Home`, `Company-HomeQuiet`, `Company-HomeFirst` |
| [Company profile](#page-company-profile) | `Company-Profile`, `Company-EditProfile` |
| [Staff](#page-staff) | `Company-Staff`, `Company-InviteStaff` |
| [Staff member](#page-staff-member) | `Company-StaffMember`, `Company-StopAccess` |
| [Training places](#page-training-places) | `Company-Places`, `Company-NoPlaces` |
| [Training place form](#page-training-place-form) | `Company-Place`, `Company-PlaceEdit`, `Company-PlaceClose` |
| [Applications](#page-applications) | `Company-Applications`, `Company-NoApplications` |
| [One application](#page-one-application) | `Company-Application`, `Company-NotThisTime`, `Company-Accept`, `Company-Accepted` |
| [Requests to confirm](#page-requests-to-confirm) | `Company-Requests` |
| [One request](#page-one-request) | `Company-Request`, `Company-RequestReturn`, `Company-RequestReject` |
| [Supervisor assignment](#page-supervisor-assignment) | `Company-Assign`, `Company-Reassign` |
| [Before start](#page-before-start) | `Company-Before` |
| [Start conditions](#page-start-conditions) | `Company-BeforeOne`, `Company-Withdraw` |
| [Trainees](#page-trainees) | `Company-Active`, `Company-NoTrainees` |
| [Trainee](#page-trainee) | `Company-Trainee`, `Company-Suspend`, `Company-Suspended`, `Company-Cancel` |
| [Trainee, attendance](#page-trainee-attendance) | `Company-TraineeAttendance`, `Company-SuspendedAttendance` |
| [Trainee, documents](#page-trainee-documents) | `Company-TraineeDocuments`, `Company-SuspendedDocuments` |
| [Trainee, approval history](#page-trainee-approval-history) | `Company-TraineeApprovals`, `Company-SuspendedApprovals` |
| [Announcements](#page-announcements) | `Company-Announcements`, `Company-AnnouncementsEmpty`, `Company-AnnouncementDrafts`, `Company-AnnouncementsArchived` |
| [Announcement form](#page-announcement-form) | `Company-NewAnnouncement`, `Company-AnnouncementNoTitle`, `Company-AnnouncementSent` |
| [One announcement](#page-one-announcement) | `Company-Announcement`, `Company-AnnouncementArchive`, `Company-AnnouncementOld` |
| [Archive](#page-archive) | `Company-Archive`, `Company-NoArchive` |
| [Archived training](#page-archived-training) | `Company-Archived` |

Names, dates and numbers in the screens are sample data. Exact sizes: `../02-components/components.md` and the HTML files.

## Page: Overview

### 125. Overview (`Company-Home`)

Overview: applications waiting, trainees, places, items that need attention.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Omar / أهلًا عمر
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Home--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Home--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Home--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Home--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Home--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Home--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Home--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Home--phone-ar.html)
- Sections: 4 students applied to train with you / 4 طلبات تقديم بانتظار الرد; Needs your attention / بحاجة إلى متابعة; Trainees / المتدربون

| Control | Arabic | Result |
|---|---|---|
| Review applications | مراجعة الطلبات | Open Applications (`Company-Applications`) |
| Open | فتح | Open Trainee details (`Company-Trainee`) |
| Open | فتح | Open the same kind of page for this row |

### 126. Overview, nothing waiting (`Company-HomeQuiet`)

The overview when nobody is waiting for an answer.

- **Approved**. Page state that appears by itself. Menu item: Overview.
- Title: Welcome, Omar / أهلًا عمر
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-HomeQuiet--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-HomeQuiet--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-HomeQuiet--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-HomeQuiet--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-HomeQuiet--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-HomeQuiet--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-HomeQuiet--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-HomeQuiet--phone-ar.html)
- Sections: Everyone has an answer / تم الرد على كل الطلبات; Coming up / المواعيد القادمة; Trainees / المتدربون

| Control | Arabic | Result |
|---|---|---|
| See trainees | عرض المتدربين | Open Trainees in training (`Company-Active`) |
| Open | فتح | Open Trainee details (`Company-Trainee`) |
| Open | فتح | Open the same kind of page for this row |

### 103. First time after verification (`Company-HomeFirst`)

First overview with three steps: profile, supervisors, training place.

- **Approved**. Page state that appears by itself. Menu item: Overview.
- Title: Welcome, Omar / أهلًا عمر
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-HomeFirst--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-HomeFirst--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-HomeFirst--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-HomeFirst--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-HomeFirst--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-HomeFirst--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-HomeFirst--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-HomeFirst--phone-ar.html)
- Sections: Your company is verified / تم توثيق الشركة; Getting ready / التجهيز

| Control | Arabic | Result |
|---|---|---|
| Start | البدء | Open Edit company profile (`Company-EditProfile`) |

## Page: Company profile

### 104. Company profile (`Company-Profile`)

Profile as students see it, with training fields and learning points.

- **Approved**. Page. Menu item: Company profile.
- Title: Company profile / ملف الشركة
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Profile--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Profile--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Profile--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Profile--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Profile--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Profile--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Profile--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Profile--phone-ar.html)
- Sections: Rimal Software / رمال للبرمجيات; What we train on / مجالات التدريب; What you will learn / ما سيتعلمه المتدرب; What students see / ما يراه الطلبة
- Status labels: Verified / موثّقة (success), Accepting interns / تستقبل متدربين (information)

| Control | Arabic | Result |
|---|---|---|
| Edit profile | تعديل الملف | Open Edit company profile (`Company-EditProfile`) |
| See training places | عرض أماكن التدريب | Open Training places (`Company-Places`) |

### 105. Edit company profile (`Company-EditProfile`)

Form for the description, city, contacts and training fields.

- **Approved**. Page. Menu item: Company profile.
- Title: Edit profile / تعديل الملف
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-EditProfile--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-EditProfile--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-EditProfile--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-EditProfile--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-EditProfile--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-EditProfile--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-EditProfile--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-EditProfile--phone-ar.html)
- Sections: Training / التدريب

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Name in English | الاسم بالإنجليزية | text | - | Read only |
| Name in Arabic | الاسم بالعربية | text | - | Read only |
| About the company | نبذة عن الشركة | text area | Yes |  |
| City | المدينة | select | Yes |  |
| Public email | البريد الظاهر للطلبة | text | Yes |  |
| Website | الموقع الإلكتروني | text | Yes |  |
| What we train on | مجالات التدريب | text area | Yes | Hint: Separate the fields with commas. / يُفصل بين المجالات بفواصل. |
| What will the trainee learn? | ما سيتعلمه المتدرب | text area | Yes | Hint: One point on each line. / نقطة واحدة في كل سطر. |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Save changes | حفظ التغييرات | Open Company profile (`Company-Profile`), with the message "Saved" |
| Cancel | إلغاء | Open Company profile (`Company-Profile`) |

## Page: Staff

### 106. Staff list (`Company-Staff`)

Staff list with role, number of trainees and status.

- **Approved**. Page. Menu item: Staff.
- Title: Staff / الموظفون
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Staff--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Staff--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Staff--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Staff--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Staff--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Staff--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Staff--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Staff--phone-ar.html)
- Table columns: Name, Role, Trainees, Status, (action)
- Status labels: Active / فعّال (success), Invited / مدعو (warning)

| Control | Arabic | Result |
|---|---|---|
| Invite staff | دعوة موظف | Open Invite staff (`Company-InviteStaff`) |
| Open | فتح | Open the same kind of page for this row |
| Open | فتح | Open Staff member and roles (`Company-StaffMember`) |
| Send again | إعادة الإرسال | Stay on the page and show the message "Sent" |

### 107. Invite staff (`Company-InviteStaff`)

Invitation form with work email and role.

- **Approved**. Page. Menu item: Staff.
- Title: Invite staff / دعوة موظف
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-InviteStaff--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-InviteStaff--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-InviteStaff--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-InviteStaff--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-InviteStaff--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-InviteStaff--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-InviteStaff--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-InviteStaff--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Work email | بريد العمل | text | Yes |  |
| Company supervisor Records attendance and reviews documents | مشرف الشركة تسجيل الحضور ومراجعة الوثائق | checkbox | - |  |
| Company coordinator Answers students and manages trainees, staff and the profile | منسق الشركة الرد على الطلبة وإدارة المتدربين والموظفين وملف الشركة | checkbox | - |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Send invitation | إرسال الدعوة | Open Staff list (`Company-Staff`), with the message "Sent" |
| Cancel | إلغاء | Open Staff list (`Company-Staff`) |

## Page: Staff member

### 108. Staff member and roles (`Company-StaffMember`)

One staff member: roles, trainees and stop access.

- **Approved**. Page. Menu item: Staff.
- Title: Staff member / ملف الموظف
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-StaffMember--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-StaffMember--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-StaffMember--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-StaffMember--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-StaffMember--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-StaffMember--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-StaffMember--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-StaffMember--phone-ar.html)
- Sections: Sami Nasser / سامي ناصر; Trainees (2) / المتدربون (2)
- Status labels: Active / فعّال (success)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Company supervisor | مشرف الشركة | checkbox | - |  |
| Company coordinator | منسق الشركة | checkbox | - |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Save roles | حفظ الأدوار | Stay on the page and show the message "Saved" |
| Stop access | إيقاف الوصول | Open Access cannot stop yet (`Company-StopAccess`) |
| Open | فتح | Open Trainee details (`Company-Trainee`) |
| Open | فتح | Open Suspended training (`Company-Suspended`) |

### 109. Access cannot stop yet (`Company-StopAccess`)

Message that a supervisor with trainees cannot be stopped yet.

- **Approved**. Dialog (phone: sheet). Opens over `Company-StaffMember`. Menu item: Staff.
- Title: Sami still has 2 trainees / ما زال لدى سامي متدربتان
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-StopAccess--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-StopAccess--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-StopAccess--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-StopAccess--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-StopAccess--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-StopAccess--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-StopAccess--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-StopAccess--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Staff member and roles (`Company-StaffMember`) |
| Change supervisors | تغيير المشرفين | Open Change supervisor (`Company-Reassign`) |

## Page: Training places

### 110. Training places (`Company-Places`)

Training places: open, draft and closed.

- **Approved**. Page. Menu item: Placement requests.
- Title: Placement requests / طلبات التدريب
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Places--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Places--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Places--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Places--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Places--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Places--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Places--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Places--phone-ar.html)
- Table columns: Training place, Places, Apply by, Applications, Status, (action)
- Status labels: Open / متاح (success), Draft / مسودة (warning), Closed / مغلق (neutral)

| Control | Arabic | Result |
|---|---|---|
| Applications (4) | طلبات التقديم (4) | Open Applications (`Company-Applications`) |
| Agreed (2) | اتفاق مسبق (2) | Open Requests to confirm (`Company-Requests`) |
| Training places | أماكن التدريب | Open Training places (`Company-Places`) |
| Add training place | إضافة مكان تدريب | Open Add a training place (`Company-Place`) |
| Edit | تعديل | Open Edit a training place (`Company-PlaceEdit`) |
| Edit | تعديل | Open Add a training place (`Company-Place`) |
| Open | متاح | Open the same kind of page for this row |
| Places (phone only) | العدد | Open Training places (`Company-Places`) |

### 111. No training places yet (`Company-NoPlaces`)

Places tab before the first one is added.

- **Approved**. Page state that appears by itself. Menu item: Placement requests.
- Title: Placement requests / طلبات التدريب
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-NoPlaces--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-NoPlaces--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-NoPlaces--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-NoPlaces--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-NoPlaces--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-NoPlaces--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-NoPlaces--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-NoPlaces--phone-ar.html)
- Sections: No training places yet / لا توجد أماكن تدريب بعد

| Control | Arabic | Result |
|---|---|---|
| Applications | طلبات التقديم | Open Applications (`Company-Applications`) |
| Agreed | اتفاق مسبق | Open Requests to confirm (`Company-Requests`) |
| Training places | أماكن التدريب | Open Training places (`Company-Places`) |
| Add training place | إضافة مكان تدريب | Open Add a training place (`Company-Place`) |
| Places (phone only) | الأماكن | Open Training places (`Company-Places`) |

## Page: Training place form

### 112. Add a training place (`Company-Place`)

Form for a new place: title, work, number of places, deadline.

- **Approved**. Page. Menu item: Placement requests.
- Title: Add training place / إضافة مكان تدريب
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Place--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Place--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Place--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Place--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Place--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Place--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Place--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Place--phone-ar.html)
- Sections: Students will send / ما سيرسله الطلبة

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Title | العنوان | text | Yes |  |
| What will the trainee do? | مهام المتدرب | text area | Yes |  |
| Number of places | عدد الأماكن | text | Yes |  |
| Apply by | آخر موعد للتقديم | text | Yes |  |
| Location | الموقع | select | Yes |  |
| Training type | نوع التدريب | select | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open for applications | فتح باب التقديم | Open Training places (`Company-Places`), with the message "Published" |
| Save draft | حفظ المسودة | Open Training places (`Company-Places`), with the message "Saved" |

### 113. Edit a training place (`Company-PlaceEdit`)

The same form for a place that is already open.

- **Approved**. Page. Menu item: Placement requests.
- Title: Training place / مكان التدريب
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-PlaceEdit--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-PlaceEdit--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-PlaceEdit--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-PlaceEdit--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-PlaceEdit--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-PlaceEdit--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-PlaceEdit--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-PlaceEdit--phone-ar.html)
- Sections: Students will send / ما سيرسله الطلبة

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Title | العنوان | text | Yes |  |
| What will the trainee do? | مهام المتدرب | text area | Yes |  |
| Number of places | عدد الأماكن | text | Yes |  |
| Apply by | آخر موعد للتقديم | text | Yes |  |
| Location | الموقع | select | Yes |  |
| Training type | نوع التدريب | select | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Save changes | حفظ التغييرات | Open Training places (`Company-Places`), with the message "Saved" |
| Close place | إغلاق المكان | Open Close a place (`Company-PlaceClose`) |

### 114. Close a place (`Company-PlaceClose`)

Confirmation before closing a place to applications.

- **Approved**. Dialog (phone: sheet). Opens over `Company-Places`. Menu item: Placement requests.
- Title: Close this training place? / إغلاق مكان التدريب؟
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-PlaceClose--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-PlaceClose--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-PlaceClose--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-PlaceClose--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-PlaceClose--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-PlaceClose--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-PlaceClose--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-PlaceClose--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Training places (`Company-Places`) |
| Close place | إغلاق المكان | Open Training places (`Company-Places`), with the message "The place is closed" |
| Cancel | إلغاء | Open Training places (`Company-Places`) |

## Page: Applications

### 127. Applications (`Company-Applications`)

Applications waiting for an answer.

- **Approved**. Page. Menu item: Placement requests.
- Title: Placement requests / طلبات التدريب
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Applications--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Applications--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Applications--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Applications--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Applications--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Applications--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Applications--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Applications--phone-ar.html)
- Table columns: Student, University, Training place, Sent, (action)

| Control | Arabic | Result |
|---|---|---|
| Applications (4) | طلبات التقديم (4) | Open Applications (`Company-Applications`) |
| Agreed (2) | اتفاق مسبق (2) | Open Requests to confirm (`Company-Requests`) |
| Training places | أماكن التدريب | Open Training places (`Company-Places`) |
| Review | مراجعة | Open the same kind of page for this row |
| Review | مراجعة | Open One application with documents (`Company-Application`) |
| Places (phone only) | الأماكن | Open Training places (`Company-Places`) |

### 128. No applications yet (`Company-NoApplications`)

Applications tab with nothing in it.

- **Approved**. Page state that appears by itself. Menu item: Placement requests.
- Title: Placement requests / طلبات التدريب
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-NoApplications--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-NoApplications--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-NoApplications--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-NoApplications--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-NoApplications--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-NoApplications--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-NoApplications--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-NoApplications--phone-ar.html)
- Sections: No applications yet / لا توجد طلبات تقديم بعد

| Control | Arabic | Result |
|---|---|---|
| Applications | طلبات التقديم | Open Applications (`Company-Applications`) |
| Agreed | اتفاق مسبق | Open Requests to confirm (`Company-Requests`) |
| Training places | أماكن التدريب | Open Training places (`Company-Places`) |
| Add training place | إضافة مكان تدريب | Open Add a training place (`Company-Place`) |
| Places (phone only) | الأماكن | Open Training places (`Company-Places`) |

## Page: One application

### 129. One application with documents (`Company-Application`)

One application with message, CV, transcript and portfolio.

- **Approved**. Page. Menu item: Placement requests.
- Title: Application / طلب التقديم
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Application--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Application--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Application--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Application--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Application--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Application--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Application--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Application--phone-ar.html)
- Sections: Amal Rashid / أمل راشد; Documents / الوثائق; Your answer / الرد
- Status labels: Needs your answer / بانتظار الرد (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |
| Download | تنزيل | Open or download the file |
| Accept student | قبول الطالبة | Open Accept and set the dates (`Company-Accept`) |
| Not this time | الاعتذار هذه المرة | Open A kind answer (`Company-NotThisTime`) |
| Message student | مراسلة الطالبة | Open the private conversation with this person |

### 132. A kind answer (`Company-NotThisTime`)

Kind answer to a student who is not selected.

- **Approved**. Dialog (phone: sheet). Opens over `Company-Application`. Menu item: Placement requests.
- Title: Send a kind answer / إرسال رد لطيف
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-NotThisTime--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-NotThisTime--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-NotThisTime--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-NotThisTime--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-NotThisTime--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-NotThisTime--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-NotThisTime--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-NotThisTime--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Message to the student | رسالة إلى الطالبة | text area | Yes | Hint: Masar adds good wishes and other open places. / يضيف مسار تمنيات بالتوفيق وأماكن أخرى متاحة. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open One application with documents (`Company-Application`) |
| Send answer | إرسال الرد | Open Applications (`Company-Applications`), with the message "Sent" |
| Cancel | إلغاء | Open One application with documents (`Company-Application`) |

### 130. Accept and set the dates (`Company-Accept`)

Start and end dates, supervisor and message for an accepted student.

- **Approved**. Page. Menu item: Placement requests.
- Title: Accept student / قبول الطالبة
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Accept--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Accept--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Accept--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Accept--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Accept--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Accept--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Accept--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Accept--phone-ar.html)
- Sections: Amal Rashid / أمل راشد; What happens next / الخطوات التالية

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Start date | تاريخ البدء | text | Yes |  |
| End date | تاريخ الانتهاء | text | Yes |  |
| Company supervisor | مشرف الشركة | select | Yes | Hint: You can also choose later. / يمكن أيضًا الاختيار لاحقًا. |
| Message to the student | رسالة إلى الطالبة | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Accept and send to university | القبول والإرسال إلى الجامعة | Open Student accepted (`Company-Accepted`) |
| Cancel | إلغاء | Open One application with documents (`Company-Application`) |

### 131. Student accepted (`Company-Accepted`)

Confirmation that the request went to the university.

- **Approved**. Page. Menu item: Placement requests.
- Title: Accept student / قبول الطالبة
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Accepted--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Accepted--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Accepted--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Accepted--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Accepted--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Accepted--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Accepted--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Accepted--phone-ar.html)
- Sections: Amal is accepted / تم قبول أمل

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Next application | الطلب التالي | Open Applications (`Company-Applications`) |
| See trainees | عرض المتدربين | Open Before the start (`Company-Before`) |

## Page: Requests to confirm

### 133. Requests to confirm (`Company-Requests`)

Requests from students who say they already agreed with the company.

- **Approved**. Page. Menu item: Placement requests.
- Title: Placement requests / طلبات التدريب
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Requests--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Requests--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Requests--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Requests--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Requests--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Requests--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Requests--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Requests--phone-ar.html)
- Table columns: Student, University, Planned start, Sent, (action)

| Control | Arabic | Result |
|---|---|---|
| Applications (4) | طلبات التقديم (4) | Open Applications (`Company-Applications`) |
| Agreed (2) | اتفاق مسبق (2) | Open Requests to confirm (`Company-Requests`) |
| Training places | أماكن التدريب | Open Training places (`Company-Places`) |
| Review | مراجعة | Open Confirm a request (`Company-Request`) |
| Review | مراجعة | Open the same kind of page for this row |
| Places (phone only) | الأماكن | Open Training places (`Company-Places`) |

## Page: One request

### 134. Confirm a request (`Company-Request`)

One request with dates and note, to confirm, return or reject.

- **Approved**. Page. Menu item: Placement requests.
- Title: Placement request / طلب تدريب
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Request--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Request--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Request--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Request--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Request--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Request--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Request--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Request--phone-ar.html)
- Sections: Rawan Taleb / روان طالب; Do you confirm this training? / تأكيد هذا التدريب؟
- Status labels: Needs your answer / بانتظار الرد (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Confirm training | تأكيد التدريب | Open Assign a supervisor (`Company-Assign`) |
| Return for changes | إعادة للتعديل | Open Return a request for changes (`Company-RequestReturn`) |
| Reject | رفض | Open Reject a request (`Company-RequestReject`) |

### 135. Return a request for changes (`Company-RequestReturn`)

Return to the student with what should change.

- **Approved**. Dialog (phone: sheet). Opens over `Company-Request`. Menu item: Placement requests.
- Title: Return for changes / إعادة الطلب للتعديل
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-RequestReturn--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-RequestReturn--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-RequestReturn--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-RequestReturn--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-RequestReturn--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-RequestReturn--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-RequestReturn--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-RequestReturn--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should change? | ما المطلوب تعديله؟ | text area | Yes | Hint: The student will see this and can send the request again. / سيظهر للطالبة، ويمكنها إعادة إرسال الطلب. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Confirm a request (`Company-Request`) |
| Return request | إعادة الطلب | Open Requests to confirm (`Company-Requests`), with the message "Returned with your note" |
| Cancel | إلغاء | Open Confirm a request (`Company-Request`) |

### 136. Reject a request (`Company-RequestReject`)

Rejection with a required reason.

- **Approved**. Dialog (phone: sheet). Opens over `Company-Request`. Menu item: Placement requests.
- Title: Reject this request? / رفض هذا الطلب؟
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-RequestReject--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-RequestReject--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-RequestReject--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-RequestReject--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-RequestReject--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-RequestReject--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-RequestReject--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-RequestReject--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: The student will see this reason. / سيظهر السبب للطالبة. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Confirm a request (`Company-Request`) |
| Reject request | رفض الطلب | Open Requests to confirm (`Company-Requests`), with the message "Rejected. The reason was sent" |
| Cancel | إلغاء | Open Confirm a request (`Company-Request`) |

## Page: Supervisor assignment

### 137. Assign a supervisor (`Company-Assign`)

Choice of the company supervisor, with the number of trainees of each.

- **Approved**. Page. Menu item: Trainees.
- Title: Assign a supervisor / تعيين مشرف
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Assign--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Assign--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Assign--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Assign--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Assign--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Assign--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Assign--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Assign--phone-ar.html)
- Sections: Training / التدريب
- Alert (information): Only the assigned supervisor can record attendance. / يسجّل الحضور المشرف المعيّن فقط.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Invite a supervisor | دعوة مشرف | Open Invite staff (`Company-InviteStaff`) |
| Assign supervisor | تعيين المشرف | Open Before the start (`Company-Before`), with the message "Saved" |
| Later | لاحقًا | Open Before the start (`Company-Before`) |

### 147. Change supervisor (`Company-Reassign`)

New company supervisor, with the reason for the change.

- **Approved**. Page. Menu item: Trainees.
- Title: Change supervisor / تغيير المشرف
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Reassign--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Reassign--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Reassign--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Reassign--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Reassign--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Reassign--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Reassign--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Reassign--phone-ar.html)
- Sections: Training / التدريب
- Alert (information): Sami loses access to this training right away. Attendance already recorded stays. / يتوقف وصول سامي إلى هذا التدريب فورًا، ويبقى الحضور المسجّل محفوظًا.

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason for the change | سبب التغيير | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Change supervisor | تغيير المشرف | Close, or go back to the page before |
| Cancel | إلغاء | Close, or go back to the page before |

## Page: Before start

### 138. Before the start (`Company-Before`)

Approved placements that have not started and what each one lacks.

- **Approved**. Page. Menu item: Trainees.
- Title: Trainees / المتدربون
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Before--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Before--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Before--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Before--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Before--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Before--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Before--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Before--phone-ar.html)
- Table columns: Student, University, Start, What is missing, (action)
- Status labels: No company supervisor / بلا مشرف من الشركة (warning), With the university / لدى الجامعة (information), Ready to start / جاهز للبدء (success)

| Control | Arabic | Result |
|---|---|---|
| In training | في التدريب | Open Trainees in training (`Company-Active`) |
| Before start (3) | قبل البدء (3) | Open Before the start (`Company-Before`) |
| Assign | تعيين | Open Assign a supervisor (`Company-Assign`) |
| Open | فتح | Open Start conditions (`Company-BeforeOne`) |
| Open | فتح | Open the same kind of page for this row |

## Page: Start conditions

### 139. Start conditions (`Company-BeforeOne`)

The five start conditions of one placement.

- **Approved**. Page. Menu item: Trainees.
- Title: Before the training starts / قبل بدء التدريب
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-BeforeOne--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-BeforeOne--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-BeforeOne--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-BeforeOne--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-BeforeOne--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-BeforeOne--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-BeforeOne--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-BeforeOne--phone-ar.html)
- Sections: 2 of 5 ready / جاهز 2 من 5; Layan Odeh / ليان عودة
- Status labels: Done / مكتمل (success), Waiting / بالانتظار (warning), Not yet / لاحقًا (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Change supervisor | تغيير المشرف | Open Change supervisor (`Company-Reassign`) |
| Withdraw confirmation | سحب التأكيد | Open Withdraw confirmation (`Company-Withdraw`) |

### 140. Withdraw confirmation (`Company-Withdraw`)

Withdrawal of the company's confirmation, with a reason.

- **Approved**. Dialog (phone: sheet). Opens over `Company-BeforeOne`. Menu item: Trainees.
- Title: Withdraw your confirmation? / سحب التأكيد؟
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Withdraw--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Withdraw--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Withdraw--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Withdraw--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Withdraw--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Withdraw--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Withdraw--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Withdraw--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: The student and the university will see this reason. / سيظهر السبب للطالبة والجامعة. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Start conditions (`Company-BeforeOne`) |
| Withdraw confirmation | سحب التأكيد | Open Before the start (`Company-Before`), with the message "The approval was withdrawn" |
| Cancel | إلغاء | Open Start conditions (`Company-BeforeOne`) |

## Page: Trainees

### 141. Trainees in training (`Company-Active`)

Trainees in training with supervisor, hours and status.

- **Approved**. Page. Menu item: Trainees.
- Title: Trainees / المتدربون
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Active--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Active--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Active--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Active--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Active--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Active--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Active--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Active--phone-ar.html)
- Table columns: Student, University, Supervisor, Hours, Status, (action)
- Status labels: In progress / جارٍ (success), Suspended / موقوف (error)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by student | بحث باسم الطالب | search | No | Placeholder: Search by student |
| Supervisor | المشرف | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| In training | في التدريب | Open Trainees in training (`Company-Active`) |
| Before start (3) | قبل البدء (3) | Open Before the start (`Company-Before`) |
| Open | فتح | Open Trainee details (`Company-Trainee`) |
| Open | فتح | Open the same kind of page for this row |
| Open | فتح | Open Suspended training (`Company-Suspended`) |

### 142. No trainees yet (`Company-NoTrainees`)

Trainees page with nobody in it.

- **Approved**. Page state that appears by itself. Menu item: Trainees.
- Title: Trainees / المتدربون
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-NoTrainees--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-NoTrainees--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-NoTrainees--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-NoTrainees--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-NoTrainees--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-NoTrainees--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-NoTrainees--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-NoTrainees--phone-ar.html)
- Sections: No trainees yet / لا يوجد متدربون بعد

| Control | Arabic | Result |
|---|---|---|
| In training | في التدريب | Open Trainees in training (`Company-Active`) |
| Before start | قبل البدء | Open Before the start (`Company-Before`) |
| Review applications | مراجعة الطلبات | Open Applications (`Company-Applications`) |

## Page: Trainee

### 143. Trainee details (`Company-Trainee`)

One trainee: hours, dates, supervisors, suspend and cancel.

- **Approved**. Page. Menu item: Trainees.
- Title: Trainee / ملف المتدربة
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Trainee--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Trainee--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Trainee--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Trainee--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Trainee--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Trainee--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Trainee--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Trainee--phone-ar.html)
- Sections: Lina Haddad / لينا حداد; Supervisors / المشرفون; Manage training / إدارة التدريب
- Status labels: In progress / جارٍ (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Attendance | الحضور | Open Trainee, attendance (`Company-TraineeAttendance`) |
| Documents | الوثائق | Open Trainee, documents (`Company-TraineeDocuments`) |
| Approval history | سجل الموافقات | Open Trainee, approval history (`Company-TraineeApprovals`) |
| Change | تغيير | Open Change supervisor (`Company-Reassign`) |
| Suspend training | إيقاف التدريب مؤقتًا | Open Suspend a training (`Company-Suspend`) |
| Cancel training | إلغاء التدريب | Open Cancel a training (`Company-Cancel`) |

### 148. Suspend a training (`Company-Suspend`)

Suspension with a reason.

- **Approved**. Dialog (phone: sheet). Opens over `Company-Trainee`. Menu item: Trainees.
- Title: Suspend this training? / إيقاف هذا التدريب مؤقتًا؟
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Suspend--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Suspend--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Suspend--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Suspend--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Suspend--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Suspend--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Suspend--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Suspend--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: The student, the university and both supervisors will be told. / سيصل إشعار إلى الطالبة والجامعة والمشرفين. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Trainee details (`Company-Trainee`) |
| Suspend training | إيقاف التدريب مؤقتًا | Open Trainees in training (`Company-Active`), with the message "Suspended" |
| Cancel | إلغاء | Open Trainee details (`Company-Trainee`) |

### 149. Suspended training (`Company-Suspended`)

Suspended training, with resume and cancel.

- **Approved**. Page. Menu item: Trainees.
- Title: Trainee / ملف المتدربة
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Suspended--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Suspended--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Suspended--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Suspended--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Suspended--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Suspended--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Suspended--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Suspended--phone-ar.html)
- Sections: Dina Maher / دينا ماهر; Supervisors / المشرفون; Training is suspended / التدريب موقوف
- Status labels: Suspended / موقوف (error)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Attendance | الحضور | Open Suspended trainee, attendance (`Company-SuspendedAttendance`) |
| Documents | الوثائق | Open Suspended trainee, documents (`Company-SuspendedDocuments`) |
| Approval history | سجل الموافقات | Open Suspended trainee, approval history (`Company-SuspendedApprovals`) |
| Change | تغيير | Open Change supervisor (`Company-Reassign`) |
| Resume training | استئناف التدريب | Open Trainees in training (`Company-Active`), with the message "The training continues" |
| Cancel training | إلغاء التدريب | Open Cancel a training (`Company-Cancel`) |

### 153. Cancel a training (`Company-Cancel`)

Final cancellation with a reason.

- **Approved**. Dialog (phone: sheet). Opens over `Company-Trainee`. Menu item: Trainees.
- Title: Cancel this training? / إلغاء هذا التدريب؟
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Cancel--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Cancel--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Cancel--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Cancel--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Cancel--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Cancel--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Cancel--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Cancel--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: The student, the university and both supervisors will be told. / سيصل إشعار إلى الطالبة والجامعة والمشرفين. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Trainee details (`Company-Trainee`) |
| Cancel training | إلغاء التدريب | Open Trainees in training (`Company-Active`), with the message "Cancelled" |
| Keep training | إبقاء التدريب | Open Trainee details (`Company-Trainee`) |

## Page: Trainee, attendance

### 144. Trainee, attendance (`Company-TraineeAttendance`)

Recorded days of the trainee, read-only.

- **Approved**. Page. Menu item: Trainees.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-TraineeAttendance--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-TraineeAttendance--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-TraineeAttendance--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-TraineeAttendance--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-TraineeAttendance--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-TraineeAttendance--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-TraineeAttendance--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-TraineeAttendance--phone-ar.html)
- Sections: Lina Haddad / لينا حداد
- Table columns: Day, Status, Hours, Note
- Status labels: In progress / جارٍ (success), Present / حضور (success), Excused / غياب بعذر (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

### 150. Suspended trainee, attendance (`Company-SuspendedAttendance`)

Recorded days before the suspension, read-only.

- **Approved**. Page. Menu item: Trainees.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-SuspendedAttendance--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-SuspendedAttendance--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-SuspendedAttendance--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-SuspendedAttendance--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-SuspendedAttendance--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-SuspendedAttendance--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-SuspendedAttendance--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-SuspendedAttendance--phone-ar.html)
- Sections: Dina Maher / دينا ماهر
- Table columns: Day, Status, Hours, Note
- Status labels: Suspended / موقوف (error), Excused / غياب بعذر (warning), Present / حضور (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

## Page: Trainee, documents

### 145. Trainee, documents (`Company-TraineeDocuments`)

Documents of the trainee with status, read-only.

- **Approved**. Page. Menu item: Trainees.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-TraineeDocuments--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-TraineeDocuments--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-TraineeDocuments--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-TraineeDocuments--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-TraineeDocuments--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-TraineeDocuments--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-TraineeDocuments--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-TraineeDocuments--phone-ar.html)
- Sections: Lina Haddad / لينا حداد
- Table columns: Document, Due, Sent by, Status, (action)
- Status labels: In progress / جارٍ (success), Approved / معتمدة (success), Revision requested / مطلوب تعديل (warning), Overdue / متأخرة (error), Under review / قيد المراجعة (information), Not submitted / لم تُرسل (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |

### 151. Suspended trainee, documents (`Company-SuspendedDocuments`)

Documents of the suspended training, read-only.

- **Approved**. Page. Menu item: Trainees.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-SuspendedDocuments--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-SuspendedDocuments--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-SuspendedDocuments--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-SuspendedDocuments--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-SuspendedDocuments--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-SuspendedDocuments--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-SuspendedDocuments--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-SuspendedDocuments--phone-ar.html)
- Sections: Dina Maher / دينا ماهر
- Table columns: Document, Due, Sent by, Status, (action)
- Status labels: Suspended / موقوف (error), Approved / معتمدة (success), Under review / قيد المراجعة (information), Not submitted / لم تُرسل (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |

## Page: Trainee, approval history

### 146. Trainee, approval history (`Company-TraineeApprovals`)

Every decision on the training, newest first.

- **Approved**. Page. Menu item: Trainees.
- Title: Approval history / سجل الموافقات
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-TraineeApprovals--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-TraineeApprovals--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-TraineeApprovals--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-TraineeApprovals--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-TraineeApprovals--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-TraineeApprovals--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-TraineeApprovals--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-TraineeApprovals--phone-ar.html)
- Sections: Lina Haddad / لينا حداد
- Table columns: Decision, By, Date, Details
- Status labels: In progress / جارٍ (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

### 152. Suspended trainee, approval history (`Company-SuspendedApprovals`)

Every decision, with the suspension first.

- **Approved**. Page. Menu item: Trainees.
- Title: Approval history / سجل الموافقات
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-SuspendedApprovals--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-SuspendedApprovals--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-SuspendedApprovals--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-SuspendedApprovals--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-SuspendedApprovals--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-SuspendedApprovals--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-SuspendedApprovals--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-SuspendedApprovals--phone-ar.html)
- Sections: Dina Maher / دينا ماهر
- Table columns: Decision, By, Date, Details
- Status labels: Suspended / موقوف (error)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

## Page: Announcements

### 115. Announcements (`Company-Announcements`)

Announcements that look for trainees, with reads and applications.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Announcements--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Announcements--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Announcements--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Announcements--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Announcements--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Announcements--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Announcements--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Announcements--phone-ar.html)
- Table columns: Title, Training place, Date, Read by, Applications, (action)

| Control | Arabic | Result |
|---|---|---|
| Published | المنشورة | Open Announcements (`Company-Announcements`) |
| Drafts (1) | المسودات (1) | Open Announcement drafts (`Company-AnnouncementDrafts`) |
| Archived | المؤرشفة | Open Archived announcements (`Company-AnnouncementsArchived`) |
| New announcement | إعلان جديد | Open Write an announcement (`Company-NewAnnouncement`) |
| Open | فتح | Open One announcement and its results (`Company-Announcement`) |
| Open | فتح | Open the same kind of page for this row |

### 116. No announcements yet (`Company-AnnouncementsEmpty`)

Announcements page before the first one.

- **Approved**. Page state that appears by itself. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementsEmpty--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementsEmpty--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementsEmpty--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementsEmpty--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementsEmpty--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementsEmpty--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementsEmpty--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementsEmpty--phone-ar.html)
- Sections: No announcements yet / لا توجد إعلانات بعد

| Control | Arabic | Result |
|---|---|---|
| New announcement | إعلان جديد | Open Write an announcement (`Company-NewAnnouncement`) |

### 122. Announcement drafts (`Company-AnnouncementDrafts`)

Announcements saved but not published.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementDrafts--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementDrafts--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementDrafts--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementDrafts--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementDrafts--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementDrafts--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementDrafts--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementDrafts--phone-ar.html)
- Table columns: Title, Training place, Saved on, Status, (action)
- Status labels: Draft / مسودة (warning)

| Control | Arabic | Result |
|---|---|---|
| Published | المنشورة | Open Announcements (`Company-Announcements`) |
| Drafts (1) | المسودات (1) | Open Announcement drafts (`Company-AnnouncementDrafts`) |
| Archived | المؤرشفة | Open Archived announcements (`Company-AnnouncementsArchived`) |
| New announcement | إعلان جديد | Open Write an announcement (`Company-NewAnnouncement`) |
| Edit | تعديل | Open Write an announcement (`Company-NewAnnouncement`) |

### 123. Archived announcements (`Company-AnnouncementsArchived`)

Announcements that students no longer see.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementsArchived--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementsArchived--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementsArchived--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementsArchived--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementsArchived--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementsArchived--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementsArchived--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementsArchived--phone-ar.html)
- Table columns: Title, Training place, Date, Read by, (action)

| Control | Arabic | Result |
|---|---|---|
| Published | المنشورة | Open Announcements (`Company-Announcements`) |
| Drafts (1) | المسودات (1) | Open Announcement drafts (`Company-AnnouncementDrafts`) |
| Archived | المؤرشفة | Open Archived announcements (`Company-AnnouncementsArchived`) |
| New announcement | إعلان جديد | Open Write an announcement (`Company-NewAnnouncement`) |
| Open | فتح | Open One archived announcement, read-only (`Company-AnnouncementOld`) |

## Page: Announcement form

### 117. Write an announcement (`Company-NewAnnouncement`)

Form linked to a training place, with a preview for students.

- **Approved**. Page. Menu item: Announcements.
- Title: New announcement / إعلان جديد
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-NewAnnouncement--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-NewAnnouncement--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-NewAnnouncement--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-NewAnnouncement--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-NewAnnouncement--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-NewAnnouncement--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-NewAnnouncement--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-NewAnnouncement--phone-ar.html)
- Sections: How students will see it / كيف يظهر للطلبة
- Status labels: Accepting interns / تستقبل متدربين (information)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Training place | مكان التدريب | select | Yes | Hint: 3 places, apply by 25 January. Students apply to this place. / 3 أماكن، وآخر موعد 25 كانون الثاني. يقدّم الطلبة على هذا المكان. |
| Title | العنوان | text | Yes |  |
| Majors we are looking for | التخصصات المطلوبة | text | Yes |  |
| Good to have | يُفضّل | text | No |  |
| Message | نص الإعلان | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Publish | نشر الإعلان | A title is required (if empty, show the "title is missing" state). Publish and open the "announcement published" page |
| Save as draft | حفظ كمسودة | Open Announcement drafts (`Company-AnnouncementDrafts`), with the message "Saved" |
| Apply now | التقديم الآن | No action in the prototype |

### 118. Announcement, title is missing (`Company-AnnouncementNoTitle`)

The form with an error because the title is empty.

- **Approved**. Page. Menu item: Announcements.
- Title: New announcement / إعلان جديد
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementNoTitle--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementNoTitle--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementNoTitle--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementNoTitle--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementNoTitle--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementNoTitle--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementNoTitle--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementNoTitle--phone-ar.html)
- Sections: How students will see it / كيف يظهر للطلبة
- Status labels: Accepting interns / تستقبل متدربين (information)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Training place | مكان التدريب | select | Yes | Hint: 3 places, apply by 25 January. Students apply to this place. / 3 أماكن، وآخر موعد 25 كانون الثاني. يقدّم الطلبة على هذا المكان. |
| Title | العنوان | text | Yes | Error: Write a title. / يرجى كتابة العنوان. |
| Majors we are looking for | التخصصات المطلوبة | text | Yes |  |
| Good to have | يُفضّل | text | No |  |
| Message | نص الإعلان | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Publish | نشر الإعلان | A title is required (if empty, show the "title is missing" state). Publish and open the "announcement published" page |
| Save as draft | حفظ كمسودة | Open Announcement drafts (`Company-AnnouncementDrafts`), with the message "Saved" |
| Apply now | التقديم الآن | No action in the prototype |

### 119. Announcement published (`Company-AnnouncementSent`)

Confirmation that the announcement is published.

- **Approved**. Page. Menu item: Announcements.
- Title: New announcement / إعلان جديد
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementSent--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementSent--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementSent--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementSent--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementSent--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementSent--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementSent--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementSent--phone-ar.html)
- Sections: Your announcement is published / تم نشر الإعلان

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| See announcement | عرض الإعلان | Open One announcement and its results (`Company-Announcement`) |

## Page: One announcement

### 120. One announcement and its results (`Company-Announcement`)

One announcement with its results.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcement / الإعلان
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Announcement--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Announcement--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Announcement--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Announcement--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Announcement--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Announcement--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Announcement--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Announcement--phone-ar.html)
- Sections: We are looking for 3 trainees in software testing / نبحث عن 3 متدربين في اختبار البرمجيات; Results / النتائج
- Status labels: Published / منشور (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Edit | تعديل | Open Write an announcement (`Company-NewAnnouncement`) |
| Archive | الأرشيف | Open Archive an announcement (`Company-AnnouncementArchive`) |
| Review applications | مراجعة الطلبات | Open Applications (`Company-Applications`) |

### 121. Archive an announcement (`Company-AnnouncementArchive`)

Confirmation before archiving an announcement.

- **Approved**. Dialog (phone: sheet). Opens over `Company-Announcement`. Menu item: Announcements.
- Title: Archive this announcement? / أرشفة هذا الإعلان؟
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementArchive--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementArchive--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementArchive--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementArchive--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementArchive--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementArchive--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementArchive--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementArchive--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open One announcement and its results (`Company-Announcement`) |
| Archive | الأرشيف | Open Archived announcements (`Company-AnnouncementsArchived`), with the message "Archived" |
| Cancel | إلغاء | Open One announcement and its results (`Company-Announcement`) |

### 124. One archived announcement, read-only (`Company-AnnouncementOld`)

Full text and results of one archived announcement.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcement / الإعلان
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementOld--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementOld--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementOld--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-AnnouncementOld--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementOld--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementOld--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-AnnouncementOld--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-AnnouncementOld--phone-ar.html)
- Sections: Data team is looking for 1 trainee / فريق البيانات يبحث عن متدرب; Read by: 74 / عدد القراء: 74
- Status labels: Archived / مؤرشف (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

## Page: Archive

### 154. Archive (`Company-Archive`)

Completed and cancelled trainings by term.

- **Approved**. Page. Menu item: Archive.
- Title: Archive / الأرشيف
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Archive--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Archive--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Archive--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Archive--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Archive--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Archive--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Archive--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Archive--phone-ar.html)
- Table columns: Student, University, Term, Hours, Status, (action)
- Status labels: Completed / مكتمل (success), Cancelled / ملغى (error)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by student | بحث باسم الطالب | search | No | Placeholder: Search by student |
| Term | الفصل | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| Open | فتح | Open Archived training, read-only (`Company-Archived`) |
| Open | فتح | Open the same kind of page for this row |

### 156. Empty archive (`Company-NoArchive`)

Archive with nothing in it.

- **Approved**. Page state that appears by itself. Menu item: Archive.
- Title: Archive / الأرشيف
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-NoArchive--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-NoArchive--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-NoArchive--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-NoArchive--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-NoArchive--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-NoArchive--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-NoArchive--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-NoArchive--phone-ar.html)
- Sections: The archive is empty / الأرشيف فارغ

## Page: Archived training

### 155. Archived training, read-only (`Company-Archived`)

One closed training, read-only.

- **Approved**. Page. Menu item: Archive.
- Title: Archived training / تدريب مؤرشف
- Pictures: [Web, English](../06-visual-references/screens/06-company-coordinator/Company-Archived--web-en.png) · [Web, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Archived--web-ar.png) · [Phone, English](../06-visual-references/screens/06-company-coordinator/Company-Archived--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/06-company-coordinator/Company-Archived--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/06-company-coordinator/Company-Archived--web-en.html) · [Web, Arabic](../06-visual-references/html/06-company-coordinator/Company-Archived--web-ar.html) · [Phone, English](../06-visual-references/html/06-company-coordinator/Company-Archived--phone-en.html) · [Phone, Arabic](../06-visual-references/html/06-company-coordinator/Company-Archived--phone-ar.html)
- Sections: Jad Mansour / جاد منصور; Records / السجلات
- Status labels: Completed / مكتمل (success)
- Alert (information): This training is closed. Everything here is read-only. / هذا التدريب مغلق، وكل ما فيه للقراءة فقط.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
