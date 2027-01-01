# Student experience

**Who:** Students approved or invited by their university.

**Goal:** Find a company, get the placement approved, and complete hours and documents.

16 pages, 64 screens. All approved.

A page is one thing to build. Its other screens are states, versions or dialogs of it.

## Layout

Signed-in frame. My training has three tabs. Phones matter most for this role.

## Rules

- The Overview always starts with one next step. Nine versions follow the progress of the student.
- Only verified companies are listed. "Accepting interns" means that a training place is open.
- One application per training place. When the company accepts, the request goes to the university by itself.
- "Request placement" is only for a placement already agreed outside Masar.
- Several applications may be open, but only one training can be approved at a time, and a suspended one still counts.
- The student can withdraw a placement request until the university approves it.
- Attendance is read only. Corrections show old hours, new hours and the reason.
- A new document version replaces the old one and starts the review again. Old files cannot be opened.
- Evaluations are confidential and never mentioned. The final grade is not shown.

## Pages

| Page | Screens |
|---|---|
| [Overview](#page-overview) | `Student-Active`, `Student-Start`, `Student-HomeApplied`, `Student-HomeRequested`, `Student-Wait`, `Student-HomeReady`, `Student-HomeNew`, `Student-HomeFinishing`, `Student-HomeDone` |
| [My training, Progress](#page-my-training-progress) | `Student-Training`, `Student-TrainingNone`, `Student-TrackerRequested`, `Student-Withdraw`, `Student-Tracker`, `Student-WithdrawUniversity`, `Student-TrackerReady`, `Student-TrainingNew`, `Student-Returned`, `Student-Rejected`, `Student-ReturnedUniversity`, `Student-RejectedUniversity`, `Student-Suspended`, `Student-Cancelled`, `Student-Finishing`, `Student-FinishingSent`, `Student-FinishingApproved` |
| [My training, Requirements](#page-my-training-requirements) | `Student-Requirements` |
| [My training, History](#page-my-training-history) | `Student-History`, `Student-HistoryEmpty` |
| [Past training](#page-past-training) | `Student-Archived` |
| [Companies](#page-companies) | `Student-Companies`, `Student-NoCompany` |
| [Company profile](#page-company-profile) | `Student-Company`, `Student-NotAccepting`, `Student-CompanyApplied`, `Student-CompanyAccepted` |
| [Application form](#page-application-form) | `Student-Apply`, `Student-ApplyMissing`, `Student-ApplySent` |
| [My applications](#page-my-applications) | `Student-Applications`, `Student-NoApplications` |
| [One application](#page-one-application) | `Student-ApplicationReview`, `Student-Accepted`, `Student-NotAccepted` |
| [Placement request](#page-placement-request) | `Student-Request`, `Student-RequestSent`, `Student-Blocked` |
| [Attendance](#page-attendance) | `Student-Attendance`, `Student-AttendanceLocked`, `Student-AttendanceNew`, `Student-Correction` |
| [Documents](#page-documents) | `Student-Documents`, `Student-DocumentsNew` |
| [One document](#page-one-document) | `Student-Submit`, `Student-UploadFailed`, `Student-ReviewFirst`, `Student-Revise`, `Student-ReviewSecond`, `Student-Review`, `Student-Approved` |
| [Announcements](#page-announcements) | `Student-Announcements`, `Student-AnnouncementsEmpty` |
| [One announcement](#page-one-announcement) | `Student-Announcement`, `Student-AnnouncementCompany` |

Names, dates and numbers in the screens are sample data. Exact sizes: `../02-components/components.md` and the HTML files.

## Page: Overview

### 77. Overview, training in progress (`Student-Active`)

Overview: next step, hours completed and remaining, coming deadlines.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Lina / أهلًا لينا
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Active--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Active--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Active--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Active--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Active--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Active--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Active--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Active--phone-ar.html)
- Sections: Update weekly report 2 / تعديل التقرير الأسبوعي 2; Training hours / ساعات التدريب; Coming up / المواعيد القادمة
- Status labels: Active / نشط (success), Overdue / متأخرة (error), Not submitted / لم تُرسل (neutral)

| Control | Arabic | Result |
|---|---|---|
| Open report | فتح التقرير | Open the document that needs a revision (`Student-Revise`) |
| All documents | كل الوثائق | Menu page "Documents" |

### 39. Overview, no placement yet (`Student-Start`)

Overview before any placement, with both ways to find a training, and the required hours and documents.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Lina / أهلًا لينا
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Start--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Start--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Start--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Start--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Start--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Start--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Start--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Start--phone-ar.html)
- Sections: Find your training / البحث عن تدريب; What your university requires / متطلبات الجامعة; Is your company missing? / الشركة غير موجودة؟

| Control | Arabic | Result |
|---|---|---|
| Browse companies | تصفح الشركات | Menu page "Companies" |
| View all requirements | عرض كل المتطلبات | Open University requirements (`Student-Requirements`) |
| Ask to add a company | طلب إضافة شركة | Open Ask to add a company (`Shared-Missing`) |

### 49. Overview, application with the company (`Student-HomeApplied`)

Overview while the company reads the application.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Lina / أهلًا لينا
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-HomeApplied--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-HomeApplied--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-HomeApplied--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-HomeApplied--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-HomeApplied--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-HomeApplied--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-HomeApplied--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-HomeApplied--phone-ar.html)
- Sections: Your application is with the company / طلب التقديم لدى الشركة; Ready to start: 0 of 5 / جاهزية البدء: 0 من 5; While you wait / في أثناء الانتظار

| Control | Arabic | Result |
|---|---|---|
| See my applications | عرض طلبات التقديم | Open My applications (`Student-Applications`) |
| View requirements | عرض المتطلبات | Open University requirements (`Student-Requirements`) |

### 60. Overview, request with the company (`Student-HomeRequested`)

Overview while the company answers the request.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Lina / أهلًا لينا
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-HomeRequested--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-HomeRequested--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-HomeRequested--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-HomeRequested--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-HomeRequested--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-HomeRequested--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-HomeRequested--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-HomeRequested--phone-ar.html)
- Sections: Your request is with the company / الطلب لدى الشركة; Ready to start: 0 of 5 / جاهزية البدء: 0 من 5; While you wait / في أثناء الانتظار

| Control | Arabic | Result |
|---|---|---|
| See progress | عرض التقدم | Menu page "My training" |
| View requirements | عرض المتطلبات | Open University requirements (`Student-Requirements`) |

### 65. Overview, request in review (`Student-Wait`)

Overview while the university decides.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Lina / أهلًا لينا
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Wait--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Wait--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Wait--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Wait--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Wait--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Wait--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Wait--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Wait--phone-ar.html)
- Sections: Your request is with the university / الطلب لدى الجامعة; Ready to start: 2 of 5 / جاهزية البدء: 2 من 5; While you wait / في أثناء الانتظار

| Control | Arabic | Result |
|---|---|---|
| See progress | عرض التقدم | Menu page "My training" |
| View requirements | عرض المتطلبات | Open University requirements (`Student-Requirements`) |

### 70. Overview, waiting for the start date (`Student-HomeReady`)

Overview when only the start date is left.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Lina / أهلًا لينا
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-HomeReady--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-HomeReady--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-HomeReady--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-HomeReady--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-HomeReady--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-HomeReady--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-HomeReady--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-HomeReady--phone-ar.html)
- Sections: Your training starts on 3 January / يبدأ التدريب في 3 كانون الثاني; Ready to start: 4 of 5 / جاهزية البدء: 4 من 5; While you wait / في أثناء الانتظار

| Control | Arabic | Result |
|---|---|---|
| See progress | عرض التقدم | Menu page "My training" |
| View requirements | عرض المتطلبات | Open University requirements (`Student-Requirements`) |

### 73. Overview, first day of training (`Student-HomeNew`)

Overview on the first day, with zero hours and the first documents due.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Lina / أهلًا لينا
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-HomeNew--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-HomeNew--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-HomeNew--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-HomeNew--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-HomeNew--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-HomeNew--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-HomeNew--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-HomeNew--phone-ar.html)
- Sections: Send your training plan / إرسال خطة التدريب; Training hours / ساعات التدريب; Coming up / المواعيد القادمة
- Status labels: Active / نشط (success), Not submitted / لم تُرسل (neutral)

| Control | Arabic | Result |
|---|---|---|
| All documents | كل الوثائق | Menu page "Documents" |

### 95. Overview, final report needed (`Student-HomeFinishing`)

Overview when the hours are complete and the final report is needed.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Lina / أهلًا لينا
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-HomeFinishing--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-HomeFinishing--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-HomeFinishing--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-HomeFinishing--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-HomeFinishing--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-HomeFinishing--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-HomeFinishing--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-HomeFinishing--phone-ar.html)
- Sections: Send your final report / إرسال التقرير النهائي; Training hours / ساعات التدريب; Coming up / المواعيد القادمة
- Status labels: Active / نشط (success), Not submitted / لم تُرسل (neutral)

| Control | Arabic | Result |
|---|---|---|
| Open my training | فتح تدريبي | Menu page "My training" |

### 99. Overview, training completed (`Student-HomeDone`)

Overview after the training is completed.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Lina / أهلًا لينا
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-HomeDone--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-HomeDone--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-HomeDone--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-HomeDone--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-HomeDone--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-HomeDone--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-HomeDone--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-HomeDone--phone-ar.html)
- Sections: Your training is completed / اكتمل التدريب; Training hours / ساعات التدريب; Documents / الوثائق
- Status labels: Completed / مكتمل (success)

| Control | Arabic | Result |
|---|---|---|
| Open history | فتح السجل | Open History (`Student-History`) |

## Page: My training, Progress

### 78. Current training and supervisors (`Student-Training`)

My training: hours, approved documents, dates and both supervisors.

- **Approved**. Page. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Training--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Training--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Training--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Training--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Training--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Training--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Training--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Training--phone-ar.html)
- Sections: Training hours / ساعات التدريب; Documents / الوثائق; Rimal Software / رمال للبرمجيات; My supervisors / المشرفان
- Status labels: Active / نشط (success), In progress / جارٍ (success)

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |
| Message Rania Masri | مراسلة رانيا المصري | Open the private conversation with this person |
| Message Sami Nasser | مراسلة سامي ناصر | Open the private conversation with this person |

### 41. My training, nothing yet (`Student-TrainingNone`)

My training page before any company accepts the student.

- **Approved**. Page. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-TrainingNone--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-TrainingNone--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-TrainingNone--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-TrainingNone--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-TrainingNone--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-TrainingNone--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-TrainingNone--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-TrainingNone--phone-ar.html)
- Sections: No training yet / لا يوجد تدريب بعد

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |
| Browse companies | تصفح الشركات | Menu page "Companies" |

### 61. Tracker, waiting for the company (`Student-TrackerRequested`)

Five start conditions, none ready, waiting for the company.

- **Approved**. Page. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-TrackerRequested--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-TrackerRequested--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-TrackerRequested--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-TrackerRequested--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-TrackerRequested--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-TrackerRequested--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-TrackerRequested--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-TrackerRequested--phone-ar.html)
- Sections: 0 of 5 ready / جاهز 0 من 5; Rimal Software / رمال للبرمجيات
- Status labels: Waiting / بالانتظار (warning), Not yet / لاحقًا (neutral), Waiting for the company / بانتظار الشركة (warning)

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |
| Withdraw request | سحب الطلب | Open Withdraw a request, waiting for the company (`Student-Withdraw`) |

### 62. Withdraw a request, waiting for the company (`Student-Withdraw`)

Confirmation before the student withdraws a request the company has not answered.

- **Approved**. Dialog (phone: sheet). Opens over `Student-TrackerRequested`. Menu item: My training.
- Title: Withdraw this request? / سحب هذا الطلب؟
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Withdraw--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Withdraw--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Withdraw--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Withdraw--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Withdraw--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Withdraw--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Withdraw--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Withdraw--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Tracker, waiting for the company (`Student-TrackerRequested`) |
| Withdraw request | سحب الطلب | Open My training, nothing yet (`Student-TrainingNone`), with the message "Your request was withdrawn" |
| Keep request | إبقاء الطلب | Open Tracker, waiting for the company (`Student-TrackerRequested`) |

### 66. Approval and start tracker (`Student-Tracker`)

Five start conditions, two ready, waiting for the university.

- **Approved**. Page. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Tracker--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Tracker--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Tracker--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Tracker--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Tracker--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Tracker--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Tracker--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Tracker--phone-ar.html)
- Sections: 2 of 5 ready / جاهز 2 من 5; Rimal Software / رمال للبرمجيات; Other requests / طلبات أخرى
- Status labels: Done / مكتمل (success), Waiting / بالانتظار (warning), Not yet / لاحقًا (neutral), Waiting for the university / بانتظار الجامعة (warning)

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |
| Withdraw request | سحب الطلب | Open Withdraw a request, waiting for the university (`Student-WithdrawUniversity`) |

### 67. Withdraw a request, waiting for the university (`Student-WithdrawUniversity`)

The same confirmation while the university decides.

- **Approved**. Dialog (phone: sheet). Opens over `Student-Tracker`. Menu item: My training.
- Title: Withdraw this request? / سحب هذا الطلب؟
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-WithdrawUniversity--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-WithdrawUniversity--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-WithdrawUniversity--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-WithdrawUniversity--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-WithdrawUniversity--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-WithdrawUniversity--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-WithdrawUniversity--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-WithdrawUniversity--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Approval and start tracker (`Student-Tracker`) |
| Withdraw request | سحب الطلب | Open My training, nothing yet (`Student-TrainingNone`), with the message "Your request was withdrawn" |
| Keep request | إبقاء الطلب | Open Approval and start tracker (`Student-Tracker`) |

### 71. Tracker, waiting for the start date (`Student-TrackerReady`)

Five start conditions, four ready, waiting for the start date.

- **Approved**. Page. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-TrackerReady--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-TrackerReady--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-TrackerReady--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-TrackerReady--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-TrackerReady--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-TrackerReady--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-TrackerReady--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-TrackerReady--phone-ar.html)
- Sections: 4 of 5 ready / جاهز 4 من 5; Rimal Software / رمال للبرمجيات
- Status labels: Done / مكتمل (success), Waiting / بالانتظار (warning), Waiting for the start date / بانتظار تاريخ البدء (information)

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |

### 74. My training, first day (`Student-TrainingNew`)

My training page on the first day: hours, dates and supervisors.

- **Approved**. Page. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-TrainingNew--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-TrainingNew--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-TrainingNew--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-TrainingNew--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-TrainingNew--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-TrainingNew--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-TrainingNew--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-TrainingNew--phone-ar.html)
- Sections: Training hours / ساعات التدريب; Documents / الوثائق; Rimal Software / رمال للبرمجيات; My supervisors / المشرفان
- Status labels: Active / نشط (success), In progress / جارٍ (success)

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |
| Message Rania Masri | مراسلة رانيا المصري | Open the private conversation with this person |
| Message Sami Nasser | مراسلة سامي ناصر | Open the private conversation with this person |

### 63. Changes needed (`Student-Returned`)

Request sent back for a change, with the company's reason.

- **Approved**. Page state that appears by itself. Menu item: My training.
- Title: Placement request / طلب التدريب
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Returned--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Returned--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Returned--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Returned--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Returned--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Returned--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Returned--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Returned--phone-ar.html)
- Sections: The company asked for a change / طلبت الشركة تعديلًا
- Status labels: Changes needed / مطلوب تعديل (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Edit and send again | التعديل وإعادة الإرسال | Open Placement request (`Student-Request`) |

### 64. Request rejected (`Student-Rejected`)

Request the company did not confirm, with the reason.

- **Approved**. Page state that appears by itself. Menu item: My training.
- Title: Placement request / طلب التدريب
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Rejected--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Rejected--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Rejected--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Rejected--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Rejected--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Rejected--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Rejected--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Rejected--phone-ar.html)
- Sections: The company did not confirm / لم تؤكد الشركة التدريب
- Status labels: Rejected / مرفوض (error)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Browse companies | تصفح الشركات | Menu page "Companies" |

### 68. Changes needed, asked by the university (`Student-ReturnedUniversity`)

Request the university sent back, with its reason.

- **Approved**. Page state that appears by itself. Menu item: My training.
- Title: Placement request / طلب التدريب
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-ReturnedUniversity--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-ReturnedUniversity--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-ReturnedUniversity--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-ReturnedUniversity--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-ReturnedUniversity--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-ReturnedUniversity--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-ReturnedUniversity--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-ReturnedUniversity--phone-ar.html)
- Sections: Your university asked for a change / طلبت الجامعة تعديلًا
- Status labels: Changes needed / مطلوب تعديل (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Edit and send again | التعديل وإعادة الإرسال | Open Placement request (`Student-Request`) |

### 69. Request rejected by the university (`Student-RejectedUniversity`)

Request the university rejected, with its reason.

- **Approved**. Page state that appears by itself. Menu item: My training.
- Title: Placement request / طلب التدريب
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-RejectedUniversity--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-RejectedUniversity--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-RejectedUniversity--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-RejectedUniversity--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-RejectedUniversity--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-RejectedUniversity--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-RejectedUniversity--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-RejectedUniversity--phone-ar.html)
- Sections: Your university did not approve / لم توافق الجامعة على التدريب
- Status labels: Rejected / مرفوض (error)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Browse companies | تصفح الشركات | Menu page "Companies" |

### 85. Training suspended (`Student-Suspended`)

My training while suspended: who, why and what still works.

- **Approved**. Page state that appears by itself. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Suspended--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Suspended--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Suspended--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Suspended--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Suspended--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Suspended--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Suspended--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Suspended--phone-ar.html)
- Sections: Rimal Software / رمال للبرمجيات
- Status labels: Suspended / معلّق (warning)
- Alert (warning): Your training was suspended on 19 January. Attendance and documents are on hold. / تم تعليق التدريب في 19 كانون الثاني، وتوقف الحضور والوثائق مؤقتًا.

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |
| Message the coordinator | مراسلة المنسقة | Open the private conversation with this person |

### 86. My training, cancelled (`Student-Cancelled`)

Cancelled training: who cancelled, why, the hours kept, and a button to browse companies.

- **Approved**. Page state that appears by itself. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Cancelled--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Cancelled--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Cancelled--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Cancelled--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Cancelled--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Cancelled--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Cancelled--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Cancelled--phone-ar.html)
- Sections: Rimal Software / رمال للبرمجيات
- Status labels: Cancelled / ملغى (error)
- Alert (error): Your training was cancelled on 19 January. / تم إلغاء التدريب في 19 كانون الثاني.

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |
| Browse companies | تصفح الشركات | Menu page "Companies" |
| Message the coordinator | مراسلة المنسقة | Open the private conversation with this person |

### 96. Finishing requirements (`Student-Finishing`)

What is left before the training closes: the final report.

- **Approved**. Page. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Finishing--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Finishing--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Finishing--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Finishing--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Finishing--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Finishing--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Finishing--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Finishing--phone-ar.html)
- Sections: Rimal Software / رمال للبرمجيات
- Status labels: Finishing requirements / استكمال المتطلبات (information), Done / مكتمل (success), Not submitted / لم تُرسل (neutral), Not yet / لاحقًا (neutral)

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |
| Send final report | إرسال التقرير النهائي | Open Send a document (`Student-Submit`) |

### 97. Finishing, report under review (`Student-FinishingSent`)

Closing steps while the final report is under review.

- **Approved**. Page. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-FinishingSent--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-FinishingSent--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-FinishingSent--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-FinishingSent--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-FinishingSent--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-FinishingSent--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-FinishingSent--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-FinishingSent--phone-ar.html)
- Sections: Rimal Software / رمال للبرمجيات
- Status labels: Finishing requirements / استكمال المتطلبات (information), Done / مكتمل (success), Under review / قيد المراجعة (information), Not yet / لاحقًا (neutral)

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |

### 98. Finishing, waiting for the university (`Student-FinishingApproved`)

Closing steps while the university gives final approval.

- **Approved**. Page. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-FinishingApproved--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-FinishingApproved--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-FinishingApproved--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-FinishingApproved--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-FinishingApproved--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-FinishingApproved--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-FinishingApproved--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-FinishingApproved--phone-ar.html)
- Sections: Rimal Software / رمال للبرمجيات
- Status labels: Finishing requirements / استكمال المتطلبات (information), Done / مكتمل (success), Approved / معتمدة (success), Waiting / بالانتظار (warning)

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |

## Page: My training, Requirements

### 40. University requirements (`Student-Requirements`)

Hours, daily limit, documents, reviewers and templates set by the university.

- **Approved**. Page. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Requirements--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Requirements--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Requirements--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Requirements--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Requirements--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Requirements--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Requirements--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Requirements--phone-ar.html)
- Table columns: Document, When, Sent by, Reviewed by, Template
- Alert (information): These can still change. They become final on the day your training starts. / قد تتغير هذه المتطلبات، وتصبح نهائية يوم بدء التدريب.

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |
| Download | تنزيل | Open or download the file |

## Page: My training, History

### 100. History (`Student-History`)

Past trainings and closed requests.

- **Approved**. Page. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-History--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-History--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-History--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-History--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-History--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-History--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-History--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-History--phone-ar.html)
- Table columns: Company, Time, Result, (action)
- Status labels: Completed / مكتمل (success), Rejected / مرفوض (error), Withdrawn / مسحوب (neutral)

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |
| View | عرض | Open Completed training, read-only (`Student-Archived`) |
| View | عرض | Open Request rejected (`Student-Rejected`) |
| View | عرض | Open the same kind of page for this row |
| Wadi Data Summer 2026 Completed (phone only) | وادي داتا صيف 2026 مكتمل | Open Completed training, read-only (`Student-Archived`) |
| Qamar Analytics Sent 19 December Rejected (phone only) | قمر للتحليلات أُرسل 19 كانون الأول مرفوض | Open Request rejected (`Student-Rejected`) |
| Jisr Networks Sent 2 December Withdrawn (phone only) | جسر للشبكات أُرسل 2 كانون الأول مسحوب | Open the same kind of page for this row |

### 102. No history yet (`Student-HistoryEmpty`)

History before any training ends.

- **Approved**. Page state that appears by itself. Menu item: My training.
- Title: My training / تدريبي
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-HistoryEmpty--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-HistoryEmpty--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-HistoryEmpty--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-HistoryEmpty--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-HistoryEmpty--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-HistoryEmpty--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-HistoryEmpty--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-HistoryEmpty--phone-ar.html)
- Sections: No past trainings yet / لا توجد تدريبات سابقة بعد

| Control | Arabic | Result |
|---|---|---|
| Progress | التقدم | Menu page "My training" |
| Requirements | المتطلبات | Open University requirements (`Student-Requirements`) |
| History | السجل | Open History (`Student-History`) |

## Page: Past training

### 101. Completed training, read-only (`Student-Archived`)

One completed training: dates, hours, supervisors and records.

- **Approved**. Page. Menu item: My training.
- Title: Wadi Data / وادي داتا
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Archived--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Archived--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Archived--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Archived--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Archived--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Archived--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Archived--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Archived--phone-ar.html)
- Sections: Summary / الملخص; Records / السجلات
- Alert (information): This training is completed. Everything here is read-only. / اكتمل هذا التدريب، وجميع البيانات للقراءة فقط.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Attendance, 20 days | الحضور، 20 يومًا | Open the same kind of page for this row |
| Documents, 7 approved | الوثائق، 7 معتمدة | Open the same kind of page for this row |
| Approvals | الموافقات | Open the same kind of page for this row |
| Conversations | المحادثات | Open Read-only conversation (`Shared-ReadOnly`) |

## Page: Companies

### 42. Verified companies (`Student-Companies`)

Directory of verified companies with search, city filter and "Accepting interns" tag.

- **Approved**. Page. Menu item: Companies.
- Title: Companies / الشركات
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Companies--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Companies--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Companies--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Companies--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Companies--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Companies--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Companies--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Companies--phone-ar.html)
- Status labels: Verified / موثّقة (success), Accepting interns / تستقبل متدربين (information), Not accepting now / لا تستقبل حاليًا (neutral)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by company name | بحث باسم الشركة | search | No | Placeholder: Search by company name |
| City | المدينة | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| Companies | الشركات | No action in the prototype |
| My applications | طلبات التقديم | Open My applications (`Student-Applications`) |
| Rimal Software Amman Web and mobile applications for businesses. Verified Accepting interns | رمال للبرمجيات عمّان تطبيقات ويب وهواتف للأعمال. موثّقة تستقبل متدربين | Open the company profile. The version depends on the student: `Student-Company` (can apply), `Student-CompanyApplied` (already applied) or `Student-CompanyAccepted` (accepted) |
| Qamar Analytics Amman Data analysis and reporting. Verified Not accepting now | قمر للتحليلات عمّان تحليل البيانات وإعداد التقارير. موثّقة لا تستقبل حاليًا | Open Company not accepting now (`Student-NotAccepting`) |
| Wadi Data Irbid Databases and cloud hosting. Verified Accepting interns | وادي داتا إربد قواعد البيانات والاستضافة السحابية. موثّقة تستقبل متدربين | Open the same kind of page for this row |
| Nakhla Apps Zarqa Mobile applications for education. Verified Accepting interns | نخلة للتطبيقات الزرقاء تطبيقات هواتف للتعليم. موثّقة تستقبل متدربين | Open the same kind of page for this row |
| Jisr Networks Aqaba Network setup and support. Verified Not accepting now | جسر للشبكات العقبة تركيب الشبكات ودعمها. موثّقة لا تستقبل حاليًا | Open the same kind of page for this row |
| Sadeem Studio Amman Interface design and testing. Verified Accepting interns | سديم ستوديو عمّان تصميم الواجهات واختبارها. موثّقة تستقبل متدربين | Open the same kind of page for this row |
| Ask to add it | طلب إضافتها | Open Ask to add a company (`Shared-Missing`) |

### 43. Company not found (`Student-NoCompany`)

Search without results, with a link to ask Masar to add the company.

- **Approved**. Page. Menu item: Companies.
- Title: Companies / الشركات
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-NoCompany--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-NoCompany--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-NoCompany--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-NoCompany--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-NoCompany--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-NoCompany--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-NoCompany--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-NoCompany--phone-ar.html)
- Sections: No verified company with this name / لا توجد شركة موثّقة بهذا الاسم

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by company name | بحث باسم الشركة | search | No | Placeholder: Search by company name |
| City | المدينة | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| Companies | الشركات | Open Verified companies (`Student-Companies`) |
| My applications | طلبات التقديم | Open My applications (`Student-Applications`) |
| Ask to add a company | طلب إضافة شركة | Open Ask to add a company (`Shared-Missing`) |

## Page: Company profile

### 44. Company profile (`Student-Company`)

Company details, training fields, what the trainee learns, apply and request buttons.

- **Approved**. Page. Menu item: Companies.
- Title: Company profile / ملف الشركة
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Company--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Company--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Company--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Company--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Company--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Company--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Company--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Company--phone-ar.html)
- Sections: Rimal Software / رمال للبرمجيات; What we train on / مجالات التدريب; What you will learn / ما سيتعلمه المتدرب; Apply for training / التقديم على تدريب; Already agreed with them? / هل يوجد اتفاق مسبق مع الشركة؟
- Status labels: Verified / موثّقة (success), Accepting interns / تستقبل متدربين (information)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Apply now | التقديم الآن | Open Apply to a company (`Student-Apply`) |
| Request placement | طلب تدريب | Open Placement request (`Student-Request`) |

### 45. Company not accepting now (`Student-NotAccepting`)

Company profile when it has no open training places.

- **Approved**. Page. Menu item: Companies.
- Title: Company profile / ملف الشركة
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-NotAccepting--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-NotAccepting--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-NotAccepting--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-NotAccepting--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-NotAccepting--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-NotAccepting--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-NotAccepting--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-NotAccepting--phone-ar.html)
- Sections: Qamar Analytics / قمر للتحليلات; What we train on / مجالات التدريب; What you will learn / ما سيتعلمه المتدرب; Not accepting interns now / لا تستقبل متدربين حاليًا; Already agreed with them? / هل يوجد اتفاق مسبق مع الشركة؟
- Status labels: Verified / موثّقة (success), Not accepting now / لا تستقبل حاليًا (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Request placement | طلب تدريب | Open the placement request (`Student-Request`), or `Student-Blocked` when the student already has a committed training |

### 53. Company already applied to (`Student-CompanyApplied`)

Company profile after the student applied, without the apply button.

- **Approved**. Page. Menu item: Companies.
- Title: Company profile / ملف الشركة
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-CompanyApplied--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-CompanyApplied--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-CompanyApplied--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-CompanyApplied--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-CompanyApplied--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-CompanyApplied--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-CompanyApplied--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-CompanyApplied--phone-ar.html)
- Sections: Rimal Software / رمال للبرمجيات; What we train on / مجالات التدريب; What you will learn / ما سيتعلمه المتدرب; Your application / طلب التقديم
- Status labels: Verified / موثّقة (success), Accepting interns / تستقبل متدربين (information), Submitted / مُرسل (information)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| View my application | عرض طلب التقديم | Open My applications (`Student-Applications`) |

### 55. Company that accepted the student (`Student-CompanyAccepted`)

Company profile after the company accepted the student.

- **Approved**. Page. Menu item: Companies.
- Title: Company profile / ملف الشركة
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-CompanyAccepted--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-CompanyAccepted--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-CompanyAccepted--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-CompanyAccepted--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-CompanyAccepted--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-CompanyAccepted--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-CompanyAccepted--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-CompanyAccepted--phone-ar.html)
- Sections: Rimal Software / رمال للبرمجيات; What we train on / مجالات التدريب; What you will learn / ما سيتعلمه المتدرب; Your application / طلب التقديم
- Status labels: Verified / موثّقة (success), Accepting interns / تستقبل متدربين (information), Accepted / مقبول (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| See progress | عرض التقدم | Menu page "My training" |

## Page: Application form

### 46. Apply to a company (`Student-Apply`)

Application form: training place, CV, transcript, optional files, message.

- **Approved**. Page. Menu item: Companies.
- Title: Apply for training / التقديم على تدريب
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Apply--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Apply--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Apply--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Apply--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Apply--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Apply--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Apply--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Apply--phone-ar.html)
- Sections: The company will see / ما ستراه الشركة
- Status labels: Accepting interns / تستقبل متدربين (information)
- Alert (information): You apply once. If the company accepts you, your application goes straight to your university for approval. / يكفي التقديم مرة واحدة. عند قبول الشركة ينتقل الطلب مباشرة إلى الجامعة للموافقة.

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Training place | مكان التدريب | select | Yes | Hint: 2 places. Apply by 28 December. / مكانان متاحان. آخر موعد للتقديم 28 كانون الأول. |
| Message to the company | رسالة إلى الشركة | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Remove CV | إزالة السيرة الذاتية | Remove this file from the form |
| Remove Transcript | إزالة كشف العلامات | Remove this file from the form |
| Add | إضافة | Choose a file and attach it |
| Send application | إرسال طلب التقديم | Check the required documents. Missing or not valid: `Student-ApplyMissing`. Committed training exists: `Student-Blocked`. Otherwise send and open `Student-ApplySent` |
| Cancel | إلغاء | Open Company profile (`Student-Company`) |

### 47. Documents that need attention (`Student-ApplyMissing`)

The application form with a missing transcript and a file that is too large.

- **Approved**. Page. Menu item: Companies.
- Title: Apply for training / التقديم على تدريب
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-ApplyMissing--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-ApplyMissing--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-ApplyMissing--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-ApplyMissing--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-ApplyMissing--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-ApplyMissing--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-ApplyMissing--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-ApplyMissing--phone-ar.html)
- Sections: The company will see / ما ستراه الشركة
- Status labels: Accepting interns / تستقبل متدربين (information)
- Alert (information): You apply once. If the company accepts you, your application goes straight to your university for approval. / يكفي التقديم مرة واحدة. عند قبول الشركة ينتقل الطلب مباشرة إلى الجامعة للموافقة.

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Training place | مكان التدريب | select | Yes | Hint: 2 places. Apply by 28 December. / مكانان متاحان. آخر موعد للتقديم 28 كانون الأول. |
| Message to the company | رسالة إلى الشركة | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Remove CV | إزالة السيرة الذاتية | Remove this file from the form |
| Add | إضافة | Choose a file and attach it |
| Send application | إرسال طلب التقديم | Check the required documents. Missing or not valid: `Student-ApplyMissing`. Committed training exists: `Student-Blocked`. Otherwise send and open `Student-ApplySent` |
| Cancel | إلغاء | Open Company profile (`Student-Company`) |

### 48. Application sent (`Student-ApplySent`)

Confirmation that the application went to the company.

- **Approved**. Page. Menu item: Companies.
- Title: Apply for training / التقديم على تدريب
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-ApplySent--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-ApplySent--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-ApplySent--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-ApplySent--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-ApplySent--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-ApplySent--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-ApplySent--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-ApplySent--phone-ar.html)
- Sections: Your application was sent / تم إرسال طلب التقديم

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| See my applications | عرض طلبات التقديم | Open My applications (`Student-Applications`) |

## Page: My applications

### 50. My applications (`Student-Applications`)

List of applications with the status of each one.

- **Approved**. Page. Menu item: Companies.
- Title: Companies / الشركات
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Applications--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Applications--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Applications--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Applications--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Applications--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Applications--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Applications--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Applications--phone-ar.html)
- Table columns: Company, Training place, Sent, Status, (action)
- Status labels: Accepted / مقبول (success), Under review / قيد المراجعة (information), Submitted / مُرسل (information), Not selected this time / لم يقع الاختيار هذه المرة (neutral)

| Control | Arabic | Result |
|---|---|---|
| Companies | الشركات | Open Verified companies (`Student-Companies`) |
| My applications | طلبات التقديم | Open My applications (`Student-Applications`) |
| View | عرض | Open the application: `Student-Accepted` once the company accepted, otherwise its review state |
| View | عرض | Open Application under review with documents (`Student-ApplicationReview`) |
| View | عرض | Open the same kind of page for this row |
| View | عرض | Open Application not selected (`Student-NotAccepted`) |
| Rimal Software Web development, sent 5 December Accepted (phone only) | رمال للبرمجيات تطوير الويب، أُرسل 5 كانون الأول مقبول | Open the application: `Student-Accepted` once the company accepted, otherwise its review state |
| Wadi Data Databases, sent 8 December Under review (phone only) | وادي داتا قواعد البيانات، أُرسل 8 كانون الأول قيد المراجعة | Open Application under review with documents (`Student-ApplicationReview`) |
| Sadeem Studio Interface testing, sent 9 December Submitted (phone only) | سديم ستوديو اختبار الواجهات، أُرسل 9 كانون الأول مُرسل | Open the same kind of page for this row |
| Nakhla Apps Mobile applications, sent 1 December Not selected this time (phone only) | نخلة للتطبيقات تطبيقات الهواتف، أُرسل 1 كانون الأول لم يقع الاختيار هذه المرة | Open Application not selected (`Student-NotAccepted`) |

### 51. No applications yet (`Student-NoApplications`)

My applications before the first one is sent.

- **Approved**. Page state that appears by itself. Menu item: Companies.
- Title: Companies / الشركات
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-NoApplications--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-NoApplications--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-NoApplications--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-NoApplications--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-NoApplications--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-NoApplications--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-NoApplications--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-NoApplications--phone-ar.html)
- Sections: No applications yet / لا توجد طلبات تقديم بعد

| Control | Arabic | Result |
|---|---|---|
| Companies | الشركات | Open Verified companies (`Student-Companies`) |
| My applications | طلبات التقديم | Open My applications (`Student-Applications`) |
| Browse companies | تصفح الشركات | Menu page "Companies" |

## Page: One application

### 52. Application under review with documents (`Student-ApplicationReview`)

One application under review, with the documents sent.

- **Approved**. Page. Menu item: Companies.
- Title: My application / طلب التقديم
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-ApplicationReview--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-ApplicationReview--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-ApplicationReview--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-ApplicationReview--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-ApplicationReview--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-ApplicationReview--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-ApplicationReview--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-ApplicationReview--phone-ar.html)
- Sections: Documents you sent / الوثائق المُرسلة
- Status labels: Under review / قيد المراجعة (information)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| lina-cv.pdf CV, 180 KB | lina-cv.pdf السيرة الذاتية، 180 كيلوبايت | Open or download the file |
| transcript.pdf Transcript, 420 KB | transcript.pdf كشف العلامات، 420 كيلوبايت | Open or download the file |
| portfolio.pdf Portfolio, 2.1 MB | portfolio.pdf نماذج الأعمال، 2.1 ميغابايت | Open or download the file |

### 54. Application accepted (`Student-Accepted`)

Accepted application, with the company's message and the next steps.

- **Approved**. Page. Menu item: Companies.
- Title: My application / طلب التقديم
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Accepted--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Accepted--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Accepted--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Accepted--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Accepted--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Accepted--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Accepted--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Accepted--phone-ar.html)
- Sections: The company accepted you / قبلت الشركة طلبك
- Status labels: Done / مكتمل (success), Waiting / بالانتظار (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| See progress | عرض التقدم | Menu page "My training" |

### 56. Application not selected (`Student-NotAccepted`)

Kind answer from the company, with other open places.

- **Approved**. Page. Menu item: Companies.
- Title: My application / طلب التقديم
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-NotAccepted--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-NotAccepted--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-NotAccepted--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-NotAccepted--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-NotAccepted--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-NotAccepted--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-NotAccepted--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-NotAccepted--phone-ar.html)
- Sections: Thank you for applying / شكرًا على التقديم; Other places open now / أماكن أخرى متاحة الآن

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Rimal Software Software testing | رمال للبرمجيات اختبار البرمجيات | Open the company profile. The version depends on the student: `Student-Company` (can apply), `Student-CompanyApplied` (already applied) or `Student-CompanyAccepted` (accepted) |
| Wadi Data Cloud hosting | وادي داتا الاستضافة السحابية | Open the same kind of page for this row |
| Explore companies | استكشاف الشركات | Menu page "Companies" |

## Page: Placement request

### 57. Placement request (`Student-Request`)

Form with the agreed dates and a note to the company.

- **Approved**. Page. Menu item: Companies.
- Title: Request placement / طلب تدريب
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Request--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Request--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Request--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Request--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Request--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Request--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Request--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Request--phone-ar.html)
- Sections: What happens next / الخطوات التالية

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Agreed start date | تاريخ البدء المتفق عليه | text | Yes |  |
| Planned end date | تاريخ الانتهاء المخطط | text | Yes |  |
| Note for the company | ملاحظة للشركة | text area | No |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Send request | إرسال الطلب | Send the request and open `Student-RequestSent`, or `Student-Blocked` when the student already has a committed training |
| Cancel | إلغاء | Open Company profile (`Student-Company`) |

### 58. Request sent (`Student-RequestSent`)

Confirmation that the request went to the company.

- **Approved**. Page. Menu item: Companies.
- Title: Request placement / طلب تدريب
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-RequestSent--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-RequestSent--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-RequestSent--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-RequestSent--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-RequestSent--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-RequestSent--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-RequestSent--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-RequestSent--phone-ar.html)
- Sections: Your request was sent / تم إرسال الطلب

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| See progress | عرض التقدم | Menu page "My training" |

### 59. Already has a training (`Student-Blocked`)

Message that the student already has an approved or active training.

- **Approved**. Page. Menu item: Companies.
- Title: Request placement / طلب تدريب
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Blocked--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Blocked--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Blocked--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Blocked--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Blocked--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Blocked--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Blocked--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Blocked--phone-ar.html)
- Sections: You already have a training / يوجد تدريب قائم

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open my training | فتح تدريبي | Menu page "My training" |

## Page: Attendance

### 79. Attendance and hours (`Student-Attendance`)

Read-only days and hours: completed, remaining and required.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Attendance--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Attendance--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Attendance--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Attendance--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Attendance--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Attendance--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Attendance--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Attendance--phone-ar.html)
- Table columns: Day, Status, Hours, Note
- Status labels: Present / حضور (success), Excused / غياب بعذر (warning)

| Control | Arabic | Result |
|---|---|---|
| Corrected | مصحّح | Open Corrected day (`Student-Correction`) |

### 72. Before training starts (`Student-AttendanceLocked`)

Attendance page before the training starts.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-AttendanceLocked--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-AttendanceLocked--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-AttendanceLocked--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-AttendanceLocked--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-AttendanceLocked--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-AttendanceLocked--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-AttendanceLocked--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-AttendanceLocked--phone-ar.html)
- Sections: Attendance opens when training starts / يُفتح الحضور عند بدء التدريب

| Control | Arabic | Result |
|---|---|---|
| See progress | عرض التقدم | Menu page "My training" |

### 75. Attendance, first day (`Student-AttendanceNew`)

Attendance page before any day is recorded.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-AttendanceNew--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-AttendanceNew--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-AttendanceNew--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-AttendanceNew--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-AttendanceNew--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-AttendanceNew--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-AttendanceNew--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-AttendanceNew--phone-ar.html)
- Sections: No days recorded yet / لا توجد أيام مسجلة بعد

### 80. Corrected day (`Student-Correction`)

Old hours, new hours and the reason for one corrected day.

- **Approved**. Dialog (phone: sheet). Opens over `Student-Attendance`. Menu item: Attendance.
- Title: Thursday 14 January / الخميس 14 كانون الثاني
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Correction--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Correction--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Correction--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Correction--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Correction--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Correction--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Correction--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Correction--phone-ar.html)
- Sections: Correction / التصحيح

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Menu page "Attendance" |

## Page: Documents

### 87. Documents and deadlines (`Student-Documents`)

All documents with deadline and status.

- **Approved**. Page. Menu item: Documents.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Documents--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Documents--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Documents--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Documents--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Documents--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Documents--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Documents--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Documents--phone-ar.html)
- Table columns: Document, Due, Sent by, Status
- Status labels: Revision requested / مطلوب تعديل (warning), Overdue / متأخرة (error), Not submitted / لم تُرسل (neutral), Under review / قيد المراجعة (information), Approved / معتمدة (success)

| Control | Arabic | Result |
|---|---|---|
| All (7) | الكل (7) | Filter: all |
| To do (4) | المطلوبة (4) | Filter: revision requested, overdue and not submitted |
| Approved (2) | المعتمدة (2) | Filter: approved |
| Weekly report 2 | التقرير الأسبوعي 2 | Open Feedback and new version (`Student-Revise`) |
| Safety form | نموذج السلامة | Open the same kind of page for this row |
| Weekly report 3 | التقرير الأسبوعي 3 | Open the document in its present state: `Student-Submit`, `Student-ReviewFirst`, `Student-Revise`, `Student-ReviewSecond` or `Student-Approved` |
| Company letter | كتاب الشركة | Open the same kind of page for this row |
| Final report | التقرير النهائي | Open Send a document (`Student-Submit`) |
| Weekly report 1 | التقرير الأسبوعي 1 | Open the same kind of page for this row |
| Training plan | خطة التدريب | Open Approved document (`Student-Approved`) |
| All (phone only) | الكل | Filter: all |
| To do (phone only) | المطلوبة | Filter: revision requested, overdue and not submitted |
| Approved (phone only) | معتمدة | Filter: approved |
| Weekly report 2 Due 14 January Revision requested (phone only) | التقرير الأسبوعي 2 الموعد 14 كانون الثاني مطلوب تعديل | Open Feedback and new version (`Student-Revise`) |
| Safety form Due 17 January Overdue (phone only) | نموذج السلامة الموعد 17 كانون الثاني متأخرة | Open the same kind of page for this row |
| Weekly report 3 Due 21 January Not submitted (phone only) | التقرير الأسبوعي 3 الموعد 21 كانون الثاني لم تُرسل | Open the document in its present state: `Student-Submit`, `Student-ReviewFirst`, `Student-Revise`, `Student-ReviewSecond` or `Student-Approved` |
| Company letter Due 20 January Under review (phone only) | كتاب الشركة الموعد 20 كانون الثاني قيد المراجعة | Open the same kind of page for this row |
| Final report Due 4 February Not submitted (phone only) | التقرير النهائي الموعد 4 شباط لم تُرسل | Open Send a document (`Student-Submit`) |
| Weekly report 1 Due 7 January Approved (phone only) | التقرير الأسبوعي 1 الموعد 7 كانون الثاني معتمدة | Open the same kind of page for this row |
| Training plan Due 3 January Approved (phone only) | خطة التدريب الموعد 3 كانون الثاني معتمدة | Open Approved document (`Student-Approved`) |

### 76. Documents, first day (`Student-DocumentsNew`)

Document list with every deadline and nothing sent yet.

- **Approved**. Page. Menu item: Documents.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-DocumentsNew--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-DocumentsNew--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-DocumentsNew--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-DocumentsNew--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-DocumentsNew--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-DocumentsNew--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-DocumentsNew--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-DocumentsNew--phone-ar.html)
- Table columns: Document, Due, Sent by, Status
- Status labels: Not submitted / لم تُرسل (neutral)

| Control | Arabic | Result |
|---|---|---|
| Training plan | خطة التدريب | Open the same kind of page for this row |
| Weekly report 1 | التقرير الأسبوعي 1 | Open the same kind of page for this row |
| Weekly report 2 | التقرير الأسبوعي 2 | Open the same kind of page for this row |
| Safety form | نموذج السلامة | Open the same kind of page for this row |
| Company letter | كتاب الشركة | Open the same kind of page for this row |
| Weekly report 3 | التقرير الأسبوعي 3 | Open Send a document (`Student-Submit`) |
| Final report | التقرير النهائي | Open the same kind of page for this row |
| Training plan Due 5 January Not submitted (phone only) | خطة التدريب الموعد 5 كانون الثاني لم تُرسل | Open the same kind of page for this row |
| Weekly report 1 Due 7 January Not submitted (phone only) | التقرير الأسبوعي 1 الموعد 7 كانون الثاني لم تُرسل | Open the same kind of page for this row |
| Weekly report 2 Due 14 January Not submitted (phone only) | التقرير الأسبوعي 2 الموعد 14 كانون الثاني لم تُرسل | Open the same kind of page for this row |
| Safety form Due 17 January Not submitted (phone only) | نموذج السلامة الموعد 17 كانون الثاني لم تُرسل | Open the same kind of page for this row |
| Company letter Due 20 January Not submitted (phone only) | كتاب الشركة الموعد 20 كانون الثاني لم تُرسل | Open the same kind of page for this row |
| Weekly report 3 Due 21 January Not submitted (phone only) | التقرير الأسبوعي 3 الموعد 21 كانون الثاني لم تُرسل | Open Send a document (`Student-Submit`) |
| Final report Due 4 February Not submitted (phone only) | التقرير النهائي الموعد 4 شباط لم تُرسل | Open the same kind of page for this row |

## Page: One document

### 88. Send a document (`Student-Submit`)

Instructions, template and file choice for one document.

- **Approved**. Page. Menu item: Documents.
- Title: Weekly report 3 / التقرير الأسبوعي 3
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Submit--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Submit--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Submit--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Submit--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Submit--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Submit--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Submit--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Submit--phone-ar.html)
- Sections: Details / التفاصيل
- Status labels: Not submitted / لم تُرسل (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Choose file | اختيار ملف | Choose a file |
| Send for review | إرسال للمراجعة | A file is required. Send it and open the "waiting for review" state (`Student-ReviewFirst`, or `Student-FinishingSent` for the final report) |
| Download template | تنزيل النموذج | Open or download the file |

### 89. File did not upload (`Student-UploadFailed`)

Upload error with try again and choose another file.

- **Approved**. Page state that appears by itself. Menu item: Documents.
- Title: Weekly report 3 / التقرير الأسبوعي 3
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-UploadFailed--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-UploadFailed--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-UploadFailed--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-UploadFailed--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-UploadFailed--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-UploadFailed--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-UploadFailed--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-UploadFailed--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| weekly-report-3.pdf This file did not upload. | weekly-report-3.pdf لم يكتمل رفع الملف. | Open or download the file |
| Remove file | إزالة الملف | Remove the chosen file |
| Try again | إعادة المحاولة | Choose a file |
| Choose another file | اختيار ملف آخر | Choose a file |

### 90. Report sent, waiting for both supervisors (`Student-ReviewFirst`)

First version sent, both supervisors waiting to review.

- **Approved**. Page. Menu item: Documents.
- Title: Weekly report 3 / التقرير الأسبوعي 3
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-ReviewFirst--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-ReviewFirst--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-ReviewFirst--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-ReviewFirst--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-ReviewFirst--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-ReviewFirst--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-ReviewFirst--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-ReviewFirst--phone-ar.html)
- Sections: Current version / النسخة الحالية; Versions / النسخ
- Status labels: Under review / قيد المراجعة (information), Waiting / بالانتظار (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| weekly-report-3.pdf PDF, 310 KB | weekly-report-3.pdf 310 كيلوبايت، PDF | Open or download the file |

### 91. Feedback and new version (`Student-Revise`)

Supervisor feedback and the place to send a new version.

- **Approved**. Page. Menu item: Documents.
- Title: Weekly report 2 / التقرير الأسبوعي 2
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Revise--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Revise--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Revise--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Revise--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Revise--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Revise--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Revise--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Revise--phone-ar.html)
- Sections: Versions / النسخ
- Status labels: Revision requested / مطلوب تعديل (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Choose file | اختيار ملف | Choose a file |
| Send new version | إرسال النسخة الجديدة | A file is required. Send the new version and open its "waiting for review" state (`Student-ReviewSecond` or `Student-Review`) |

### 92. New version sent, waiting for both supervisors (`Student-ReviewSecond`)

Second version sent, both supervisors waiting to review.

- **Approved**. Page. Menu item: Documents.
- Title: Weekly report 3 / التقرير الأسبوعي 3
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-ReviewSecond--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-ReviewSecond--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-ReviewSecond--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-ReviewSecond--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-ReviewSecond--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-ReviewSecond--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-ReviewSecond--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-ReviewSecond--phone-ar.html)
- Sections: Current version / النسخة الحالية; Versions / النسخ
- Status labels: Resubmitted / أُعيد إرسالها (information), Waiting / بالانتظار (warning), Under review / قيد المراجعة (information), Replaced / مستبدلة (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| weekly-report-3-v2.pdf PDF, 310 KB | weekly-report-3-v2.pdf 310 كيلوبايت، PDF | Open or download the file |

### 93. Waiting for review (`Student-Review`)

Second version approved by one supervisor, the other still waiting.

- **Approved**. Page. Menu item: Documents.
- Title: Weekly report 2 / التقرير الأسبوعي 2
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Review--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Review--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Review--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Review--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Review--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Review--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Review--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Review--phone-ar.html)
- Sections: Current version / النسخة الحالية; Versions / النسخ
- Status labels: Resubmitted / أُعيد إرسالها (information), Approved / اعتمد (success), Waiting / بالانتظار (warning), Under review / قيد المراجعة (information), Replaced / مستبدلة (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| weekly-report-2-v2.pdf PDF, 310 KB | weekly-report-2-v2.pdf 310 كيلوبايت، PDF | Open or download the file |

### 94. Approved document (`Student-Approved`)

Document approved by both supervisors.

- **Approved**. Page. Menu item: Documents.
- Title: Training plan / خطة التدريب
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Approved--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Approved--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Approved--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Approved--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Approved--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Approved--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Approved--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Approved--phone-ar.html)
- Sections: Approved version / النسخة المعتمدة
- Status labels: Approved / اعتمد (success)
- Alert (success): Approved by both supervisors on 3 January. / اعتمدها المشرفان في 3 كانون الثاني.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| training-plan.pdf PDF, 180 KB | training-plan.pdf 180 كيلوبايت، PDF | Open or download the file |

## Page: Announcements

### 81. Announcements (`Student-Announcements`)

News from the university, supervisors and companies, with filters.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Announcements--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Announcements--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Announcements--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Announcements--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Announcements--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Announcements--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Announcements--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Announcements--phone-ar.html)
- Status labels: Accepting interns / تستقبل متدربين (information), New / جديد (information)

| Control | Arabic | Result |
|---|---|---|
| All | الكل | Filter: all |
| University | الجامعة | Filter: from the university |
| Supervisors | المشرفون | Filter: from supervisors |
| Companies | الشركات | Filter: from companies |
| We are looking for 3 trainees in software testing Accepting interns New For students who like finding mistakes and write clearly. Apply by 25 January. Rimal Software, 19 January | نبحث عن 3 متدربين في اختبار البرمجيات تستقبل متدربين جديد لمن يهتم باكتشاف الأخطاء ويجيد الكتابة الواضحة. آخر موعد للتقديم 25 كانون الثاني. رمال للبرمجيات، 19 كانون الثاني | Open A company looking for trainees (`Student-AnnouncementCompany`) |
| Safety workshop on 24 January New All students in training are invited to a safety workshop. It is in the main hall at 10:00. Sindyan University, 19 January | ورشة السلامة في 24 كانون الثاني جديد الدعوة عامة لكل الطلبة المتدربين لحضور ورشة السلامة في القاعة الرئيسية، الساعة 10:00. جامعة السنديان، 19 كانون الثاني | Open One announcement (`Student-Announcement`) |
| Site visits start next week New I will visit your companies between 24 and 28 January. I will message each of you with the day. Rania Masri, 18 January | بدء الزيارات الميدانية الأسبوع القادم جديد سأزور شركات التدريب بين 24 و28 كانون الثاني، وسأرسل لكل منكم موعد الزيارة. رانيا المصري، 18 كانون الثاني | Open the same kind of page for this row |
| Final report template is ready You can download it from the Documents page. The report is due on 4 February. Sindyan University, 14 January | نموذج التقرير النهائي جاهز يمكن تنزيله من صفحة الوثائق. موعد تسليم التقرير 4 شباط. جامعة السنديان، 14 كانون الثاني | Open the same kind of page for this row |

### 84. No announcements yet (`Student-AnnouncementsEmpty`)

Announcements page with nothing in it.

- **Approved**. Page state that appears by itself. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-AnnouncementsEmpty--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-AnnouncementsEmpty--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-AnnouncementsEmpty--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-AnnouncementsEmpty--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-AnnouncementsEmpty--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-AnnouncementsEmpty--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-AnnouncementsEmpty--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-AnnouncementsEmpty--phone-ar.html)
- Sections: No announcements yet / لا توجد إعلانات بعد

## Page: One announcement

### 82. One announcement (`Student-Announcement`)

Full text of one university announcement.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcement / الإعلان
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-Announcement--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-Announcement--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-Announcement--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-Announcement--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-Announcement--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-Announcement--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-Announcement--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-Announcement--phone-ar.html)
- Sections: Safety workshop on 24 January / ورشة السلامة في 24 كانون الثاني; Do you have a question? / هل لديك سؤال؟

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Send message | إرسال رسالة | Open the "New message" dialog |

### 83. A company looking for trainees (`Student-AnnouncementCompany`)

Company announcement looking for trainees, with majors and an apply button.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcement / الإعلان
- Pictures: [Web, English](../06-visual-references/screens/03-student/Student-AnnouncementCompany--web-en.png) · [Web, Arabic](../06-visual-references/screens/03-student/Student-AnnouncementCompany--web-ar.png) · [Phone, English](../06-visual-references/screens/03-student/Student-AnnouncementCompany--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/03-student/Student-AnnouncementCompany--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/03-student/Student-AnnouncementCompany--web-en.html) · [Web, Arabic](../06-visual-references/html/03-student/Student-AnnouncementCompany--web-ar.html) · [Phone, English](../06-visual-references/html/03-student/Student-AnnouncementCompany--phone-en.html) · [Phone, Arabic](../06-visual-references/html/03-student/Student-AnnouncementCompany--phone-ar.html)
- Sections: We are looking for 3 trainees in software testing / نبحث عن 3 متدربين في اختبار البرمجيات; Who we are looking for / من نبحث عنهم; Apply for this place / التقديم على هذا المكان
- Status labels: Accepting interns / تستقبل متدربين (information)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Apply now | التقديم الآن | Open the application form (`Student-Apply`), or `Student-Blocked` when the student already has a committed training |
| See company profile | عرض ملف الشركة | Open the company profile. The version depends on the student: `Student-Company` (can apply), `Student-CompanyApplied` (already applied) or `Student-CompanyAccepted` (accepted) |
