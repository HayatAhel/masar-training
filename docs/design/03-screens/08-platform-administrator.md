# Platform administrator experience

**Who:** Platform administrators, the Masar team.

**Goal:** Verify organizations, manage access and answer support tickets.

14 pages, 52 screens. All approved.

A page is one thing to build. Its other screens are states, versions or dialogs of it.

## Layout

Signed-in frame, with "Masar" in place of the organization name.

## Rules

- An organization is verified only after three checks and a written source.
- Correction and rejection need a reason, which the organization sees.
- Verifying a university also sets its student email domain.
- Suspending an organization hides it and blocks the sign-in of its people. It does not cancel trainings.
- An administrator invites a coordinator only when the organization has nobody who can invite staff.
- Administrators never see passwords, private messages or evaluations, and do not decide about placements or grades.
- Roles are given by the organization, not by the administrator.
- Internal notes on a ticket are visible to administrators only.
- The activity log is read only.

## Pages

| Page | Screens |
|---|---|
| [Overview](#page-overview) | `Admin-Home`, `Admin-HomeQuiet` |
| [Verification](#page-verification) | `Admin-Queue`, `Admin-NoRegistrations`, `Admin-WaitingCorrection`, `Admin-Decided` |
| [One registration](#page-one-registration) | `Admin-Registration`, `Admin-RegistrationUniversity`, `Admin-ChecksMissing`, `Admin-Corrected`, `Admin-VerifyCompany`, `Admin-VerifyUniversity`, `Admin-Verified`, `Admin-AskCorrection`, `Admin-AskCorrectionUniversity`, `Admin-Reject`, `Admin-RejectNoReason`, `Admin-RejectUniversity`, `Admin-RejectUniversityNoReason` |
| [Organizations](#page-organizations) | `Admin-Organizations` |
| [One organization](#page-one-organization) | `Admin-Organization`, `Admin-SuspendOrganization`, `Admin-Suspended`, `Admin-RestoreOrganization`, `Admin-InviteCoordinator` |
| [Registration and proof](#page-registration-and-proof) | `Admin-RegistrationRecord`, `Admin-RegistrationRecordSuspended` |
| [Edit organization](#page-edit-organization) | `Admin-EditOrganization` |
| [Accounts](#page-accounts) | `Admin-Accounts`, `Admin-AccountNotFound` |
| [One account](#page-one-account) | `Admin-Account`, `Admin-PasswordLink`, `Admin-ChangeEmail`, `Admin-StopAccount`, `Admin-Stopped`, `Admin-RestoreAccount` |
| [Support tickets](#page-support-tickets) | `Admin-Tickets`, `Admin-NoTickets`, `Admin-TicketsMine`, `Admin-TicketsResolved` |
| [One ticket](#page-one-ticket) | `Admin-Ticket`, `Admin-InternalNote`, `Admin-Resolve`, `Admin-TicketOld` |
| [Missing company ticket](#page-missing-company-ticket) | `Admin-MissingNew`, `Admin-MissingCompany`, `Admin-InternalNoteCompany`, `Admin-InviteCompany`, `Admin-ResolveMissing` |
| [Activity log](#page-activity-log) | `Admin-Log`, `Admin-LogEmpty` |
| [One activity](#page-one-activity) | `Admin-LogEntry` |

Names, dates and numbers in the screens are sample data. Exact sizes: `../02-components/components.md` and the HTML files.

## Page: Overview

### 312. Overview (`Admin-Home`)

Overview: registrations waiting, totals, tickets, recent activity.

- **Approved**. Page. Menu item: Overview.
- Title: Welcome, Faris / أهلًا فارس
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Home--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Home--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Home--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Home--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Home--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Home--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Home--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Home--phone-ar.html)
- Sections: 3 organizations are waiting to be verified / 3 جهات بانتظار التحقق; Support tickets / تذاكر الدعم; Recent activity / آخر النشاطات

| Control | Arabic | Result |
|---|---|---|
| Review registrations | مراجعة الطلبات | Open Registrations to review (`Admin-Queue`) |
| Open | فتح | Open Request to add a company (`Admin-MissingCompany`) |
| Open | فتح | Open Answer a ticket (`Admin-Ticket`) |

### 313. Overview, nothing waiting (`Admin-HomeQuiet`)

The overview when nothing is waiting.

- **Approved**. Page state that appears by itself. Menu item: Overview.
- Title: Welcome, Faris / أهلًا فارس
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-HomeQuiet--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-HomeQuiet--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-HomeQuiet--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-HomeQuiet--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-HomeQuiet--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-HomeQuiet--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-HomeQuiet--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-HomeQuiet--phone-ar.html)
- Sections: All registrations are answered / تم الرد على كل الطلبات; Support tickets / تذاكر الدعم; Recent activity / آخر النشاطات

| Control | Arabic | Result |
|---|---|---|
| See organizations | عرض الجهات | Open Organization directory (`Admin-Organizations`) |

## Page: Verification

### 314. Registrations to review (`Admin-Queue`)

New and corrected registrations, oldest first.

- **Approved**. Page. Menu item: Verification.
- Title: Verification / طلبات التحقق
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Queue--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Queue--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Queue--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Queue--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Queue--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Queue--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Queue--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Queue--phone-ar.html)
- Table columns: Organization, Type, Representative, Sent, Status, (action)
- Status labels: New / جديد (information), Corrected / بعد التصحيح (warning)

| Control | Arabic | Result |
|---|---|---|
| To review (3) | للمراجعة (3) | Open Registrations to review (`Admin-Queue`) |
| Correction (1) | تصحيح (1) | Open Waiting for corrections (`Admin-WaitingCorrection`) |
| Decided | تم القرار | Open Past decisions (`Admin-Decided`) |
| Review | مراجعة | Open Check a university registration (`Admin-RegistrationUniversity`) |
| Review | مراجعة | Open Registration after a correction (`Admin-Corrected`) |
| Review | مراجعة | Open Check a registration (`Admin-Registration`) |

### 315. No registrations to review (`Admin-NoRegistrations`)

Verification page with nothing in it.

- **Approved**. Page state that appears by itself. Menu item: Verification.
- Title: Verification / طلبات التحقق
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-NoRegistrations--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-NoRegistrations--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-NoRegistrations--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-NoRegistrations--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-NoRegistrations--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-NoRegistrations--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-NoRegistrations--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-NoRegistrations--phone-ar.html)
- Sections: No registrations to review / لا توجد طلبات للمراجعة

| Control | Arabic | Result |
|---|---|---|
| To review | للمراجعة | Open Registrations to review (`Admin-Queue`) |
| Correction | تصحيح | Open Waiting for corrections (`Admin-WaitingCorrection`) |
| Decided | تم القرار | Open Past decisions (`Admin-Decided`) |

### 324. Waiting for corrections (`Admin-WaitingCorrection`)

Organizations that still have to send a correction.

- **Approved**. Page. Menu item: Verification.
- Title: Verification / طلبات التحقق
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-WaitingCorrection--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-WaitingCorrection--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-WaitingCorrection--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-WaitingCorrection--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-WaitingCorrection--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-WaitingCorrection--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-WaitingCorrection--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-WaitingCorrection--phone-ar.html)
- Table columns: Organization, Type, Asked on, To correct, (action)

| Control | Arabic | Result |
|---|---|---|
| To review (3) | للمراجعة (3) | Open Registrations to review (`Admin-Queue`) |
| Correction (1) | تصحيح (1) | Open Waiting for corrections (`Admin-WaitingCorrection`) |
| Decided | تم القرار | Open Past decisions (`Admin-Decided`) |
| Open | فتح | Open the same kind of page for this row |

### 330. Past decisions (`Admin-Decided`)

Past decisions with date and administrator.

- **Approved**. Page. Menu item: Verification.
- Title: Verification / طلبات التحقق
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Decided--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Decided--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Decided--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Decided--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Decided--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Decided--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Decided--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Decided--phone-ar.html)
- Table columns: Organization, Type, Date, Decided by, Status, (action)
- Status labels: Verified / موثّقة (success), Rejected / مرفوضة (error)

| Control | Arabic | Result |
|---|---|---|
| To review (3) | للمراجعة (3) | Open Registrations to review (`Admin-Queue`) |
| Correction (1) | تصحيح (1) | Open Waiting for corrections (`Admin-WaitingCorrection`) |
| Decided | تم القرار | Open Past decisions (`Admin-Decided`) |
| Open | فتح | Open the same kind of page for this row |
| Open | فتح | Open One organization (`Admin-Organization`) |

## Page: One registration

### 316. Check a registration (`Admin-Registration`)

Company registration with proof and three checks.

- **Approved**. Page. Menu item: Verification.
- Title: Registration / طلب تسجيل
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Registration--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Registration--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Registration--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Registration--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Registration--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Registration--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Registration--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Registration--phone-ar.html)
- Sections: Luma Software / لمى للبرمجيات; Proof of authority / إثبات التفويض; Your checks / التحقق
- Status labels: New / جديد (information), Confirmed / مؤكد (success)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| I found this organization in an official source. | الجهة موجودة في مصدر رسمي. | checkbox | - |  |
| Its details match the source. | البيانات تطابق المصدر. | checkbox | - |  |
| The organization confirmed its representative. | أكدت الجهة صفة ممثلها. | checkbox | - |  |
| Where did you check? | مصدر التحقق | text | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| luma.example | luma.example | No action in the prototype |
| authority-letter.pdf PDF, 210 KB | authority-letter.pdf 210 كيلوبايت، PDF | Open or download the file |
| Verify organization | توثيق الجهة | All three checks and the written source are required. Missing: `Admin-ChecksMissing`. Complete: the confirmation dialog `Admin-VerifyCompany` |
| Ask for a correction | طلب تصحيح | Open Ask for a correction (`Admin-AskCorrection`) |
| Reject | رفض | Open Reject a registration (`Admin-Reject`) |

### 317. Check a university registration (`Admin-RegistrationUniversity`)

University registration with proof and three checks.

- **Approved**. Page. Menu item: Verification.
- Title: Registration / طلب تسجيل
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-RegistrationUniversity--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RegistrationUniversity--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-RegistrationUniversity--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RegistrationUniversity--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-RegistrationUniversity--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RegistrationUniversity--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-RegistrationUniversity--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RegistrationUniversity--phone-ar.html)
- Sections: Yasmin University / جامعة الياسمين; Proof of authority / إثبات التفويض; Your checks / التحقق
- Status labels: New / جديد (information), Confirmed / مؤكد (success)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| I found this organization in an official source. | الجهة موجودة في مصدر رسمي. | checkbox | - |  |
| Its details match the source. | البيانات تطابق المصدر. | checkbox | - |  |
| The organization confirmed its representative. | أكدت الجهة صفة ممثلها. | checkbox | - |  |
| Where did you check? | مصدر التحقق | text | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| yasmin.example | yasmin.example | No action in the prototype |
| authority-letter.pdf PDF, 210 KB | authority-letter.pdf 210 كيلوبايت، PDF | Open or download the file |
| Verify organization | توثيق الجهة | Open Verify a university and its email domain (`Admin-VerifyUniversity`) |
| Ask for a correction | طلب تصحيح | Open Ask a university for a correction (`Admin-AskCorrectionUniversity`) |
| Reject | رفض | Open Reject a university registration (`Admin-RejectUniversity`) |

### 318. Checks are not finished (`Admin-ChecksMissing`)

The registration with an error because the checks are not finished.

- **Approved**. Page. Menu item: Verification.
- Title: Registration / طلب تسجيل
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-ChecksMissing--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-ChecksMissing--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-ChecksMissing--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-ChecksMissing--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-ChecksMissing--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-ChecksMissing--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-ChecksMissing--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-ChecksMissing--phone-ar.html)
- Sections: Luma Software / لمى للبرمجيات; Proof of authority / إثبات التفويض; Your checks / التحقق
- Status labels: New / جديد (information), Confirmed / مؤكد (success)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| I found this organization in an official source. | الجهة موجودة في مصدر رسمي. | checkbox | - |  |
| Its details match the source. | البيانات تطابق المصدر. | checkbox | - |  |
| The organization confirmed its representative. | أكدت الجهة صفة ممثلها. | checkbox | - |  |
| Where did you check? | مصدر التحقق | text | Yes | Error: Finish the checks and write the source first. / يلزم إكمال التحقق وكتابة المصدر قبل الموافقة. |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| luma.example | luma.example | No action in the prototype |
| authority-letter.pdf PDF, 210 KB | authority-letter.pdf 210 كيلوبايت، PDF | Open or download the file |
| Verify organization | توثيق الجهة | All three checks and the written source are required. Missing: `Admin-ChecksMissing`. Complete: the confirmation dialog `Admin-VerifyCompany` |
| Ask for a correction | طلب تصحيح | Open Ask for a correction (`Admin-AskCorrection`) |
| Reject | رفض | Open Reject a registration (`Admin-Reject`) |

### 325. Registration after a correction (`Admin-Corrected`)

Registration sent again, with the old and new detail.

- **Approved**. Page. Menu item: Verification.
- Title: Registration / طلب تسجيل
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Corrected--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Corrected--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Corrected--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Corrected--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Corrected--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Corrected--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Corrected--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Corrected--phone-ar.html)
- Sections: Bayan Studio / بيان ستوديو; Your checks / التحقق
- Status labels: Corrected / بعد التصحيح (warning), Confirmed / مؤكد (success)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| I found this organization in an official source. | الجهة موجودة في مصدر رسمي. | checkbox | - |  |
| Its details match the source. | البيانات تطابق المصدر. | checkbox | - |  |
| The organization confirmed its representative. | أكدت الجهة صفة ممثلها. | checkbox | - |  |
| Where did you check? | مصدر التحقق | text | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| bayan.example | bayan.example | No action in the prototype |
| authority-letter.pdf Proof of authority, PDF, 210 KB | authority-letter.pdf إثبات التفويض، 210 كيلوبايت، PDF | Open or download the file |
| Verify organization | توثيق الجهة | All three checks and the written source are required. Missing: `Admin-ChecksMissing`. Complete: the confirmation dialog `Admin-VerifyCompany` |
| Ask for a correction | طلب تصحيح | Open Ask for a correction (`Admin-AskCorrection`) |
| Reject | رفض | Open Reject a registration (`Admin-Reject`) |

### 319. Verify a company (`Admin-VerifyCompany`)

Confirmation before a company is verified.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-Registration`. Menu item: Verification.
- Title: Verify Luma Software? / توثيق لمى للبرمجيات؟
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-VerifyCompany--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-VerifyCompany--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-VerifyCompany--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-VerifyCompany--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-VerifyCompany--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-VerifyCompany--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-VerifyCompany--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-VerifyCompany--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Check a registration (`Admin-Registration`) |
| Verify company | توثيق الشركة | Open Organization verified (`Admin-Verified`) |
| Cancel | إلغاء | Open Check a registration (`Admin-Registration`) |

### 320. Verify a university and its email domain (`Admin-VerifyUniversity`)

Confirmation for a university, with its student email domain.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-RegistrationUniversity`. Menu item: Verification.
- Title: Verify Yasmin University? / توثيق جامعة الياسمين؟
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-VerifyUniversity--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-VerifyUniversity--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-VerifyUniversity--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-VerifyUniversity--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-VerifyUniversity--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-VerifyUniversity--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-VerifyUniversity--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-VerifyUniversity--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| University email domain | نطاق البريد الجامعي | text | Yes | Hint: Students must use an address from this domain to ask for an account. / يلزم الطلبة استخدام بريد من هذا النطاق لطلب حساب. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Check a university registration (`Admin-RegistrationUniversity`) |
| Verify university | توثيق الجامعة | Open Past decisions (`Admin-Decided`), with the message "Verified" |
| Cancel | إلغاء | Open Check a university registration (`Admin-RegistrationUniversity`) |

### 321. Organization verified (`Admin-Verified`)

Confirmation that the activation link was sent.

- **Approved**. Page. Menu item: Verification.
- Title: Registration / طلب تسجيل
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Verified--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Verified--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Verified--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Verified--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Verified--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Verified--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Verified--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Verified--phone-ar.html)
- Sections: Luma Software is verified / تم توثيق لمى للبرمجيات

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Next registration | الطلب التالي | Open Registrations to review (`Admin-Queue`) |
| Open organization | فتح ملف الجهة | Open One organization (`Admin-Organization`) |

### 322. Ask for a correction (`Admin-AskCorrection`)

Note to the organization about what to correct.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-Registration`. Menu item: Verification.
- Title: Ask for a correction / طلب تصحيح
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-AskCorrection--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-AskCorrection--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-AskCorrection--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-AskCorrection--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-AskCorrection--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-AskCorrection--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-AskCorrection--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-AskCorrection--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should be corrected? | ما المطلوب تصحيحه؟ | text area | Yes | Hint: The representative gets this by email and can send the registration again. / يصل إلى ممثل الجهة بالبريد، ويمكن إعادة إرسال الطلب. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Check a registration (`Admin-Registration`) |
| Send request | إرسال الطلب | Open Waiting for corrections (`Admin-WaitingCorrection`), with the message "Sent" |
| Cancel | إلغاء | Open Check a registration (`Admin-Registration`) |

### 323. Ask a university for a correction (`Admin-AskCorrectionUniversity`)

Note to a university about what to correct.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-RegistrationUniversity`. Menu item: Verification.
- Title: Ask for a correction / طلب تصحيح
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-AskCorrectionUniversity--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-AskCorrectionUniversity--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-AskCorrectionUniversity--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-AskCorrectionUniversity--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-AskCorrectionUniversity--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-AskCorrectionUniversity--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-AskCorrectionUniversity--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-AskCorrectionUniversity--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What should be corrected? | ما المطلوب تصحيحه؟ | text area | Yes | Hint: The representative gets this by email and can send the registration again. / يصل إلى ممثل الجهة بالبريد، ويمكن إعادة إرسال الطلب. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Check a university registration (`Admin-RegistrationUniversity`) |
| Send request | إرسال الطلب | Open Waiting for corrections (`Admin-WaitingCorrection`), with the message "Sent" |
| Cancel | إلغاء | Open Check a university registration (`Admin-RegistrationUniversity`) |

### 326. Reject a registration (`Admin-Reject`)

Rejection with a reason.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-Registration`. Menu item: Verification.
- Title: Reject this registration? / رفض هذا الطلب؟
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Reject--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Reject--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Reject--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Reject--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Reject--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Reject--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Reject--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Reject--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: The representative gets this reason by email. / يصل السبب إلى ممثل الجهة بالبريد. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Check a registration (`Admin-Registration`) |
| Reject registration | رفض الطلب | Text is required. If empty: A reason is required (`Admin-RejectNoReason`). Otherwise: Open Past decisions (`Admin-Decided`), with the message "Rejected. The reason was sent" |
| Cancel | إلغاء | Open Check a registration (`Admin-Registration`) |

### 327. A reason is required (`Admin-RejectNoReason`)

The rejection with an error because the reason is empty.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-Registration`. Menu item: Verification.
- Title: Reject this registration? / رفض هذا الطلب؟
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-RejectNoReason--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RejectNoReason--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-RejectNoReason--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RejectNoReason--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-RejectNoReason--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RejectNoReason--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-RejectNoReason--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RejectNoReason--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Error: Write a reason before you reject. / يلزم كتابة السبب قبل الرفض. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Check a registration (`Admin-Registration`) |
| Reject registration | رفض الطلب | Text is required. If empty: A reason is required (`Admin-RejectNoReason`). Otherwise: Open Past decisions (`Admin-Decided`), with the message "Rejected. The reason was sent" |
| Cancel | إلغاء | Open Check a registration (`Admin-Registration`) |

### 328. Reject a university registration (`Admin-RejectUniversity`)

Rejection of a university with a reason.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-RegistrationUniversity`. Menu item: Verification.
- Title: Reject this registration? / رفض هذا الطلب؟
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-RejectUniversity--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RejectUniversity--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-RejectUniversity--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RejectUniversity--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-RejectUniversity--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RejectUniversity--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-RejectUniversity--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RejectUniversity--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: The representative gets this reason by email. / يصل السبب إلى ممثل الجهة بالبريد. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Check a university registration (`Admin-RegistrationUniversity`) |
| Reject registration | رفض الطلب | Text is required. If empty: Reject a university, reason is required (`Admin-RejectUniversityNoReason`). Otherwise: Open Past decisions (`Admin-Decided`), with the message "Rejected. The reason was sent" |
| Cancel | إلغاء | Open Check a university registration (`Admin-RegistrationUniversity`) |

### 329. Reject a university, reason is required (`Admin-RejectUniversityNoReason`)

The university rejection with an error because the reason is empty.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-RegistrationUniversity`. Menu item: Verification.
- Title: Reject this registration? / رفض هذا الطلب؟
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-RejectUniversityNoReason--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RejectUniversityNoReason--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-RejectUniversityNoReason--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RejectUniversityNoReason--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-RejectUniversityNoReason--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RejectUniversityNoReason--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-RejectUniversityNoReason--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RejectUniversityNoReason--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Error: Write a reason before you reject. / يلزم كتابة السبب قبل الرفض. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Check a university registration (`Admin-RegistrationUniversity`) |
| Reject registration | رفض الطلب | Text is required. If empty: Reject a university, reason is required (`Admin-RejectUniversityNoReason`). Otherwise: Open Past decisions (`Admin-Decided`), with the message "Rejected. The reason was sent" |
| Cancel | إلغاء | Open Check a university registration (`Admin-RegistrationUniversity`) |

## Page: Organizations

### 331. Organization directory (`Admin-Organizations`)

All universities and companies with status.

- **Approved**. Page. Menu item: Organizations.
- Title: Organizations / الجهات
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Organizations--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Organizations--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Organizations--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Organizations--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Organizations--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Organizations--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Organizations--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Organizations--phone-ar.html)
- Table columns: Organization, Type, Accounts, First coordinator, Status, (action)
- Status labels: Active / فعّالة (success), Not activated / لم تُفعّل بعد (warning), Suspended / موقوفة (error)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by name | بحث بالاسم | search | No | Placeholder: Search by name |
| Type | النوع | select | No |  |
| Status | الحالة | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| Open | فتح | Open the same kind of page for this row |
| Open | فتح | Open One organization (`Admin-Organization`) |
| Open | فتح | Open Suspended organization (`Admin-Suspended`) |

## Page: One organization

### 332. One organization (`Admin-Organization`)

One organization: details, coordinators and actions.

- **Approved**. Page. Menu item: Organizations.
- Title: Organization / ملف الجهة
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Organization--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Organization--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Organization--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Organization--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Organization--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Organization--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Organization--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Organization--phone-ar.html)
- Sections: Rimal Software / رمال للبرمجيات; Coordinators / المنسقون; Manage organization / إدارة الجهة
- Status labels: Active / فعّالة (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Registration and proof | الطلب والإثبات | Open Registration and proof, read-only (`Admin-RegistrationRecord`) |
| Activity | سجل النشاط | Open Activity log (`Admin-Log`) |
| Open | فتح | Open the same kind of page for this row |
| Edit details | تعديل البيانات | Open Edit organization details (`Admin-EditOrganization`) |
| Invite a coordinator | دعوة منسق | Open Invite a coordinator when there is none (`Admin-InviteCoordinator`) |
| Suspend organization | إيقاف الجهة | Open Suspend an organization (`Admin-SuspendOrganization`) |

### 336. Suspend an organization (`Admin-SuspendOrganization`)

Suspension with a reason and what it affects.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-Organization`. Menu item: Organizations.
- Title: Suspend Rimal Software? / إيقاف رمال للبرمجيات؟
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-SuspendOrganization--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-SuspendOrganization--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-SuspendOrganization--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-SuspendOrganization--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-SuspendOrganization--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-SuspendOrganization--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-SuspendOrganization--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-SuspendOrganization--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: Required. It is saved in the activity log. / مطلوب، ويُحفظ في سجل النشاط. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open One organization (`Admin-Organization`) |
| Suspend organization | إيقاف الجهة | Open Organization directory (`Admin-Organizations`), with the message "Suspended" |
| Cancel | إلغاء | Open One organization (`Admin-Organization`) |

### 337. Suspended organization (`Admin-Suspended`)

Suspended organization.

- **Approved**. Page. Menu item: Organizations.
- Title: Organization / ملف الجهة
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Suspended--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Suspended--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Suspended--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Suspended--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Suspended--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Suspended--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Suspended--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Suspended--phone-ar.html)
- Sections: Tal Media / تل ميديا; Manage organization / إدارة الجهة
- Status labels: Suspended / موقوفة (error)
- Alert (error): Suspended on 17 January. Reason: the company stopped its work. / أُوقفت في 17 كانون الثاني. السبب: توقفت الشركة عن العمل.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Registration and proof | الطلب والإثبات | Open Registration and proof, suspended company (`Admin-RegistrationRecordSuspended`) |
| Activity | سجل النشاط | Open Activity log (`Admin-Log`) |
| Restore organization | إعادة تفعيل الجهة | Open Restore an organization (`Admin-RestoreOrganization`) |

### 339. Restore an organization (`Admin-RestoreOrganization`)

Confirmation before an organization is restored.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-Suspended`. Menu item: Organizations.
- Title: Restore Tal Media? / إعادة تفعيل تل ميديا؟
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-RestoreOrganization--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RestoreOrganization--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-RestoreOrganization--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RestoreOrganization--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-RestoreOrganization--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RestoreOrganization--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-RestoreOrganization--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RestoreOrganization--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: Required. It is saved in the activity log. / مطلوب، ويُحفظ في سجل النشاط. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Suspended organization (`Admin-Suspended`) |
| Restore organization | إعادة تفعيل الجهة | Open Organization directory (`Admin-Organizations`), with the message "Restored" |
| Cancel | إلغاء | Open Suspended organization (`Admin-Suspended`) |

### 335. Invite a coordinator when there is none (`Admin-InviteCoordinator`)

Invitation for an organization that has no coordinator.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-Organization`. Menu item: Organizations.
- Title: Invite a coordinator / دعوة منسق
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-InviteCoordinator--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-InviteCoordinator--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-InviteCoordinator--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-InviteCoordinator--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-InviteCoordinator--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-InviteCoordinator--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-InviteCoordinator--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-InviteCoordinator--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Work email | بريد العمل | text | Yes |  |
| How was this person confirmed? | كيف تم التأكد من هذا الشخص؟ | text area | Yes | Hint: Required. It is saved in the activity log. / مطلوب، ويُحفظ في سجل النشاط. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open One organization (`Admin-Organization`) |
| Send invitation | إرسال الدعوة | Open One organization (`Admin-Organization`), with the message "Sent" |
| Cancel | إلغاء | Open One organization (`Admin-Organization`) |

## Page: Registration and proof

### 333. Registration and proof, read-only (`Admin-RegistrationRecord`)

Original registration, proof, checks and who approved it.

- **Approved**. Page. Menu item: Organizations.
- Title: Registration and proof / الطلب والإثبات
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-RegistrationRecord--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RegistrationRecord--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-RegistrationRecord--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RegistrationRecord--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-RegistrationRecord--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RegistrationRecord--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-RegistrationRecord--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RegistrationRecord--phone-ar.html)
- Sections: Rimal Software / رمال للبرمجيات; Proof of authority / إثبات التفويض; Checks / التحقق
- Status labels: Verified / موثّقة (success), Done / مكتمل (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| authority-letter.pdf PDF, 210 KB | authority-letter.pdf 210 كيلوبايت، PDF | Open or download the file |

### 338. Registration and proof, suspended company (`Admin-RegistrationRecordSuspended`)

The same record for a suspended company.

- **Approved**. Page. Menu item: Organizations.
- Title: Registration and proof / الطلب والإثبات
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-RegistrationRecordSuspended--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RegistrationRecordSuspended--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-RegistrationRecordSuspended--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RegistrationRecordSuspended--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-RegistrationRecordSuspended--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RegistrationRecordSuspended--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-RegistrationRecordSuspended--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RegistrationRecordSuspended--phone-ar.html)
- Sections: Tal Media / تل ميديا; Proof of authority / إثبات التفويض; Checks / التحقق
- Status labels: Suspended / موقوفة (error), Done / مكتمل (success)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| authority-letter.pdf PDF, 210 KB | authority-letter.pdf 210 كيلوبايت، PDF | Open or download the file |

## Page: Edit organization

### 334. Edit organization details (`Admin-EditOrganization`)

Form for official details, with a required reason.

- **Approved**. Page. Menu item: Organizations.
- Title: Edit organization / تعديل بيانات الجهة
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-EditOrganization--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-EditOrganization--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-EditOrganization--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-EditOrganization--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-EditOrganization--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-EditOrganization--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-EditOrganization--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-EditOrganization--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Official name in English | الاسم الرسمي بالإنجليزية | text | Yes |  |
| Official name in Arabic | الاسم الرسمي بالعربية | text | Yes |  |
| Website | الموقع الإلكتروني | text | Yes |  |
| Official email | البريد الرسمي | text | Yes |  |
| Registration number | رقم التسجيل | text | Yes |  |
| City | المدينة | select | Yes |  |
| Reason for the change | سبب التعديل | text | Yes | Hint: Required. It is saved in the activity log. / مطلوب، ويُحفظ في سجل النشاط. |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Save changes | حفظ التعديلات | Open One organization (`Admin-Organization`), with the message "Saved" |
| Cancel | إلغاء | Open One organization (`Admin-Organization`) |

## Page: Accounts

### 340. All accounts (`Admin-Accounts`)

All accounts with role, organization and last sign-in.

- **Approved**. Page. Menu item: Accounts.
- Title: Accounts / الحسابات
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Accounts--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Accounts--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Accounts--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Accounts--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Accounts--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Accounts--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Accounts--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Accounts--phone-ar.html)
- Table columns: Name, Role, Organization, Last sign-in, Status, (action)
- Status labels: Active / فعّال (success), Invited / دعوة مرسلة (warning), Stopped / موقوف (error)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by name or email | بحث بالاسم أو البريد | search | No | Placeholder: Search by name or email |
| Role | الدور | select | No |  |
| Status | الحالة | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| Open | فتح | Open the same kind of page for this row |
| Open | فتح | Open Stopped account (`Admin-Stopped`) |

### 341. No account found (`Admin-AccountNotFound`)

Account search without results.

- **Approved**. Page state that appears by itself. Menu item: Accounts.
- Title: Accounts / الحسابات
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-AccountNotFound--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-AccountNotFound--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-AccountNotFound--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-AccountNotFound--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-AccountNotFound--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-AccountNotFound--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-AccountNotFound--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-AccountNotFound--phone-ar.html)
- Sections: No account found / لا يوجد حساب مطابق

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by name or email | بحث بالاسم أو البريد | search | No | Placeholder: Search by name or email |
| Role | الدور | select | No |  |
| Status | الحالة | select | No |  |

## Page: One account

### 342. One account and its roles (`Admin-Account`)

One account: roles, sign-in help and actions.

- **Approved**. Page. Menu item: Accounts.
- Title: Account / ملف الحساب
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Account--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Account--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Account--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Account--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Account--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Account--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Account--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Account--phone-ar.html)
- Sections: Rania Masri / رانيا المصري; Roles / الأدوار; Help with sign-in / المساعدة في الدخول
- Status labels: Active / فعّال (success), Confirmed / مؤكد (success), Ended 10 January / انتهى في 10 كانون الثاني (neutral)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Send password link | إرسال رابط كلمة المرور | Open Password link sent (`Admin-PasswordLink`) |
| Sign out all devices | تسجيل الخروج من كل الأجهزة | Stay on the page and show the message "Signed out on the other devices" |
| Change email | تغيير البريد | Open Change an email (`Admin-ChangeEmail`) |
| Stop account | إيقاف الحساب | Open Stop an account (`Admin-StopAccount`) |

### 343. Password link sent (`Admin-PasswordLink`)

Confirmation that a password link was sent.

- **Approved**. Page. Menu item: Accounts.
- Title: Account / ملف الحساب
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-PasswordLink--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-PasswordLink--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-PasswordLink--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-PasswordLink--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-PasswordLink--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-PasswordLink--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-PasswordLink--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-PasswordLink--phone-ar.html)
- Sections: The link was sent / تم إرسال الرابط

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Back to account | العودة إلى الحساب | Open One account and its roles (`Admin-Account`) |

### 344. Change an email (`Admin-ChangeEmail`)

Form for a new email address.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-Account`. Menu item: Accounts.
- Title: Change email / تغيير البريد
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-ChangeEmail--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-ChangeEmail--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-ChangeEmail--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-ChangeEmail--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-ChangeEmail--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-ChangeEmail--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-ChangeEmail--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-ChangeEmail--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| New email | البريد الجديد | text | Yes |  |
| Reason | السبب | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open One account and its roles (`Admin-Account`) |
| Send link | إرسال الرابط | Open One account and its roles (`Admin-Account`), with the message "Sent" |
| Cancel | إلغاء | Open One account and its roles (`Admin-Account`) |

### 345. Stop an account (`Admin-StopAccount`)

Confirmation before an account is stopped.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-Account`. Menu item: Accounts.
- Title: Stop this account? / إيقاف هذا الحساب؟
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-StopAccount--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-StopAccount--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-StopAccount--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-StopAccount--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-StopAccount--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-StopAccount--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-StopAccount--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-StopAccount--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: Required. It is saved in the activity log. / مطلوب، ويُحفظ في سجل النشاط. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open One account and its roles (`Admin-Account`) |
| Stop account | إيقاف الحساب | Open All accounts (`Admin-Accounts`), with the message "The account is stopped" |
| Cancel | إلغاء | Open One account and its roles (`Admin-Account`) |

### 346. Stopped account (`Admin-Stopped`)

Stopped account.

- **Approved**. Page. Menu item: Accounts.
- Title: Account / ملف الحساب
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Stopped--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Stopped--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Stopped--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Stopped--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Stopped--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Stopped--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Stopped--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Stopped--phone-ar.html)
- Sections: Adel Murad / عادل مراد; Roles / الأدوار; Manage account / إدارة الحساب
- Status labels: Stopped / موقوف (error), Confirmed / مؤكد (success), Closed / مغلق (neutral)
- Alert (error): Stopped on 17 January. Reason: the university asked for it. / أُوقف في 17 كانون الثاني. السبب: طلب من الجامعة.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Restore account | إعادة تفعيل الحساب | Open Restore an account (`Admin-RestoreAccount`) |

### 347. Restore an account (`Admin-RestoreAccount`)

Confirmation before an account is restored.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-Stopped`. Menu item: Accounts.
- Title: Restore this account? / إعادة تفعيل هذا الحساب؟
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-RestoreAccount--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RestoreAccount--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-RestoreAccount--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-RestoreAccount--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-RestoreAccount--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RestoreAccount--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-RestoreAccount--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-RestoreAccount--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Reason | السبب | text area | Yes | Hint: Required. It is saved in the activity log. / مطلوب، ويُحفظ في سجل النشاط. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Stopped account (`Admin-Stopped`) |
| Restore account | إعادة تفعيل الحساب | Open All accounts (`Admin-Accounts`), with the message "Restored" |
| Cancel | إلغاء | Open Stopped account (`Admin-Stopped`) |

## Page: Support tickets

### 348. Support tickets (`Admin-Tickets`)

Open tickets from all users.

- **Approved**. Page. Menu item: Support tickets.
- Title: Support tickets / تذاكر الدعم
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Tickets--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Tickets--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Tickets--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Tickets--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Tickets--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Tickets--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Tickets--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Tickets--phone-ar.html)
- Table columns: Subject, From, Category, Sent, Status, (action)
- Status labels: In progress / قيد المعالجة (warning), Under review / قيد المراجعة (information), Submitted / مُرسلة (information)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search tickets | بحث في التذاكر | search | No | Placeholder: Search tickets |
| Category | التصنيف | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| Open (4) | مفتوحة (4) | Open Support tickets (`Admin-Tickets`) |
| Mine (2) | تذاكري (2) | Open Tickets I handle (`Admin-TicketsMine`) |
| Resolved | تم حلها | Open Resolved tickets (`Admin-TicketsResolved`) |
| Open | فتح | Open the missing company ticket: `Admin-MissingNew` before the first reply, `Admin-MissingCompany` after it |
| Open | فتح | Open the same kind of page for this row |
| Open | فتح | Open One account and its roles (`Admin-Account`) |
| Open | فتح | Open Answer a ticket (`Admin-Ticket`) |

### 352. No open tickets (`Admin-NoTickets`)

Ticket list with nothing open.

- **Approved**. Page state that appears by itself. Menu item: Support tickets.
- Title: Support tickets / تذاكر الدعم
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-NoTickets--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-NoTickets--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-NoTickets--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-NoTickets--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-NoTickets--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-NoTickets--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-NoTickets--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-NoTickets--phone-ar.html)
- Sections: No open tickets / لا توجد تذاكر مفتوحة

| Control | Arabic | Result |
|---|---|---|
| Open | مفتوحة | No action in the prototype |
| Mine | تذاكري | Open Tickets I handle (`Admin-TicketsMine`) |
| Resolved | تم حلها | Open Resolved tickets (`Admin-TicketsResolved`) |

### 349. Tickets I handle (`Admin-TicketsMine`)

Open tickets this administrator handles.

- **Approved**. Page. Menu item: Support tickets.
- Title: Support tickets / تذاكر الدعم
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-TicketsMine--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-TicketsMine--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-TicketsMine--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-TicketsMine--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-TicketsMine--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-TicketsMine--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-TicketsMine--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-TicketsMine--phone-ar.html)
- Table columns: Subject, From, Category, Sent, Status, (action)
- Status labels: In progress / قيد المعالجة (warning)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search tickets | بحث في التذاكر | search | No | Placeholder: Search tickets |
| Category | التصنيف | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| Open (4) | مفتوحة (4) | Open Support tickets (`Admin-Tickets`) |
| Mine (2) | تذاكري (2) | Open Tickets I handle (`Admin-TicketsMine`) |
| Resolved | تم حلها | Open Resolved tickets (`Admin-TicketsResolved`) |
| Open | فتح | Open the missing company ticket: `Admin-MissingNew` before the first reply, `Admin-MissingCompany` after it |
| Open | فتح | Open Answer a ticket (`Admin-Ticket`) |

### 350. Resolved tickets (`Admin-TicketsResolved`)

Tickets that already have an answer.

- **Approved**. Page. Menu item: Support tickets.
- Title: Support tickets / تذاكر الدعم
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-TicketsResolved--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-TicketsResolved--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-TicketsResolved--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-TicketsResolved--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-TicketsResolved--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-TicketsResolved--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-TicketsResolved--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-TicketsResolved--phone-ar.html)
- Table columns: Subject, From, Category, Sent, Status, (action)
- Status labels: Resolved / تم حلها (success), Closed / مغلقة (neutral)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search tickets | بحث في التذاكر | search | No | Placeholder: Search tickets |
| Category | التصنيف | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| Open (4) | مفتوحة (4) | Open Support tickets (`Admin-Tickets`) |
| Mine (2) | تذاكري (2) | Open Tickets I handle (`Admin-TicketsMine`) |
| Resolved | تم حلها | Open Resolved tickets (`Admin-TicketsResolved`) |
| Open | فتح | Open A resolved ticket, read-only (`Admin-TicketOld`) |
| Open | فتح | Open the same kind of page for this row |

## Page: One ticket

### 353. Answer a ticket (`Admin-Ticket`)

One ticket with replies and internal notes.

- **Approved**. Page. Menu item: Support tickets.
- Title: I cannot sign in / تعذّر تسجيل الدخول
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Ticket--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Ticket--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Ticket--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Ticket--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Ticket--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Ticket--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Ticket--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Ticket--phone-ar.html)
- Sections: Ticket details / تفاصيل التذكرة
- Status labels: In progress / قيد المعالجة (warning)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Write a message | كتابة رسالة | text | No | Placeholder: Write a message |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Attach a file | إرفاق ملف | Choose a file to send with the message |
| Send | إرسال | Text or a file is required. Add the message to the conversation |
| Mark as resolved | وضع علامة تم الحل | Open Mark a ticket as resolved (`Admin-Resolve`) |
| Add internal note | ملاحظة داخلية | Open Add an internal note (`Admin-InternalNote`) |
| Open account | فتح الحساب | Open One account and its roles (`Admin-Account`) |

### 354. Add an internal note (`Admin-InternalNote`)

Note that only administrators can read.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-Ticket`. Menu item: Support tickets.
- Title: Add an internal note / إضافة ملاحظة داخلية
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-InternalNote--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-InternalNote--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-InternalNote--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-InternalNote--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-InternalNote--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-InternalNote--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-InternalNote--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-InternalNote--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Note | الملاحظة | text area | Yes | Hint: Only administrators see it. The user does not get a notification. / يراها مديرو المنصة فقط، ولا يصل إشعار إلى المستخدم. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Answer a ticket (`Admin-Ticket`) |
| Add note | إضافة الملاحظة | Text is required. Add the internal note to the ticket, with the message "The note was added" |
| Cancel | إلغاء | Open Answer a ticket (`Admin-Ticket`) |

### 355. Mark a ticket as resolved (`Admin-Resolve`)

Confirmation before a ticket is resolved.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-Ticket`. Menu item: Support tickets.
- Title: Is this ticket resolved? / هل تم حل هذه التذكرة؟
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Resolve--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Resolve--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Resolve--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Resolve--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Resolve--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Resolve--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Resolve--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Resolve--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Last answer to Tamer | الرد الأخير إلى تامر | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Answer a ticket (`Admin-Ticket`) |
| Mark as resolved | وضع علامة تم الحل | Open Support tickets (`Admin-Tickets`), with the message "The ticket is resolved" |
| Cancel | إلغاء | Open Answer a ticket (`Admin-Ticket`) |

### 351. A resolved ticket, read-only (`Admin-TicketOld`)

One resolved ticket, read-only.

- **Approved**. Page. Menu item: Support tickets.
- Title: Question about my account / سؤال عن الحساب
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-TicketOld--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-TicketOld--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-TicketOld--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-TicketOld--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-TicketOld--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-TicketOld--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-TicketOld--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-TicketOld--phone-ar.html)
- Sections: Ticket details / تفاصيل التذكرة
- Status labels: Resolved / تم الحل (success)
- Alert (information): This ticket is resolved. It is read-only. / تم حل هذه التذكرة، وهي للقراءة فقط.

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

## Page: Missing company ticket

### 356. Request to add a company, new (`Admin-MissingNew`)

Student request to add a company, before any reply.

- **Approved**. Page. Menu item: Support tickets.
- Title: Add a company: Zaytoun Systems / إضافة شركة: زيتون للأنظمة
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-MissingNew--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-MissingNew--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-MissingNew--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-MissingNew--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-MissingNew--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-MissingNew--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-MissingNew--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-MissingNew--phone-ar.html)
- Sections: Ticket details / تفاصيل التذكرة
- Status labels: In progress / قيد المعالجة (warning)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Write a message | كتابة رسالة | text | No | Placeholder: Write a message |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Attach a file | إرفاق ملف | Choose a file to send with the message |
| Send | إرسال | Text or a file is required. Add the message to the conversation |
| Invite company to register | دعوة الشركة للتسجيل | Open Invite the company to register (`Admin-InviteCompany`) |
| Add internal note | ملاحظة داخلية | Open Add an internal note, missing company (`Admin-InternalNoteCompany`) |
| Mark as resolved | وضع علامة تم الحل | Open Mark the company request as resolved (`Admin-ResolveMissing`) |

### 357. Request to add a company (`Admin-MissingCompany`)

The same request after the first reply.

- **Approved**. Page. Menu item: Support tickets.
- Title: Add a company: Zaytoun Systems / إضافة شركة: زيتون للأنظمة
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-MissingCompany--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-MissingCompany--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-MissingCompany--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-MissingCompany--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-MissingCompany--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-MissingCompany--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-MissingCompany--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-MissingCompany--phone-ar.html)
- Sections: Ticket details / تفاصيل التذكرة
- Status labels: In progress / قيد المعالجة (warning)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Write a message | كتابة رسالة | text | No | Placeholder: Write a message |

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Attach a file | إرفاق ملف | Choose a file to send with the message |
| Send | إرسال | Text or a file is required. Add the message to the conversation |
| Invite company to register | دعوة الشركة للتسجيل | Open Invite the company to register (`Admin-InviteCompany`) |
| Add internal note | ملاحظة داخلية | Open Add an internal note, missing company (`Admin-InternalNoteCompany`) |
| Mark as resolved | وضع علامة تم الحل | Open Mark the company request as resolved (`Admin-ResolveMissing`) |

### 358. Add an internal note, missing company (`Admin-InternalNoteCompany`)

The same note on a request to add a company.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-MissingCompany`. Menu item: Support tickets.
- Title: Add an internal note / إضافة ملاحظة داخلية
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-InternalNoteCompany--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-InternalNoteCompany--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-InternalNoteCompany--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-InternalNoteCompany--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-InternalNoteCompany--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-InternalNoteCompany--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-InternalNoteCompany--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-InternalNoteCompany--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Note | الملاحظة | text area | Yes | Hint: Only administrators see it. The user does not get a notification. / يراها مديرو المنصة فقط، ولا يصل إشعار إلى المستخدم. |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open the missing company ticket: `Admin-MissingNew` before the first reply, `Admin-MissingCompany` after it |
| Add note | إضافة الملاحظة | Text is required. Add the internal note to the ticket, with the message "The note was added" |
| Cancel | إلغاء | Open the missing company ticket: `Admin-MissingNew` before the first reply, `Admin-MissingCompany` after it |

### 359. Invite the company to register (`Admin-InviteCompany`)

Invitation for the company to register.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-MissingCompany`. Menu item: Support tickets.
- Title: Invite Zaytoun Systems / دعوة زيتون للأنظمة
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-InviteCompany--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-InviteCompany--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-InviteCompany--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-InviteCompany--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-InviteCompany--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-InviteCompany--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-InviteCompany--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-InviteCompany--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Company email | بريد الشركة | text | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open the missing company ticket: `Admin-MissingNew` before the first reply, `Admin-MissingCompany` after it |
| Send invitation | إرسال الدعوة | Open the missing company ticket: `Admin-MissingNew` before the first reply, `Admin-MissingCompany` after it, with the message "Sent" |
| Cancel | إلغاء | Open the missing company ticket: `Admin-MissingNew` before the first reply, `Admin-MissingCompany` after it |

### 360. Mark the company request as resolved (`Admin-ResolveMissing`)

Confirmation before the company request is resolved.

- **Approved**. Dialog (phone: sheet). Opens over `Admin-MissingCompany`. Menu item: Support tickets.
- Title: Is this ticket resolved? / هل تم حل هذه التذكرة؟
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-ResolveMissing--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-ResolveMissing--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-ResolveMissing--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-ResolveMissing--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-ResolveMissing--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-ResolveMissing--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-ResolveMissing--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-ResolveMissing--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Last answer to Lina | الرد الأخير إلى لينا | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open the missing company ticket: `Admin-MissingNew` before the first reply, `Admin-MissingCompany` after it |
| Mark as resolved | وضع علامة تم الحل | Open Support tickets (`Admin-Tickets`), with the message "The ticket is resolved" |
| Cancel | إلغاء | Open the missing company ticket: `Admin-MissingNew` before the first reply, `Admin-MissingCompany` after it |

## Page: Activity log

### 361. Activity log (`Admin-Log`)

Read-only list of important actions.

- **Approved**. Page. Menu item: Activity log.
- Title: Activity log / سجل النشاط
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-Log--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Log--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-Log--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-Log--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-Log--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Log--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-Log--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-Log--phone-ar.html)
- Table columns: Action, About, Done by, Date, (action)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by person or organization | بحث بالشخص أو الجهة | search | No | Placeholder: Search by person or organization |
| Action | الإجراء | select | No |  |
| Period | الفترة | select | No |  |

| Control | Arabic | Result |
|---|---|---|
| Open | فتح | Open the same kind of page for this row |
| Open | فتح | Open One activity (`Admin-LogEntry`) |

### 363. Nothing in this period (`Admin-LogEmpty`)

Activity log with no results.

- **Approved**. Page state that appears by itself. Menu item: Activity log.
- Title: Activity log / سجل النشاط
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-LogEmpty--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-LogEmpty--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-LogEmpty--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-LogEmpty--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-LogEmpty--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-LogEmpty--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-LogEmpty--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-LogEmpty--phone-ar.html)
- Sections: Nothing in this period / لا يوجد نشاط في هذه الفترة

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search by person or organization | بحث بالشخص أو الجهة | search | No | Placeholder: Search by person or organization |
| Action | الإجراء | select | No |  |
| Period | الفترة | select | No |  |

## Page: One activity

### 362. One activity (`Admin-LogEntry`)

One action with the values before and after.

- **Approved**. Page. Menu item: Activity log.
- Title: Activity / تفاصيل النشاط
- Pictures: [Web, English](../06-visual-references/screens/08-platform-administrator/Admin-LogEntry--web-en.png) · [Web, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-LogEntry--web-ar.png) · [Phone, English](../06-visual-references/screens/08-platform-administrator/Admin-LogEntry--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/08-platform-administrator/Admin-LogEntry--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/08-platform-administrator/Admin-LogEntry--web-en.html) · [Web, Arabic](../06-visual-references/html/08-platform-administrator/Admin-LogEntry--web-ar.html) · [Phone, English](../06-visual-references/html/08-platform-administrator/Admin-LogEntry--phone-en.html) · [Phone, Arabic](../06-visual-references/html/08-platform-administrator/Admin-LogEntry--phone-ar.html)
- Sections: Account stopped / إيقاف حساب; About this record / عن هذا السجل
- Status labels: Active / فعّال (success), Stopped / موقوف (error)

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Open account | فتح الحساب | Open Stopped account (`Admin-Stopped`) |
