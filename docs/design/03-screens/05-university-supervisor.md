# University supervisor experience

**Who:** University supervisors, for their assigned students only.

**Goal:** Follow students and review documents.

14 pages, 43 screens. All approved.

A page is one thing to build. Its other screens are states, versions or dialogs of it.

## Layout

Signed-in frame. The review page shows the document at the start, and details and decision at the end.

## Rules

- Attendance is read only here. The company supervisor records it.
- Asking for changes needs feedback.
- Both supervisors must approve the same version when both are required.
- The supervisor may send documents too, such as the site visit report. The university coordinator reviews that one.
- Announcements go only to the supervisor's own students, or to those at one company.
- After a reassignment the former supervisor loses access at once.

## Pages

| Page | Screens |
|---|---|
| [Overview](#page-overview) | `Supervisor-Home`, `Supervisor-HomeQuiet`, `Supervisor-NoStudents` |
| [My students](#page-my-students) | `Supervisor-Students`, `Supervisor-History` |
| [Student](#page-student) | `Supervisor-Student`, `Supervisor-Suspended` |
| [Student, requirements](#page-student-requirements) | `Supervisor-Requirements` |
| [Attendance of all students](#page-attendance-of-all-students) | `Supervisor-Attendance`, `Supervisor-AttendancePrevious`, `Supervisor-AttendanceNext` |
| [Attendance of one student](#page-attendance-of-one-student) | `Supervisor-StudentAttendance`, `Supervisor-Correction` |
| [Documents](#page-documents) | `Supervisor-Queue`, `Supervisor-NothingToReview`, `Supervisor-ToSend`, `Supervisor-Done` |
| [Document review](#page-document-review) | `Supervisor-Review`, `Supervisor-ReviewFirst`, `Supervisor-ReviewPlan`, `Supervisor-AskChanges`, `Supervisor-AskEmpty`, `Supervisor-AskChangesFirst`, `Supervisor-AskEmptyFirst`, `Supervisor-AskChangesPlan`, `Supervisor-AskEmptyPlan`, `Supervisor-WaitingCompany`, `Supervisor-Final` |
| [Earlier versions](#page-earlier-versions) | `Supervisor-Versions` |
| [Send a document](#page-send-a-document) | `Supervisor-Send`, `Supervisor-Sent`, `Supervisor-SendAgain` |
| [Announcements](#page-announcements) | `Supervisor-Announcements`, `Supervisor-AnnouncementsEmpty`, `Supervisor-AnnouncementDrafts`, `Supervisor-AnnouncementsArchived` |
| [Announcement form](#page-announcement-form) | `Supervisor-NewAnnouncement`, `Supervisor-AnnouncementNoTitle`, `Supervisor-AnnouncementSent` |
| [One announcement](#page-one-announcement) | `Supervisor-Announcement`, `Supervisor-AnnouncementArchive`, `Supervisor-AnnouncementOld` |
| [Past training](#page-past-training) | `Supervisor-Past` |

Names, dates and numbers in the screens are sample data. Exact sizes: `../02-components/components.md` and the HTML files.

## Page: Overview

### 197. Overview (`Supervisor-Home`)

Overview: documents to review, late students, documents to send.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Rania / أهلًا رانيا
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Home--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Home--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Home--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Home--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Home--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Home--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Home--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Home--phone-ar.html)
- Sections: 4 documents to review / 4 وثائق بانتظار المراجعة; Falling behind / متأخرون عن الخطة; You need to send / وثائق مطلوب إرسالها

| Control | Arabic | Result |
|---|---|---|
| Start reviewing | بدء المراجعة | Open Documents to review (`Supervisor-Queue`) |
| Open | فتح | Open the same kind of page for this row |
| Open | فتح | Open Student and training overview (`Supervisor-Student`) |
| Open | فتح | Open Send a document (`Supervisor-Send`) |

### 198. Overview, nothing waiting (`Supervisor-HomeQuiet`)

The overview when nothing is waiting.

- **Approved**. Page state that appears by itself. Menu item: Overview.
- Title: Welcome, Rania / أهلًا رانيا
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-HomeQuiet--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-HomeQuiet--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-HomeQuiet--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-HomeQuiet--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-HomeQuiet--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-HomeQuiet--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-HomeQuiet--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-HomeQuiet--phone-ar.html)
- Sections: Everything is reviewed / تمت مراجعة كل الوثائق; Falling behind / متأخرون عن الخطة; You need to send / وثائق مطلوب إرسالها

| Control | Arabic | Result |
|---|---|---|
| See my students | عرض الطلبة | Open My students (`Supervisor-Students`) |
| Open | فتح | Open Send a document (`Supervisor-Send`) |

### 196. No students assigned yet (`Supervisor-NoStudents`)

Overview before any student is assigned.

- **Approved**. Page state that appears by itself. Menu item: Overview.
- Title: Welcome, Rania / أهلًا رانيا
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-NoStudents--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-NoStudents--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-NoStudents--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-NoStudents--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-NoStudents--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-NoStudents--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-NoStudents--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-NoStudents--phone-ar.html)
- Sections: No students yet / لا يوجد طلبة بعد

## Page: My students

### 199. My students (`Supervisor-Students`)

Current students with company, hours and status.

- **Approved**. Page. Menu item: My students.
- Title: My students / طلبتي
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Students--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Students--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Students--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Students--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Students--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Students--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Students--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Students--phone-ar.html)
- Table columns: Student, Company, Hours, Status, (action)
- Status labels: 1 to review / وثيقة للمراجعة (warning), Falling behind / متأخر (error), On track / ضمن الخطة (information), Everything approved / اكتمل كل شيء (success)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by student or company | بحث بالطالب أو الشركة | search | No | Placeholder: Search by student or company |
| Status | الحالة | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| Current | الحاليون | Open My students (`Supervisor-Students`) |
| History | السجل | Open Past trainings (`Supervisor-History`) |
| Open | فتح | Open Student and training overview (`Supervisor-Student`) |
| Open | فتح | Open the same kind of page for this row |

### 237. Past trainings (`Supervisor-History`)

Trainings this supervisor followed before.

- **Approved**. Page. Menu item: My students.
- Title: My students / طلبتي
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-History--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-History--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-History--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-History--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-History--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-History--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-History--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-History--phone-ar.html)
- Table columns: Student, Company, Term, Status, (action)
- Status labels: Completed / مكتمل (success), Cancelled / ملغى (error)

| Control | Arabic | Result |
|---|---|---|
| Current | الحاليون | Open My students (`Supervisor-Students`) |
| History | السجل | Open Past trainings (`Supervisor-History`) |
| Open | فتح | Open Past training, read-only (`Supervisor-Past`) |
| Open | فتح | Open the same kind of page for this row |

## Page: Student

### 200. Student and training overview (`Supervisor-Student`)

One student: hours, documents, dates, messages.

- **Approved**. Page. Menu item: My students.
- Title: Student / ملف الطالبة
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Student--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Student--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Student--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Student--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Student--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Student--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Student--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Student--phone-ar.html)
- Sections: Lina Haddad / لينا حداد; Documents / الوثائق; Details / التفاصيل
- Status labels: In progress / جارٍ (success), Approved / معتمدة (success), Your review / بانتظار مراجعتك (warning), Overdue / متأخرة (error), Not submitted / لم تُرسل (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Attendance | الحضور | Open Attendance of one student (`Supervisor-StudentAttendance`) |
| Requirements | المتطلبات | Open Requirements of a student, read-only (`Supervisor-Requirements`) |
| All documents | كل الوثائق | Open Documents to review (`Supervisor-Queue`) |
| Open training group | فتح مجموعة التدريب | Open the training group conversation |
| Message student | مراسلة الطالبة | Open the private conversation with this person |

### 202. Student with a suspended training (`Supervisor-Suspended`)

A student whose training is suspended.

- **Approved**. Page state that appears by itself. Menu item: My students.
- Title: Student / ملف الطالب
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Suspended--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Suspended--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Suspended--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Suspended--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Suspended--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Suspended--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Suspended--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Suspended--phone-ar.html)
- Sections: Nadim Faraj / نديم فرج; Documents / الوثائق; Details / التفاصيل
- Status labels: Suspended / موقوف (error), Approved / معتمدة (success), Under review / قيد المراجعة (information), Overdue / متأخرة (error)
- Alert (error): Suspended on 13 January by the university. No attendance can be added until it resumes. / أوقفته الجامعة في 13 كانون الثاني. لا يمكن تسجيل الحضور حتى الاستئناف.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Attendance | الحضور | Open Attendance of one student (`Supervisor-StudentAttendance`) |
| Requirements | المتطلبات | Open Requirements of a student, read-only (`Supervisor-Requirements`) |
| All documents | كل الوثائق | Open Documents to review (`Supervisor-Queue`) |
| Open training group | فتح مجموعة التدريب | Open the training group conversation |
| Message student | مراسلة الطالب | Open the private conversation with this person |

## Page: Student, requirements

### 201. Requirements of a student, read-only (`Supervisor-Requirements`)

Hours, daily limit and documents of the student, read-only.

- **Approved**. Page. Menu item: My students.
- Title: Requirements / المتطلبات
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Requirements--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Requirements--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Requirements--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Requirements--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Requirements--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Requirements--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Requirements--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Requirements--phone-ar.html)
- Table columns: Document, When, Sent by, Reviewed by, Template

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Download | تنزيل | Open or download the file |

## Page: Attendance of all students

### 203. Attendance of all my students (`Supervisor-Attendance`)

Week of all students, read-only.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Attendance--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Attendance--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Attendance--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Attendance--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Attendance--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Attendance--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Attendance--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Attendance--phone-ar.html)
- Table columns: Student, Sun 10, Mon 11, Tue 12, Wed 13, Thu 14, Total, (action)

| Control | Arabic | Result |
|---|---|---|
| Previous week | الأسبوع السابق | Open Attendance, previous week (`Supervisor-AttendancePrevious`) |
| Next week | الأسبوع التالي | Open Attendance, next week (`Supervisor-AttendanceNext`) |
| Open | فتح | Open Attendance of one student (`Supervisor-StudentAttendance`) |
| Open | فتح | Open the same kind of page for this row |
| Lina Haddad Rimal Software 30.5 hours 10 8 11 Exc. 12 8 13 8 14 6.5 (phone only) | لينا حداد رمال للبرمجيات 30.5 ساعة 10 8 11 بعذر 12 8 13 8 14 6.5 | Open Attendance of one student (`Supervisor-StudentAttendance`) |
| Faris Aqel Qamar Analytics 40 hours 10 8 11 8 12 8 13 8 14 8 (phone only) | فارس عقل قمر للتحليلات 40 ساعة 10 8 11 8 12 8 13 8 14 8 | Open the same kind of page for this row |
| Zaid Amer Jisr Networks 4 hours 10 4 11 – 12 – 13 – 14 – (phone only) | زيد عامر جسر للشبكات 4 ساعة 10 4 11 – 12 – 13 – 14 – | Open the same kind of page for this row |
| Mira Salem Nakhla Apps 32 hours 10 8 11 8 12 Abs. 13 8 14 8 (phone only) | ميرا سالم نخلة للتطبيقات 32 ساعة 10 8 11 8 12 غياب 13 8 14 8 | Open the same kind of page for this row |

### 204. Attendance, previous week (`Supervisor-AttendancePrevious`)

The week before, read-only.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AttendancePrevious--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AttendancePrevious--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AttendancePrevious--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AttendancePrevious--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AttendancePrevious--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AttendancePrevious--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AttendancePrevious--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AttendancePrevious--phone-ar.html)
- Table columns: Student, Sun 3, Mon 4, Tue 5, Wed 6, Thu 7, Total, (action)

| Control | Arabic | Result |
|---|---|---|
| Previous week | الأسبوع السابق | Move to the earlier period |
| Next week | الأسبوع التالي | Open Attendance of all my students (`Supervisor-Attendance`) |
| Open | فتح | Open Attendance of one student (`Supervisor-StudentAttendance`) |
| Open | فتح | Open the same kind of page for this row |
| Lina Haddad Rimal Software 40 hours 3 8 4 8 5 8 6 8 7 8 (phone only) | لينا حداد رمال للبرمجيات 40 ساعة 3 8 4 8 5 8 6 8 7 8 | Open Attendance of one student (`Supervisor-StudentAttendance`) |
| Faris Aqel Qamar Analytics 16 hours 3 8 4 Exc. 5 8 6 – 7 – (phone only) | فارس عقل قمر للتحليلات 16 ساعة 3 8 4 بعذر 5 8 6 – 7 – | Open the same kind of page for this row |
| Zaid Amer Jisr Networks 24 hours 3 8 4 8 5 8 6 Abs. 7 Exc. (phone only) | زيد عامر جسر للشبكات 24 ساعة 3 8 4 8 5 8 6 غياب 7 بعذر | Open the same kind of page for this row |
| Mira Salem Nakhla Apps 35 hours 3 8 4 8 5 8 6 8 7 3 (phone only) | ميرا سالم نخلة للتطبيقات 35 ساعة 3 8 4 8 5 8 6 8 7 3 | Open the same kind of page for this row |

### 205. Attendance, next week (`Supervisor-AttendanceNext`)

The week after, read-only.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AttendanceNext--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AttendanceNext--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AttendanceNext--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AttendanceNext--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AttendanceNext--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AttendanceNext--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AttendanceNext--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AttendanceNext--phone-ar.html)
- Table columns: Student, Sun 17, Mon 18, Tue 19, Wed 20, Thu 21, Total, (action)

| Control | Arabic | Result |
|---|---|---|
| Previous week | الأسبوع السابق | Open Attendance of all my students (`Supervisor-Attendance`) |
| Next week | الأسبوع التالي | Not available: this date has not arrived |
| Open | فتح | Open Attendance of one student (`Supervisor-StudentAttendance`) |
| Open | فتح | Open the same kind of page for this row |
| Lina Haddad Rimal Software 16 hours 17 8 18 8 19 – 20 – 21 – (phone only) | لينا حداد رمال للبرمجيات 16 ساعة 17 8 18 8 19 – 20 – 21 – | Open Attendance of one student (`Supervisor-StudentAttendance`) |
| Faris Aqel Qamar Analytics 16 hours 17 8 18 8 19 – 20 – 21 – (phone only) | فارس عقل قمر للتحليلات 16 ساعة 17 8 18 8 19 – 20 – 21 – | Open the same kind of page for this row |
| Zaid Amer Jisr Networks 0 hours 17 – 18 – 19 – 20 – 21 – (phone only) | زيد عامر جسر للشبكات 0 ساعة 17 – 18 – 19 – 20 – 21 – | Open the same kind of page for this row |
| Mira Salem Nakhla Apps 16 hours 17 8 18 8 19 – 20 – 21 – (phone only) | ميرا سالم نخلة للتطبيقات 16 ساعة 17 8 18 8 19 – 20 – 21 – | Open the same kind of page for this row |

## Page: Attendance of one student

### 206. Attendance of one student (`Supervisor-StudentAttendance`)

Recorded days of one student, read-only.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-StudentAttendance--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-StudentAttendance--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-StudentAttendance--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-StudentAttendance--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-StudentAttendance--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-StudentAttendance--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-StudentAttendance--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-StudentAttendance--phone-ar.html)
- Table columns: Day, Status, Hours, Note
- Status labels: Present / حضور (success), Excused / غياب بعذر (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Corrected | مصحّح | Open Corrected day (`Supervisor-Correction`) |

### 207. Corrected day (`Supervisor-Correction`)

Old hours, new hours, who changed them and why.

- **Approved**. Dialog (phone: sheet). Opens over `Supervisor-StudentAttendance`. Menu item: Attendance.
- Title: Thursday 14 January / الخميس 14 كانون الثاني
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Correction--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Correction--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Correction--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Correction--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Correction--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Correction--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Correction--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Correction--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Attendance of one student (`Supervisor-StudentAttendance`) |

## Page: Documents

### 208. Documents to review (`Supervisor-Queue`)

Documents waiting for review, oldest first.

- **Approved**. Page. Menu item: Documents.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Queue--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Queue--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Queue--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Queue--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Queue--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Queue--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Queue--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Queue--phone-ar.html)
- Table columns: Document, Student, Sent, Company supervisor, (action)
- Status labels: Not yet / لاحقًا (neutral), Approved / وافق (success)

| Control | Arabic | Result |
|---|---|---|
| To review (4) | للمراجعة (4) | Open Documents to review (`Supervisor-Queue`) |
| To send (1) | للإرسال (1) | Open Documents to send (`Supervisor-ToSend`) |
| Done | تمت | Open Reviewed documents (`Supervisor-Done`) |
| Review | مراجعة | Open the same kind of page for this row |
| Review | مراجعة | Open Review before the company supervisor (`Supervisor-ReviewPlan`) |
| Review | مراجعة | Open the document: `Supervisor-ReviewFirst` for version 1, `Supervisor-Review` for a later version |

### 209. Nothing to review (`Supervisor-NothingToReview`)

Review list with nothing in it.

- **Approved**. Page state that appears by itself. Menu item: Documents.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-NothingToReview--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-NothingToReview--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-NothingToReview--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-NothingToReview--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-NothingToReview--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-NothingToReview--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-NothingToReview--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-NothingToReview--phone-ar.html)
- Sections: Nothing to review / لا توجد وثائق للمراجعة

| Control | Arabic | Result |
|---|---|---|
| To review | للمراجعة | Open Documents to review (`Supervisor-Queue`) |
| To send (1) | للإرسال (1) | Open Documents to send (`Supervisor-ToSend`) |
| Done | تمت | Open Reviewed documents (`Supervisor-Done`) |

### 223. Documents to send (`Supervisor-ToSend`)

Documents the university supervisor must send.

- **Approved**. Page. Menu item: Documents.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-ToSend--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-ToSend--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-ToSend--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-ToSend--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-ToSend--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-ToSend--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-ToSend--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-ToSend--phone-ar.html)
- Table columns: Document, About, Due, Status, (action)
- Status labels: Not sent / لم تُرسل (neutral), Under review / قيد المراجعة (information), Approved / معتمدة (success)

| Control | Arabic | Result |
|---|---|---|
| To review (4) | للمراجعة (4) | Open Documents to review (`Supervisor-Queue`) |
| To send (1) | للإرسال (1) | Open Documents to send (`Supervisor-ToSend`) |
| Done | تمت | Open Reviewed documents (`Supervisor-Done`) |
| Send | إرسال | Open Send a document (`Supervisor-Send`) |
| Open | فتح | Open the same kind of page for this row |

### 222. Reviewed documents (`Supervisor-Done`)

Documents already reviewed, with each decision.

- **Approved**. Page. Menu item: Documents.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Done--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Done--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Done--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Done--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Done--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Done--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Done--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Done--phone-ar.html)
- Table columns: Document, Student, Your decision on, Decision, (action)
- Status labels: Changes asked / طُلب تعديل (warning), Approved / معتمدة (success)

| Control | Arabic | Result |
|---|---|---|
| To review (4) | للمراجعة (4) | Open Documents to review (`Supervisor-Queue`) |
| To send (1) | للإرسال (1) | Open Documents to send (`Supervisor-ToSend`) |
| Done | تمت | Open Reviewed documents (`Supervisor-Done`) |
| Open | فتح | Open Approved by both supervisors (`Supervisor-Final`) |

## Page: Document review

### 216. Review a document (`Supervisor-Review`)

Review of a second version, with the earlier feedback shown.

- **Approved**. Page. Menu item: Documents.
- Title: Review document / مراجعة وثيقة
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Review--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Review--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Review--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Review--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Review--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Review--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Review--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Review--phone-ar.html)
- Sections: Weekly report 2 / التقرير الأسبوعي 2; Your decision / القرار
- Status labels: Your review / بانتظار مراجعتك (warning), Approved / وافق (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |
| Download | تنزيل | Open or download the file |
| Approve | الموافقة | Open Approved by both supervisors (`Supervisor-Final`) |
| Ask for changes | طلب تعديل | Open Ask for changes (`Supervisor-AskChanges`) |
| Earlier versions | النسخ السابقة | Open Earlier versions (`Supervisor-Versions`) |

### 210. Review a first version (`Supervisor-ReviewFirst`)

Review of a first version, before any feedback.

- **Approved**. Page. Menu item: Documents.
- Title: Review document / مراجعة وثيقة
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-ReviewFirst--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-ReviewFirst--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-ReviewFirst--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-ReviewFirst--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-ReviewFirst--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-ReviewFirst--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-ReviewFirst--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-ReviewFirst--phone-ar.html)
- Sections: Weekly report 2 / التقرير الأسبوعي 2; Your decision / القرار
- Status labels: Your review / بانتظار مراجعتك (warning), Approved / وافق (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |
| Download | تنزيل | Open or download the file |
| Approve | الموافقة | Open Approved by both supervisors (`Supervisor-Final`) |
| Ask for changes | طلب تعديل | Open Ask for changes to a first version (`Supervisor-AskChangesFirst`) |

### 213. Review before the company supervisor (`Supervisor-ReviewPlan`)

Review of a training plan that the company supervisor has not answered yet.

- **Approved**. Page. Menu item: Documents.
- Title: Review document / مراجعة وثيقة
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-ReviewPlan--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-ReviewPlan--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-ReviewPlan--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-ReviewPlan--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-ReviewPlan--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-ReviewPlan--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-ReviewPlan--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-ReviewPlan--phone-ar.html)
- Sections: Training plan / خطة التدريب; Your decision / القرار
- Status labels: Your review / بانتظار مراجعتك (warning), Not yet / لاحقًا (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |
| Download | تنزيل | Open or download the file |
| Approve | الموافقة | Open Waiting for the other supervisor (`Supervisor-WaitingCompany`) |
| Ask for changes | طلب تعديل | Open Training plan, ask for changes (`Supervisor-AskChangesPlan`) |

### 217. Ask for changes (`Supervisor-AskChanges`)

Feedback on a second version.

- **Approved**. Dialog (phone: sheet). Opens over `Supervisor-Review`. Menu item: Documents.
- Title: Ask for changes / طلب تعديل
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AskChanges--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AskChanges--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AskChanges--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AskChanges--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AskChanges--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AskChanges--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AskChanges--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AskChanges--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should change? | ما المطلوب تعديله؟ | text area | Yes | Hint: Required. The student and the company supervisor will see it. / مطلوب، وسيظهر للطالبة ولمشرف الشركة. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open the document: `Supervisor-ReviewFirst` for version 1, `Supervisor-Review` for a later version |
| Send feedback | إرسال الملاحظات | Text is required. If empty: Feedback is required (`Supervisor-AskEmpty`). Otherwise: Send the feedback and return to `Supervisor-Queue`, with the message "Sent" |
| Cancel | إلغاء | Open the document: `Supervisor-ReviewFirst` for version 1, `Supervisor-Review` for a later version |

### 218. Feedback is required (`Supervisor-AskEmpty`)

Feedback on a second version, with an error because it is empty.

- **Approved**. Dialog (phone: sheet). Opens over `Supervisor-Review`. Menu item: Documents.
- Title: Ask for changes / طلب تعديل
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AskEmpty--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AskEmpty--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AskEmpty--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AskEmpty--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AskEmpty--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AskEmpty--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AskEmpty--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AskEmpty--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should change? | ما المطلوب تعديله؟ | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open the document: `Supervisor-ReviewFirst` for version 1, `Supervisor-Review` for a later version |
| Send feedback | إرسال الملاحظات | Text is required. If empty: Feedback is required (`Supervisor-AskEmpty`). Otherwise: Send the feedback and return to `Supervisor-Queue`, with the message "Sent" |
| Cancel | إلغاء | Open the document: `Supervisor-ReviewFirst` for version 1, `Supervisor-Review` for a later version |

### 211. Ask for changes to a first version (`Supervisor-AskChangesFirst`)

Feedback on a first version.

- **Approved**. Dialog (phone: sheet). Opens over `Supervisor-ReviewFirst`. Menu item: Documents.
- Title: Ask for changes / طلب تعديل
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AskChangesFirst--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AskChangesFirst--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AskChangesFirst--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AskChangesFirst--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AskChangesFirst--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AskChangesFirst--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AskChangesFirst--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AskChangesFirst--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should change? | ما المطلوب تعديله؟ | text area | Yes | Hint: Required. The student and the company supervisor will see it. / مطلوب، وسيظهر للطالبة ولمشرف الشركة. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open the document: `Supervisor-ReviewFirst` for version 1, `Supervisor-Review` for a later version |
| Send feedback | إرسال الملاحظات | Text is required. If empty: Feedback is required, first version (`Supervisor-AskEmptyFirst`). Otherwise: Send the feedback and return to `Supervisor-Queue`, with the message "Sent" |
| Cancel | إلغاء | Open the document: `Supervisor-ReviewFirst` for version 1, `Supervisor-Review` for a later version |

### 212. Feedback is required, first version (`Supervisor-AskEmptyFirst`)

Feedback on a first version, with an error because it is empty.

- **Approved**. Dialog (phone: sheet). Opens over `Supervisor-ReviewFirst`. Menu item: Documents.
- Title: Ask for changes / طلب تعديل
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AskEmptyFirst--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AskEmptyFirst--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AskEmptyFirst--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AskEmptyFirst--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AskEmptyFirst--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AskEmptyFirst--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AskEmptyFirst--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AskEmptyFirst--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should change? | ما المطلوب تعديله؟ | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open the document: `Supervisor-ReviewFirst` for version 1, `Supervisor-Review` for a later version |
| Send feedback | إرسال الملاحظات | Text is required. If empty: Feedback is required, first version (`Supervisor-AskEmptyFirst`). Otherwise: Send the feedback and return to `Supervisor-Queue`, with the message "Sent" |
| Cancel | إلغاء | Open the document: `Supervisor-ReviewFirst` for version 1, `Supervisor-Review` for a later version |

### 214. Training plan, ask for changes (`Supervisor-AskChangesPlan`)

Feedback on the training plan.

- **Approved**. Dialog (phone: sheet). Opens over `Supervisor-ReviewPlan`. Menu item: Documents.
- Title: Ask for changes / طلب تعديل
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AskChangesPlan--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AskChangesPlan--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AskChangesPlan--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AskChangesPlan--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AskChangesPlan--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AskChangesPlan--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AskChangesPlan--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AskChangesPlan--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should change? | ما المطلوب تعديله؟ | text area | Yes | Hint: Required. The student and the company supervisor will see it. / مطلوب، وسيظهر للطالب ولمشرف الشركة. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Review before the company supervisor (`Supervisor-ReviewPlan`) |
| Send feedback | إرسال الملاحظات | Text is required. If empty: Training plan, feedback is required (`Supervisor-AskEmptyPlan`). Otherwise: Open Documents to review (`Supervisor-Queue`), with the message "Sent" |
| Cancel | إلغاء | Open Review before the company supervisor (`Supervisor-ReviewPlan`) |

### 215. Training plan, feedback is required (`Supervisor-AskEmptyPlan`)

Feedback on the training plan, with an error because it is empty.

- **Approved**. Dialog (phone: sheet). Opens over `Supervisor-ReviewPlan`. Menu item: Documents.
- Title: Ask for changes / طلب تعديل
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AskEmptyPlan--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AskEmptyPlan--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AskEmptyPlan--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AskEmptyPlan--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AskEmptyPlan--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AskEmptyPlan--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AskEmptyPlan--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AskEmptyPlan--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should change? | ما المطلوب تعديله؟ | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Review before the company supervisor (`Supervisor-ReviewPlan`) |
| Send feedback | إرسال الملاحظات | Text is required. If empty: Training plan, feedback is required (`Supervisor-AskEmptyPlan`). Otherwise: Open Documents to review (`Supervisor-Queue`), with the message "Sent" |
| Cancel | إلغاء | Open Review before the company supervisor (`Supervisor-ReviewPlan`) |

### 219. Waiting for the other supervisor (`Supervisor-WaitingCompany`)

Approved here, waiting for the company supervisor.

- **Approved**. Page. Menu item: Documents.
- Title: Review document / مراجعة وثيقة
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-WaitingCompany--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-WaitingCompany--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-WaitingCompany--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-WaitingCompany--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-WaitingCompany--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-WaitingCompany--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-WaitingCompany--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-WaitingCompany--phone-ar.html)
- Sections: Training plan / خطة التدريب; You approved this document / تمت موافقتك على الوثيقة
- Status labels: Waiting for the company / بانتظار الشركة (information), Approved / وافقت (success), Waiting / بالانتظار (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |
| Download | تنزيل | Open or download the file |
| Next document | الوثيقة التالية | Open Documents to review (`Supervisor-Queue`) |

### 220. Approved by both supervisors (`Supervisor-Final`)

Document approved by both supervisors and locked.

- **Approved**. Page. Menu item: Documents.
- Title: Review document / مراجعة وثيقة
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Final--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Final--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Final--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Final--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Final--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Final--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Final--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Final--phone-ar.html)
- Sections: Weekly report 2 / التقرير الأسبوعي 2; Approved by both supervisors / اعتمدها المشرفان
- Status labels: Approved / معتمدة (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |
| Download | تنزيل | Open or download the file |

## Page: Earlier versions

### 221. Earlier versions (`Supervisor-Versions`)

Earlier versions and the feedback given.

- **Approved**. Page. Menu item: Documents.
- Title: Versions / النسخ
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Versions--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Versions--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Versions--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Versions--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Versions--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Versions--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Versions--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Versions--phone-ar.html)
- Status labels: Your review / بانتظار مراجعتك (warning), Replaced / مستبدلة (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

## Page: Send a document

### 224. Send a document (`Supervisor-Send`)

Upload form for the site visit report.

- **Approved**. Page. Menu item: Documents.
- Title: Site visit report / تقرير الزيارة الميدانية
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Send--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Send--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Send--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Send--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Send--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Send--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Send--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Send--phone-ar.html)
- Sections: Details / التفاصيل

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Choose file | اختيار ملف | Choose a file |
| Send document | إرسال الوثيقة | Open Document sent (`Supervisor-Sent`) |
| Download template | تنزيل النموذج | Open or download the file |

### 225. Document sent (`Supervisor-Sent`)

Confirmation that the report was sent.

- **Approved**. Page. Menu item: Documents.
- Title: Site visit report / تقرير الزيارة الميدانية
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Sent--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Sent--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Sent--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Sent--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Sent--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Sent--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Sent--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Sent--phone-ar.html)
- Sections: Your document was sent / تم إرسال الوثيقة

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Back to documents | العودة إلى الوثائق | Open Documents to send (`Supervisor-ToSend`) |

### 226. Site visit report, changes asked (`Supervisor-SendAgain`)

The report after the coordinator asked for changes, with the feedback and a new upload.

- **Approved**. Page state that appears by itself. Menu item: Documents.
- Title: Site visit report / تقرير الزيارة الميدانية
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-SendAgain--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-SendAgain--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-SendAgain--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-SendAgain--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-SendAgain--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-SendAgain--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-SendAgain--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-SendAgain--phone-ar.html)
- Sections: Details / التفاصيل

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Choose file | اختيار ملف | Choose a file |
| Send new version | إرسال النسخة الجديدة | Open Document sent (`Supervisor-Sent`) |

## Page: Announcements

### 227. Announcements (`Supervisor-Announcements`)

Announcements sent to own students, with how many read them.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Announcements--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Announcements--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Announcements--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Announcements--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Announcements--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Announcements--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Announcements--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Announcements--phone-ar.html)
- Table columns: Title, Sent to, Date, Read by, (action)

| Control | Arabic | Result |
|---|---|---|
| Published | المنشورة | Open Announcements (`Supervisor-Announcements`) |
| Drafts (1) | المسودات (1) | Open Announcement drafts (`Supervisor-AnnouncementDrafts`) |
| Archived | المؤرشفة | Open Archived announcements (`Supervisor-AnnouncementsArchived`) |
| New announcement | إعلان جديد | Open New announcement (`Supervisor-NewAnnouncement`) |
| Open | فتح | Open One announcement and who read it (`Supervisor-Announcement`) |
| Open | فتح | Open the same kind of page for this row |

### 228. No announcements yet (`Supervisor-AnnouncementsEmpty`)

Announcements page before the first one.

- **Approved**. Page state that appears by itself. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementsEmpty--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementsEmpty--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementsEmpty--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementsEmpty--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementsEmpty--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementsEmpty--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementsEmpty--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementsEmpty--phone-ar.html)
- Sections: No announcements yet / لا توجد إعلانات بعد

| Control | Arabic | Result |
|---|---|---|
| New announcement | إعلان جديد | Open New announcement (`Supervisor-NewAnnouncement`) |

### 234. Announcement drafts (`Supervisor-AnnouncementDrafts`)

Announcements saved but not published.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementDrafts--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementDrafts--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementDrafts--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementDrafts--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementDrafts--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementDrafts--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementDrafts--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementDrafts--phone-ar.html)
- Table columns: Title, Sent to, Saved on, Status, (action)
- Status labels: Draft / مسودة (warning)

| Control | Arabic | Result |
|---|---|---|
| Published | المنشورة | Open Announcements (`Supervisor-Announcements`) |
| Drafts (1) | المسودات (1) | Open Announcement drafts (`Supervisor-AnnouncementDrafts`) |
| Archived | المؤرشفة | Open Archived announcements (`Supervisor-AnnouncementsArchived`) |
| New announcement | إعلان جديد | Open New announcement (`Supervisor-NewAnnouncement`) |
| Edit | تعديل | Open New announcement (`Supervisor-NewAnnouncement`) |

### 235. Archived announcements (`Supervisor-AnnouncementsArchived`)

Announcements that students no longer see.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementsArchived--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementsArchived--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementsArchived--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementsArchived--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementsArchived--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementsArchived--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementsArchived--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementsArchived--phone-ar.html)
- Table columns: Title, Sent to, Date, Read by, (action)

| Control | Arabic | Result |
|---|---|---|
| Published | المنشورة | Open Announcements (`Supervisor-Announcements`) |
| Drafts (1) | المسودات (1) | Open Announcement drafts (`Supervisor-AnnouncementDrafts`) |
| Archived | المؤرشفة | Open Archived announcements (`Supervisor-AnnouncementsArchived`) |
| New announcement | إعلان جديد | Open New announcement (`Supervisor-NewAnnouncement`) |
| Open | فتح | Open One archived announcement, read-only (`Supervisor-AnnouncementOld`) |

## Page: Announcement form

### 229. New announcement (`Supervisor-NewAnnouncement`)

Form for all students or those at one company.

- **Approved**. Page. Menu item: Announcements.
- Title: New announcement / إعلان جديد
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-NewAnnouncement--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-NewAnnouncement--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-NewAnnouncement--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-NewAnnouncement--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-NewAnnouncement--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-NewAnnouncement--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-NewAnnouncement--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-NewAnnouncement--phone-ar.html)
- Sections: What happens next / بعد النشر

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Send to | المستلمون | select | Yes | Hint: You can also choose the students at one company. / يمكن أيضًا اختيار طلبة شركة واحدة. |
| Title | العنوان | text | Yes |  |
| Message | نص الإعلان | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Publish | نشر الإعلان | A title is required (if empty, show the "title is missing" state). Publish and open the "announcement published" page |
| Save as draft | حفظ كمسودة | Open Announcement drafts (`Supervisor-AnnouncementDrafts`), with the message "Saved" |

### 230. Title is missing (`Supervisor-AnnouncementNoTitle`)

The form with an error because the title is empty.

- **Approved**. Page. Menu item: Announcements.
- Title: New announcement / إعلان جديد
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementNoTitle--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementNoTitle--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementNoTitle--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementNoTitle--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementNoTitle--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementNoTitle--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementNoTitle--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementNoTitle--phone-ar.html)
- Sections: What happens next / بعد النشر

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Send to | المستلمون | select | Yes | Hint: You can also choose the students at one company. / يمكن أيضًا اختيار طلبة شركة واحدة. |
| Title | العنوان | text | Yes | Error: Write a title. / يرجى كتابة العنوان. |
| Message | نص الإعلان | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Publish | نشر الإعلان | A title is required (if empty, show the "title is missing" state). Publish and open the "announcement published" page |
| Save as draft | حفظ كمسودة | Open Announcement drafts (`Supervisor-AnnouncementDrafts`), with the message "Saved" |

### 231. Announcement published (`Supervisor-AnnouncementSent`)

Confirmation that the announcement is published.

- **Approved**. Page. Menu item: Announcements.
- Title: New announcement / إعلان جديد
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementSent--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementSent--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementSent--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementSent--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementSent--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementSent--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementSent--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementSent--phone-ar.html)
- Sections: Your announcement is published / تم نشر الإعلان

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| See announcement | عرض الإعلان | Open One announcement and who read it (`Supervisor-Announcement`) |

## Page: One announcement

### 232. One announcement and who read it (`Supervisor-Announcement`)

One announcement and who has not read it.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcement / الإعلان
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Announcement--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Announcement--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Announcement--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Announcement--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Announcement--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Announcement--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Announcement--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Announcement--phone-ar.html)
- Sections: Site visits start next week / بدء الزيارات الميدانية الأسبوع القادم; Read by 5 of 8 / قرأه 5 من 8
- Status labels: Published / منشور (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Edit | تعديل | Open New announcement (`Supervisor-NewAnnouncement`) |
| Archive | أرشفة | Open Archive an announcement (`Supervisor-AnnouncementArchive`) |

### 233. Archive an announcement (`Supervisor-AnnouncementArchive`)

Confirmation before archiving an announcement.

- **Approved**. Dialog (phone: sheet). Opens over `Supervisor-Announcement`. Menu item: Announcements.
- Title: Archive this announcement? / أرشفة هذا الإعلان؟
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementArchive--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementArchive--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementArchive--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementArchive--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementArchive--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementArchive--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementArchive--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementArchive--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open One announcement and who read it (`Supervisor-Announcement`) |
| Archive | أرشفة | Open Archived announcements (`Supervisor-AnnouncementsArchived`), with the message "Archived" |
| Cancel | إلغاء | Open One announcement and who read it (`Supervisor-Announcement`) |

### 236. One archived announcement, read-only (`Supervisor-AnnouncementOld`)

Full text and results of one archived announcement.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcement / الإعلان
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementOld--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementOld--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementOld--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-AnnouncementOld--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementOld--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementOld--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementOld--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-AnnouncementOld--phone-ar.html)
- Sections: Nice to meet you / أهلًا بكم; Read by 8 of 8 / قرأه 8 من 8
- Status labels: Archived / مؤرشف (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

## Page: Past training

### 238. Past training, read-only (`Supervisor-Past`)

One past training, read-only.

- **Approved**. Page. Menu item: My students.
- Title: Past training / تدريب سابق
- Pictures: [Web, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Past--web-en.png) · [Web, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Past--web-ar.png) · [Phone, English](../06-visual-references/screens/05-university-supervisor/Supervisor-Past--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/05-university-supervisor/Supervisor-Past--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/05-university-supervisor/Supervisor-Past--web-en.html) · [Web, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Past--web-ar.html) · [Phone, English](../06-visual-references/html/05-university-supervisor/Supervisor-Past--phone-en.html) · [Phone, Arabic](../06-visual-references/html/05-university-supervisor/Supervisor-Past--phone-ar.html)
- Sections: Jad Mansour / جاد منصور; Records / السجلات
- Status labels: Completed / مكتمل (success)
- Alert (information): This training is closed. Everything here is read-only. / هذا التدريب مغلق، وكل ما فيه للقراءة فقط.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
