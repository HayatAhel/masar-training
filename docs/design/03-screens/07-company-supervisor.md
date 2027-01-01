# Company supervisor experience

**Who:** Company supervisors, for their assigned trainees only.

**Goal:** Record attendance quickly for several trainees and review documents.

14 pages, 39 screens. All approved.

A page is one thing to build. Its other screens are states, versions or dialogs of it.

## Layout

Signed-in frame. The attendance page is the most used page of this role: test it with several trainees and on a phone.

## Rules

- Only the assigned company supervisor records attendance, and only for an active training.
- Three values: present, excused, absent. Excused and absent have zero hours.
- Hours may have decimals. The daily maximum is set by each university.
- One record per trainee and day. Saved days are locked, and a correction needs a reason.
- The student and the university see every correction.
- Asking for changes to a document needs feedback.

## Pages

| Page | Screens |
|---|---|
| [Overview](#page-overview) | `Trainer-Home`, `Trainer-HomeQuiet`, `Trainer-NoTrainees` |
| [My trainees](#page-my-trainees) | `Trainer-Trainees`, `Trainer-History` |
| [Trainee](#page-trainee) | `Trainer-Trainee`, `Trainer-Suspended` |
| [Trainee, requirements](#page-trainee-requirements) | `Trainer-Requirements` |
| [Attendance, one day](#page-attendance-one-day) | `Trainer-Daily`, `Trainer-DailyPrevious`, `Trainer-TooManyHours`, `Trainer-Saved` |
| [Attendance, whole week](#page-attendance-whole-week) | `Trainer-Weekly`, `Trainer-WeeklyPrevious` |
| [Attendance of one trainee](#page-attendance-of-one-trainee) | `Trainer-TraineeAttendance`, `Trainer-Correct`, `Trainer-CorrectNoReason`, `Trainer-CorrectionLog` |
| [Documents](#page-documents) | `Trainer-Queue`, `Trainer-NothingToReview`, `Trainer-ToSend`, `Trainer-Done` |
| [Document review](#page-document-review) | `Trainer-Review`, `Trainer-AskChanges`, `Trainer-AskEmpty`, `Trainer-WaitingUniversity`, `Trainer-Final` |
| [Send a document](#page-send-a-document) | `Trainer-Send`, `Trainer-Sent` |
| [Announcements](#page-announcements) | `Trainer-Announcements`, `Trainer-AnnouncementsEmpty`, `Trainer-AnnouncementDrafts`, `Trainer-AnnouncementsArchived` |
| [Announcement form](#page-announcement-form) | `Trainer-NewAnnouncement`, `Trainer-AnnouncementNoTitle`, `Trainer-AnnouncementSent` |
| [One announcement](#page-one-announcement) | `Trainer-Announcement`, `Trainer-AnnouncementOld` |
| [Past training](#page-past-training) | `Trainer-Past` |

Names, dates and numbers in the screens are sample data. Exact sizes: `../02-components/components.md` and the HTML files.

## Page: Overview

### 158. Overview (`Trainer-Home`)

Overview: attendance to record, documents to review, missing days, progress.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Sami / أهلًا سامي
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Home--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Home--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Home--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Home--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Home--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Home--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Home--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Home--phone-ar.html)
- Sections: Record attendance for today / تسجيل حضور اليوم; Needs your attention / بحاجة إلى متابعة; Progress / التقدم

| Control | Arabic | Result |
|---|---|---|
| Record attendance | تسجيل الحضور | Open Attendance for one day (`Trainer-Daily`) |
| Open | فتح | Open Send the company letter (`Trainer-Send`) |
| Open | فتح | Open Attendance for the whole week (`Trainer-Weekly`) |

### 159. Overview, today is recorded (`Trainer-HomeQuiet`)

The overview after today's attendance is recorded.

- **Approved**. Page state that appears by itself. Menu item: Overview.
- Title: Welcome, Sami / أهلًا سامي
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-HomeQuiet--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-HomeQuiet--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-HomeQuiet--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-HomeQuiet--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-HomeQuiet--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-HomeQuiet--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-HomeQuiet--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-HomeQuiet--phone-ar.html)
- Sections: Today is recorded / تم تسجيل حضور اليوم; Needs your attention / بحاجة إلى متابعة; Progress / التقدم

| Control | Arabic | Result |
|---|---|---|
| See attendance | عرض الحضور | Open Attendance for the whole week (`Trainer-Weekly`) |
| Open | فتح | Open Send the company letter (`Trainer-Send`) |

### 157. No trainees assigned yet (`Trainer-NoTrainees`)

Overview before any trainee is assigned.

- **Approved**. Page state that appears by itself. Menu item: Overview.
- Title: Welcome, Sami / أهلًا سامي
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-NoTrainees--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-NoTrainees--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-NoTrainees--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-NoTrainees--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-NoTrainees--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-NoTrainees--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-NoTrainees--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-NoTrainees--phone-ar.html)
- Sections: No trainees yet / لا يوجد متدربون بعد

## Page: My trainees

### 160. My trainees (`Trainer-Trainees`)

Current trainees with hours and status.

- **Approved**. Page. Menu item: My trainees.
- Title: My trainees / المتدربون لديّ
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Trainees--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Trainees--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Trainees--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Trainees--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Trainees--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Trainees--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Trainees--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Trainees--phone-ar.html)
- Table columns: Student, University, Hours, Status, (action)
- Status labels: On track / ضمن الخطة (success), 1 to review / وثيقة للمراجعة (warning), Suspended / موقوف (error)

| Control | Arabic | Result |
|---|---|---|
| Current | الحاليون | Open My trainees (`Trainer-Trainees`) |
| History | السجل | Open Past trainings (`Trainer-History`) |
| Open | فتح | Open Trainee and progress (`Trainer-Trainee`) |
| Open | فتح | Open the same kind of page for this row |
| Open | فتح | Open Suspended trainee (`Trainer-Suspended`) |

### 194. Past trainings (`Trainer-History`)

Trainings this supervisor followed before.

- **Approved**. Page. Menu item: My trainees.
- Title: My trainees / المتدربون لديّ
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-History--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-History--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-History--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-History--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-History--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-History--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-History--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-History--phone-ar.html)
- Table columns: Student, University, Term, Status, (action)
- Status labels: Completed / مكتمل (success)

| Control | Arabic | Result |
|---|---|---|
| Current | الحاليون | Open My trainees (`Trainer-Trainees`) |
| History | السجل | Open Past trainings (`Trainer-History`) |
| Open | فتح | Open One past training, read-only (`Trainer-Past`) |
| Open | فتح | Open the same kind of page for this row |

## Page: Trainee

### 161. Trainee and progress (`Trainer-Trainee`)

One trainee: hours, documents, dates, messages.

- **Approved**. Page. Menu item: My trainees.
- Title: Trainee / ملف المتدربة
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Trainee--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Trainee--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Trainee--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Trainee--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Trainee--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Trainee--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Trainee--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Trainee--phone-ar.html)
- Sections: Lina Haddad / لينا حداد; Documents / الوثائق; Details / التفاصيل
- Status labels: In progress / جارٍ (success), Approved / معتمدة (success), With the university / لدى الجامعة (information), Overdue / متأخرة (error), You send this / مطلوب منك (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Attendance | الحضور | Open Attendance of one trainee (`Trainer-TraineeAttendance`) |
| Requirements | المتطلبات | Open Requirements of a trainee, read-only (`Trainer-Requirements`) |
| All documents | كل الوثائق | Open Documents to review (`Trainer-Queue`) |
| Record attendance | تسجيل الحضور | Open Attendance for one day (`Trainer-Daily`) |
| Open training group | فتح مجموعة التدريب | Open the training group conversation |
| Message student | مراسلة الطالبة | Open the private conversation with this person |

### 163. Suspended trainee (`Trainer-Suspended`)

A trainee whose training is suspended, with attendance closed.

- **Approved**. Page. Menu item: My trainees.
- Title: Trainee / ملف المتدربة
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Suspended--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Suspended--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Suspended--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Suspended--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Suspended--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Suspended--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Suspended--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Suspended--phone-ar.html)
- Sections: Dina Maher / دينا ماهر; Documents / الوثائق; Details / التفاصيل
- Status labels: Suspended / موقوف (error), Approved / معتمدة (success)
- Alert (error): The company coordinator suspended this training on 14 January. Attendance is closed. / أوقف منسق الشركة هذا التدريب في 14 كانون الثاني. تسجيل الحضور مغلق.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Attendance | الحضور | Open Attendance of one trainee (`Trainer-TraineeAttendance`) |
| Requirements | المتطلبات | Open Requirements of a trainee, read-only (`Trainer-Requirements`) |
| All documents | كل الوثائق | Open Documents to review (`Trainer-Queue`) |
| Open training group | فتح مجموعة التدريب | Open the training group conversation |
| Message student | مراسلة الطالبة | Open the private conversation with this person |

## Page: Trainee, requirements

### 162. Requirements of a trainee, read-only (`Trainer-Requirements`)

Hours, daily limit and documents of the trainee, read-only.

- **Approved**. Page. Menu item: My trainees.
- Title: Requirements / المتطلبات
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Requirements--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Requirements--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Requirements--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Requirements--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Requirements--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Requirements--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Requirements--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Requirements--phone-ar.html)
- Table columns: Document, When, Sent by, Reviewed by, Template

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Download | تنزيل | Open or download the file |

## Page: Attendance, one day

### 164. Attendance for one day (`Trainer-Daily`)

One day for all trainees: present, excused or absent, and hours.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Daily--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Daily--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Daily--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Daily--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Daily--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Daily--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Daily--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Daily--phone-ar.html)
- Status labels: Suspended / موقوف (error)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Hours Lina Haddad | الساعات لينا حداد | text | No |  |
| Note Lina Haddad | ملاحظة لينا حداد | text | No | Placeholder: Note |
| Hours Salim Awwad | الساعات سليم عواد | text | No |  |
| Note Salim Awwad | ملاحظة سليم عواد | text | No | Placeholder: Note |
| Hours Joud Halabi | الساعات جود حلبي | text | - | Read only |
| Note Joud Halabi | ملاحظة جود حلبي | text | No | Placeholder: Note |
| Hours Tamer Issa | الساعات تامر عيسى | text | No |  |
| Note Tamer Issa | ملاحظة تامر عيسى | text | No | Placeholder: Note |

| Control | Arabic | Result |
|---|---|---|
| One day | يوم واحد | Open Attendance for one day (`Trainer-Daily`) |
| Whole week | أسبوع كامل | Open Attendance for the whole week (`Trainer-Weekly`) |
| Previous day | اليوم السابق | Open Attendance, previous day (`Trainer-DailyPrevious`) |
| Next day | اليوم التالي | Not available: this date has not arrived |
| Everyone present, 8 hours | حضور الجميع، 8 ساعات | Set every trainee of the day to Present with 8 hours |
| Present | حضور | Select this option |
| Excused | بعذر | Select this option |
| Absent | غياب | Select this option |
| Save attendance | حفظ الحضور | Reject hours below 0 or above the daily maximum (`Trainer-TooManyHours`). Otherwise save and open `Trainer-Saved` |

### 165. Attendance, previous day (`Trainer-DailyPrevious`)

The day before, saved and locked.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-DailyPrevious--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-DailyPrevious--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-DailyPrevious--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-DailyPrevious--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-DailyPrevious--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-DailyPrevious--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-DailyPrevious--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-DailyPrevious--phone-ar.html)
- Status labels: Present / حضور (success), Absent / غياب (error), Suspended / موقوف (error)

| Control | Arabic | Result |
|---|---|---|
| One day | يوم واحد | Open Attendance for one day (`Trainer-Daily`) |
| Whole week | أسبوع كامل | Open Attendance for the whole week (`Trainer-Weekly`) |
| Previous day | اليوم السابق | Move to the earlier period |
| Next day | اليوم التالي | Open Attendance for one day (`Trainer-Daily`) |

### 166. Too many hours in a day (`Trainer-TooManyHours`)

The daily page with an error for hours above the limit.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-TooManyHours--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-TooManyHours--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-TooManyHours--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-TooManyHours--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-TooManyHours--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-TooManyHours--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-TooManyHours--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-TooManyHours--phone-ar.html)
- Status labels: Suspended / موقوف (error)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Hours Lina Haddad | الساعات لينا حداد | text | No |  |
| Note Lina Haddad | ملاحظة لينا حداد | text | No | Placeholder: Note |
| Hours Salim Awwad | الساعات سليم عواد | text | No |  |
| Note Salim Awwad | ملاحظة سليم عواد | text | No | Placeholder: Note |
| Hours Joud Halabi | الساعات جود حلبي | text | - | Read only |
| Note Joud Halabi | ملاحظة جود حلبي | text | No | Placeholder: Note |
| Hours Tamer Issa | الساعات تامر عيسى | text | No |  |
| Note Tamer Issa | ملاحظة تامر عيسى | text | No | Placeholder: Note |

| Control | Arabic | Result |
|---|---|---|
| One day | يوم واحد | Open Attendance for one day (`Trainer-Daily`) |
| Whole week | أسبوع كامل | Open Attendance for the whole week (`Trainer-Weekly`) |
| Previous day | اليوم السابق | Open Attendance, previous day (`Trainer-DailyPrevious`) |
| Next day | اليوم التالي | Not available: this date has not arrived |
| Everyone present, 8 hours | حضور الجميع، 8 ساعات | Set every trainee of the day to Present with 8 hours |
| Present | حضور | Select this option |
| Excused | بعذر | Select this option |
| Absent | غياب | Select this option |
| Save attendance | حفظ الحضور | Reject hours below 0 or above the daily maximum (`Trainer-TooManyHours`). Otherwise save and open `Trainer-Saved` |

### 167. Attendance saved (`Trainer-Saved`)

Confirmation that the day is saved.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Saved--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Saved--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Saved--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Saved--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Saved--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Saved--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Saved--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Saved--phone-ar.html)
- Sections: Attendance is saved / تم حفظ الحضور

| Control | Arabic | Result |
|---|---|---|
| One day | يوم واحد | Open Attendance for one day (`Trainer-Daily`) |
| Whole week | أسبوع كامل | Open Attendance for the whole week (`Trainer-Weekly`) |
| See the whole week | عرض الأسبوع كاملًا | Open Attendance for the whole week (`Trainer-Weekly`) |

## Page: Attendance, whole week

### 168. Attendance for the whole week (`Trainer-Weekly`)

One week for all trainees, with saved days locked.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Weekly--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Weekly--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Weekly--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Weekly--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Weekly--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Weekly--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Weekly--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Weekly--phone-ar.html)
- Table columns: Student, Sun 17, Mon 18, Tue 19, Wed 20, Thu 21, Total

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Lina Haddad Tue 19 | لينا حداد الثلاثاء 19 | text | No |  |
| Lina Haddad Wed 20 | لينا حداد الأربعاء 20 | text | - | Read only |
| Lina Haddad Thu 21 | لينا حداد الخميس 21 | text | - | Read only |
| Salim Awwad Tue 19 | سليم عواد الثلاثاء 19 | text | No |  |
| Salim Awwad Wed 20 | سليم عواد الأربعاء 20 | text | - | Read only |
| Salim Awwad Thu 21 | سليم عواد الخميس 21 | text | - | Read only |
| Joud Halabi Wed 20 | جود حلبي الأربعاء 20 | text | - | Read only |
| Joud Halabi Thu 21 | جود حلبي الخميس 21 | text | - | Read only |
| Tamer Issa Sun 17 | تامر عيسى الأحد 17 | text | No | Placeholder: – |
| Tamer Issa Tue 19 | تامر عيسى الثلاثاء 19 | text | No |  |
| Tamer Issa Wed 20 | تامر عيسى الأربعاء 20 | text | - | Read only |
| Tamer Issa Thu 21 | تامر عيسى الخميس 21 | text | - | Read only |

| Control | Arabic | Result |
|---|---|---|
| One day | يوم واحد | Open Attendance for one day (`Trainer-Daily`) |
| Whole week | أسبوع كامل | Open Attendance for the whole week (`Trainer-Weekly`) |
| Previous week | الأسبوع السابق | Open Attendance, previous week (`Trainer-WeeklyPrevious`) |
| Next week | الأسبوع التالي | Not available: this date has not arrived |
| Save week | حفظ الأسبوع | Save the open days of the week and open `Trainer-Saved` |
| Joud Halabi Tue 19 | جود حلبي الثلاثاء 19 | No action in the prototype |

### 169. Attendance, previous week (`Trainer-WeeklyPrevious`)

The week before, saved and locked.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-WeeklyPrevious--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-WeeklyPrevious--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-WeeklyPrevious--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-WeeklyPrevious--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-WeeklyPrevious--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-WeeklyPrevious--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-WeeklyPrevious--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-WeeklyPrevious--phone-ar.html)
- Table columns: Student, Sun 10, Mon 11, Tue 12, Wed 13, Thu 14, Total

| Control | Arabic | Result |
|---|---|---|
| One day | يوم واحد | Open Attendance for one day (`Trainer-Daily`) |
| Whole week | أسبوع كامل | Open Attendance for the whole week (`Trainer-Weekly`) |
| Previous week | الأسبوع السابق | Move to the earlier period |
| Next week | الأسبوع التالي | Open Attendance for the whole week (`Trainer-Weekly`) |

## Page: Attendance of one trainee

### 170. Attendance of one trainee (`Trainer-TraineeAttendance`)

Recorded days of one trainee, each with a correct button.

- **Approved**. Page. Menu item: Attendance.
- Title: Attendance / الحضور
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-TraineeAttendance--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-TraineeAttendance--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-TraineeAttendance--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-TraineeAttendance--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-TraineeAttendance--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-TraineeAttendance--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-TraineeAttendance--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-TraineeAttendance--phone-ar.html)
- Table columns: Day, Status, Hours, Note, (action)
- Status labels: Present / حضور (success), Excused / غياب بعذر (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Correct | تصحيح | Open the same kind of page for this row |
| Correct | تصحيح | Open Correct a day (`Trainer-Correct`) |
| Correct | تصحيح | Open What was corrected (`Trainer-CorrectionLog`) |

### 171. Correct a day (`Trainer-Correct`)

Correction of one day, with a required reason.

- **Approved**. Dialog (phone: sheet). Opens over `Trainer-TraineeAttendance`. Menu item: Attendance.
- Title: Correct Sunday 17 January / تصحيح الأحد 17 كانون الثاني
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Correct--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Correct--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Correct--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Correct--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Correct--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Correct--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Correct--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Correct--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Recorded hours | الساعات المسجلة | text | - | Read only |
| Correct hours | الساعات الصحيحة | text | Yes |  |
| Reason for the correction | سبب التصحيح | text area | Yes | Hint: Required. The student and the university will see it. / مطلوب، وسيظهر للطالبة والجامعة. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Attendance of one trainee (`Trainer-TraineeAttendance`) |
| Present | حضور | Select this option |
| Excused | غياب بعذر | Select this option |
| Absent | غياب | Select this option |
| Save correction | حفظ التصحيح | Text is required. If empty: A reason is required (`Trainer-CorrectNoReason`). Otherwise: Save the correction with its reason and return to `Trainer-TraineeAttendance`, with the message "Saved" |
| Cancel | إلغاء | Open Attendance of one trainee (`Trainer-TraineeAttendance`) |

### 172. A reason is required (`Trainer-CorrectNoReason`)

The correction with an error because the reason is empty.

- **Approved**. Dialog (phone: sheet). Opens over `Trainer-TraineeAttendance`. Menu item: Attendance.
- Title: Correct Sunday 17 January / تصحيح الأحد 17 كانون الثاني
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-CorrectNoReason--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-CorrectNoReason--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-CorrectNoReason--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-CorrectNoReason--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-CorrectNoReason--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-CorrectNoReason--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-CorrectNoReason--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-CorrectNoReason--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Recorded hours | الساعات المسجلة | text | - | Read only |
| Correct hours | الساعات الصحيحة | text | Yes |  |
| Reason for the correction | سبب التصحيح | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Attendance of one trainee (`Trainer-TraineeAttendance`) |
| Present | حضور | Select this option |
| Excused | غياب بعذر | Select this option |
| Absent | غياب | Select this option |
| Save correction | حفظ التصحيح | Text is required. If empty: A reason is required (`Trainer-CorrectNoReason`). Otherwise: Save the correction with its reason and return to `Trainer-TraineeAttendance`, with the message "Saved" |
| Cancel | إلغاء | Open Attendance of one trainee (`Trainer-TraineeAttendance`) |

### 173. What was corrected (`Trainer-CorrectionLog`)

Old hours, new hours, who changed them and why.

- **Approved**. Dialog (phone: sheet). Opens over `Trainer-TraineeAttendance`. Menu item: Attendance.
- Title: Thursday 14 January / الخميس 14 كانون الثاني
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-CorrectionLog--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-CorrectionLog--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-CorrectionLog--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-CorrectionLog--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-CorrectionLog--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-CorrectionLog--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-CorrectionLog--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-CorrectionLog--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Attendance of one trainee (`Trainer-TraineeAttendance`) |

## Page: Documents

### 174. Documents to review (`Trainer-Queue`)

Documents waiting for review, oldest first.

- **Approved**. Page. Menu item: Documents.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Queue--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Queue--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Queue--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Queue--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Queue--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Queue--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Queue--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Queue--phone-ar.html)
- Table columns: Document, Student, Sent, Reviewed by, (action)

| Control | Arabic | Result |
|---|---|---|
| To review (3) | للمراجعة (3) | Open Documents to review (`Trainer-Queue`) |
| To send (1) | للإرسال (1) | Open Documents to send (`Trainer-ToSend`) |
| Done | تمت | Open Reviewed documents (`Trainer-Done`) |
| Review | مراجعة | Open the same kind of page for this row |
| Review | مراجعة | Open Review a document (`Trainer-Review`) |

### 175. Nothing to review (`Trainer-NothingToReview`)

Review list with nothing in it.

- **Approved**. Page state that appears by itself. Menu item: Documents.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-NothingToReview--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-NothingToReview--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-NothingToReview--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-NothingToReview--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-NothingToReview--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-NothingToReview--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-NothingToReview--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-NothingToReview--phone-ar.html)
- Sections: Nothing to review / لا توجد وثائق للمراجعة

| Control | Arabic | Result |
|---|---|---|
| To review | للمراجعة | Open Documents to review (`Trainer-Queue`) |
| To send (1) | للإرسال (1) | Open Documents to send (`Trainer-ToSend`) |
| Done | تمت | Open Reviewed documents (`Trainer-Done`) |

### 182. Documents to send (`Trainer-ToSend`)

Documents the company supervisor must send.

- **Approved**. Page. Menu item: Documents.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-ToSend--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-ToSend--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-ToSend--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-ToSend--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-ToSend--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-ToSend--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-ToSend--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-ToSend--phone-ar.html)
- Table columns: Document, About, Due, Status, (action)
- Status labels: Not sent / لم تُرسل (neutral), Approved / معتمدة (success), Under review / قيد المراجعة (information)

| Control | Arabic | Result |
|---|---|---|
| To review (3) | للمراجعة (3) | Open Documents to review (`Trainer-Queue`) |
| To send (1) | للإرسال (1) | Open Documents to send (`Trainer-ToSend`) |
| Done | تمت | Open Reviewed documents (`Trainer-Done`) |
| Send | إرسال | Open Send the company letter (`Trainer-Send`) |
| Open | فتح | Open the same kind of page for this row |

### 177. Reviewed documents (`Trainer-Done`)

Documents already reviewed, with each decision.

- **Approved**. Page. Menu item: Documents.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Done--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Done--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Done--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Done--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Done--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Done--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Done--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Done--phone-ar.html)
- Table columns: Document, Student, Your decision on, Decision, (action)
- Status labels: Approved / معتمدة (success), With the university / لدى الجامعة (information), Changes asked / طُلب تعديل (warning)

| Control | Arabic | Result |
|---|---|---|
| To review (3) | للمراجعة (3) | Open Documents to review (`Trainer-Queue`) |
| To send (1) | للإرسال (1) | Open Documents to send (`Trainer-ToSend`) |
| Done | تمت | Open Reviewed documents (`Trainer-Done`) |
| Open | فتح | Open Document approved by both supervisors (`Trainer-Final`) |

## Page: Document review

### 176. Review a document (`Trainer-Review`)

One document with preview, approve and ask for changes.

- **Approved**. Page. Menu item: Documents.
- Title: Review document / مراجعة وثيقة
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Review--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Review--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Review--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Review--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Review--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Review--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Review--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Review--phone-ar.html)
- Sections: Weekly report 2 / التقرير الأسبوعي 2; Your decision / القرار
- Status labels: Your review / بانتظار مراجعتك (warning), Not yet / لاحقًا (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |
| Download | تنزيل | Open or download the file |
| Approve | الموافقة | Open Waiting for the university supervisor (`Trainer-WaitingUniversity`) |
| Ask for changes | طلب تعديل | Open Ask for changes (`Trainer-AskChanges`) |

### 179. Ask for changes (`Trainer-AskChanges`)

Feedback to the student.

- **Approved**. Dialog (phone: sheet). Opens over `Trainer-Review`. Menu item: Documents.
- Title: Ask for changes / طلب تعديل
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-AskChanges--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AskChanges--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-AskChanges--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AskChanges--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-AskChanges--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AskChanges--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-AskChanges--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AskChanges--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should change? | ما المطلوب تعديله؟ | text area | Yes | Hint: Required. The student and the university supervisor will see it. / مطلوب، وسيظهر للطالب ولمشرف الجامعة. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Review a document (`Trainer-Review`) |
| Send feedback | إرسال الملاحظات | Text is required. If empty: Feedback is required (`Trainer-AskEmpty`). Otherwise: Open Documents to review (`Trainer-Queue`), with the message "Sent" |
| Cancel | إلغاء | Open Review a document (`Trainer-Review`) |

### 180. Feedback is required (`Trainer-AskEmpty`)

The feedback with an error because it is empty.

- **Approved**. Dialog (phone: sheet). Opens over `Trainer-Review`. Menu item: Documents.
- Title: Ask for changes / طلب تعديل
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-AskEmpty--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AskEmpty--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-AskEmpty--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AskEmpty--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-AskEmpty--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AskEmpty--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-AskEmpty--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AskEmpty--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should change? | ما المطلوب تعديله؟ | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Review a document (`Trainer-Review`) |
| Send feedback | إرسال الملاحظات | Text is required. If empty: Feedback is required (`Trainer-AskEmpty`). Otherwise: Open Documents to review (`Trainer-Queue`), with the message "Sent" |
| Cancel | إلغاء | Open Review a document (`Trainer-Review`) |

### 181. Waiting for the university supervisor (`Trainer-WaitingUniversity`)

Approved here, waiting for the university supervisor.

- **Approved**. Page. Menu item: Documents.
- Title: Review document / مراجعة وثيقة
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-WaitingUniversity--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-WaitingUniversity--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-WaitingUniversity--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-WaitingUniversity--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-WaitingUniversity--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-WaitingUniversity--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-WaitingUniversity--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-WaitingUniversity--phone-ar.html)
- Sections: Weekly report 2 / التقرير الأسبوعي 2; You approved this document / تمت موافقتك على الوثيقة
- Status labels: Waiting for the university / بانتظار الجامعة (information), Approved / وافق (success), Waiting / بالانتظار (warning)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |
| Download | تنزيل | Open or download the file |
| Next document | الوثيقة التالية | Open Documents to review (`Trainer-Queue`) |

### 178. Document approved by both supervisors (`Trainer-Final`)

Document approved by both supervisors and locked.

- **Approved**. Page. Menu item: Documents.
- Title: Document / الوثيقة
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Final--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Final--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Final--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Final--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Final--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Final--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Final--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Final--phone-ar.html)
- Sections: Training plan / خطة التدريب; Approved by both supervisors / اعتمدها المشرفان
- Status labels: Approved / معتمدة (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open | فتح | Open or download the file |
| Download | تنزيل | Open or download the file |

## Page: Send a document

### 183. Send the company letter (`Trainer-Send`)

Upload form for the company letter.

- **Approved**. Page. Menu item: Documents.
- Title: Company letter / كتاب الشركة
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Send--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Send--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Send--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Send--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Send--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Send--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Send--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Send--phone-ar.html)
- Sections: Details / التفاصيل

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Choose file | اختيار ملف | Choose a file |
| Send document | إرسال الوثيقة | Open Document sent (`Trainer-Sent`) |

### 184. Document sent (`Trainer-Sent`)

Confirmation that the letter was sent.

- **Approved**. Page. Menu item: Documents.
- Title: Company letter / كتاب الشركة
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Sent--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Sent--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Sent--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Sent--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Sent--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Sent--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Sent--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Sent--phone-ar.html)
- Sections: Your document was sent / تم إرسال الوثيقة

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Back to documents | العودة إلى الوثائق | Open Documents to send (`Trainer-ToSend`) |

## Page: Announcements

### 185. Announcements (`Trainer-Announcements`)

Announcements sent to own trainees, with how many read them.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Announcements--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Announcements--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Announcements--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Announcements--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Announcements--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Announcements--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Announcements--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Announcements--phone-ar.html)
- Table columns: Title, Sent to, Date, Read by, (action)

| Control | Arabic | Result |
|---|---|---|
| Published | المنشورة | Open Announcements (`Trainer-Announcements`) |
| Drafts (1) | المسودات (1) | Open Announcement drafts (`Trainer-AnnouncementDrafts`) |
| Archived | المؤرشفة | Open Archived announcements (`Trainer-AnnouncementsArchived`) |
| New announcement | إعلان جديد | Open New announcement (`Trainer-NewAnnouncement`) |
| Open | فتح | Open One announcement and who read it (`Trainer-Announcement`) |
| Open | فتح | Open the same kind of page for this row |

### 186. No announcements yet (`Trainer-AnnouncementsEmpty`)

Announcements page before the first one.

- **Approved**. Page state that appears by itself. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementsEmpty--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementsEmpty--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementsEmpty--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementsEmpty--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementsEmpty--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementsEmpty--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementsEmpty--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementsEmpty--phone-ar.html)
- Sections: No announcements yet / لا توجد إعلانات بعد

| Control | Arabic | Result |
|---|---|---|
| New announcement | إعلان جديد | Open New announcement (`Trainer-NewAnnouncement`) |

### 191. Announcement drafts (`Trainer-AnnouncementDrafts`)

Announcements saved but not published.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementDrafts--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementDrafts--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementDrafts--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementDrafts--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementDrafts--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementDrafts--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementDrafts--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementDrafts--phone-ar.html)
- Table columns: Title, Sent to, Saved on, Status, (action)
- Status labels: Draft / مسودة (warning)

| Control | Arabic | Result |
|---|---|---|
| Published | المنشورة | Open Announcements (`Trainer-Announcements`) |
| Drafts (1) | المسودات (1) | Open Announcement drafts (`Trainer-AnnouncementDrafts`) |
| Archived | المؤرشفة | Open Archived announcements (`Trainer-AnnouncementsArchived`) |
| New announcement | إعلان جديد | Open New announcement (`Trainer-NewAnnouncement`) |
| Edit | تعديل | Open New announcement (`Trainer-NewAnnouncement`) |

### 192. Archived announcements (`Trainer-AnnouncementsArchived`)

Announcements that trainees no longer see.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcements / الإعلانات
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementsArchived--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementsArchived--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementsArchived--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementsArchived--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementsArchived--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementsArchived--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementsArchived--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementsArchived--phone-ar.html)
- Table columns: Title, Sent to, Date, Read by, (action)

| Control | Arabic | Result |
|---|---|---|
| Published | المنشورة | Open Announcements (`Trainer-Announcements`) |
| Drafts (1) | المسودات (1) | Open Announcement drafts (`Trainer-AnnouncementDrafts`) |
| Archived | المؤرشفة | Open Archived announcements (`Trainer-AnnouncementsArchived`) |
| New announcement | إعلان جديد | Open New announcement (`Trainer-NewAnnouncement`) |
| Open | فتح | Open One archived announcement, read-only (`Trainer-AnnouncementOld`) |

## Page: Announcement form

### 187. New announcement (`Trainer-NewAnnouncement`)

Form for all trainees or one of them.

- **Approved**. Page. Menu item: Announcements.
- Title: New announcement / إعلان جديد
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-NewAnnouncement--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-NewAnnouncement--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-NewAnnouncement--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-NewAnnouncement--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-NewAnnouncement--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-NewAnnouncement--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-NewAnnouncement--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-NewAnnouncement--phone-ar.html)
- Sections: What happens next / بعد النشر

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Send to | المستلمون | select | Yes | Hint: You can also choose one trainee. / يمكن أيضًا اختيار متدرب واحد. |
| Title | العنوان | text | Yes |  |
| Message | نص الإعلان | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Publish | نشر الإعلان | A title is required (if empty, show the "title is missing" state). Publish and open the "announcement published" page |
| Save as draft | حفظ كمسودة | Open Announcement drafts (`Trainer-AnnouncementDrafts`), with the message "Saved" |

### 188. Announcement, title is missing (`Trainer-AnnouncementNoTitle`)

The form with an error because the title is empty.

- **Approved**. Page. Menu item: Announcements.
- Title: New announcement / إعلان جديد
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementNoTitle--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementNoTitle--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementNoTitle--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementNoTitle--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementNoTitle--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementNoTitle--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementNoTitle--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementNoTitle--phone-ar.html)
- Sections: What happens next / بعد النشر

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Send to | المستلمون | select | Yes | Hint: You can also choose one trainee. / يمكن أيضًا اختيار متدرب واحد. |
| Title | العنوان | text | Yes | Error: Write a title. / يرجى كتابة العنوان. |
| Message | نص الإعلان | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Publish | نشر الإعلان | A title is required (if empty, show the "title is missing" state). Publish and open the "announcement published" page |
| Save as draft | حفظ كمسودة | Open Announcement drafts (`Trainer-AnnouncementDrafts`), with the message "Saved" |

### 189. Announcement published (`Trainer-AnnouncementSent`)

Confirmation that the announcement is published.

- **Approved**. Page. Menu item: Announcements.
- Title: New announcement / إعلان جديد
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementSent--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementSent--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementSent--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementSent--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementSent--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementSent--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementSent--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementSent--phone-ar.html)
- Sections: Your announcement is published / تم نشر الإعلان

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| See announcement | عرض الإعلان | Open One announcement and who read it (`Trainer-Announcement`) |

## Page: One announcement

### 190. One announcement and who read it (`Trainer-Announcement`)

One announcement and who has not read it.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcement / الإعلان
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Announcement--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Announcement--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Announcement--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Announcement--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Announcement--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Announcement--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Announcement--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Announcement--phone-ar.html)
- Sections: Team meeting tomorrow at 10:00 / اجتماع الفريق غدًا الساعة 10:00; Read by 2 of 5 / قرأه 2 من 5
- Status labels: Published / منشور (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Edit | تعديل | Open New announcement (`Trainer-NewAnnouncement`) |
| Archive | أرشفة | Open Archived announcements (`Trainer-AnnouncementsArchived`), with the message "Archived" |

### 193. One archived announcement, read-only (`Trainer-AnnouncementOld`)

Full text and results of one archived announcement.

- **Approved**. Page. Menu item: Announcements.
- Title: Announcement / الإعلان
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementOld--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementOld--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementOld--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-AnnouncementOld--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementOld--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementOld--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementOld--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-AnnouncementOld--phone-ar.html)
- Sections: Welcome to the team / أهلًا بكم في الفريق; Read by 5 of 5 / قرأه 5 من 5
- Status labels: Archived / مؤرشف (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

## Page: Past training

### 195. One past training, read-only (`Trainer-Past`)

One past training, read-only.

- **Approved**. Page. Menu item: My trainees.
- Title: Past training / تدريب سابق
- Pictures: [Web, English](../06-visual-references/screens/07-company-supervisor/Trainer-Past--web-en.png) · [Web, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Past--web-ar.png) · [Phone, English](../06-visual-references/screens/07-company-supervisor/Trainer-Past--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/07-company-supervisor/Trainer-Past--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/07-company-supervisor/Trainer-Past--web-en.html) · [Web, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Past--web-ar.html) · [Phone, English](../06-visual-references/html/07-company-supervisor/Trainer-Past--phone-en.html) · [Phone, Arabic](../06-visual-references/html/07-company-supervisor/Trainer-Past--phone-ar.html)
- Sections: Jad Mansour / جاد منصور; Records / السجلات
- Status labels: Completed / مكتمل (success)
- Alert (information): This training is closed. Everything here is read-only. / هذا التدريب مغلق، وكل ما فيه للقراءة فقط.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
