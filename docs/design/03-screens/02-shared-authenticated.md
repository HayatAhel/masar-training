# Shared authenticated experience

**Who:** All six roles, with their own menu. The administrator has no Messages and no own tickets.

**Goal:** Give every role the same frame, account, notifications, messages and support.

10 pages, 27 screens. All approved.

A page is one thing to build. Its other screens are states, versions or dialogs of it.

## Layout

Signed-in frame: sidebar and top bar on the web, title bar and bottom bar on phones. The pictures show the student. The same pages with the menus of the other roles are in `../06-visual-references/role-versions/`.

## Rules

- The person can change the name shown in Masar and the language. The email changes through support.
- Changing the password signs out the other devices.
- New messages go only to people connected to the training: assigned supervisors and the coordinator.
- The training group opens when supervisors are assigned. Conversations of completed trainings are read only.
- A former supervisor can no longer write or open the conversation.
- Closed tickets are read only. Resolved tickets show the last answer.
- A missing company is reported with its own form. Students cannot create a company.

## Pages

| Page | Screens |
|---|---|
| [Phone menu](#page-phone-menu) | `Shared-More` |
| [Account menu](#page-account-menu) | `Shared-Account` |
| [Loading and failed](#page-loading-and-failed) | `Shared-Loading`, `Shared-Failed` |
| [Profile](#page-profile) | `Shared-Profile`, `Shared-ProfileStaff` |
| [Settings](#page-settings) | `Shared-Settings`, `Shared-Password` |
| [Notifications](#page-notifications) | `Shared-Notif`, `Shared-NotifPanel`, `Shared-NotifEmpty`, `Shared-NotifDenied` |
| [Messages](#page-messages) | `Shared-Group`, `Shared-MsgList`, `Shared-MsgEmpty`, `Shared-NewMsg`, `Shared-Private`, `Shared-ReadOnly` |
| [Support tickets](#page-support-tickets) | `Shared-Tickets`, `Shared-TicketEmpty` |
| [New ticket](#page-new-ticket) | `Shared-NewTicket`, `Shared-Missing`, `Shared-TicketSent` |
| [One ticket](#page-one-ticket) | `Shared-Ticket`, `Shared-TicketNew`, `Shared-TicketResolved`, `Shared-TicketClosed` |

Names, dates and numbers in the screens are sample data. Exact sizes: `../02-components/components.md` and the HTML files.

## Page: Phone menu

### 364. Phone menu (`Shared-More`)

Phone menu with the remaining pages, language and sign out.

- **Approved**. Page. Phone only.
- Title: More / المزيد
- Pictures: [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-More--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-More--phone-ar.png)
- HTML: [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-More--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-More--phone-ar.html)
- Sections: Lina Haddad / لينا حداد

| Control | Arabic | Result |
|---|---|---|
| My training | تدريبي | Menu page "My training" |
| Companies | الشركات | Menu page "Companies" |
| Announcements | الإعلانات | Menu page "Announcements" |
| Support | الدعم | Menu page "Support" |
| Profile | الملف الشخصي | Open Student profile (`Shared-Profile`) |
| Settings | الإعدادات | Open Settings (`Shared-Settings`) |
| Sign out | تسجيل الخروج | Open Signed out (`SignedOut`) |

## Page: Account menu

### 365. Account menu with two roles (`Shared-Account`)

Account menu, with a switch between two roles.

- **Approved**. Menu or panel. Menu item: Overview.
- Title: Account menu with two roles / 
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-Account--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Account--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-Account--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Account--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-Account--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Account--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-Account--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Account--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| University coordinator Sindyan University | منسقة الجامعة جامعة السنديان | Switch to this role and open its Overview |
| University supervisor Sindyan University, 6 students | مشرفة الجامعة جامعة السنديان، 6 طلبة | Switch to this role and open its Overview |
| Profile | الملف الشخصي | Open Student profile (`Shared-Profile`) |
| Settings | الإعدادات | Open Settings (`Shared-Settings`) |
| Sign out | تسجيل الخروج | Open Signed out (`SignedOut`) |

## Page: Loading and failed

### 366. Page loading (`Shared-Loading`)

Placeholder while a page loads.

- **Approved**. Page state that appears by itself. Menu item: Overview.
- Title: Overview / الرئيسية
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-Loading--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Loading--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-Loading--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Loading--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-Loading--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Loading--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-Loading--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Loading--phone-ar.html)

### 367. Page did not load (`Shared-Failed`)

Message when a page does not load, with try again.

- **Approved**. Page state that appears by itself. Menu item: Documents.
- Title: Documents / الوثائق
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-Failed--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Failed--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-Failed--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Failed--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-Failed--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Failed--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-Failed--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Failed--phone-ar.html)
- Sections: This page did not load / تعذّر تحميل الصفحة

| Control | Arabic | Result |
|---|---|---|
| Try again | إعادة المحاولة | Load the page again |

## Page: Profile

### 368. Student profile (`Shared-Profile`)

Student profile: name, email and university record.

- **Approved**. Page.
- Title: Profile / الملف الشخصي
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-Profile--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Profile--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-Profile--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Profile--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-Profile--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Profile--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-Profile--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Profile--phone-ar.html)
- Sections: Lina Haddad / لينا حداد; University record / السجل الجامعي
- Alert (information): Your university manages this record. Contact your coordinator if something is wrong. / تدير الجامعة هذا السجل. عند وجود خطأ يرجى التواصل مع المنسقة.

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Name shown in Masar | الاسم الظاهر في مسار | text | Yes |  |
| Email | البريد الإلكتروني | text | - | Read only; Hint: To change your email, contact support. / لتغيير البريد يرجى التواصل مع الدعم. |

| Control | Arabic | Result |
|---|---|---|
| Save changes | حفظ التغييرات | Stay on the page and show the message "Saved" |

### 369. Staff profile (`Shared-ProfileStaff`)

Staff profile: name, email and roles.

- **Approved**. Page.
- Title: Profile / الملف الشخصي
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-ProfileStaff--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-ProfileStaff--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-ProfileStaff--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-ProfileStaff--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-ProfileStaff--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-ProfileStaff--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-ProfileStaff--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-ProfileStaff--phone-ar.html)
- Sections: Rania Masri / رانيا المصري; My roles / الأدوار
- Status labels: Active / فعّال (success)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Name shown in Masar | الاسم الظاهر في مسار | text | Yes |  |
| Email | البريد الإلكتروني | text | - | Read only; Hint: To change your email, contact support. / لتغيير البريد يرجى التواصل مع الدعم. |

| Control | Arabic | Result |
|---|---|---|
| Save changes | حفظ التغييرات | Stay on the page and show the message "Saved" |

## Page: Settings

### 370. Settings (`Shared-Settings`)

Language, password and other signed-in devices.

- **Approved**. Page.
- Title: Settings / الإعدادات
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-Settings--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Settings--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-Settings--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Settings--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-Settings--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Settings--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-Settings--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Settings--phone-ar.html)
- Sections: Language / اللغة; Password / كلمة المرور; Other devices / الأجهزة الأخرى

| Control | Arabic | Result |
|---|---|---|
| Change password | تغيير كلمة المرور | Open Change password (`Shared-Password`) |
| Sign out of them | إنهاء الجلسات | Stay on the page and show the message "Signed out on the other devices" |

### 371. Change password (`Shared-Password`)

Form to change the password.

- **Approved**. Dialog (phone: sheet). Opens over `Shared-Settings`.
- Title: Change password / تغيير كلمة المرور
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-Password--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Password--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-Password--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Password--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-Password--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Password--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-Password--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Password--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Current password | كلمة المرور الحالية | password | Yes |  |
| New password | كلمة المرور الجديدة | password | Yes | Hint: Use at least 10 characters. / 10 أحرف على الأقل. |
| Repeat new password | إعادة كلمة المرور الجديدة | password | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Settings (`Shared-Settings`) |
| Show password | إظهار كلمة المرور | Show or hide the password |
| Save password | حفظ كلمة المرور | Open Settings (`Shared-Settings`), with the message "Saved" |
| Cancel | إلغاء | Open Settings (`Shared-Settings`) |

## Page: Notifications

### 373. Notifications page (`Shared-Notif`)

Full list with all and new.

- **Approved**. Page.
- Title: Notifications / الإشعارات
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-Notif--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Notif--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-Notif--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Notif--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-Notif--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Notif--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-Notif--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Notif--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Mark all as read | تحديد الكل كمقروء | Mark every notification as read, in place |
| All | الكل | Filter: all |
| New (3) | الجديدة (3) | Filter: unread only |
| The company confirmed your placement Rimal Software. Next: university approval. 10 min ago | أكدت الشركة التدريب رمال للبرمجيات. الخطوة التالية: موافقة الجامعة. قبل 10 دقائق | Open Approval and start tracker (`Student-Tracker`) |
| Revision requested: Weekly report 3 Rania Masri left feedback. 1 hour ago | مطلوب تعديل: التقرير الأسبوعي 3 أضافت رانيا المصري ملاحظات. قبل ساعة | Open Feedback and new version (`Student-Revise`) |
| New message from Sami Nasser Training group 2 hours ago | رسالة جديدة من سامي ناصر مجموعة التدريب قبل ساعتين | Open the training group conversation |
| A company supervisor was assigned Sami Nasser, Rimal Software Yesterday | تم تعيين مشرف الشركة سامي ناصر، رمال للبرمجيات أمس | Open Current training and supervisors (`Student-Training`) |
| Support replied to your ticket Add a company: Zaytoun Systems Yesterday | رد الدعم على التذكرة إضافة شركة: زيتون للأنظمة أمس | Open Ticket conversation (`Shared-Ticket`) |
| Training plan approved Both supervisors approved it. 3 January (phone only) | اعتماد خطة التدريب اعتمدها المشرفان. 3 كانون الثاني | Open Approved document (`Student-Approved`) |

### 372. Notifications menu (`Shared-NotifPanel`)

Latest notifications in a small panel on the web.

- **Approved**. Menu or panel. Menu item: Overview. Web only.
- Title: Notifications / الإشعارات
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-NotifPanel--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-NotifPanel--web-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-NotifPanel--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-NotifPanel--web-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Mark all as read | تحديد الكل كمقروء | Mark every notification as read, in place |
| The company confirmed your placement Rimal Software. Next: university approval. 10 min ago | أكدت الشركة التدريب رمال للبرمجيات. الخطوة التالية: موافقة الجامعة. قبل 10 دقائق | Open Approval and start tracker (`Student-Tracker`) |
| Revision requested: Weekly report 3 Rania Masri left feedback. 1 hour ago | مطلوب تعديل: التقرير الأسبوعي 3 أضافت رانيا المصري ملاحظات. قبل ساعة | Open Feedback and new version (`Student-Revise`) |
| New message from Sami Nasser Training group 2 hours ago | رسالة جديدة من سامي ناصر مجموعة التدريب قبل ساعتين | Open the training group conversation |
| A company supervisor was assigned Sami Nasser, Rimal Software Yesterday | تم تعيين مشرف الشركة سامي ناصر، رمال للبرمجيات أمس | Open Current training and supervisors (`Student-Training`) |
| See all notifications | عرض كل الإشعارات | Open Notifications page (`Shared-Notif`) |

### 374. No notifications (`Shared-NotifEmpty`)

Notifications page with nothing in it.

- **Approved**. Page state that appears by itself.
- Title: Notifications / الإشعارات
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-NotifEmpty--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-NotifEmpty--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-NotifEmpty--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-NotifEmpty--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-NotifEmpty--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-NotifEmpty--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-NotifEmpty--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-NotifEmpty--phone-ar.html)
- Sections: No notifications yet / لا توجد إشعارات بعد

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |

### 375. Access changed (`Shared-NotifDenied`)

Message for a notification the person can no longer open.

- **Approved**. Page state that appears by itself.
- Title: Notification / إشعار
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-NotifDenied--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-NotifDenied--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-NotifDenied--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-NotifDenied--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-NotifDenied--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-NotifDenied--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-NotifDenied--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-NotifDenied--phone-ar.html)
- Sections: You no longer have access to this / لم يعد الوصول متاحًا

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| Back to notifications | العودة إلى الإشعارات | Open Notifications page (`Shared-Notif`) |

## Page: Messages

### 379. Training group (`Shared-Group`)

Conversation of the student and both supervisors, with files.

- **Approved**. Page. Menu item: Messages 2.
- Title: Messages / الرسائل
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-Group--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Group--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-Group--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Group--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-Group--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Group--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-Group--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Group--phone-ar.html)
- Sections: Training group / مجموعة التدريب

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search conversations | بحث في المحادثات | search | No | Placeholder: Search conversations |
| Write a message | كتابة رسالة | text | No | Placeholder: Write a message |

| Control | Arabic | Result |
|---|---|---|
| New message | رسالة جديدة | Open the "New message" dialog |
| Training group 10:24 Sami: The plan for this week is attached. 2 | مجموعة التدريب 10:24 سامي: خطة هذا الأسبوع مرفقة. 2 | Open the training group conversation |
| RM Rania Masri 9:05 Please add the hours for week 3. | ر م رانيا المصري 9:05 يرجى إضافة ساعات الأسبوع الثالث. | Open the private conversation with this person |
| SN Sami Nasser Yesterday See you on Sunday. | س ن سامي ناصر أمس إلى اللقاء يوم الأحد. | Open the private conversation with this person |
| HK Huda Karam 3 January Your request was received. | ه ك هدى كرم 3 كانون الثاني تم استلام الطلب. | Open the private conversation with this person |
| week-3-plan.pdf PDF, 240 KB | week-3-plan.pdf 240 كيلوبايت، PDF | Open or download the file |
| Attach a file | إرفاق ملف | Choose a file to send with the message |
| Send | إرسال | Text or a file is required. Add the message to the conversation |

### 376. Conversation list (`Shared-MsgList`)

List of conversations on phones.

- **Approved**. Page. Menu item: Messages 2. Phone only.
- Title: Messages / الرسائل
- Pictures: [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-MsgList--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-MsgList--phone-ar.png)
- HTML: [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-MsgList--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-MsgList--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search conversations | بحث في المحادثات | search | No | Placeholder: Search conversations |

| Control | Arabic | Result |
|---|---|---|
| New message | رسالة جديدة | Open the "New message" dialog |
| Training group 10:24 Sami: The plan for this week is attached. 2 | مجموعة التدريب 10:24 سامي: خطة هذا الأسبوع مرفقة. 2 | Open the training group conversation |
| RM Rania Masri 9:05 Please add the hours for week 3. | ر م رانيا المصري 9:05 يرجى إضافة ساعات الأسبوع الثالث. | Open the private conversation with this person |
| SN Sami Nasser Yesterday See you on Sunday. | س ن سامي ناصر أمس إلى اللقاء يوم الأحد. | Open the private conversation with this person |
| HK Huda Karam 3 January Your request was received. | ه ك هدى كرم 3 كانون الثاني تم استلام الطلب. | Open the private conversation with this person |

### 377. No messages (`Shared-MsgEmpty`)

Messages page before any conversation.

- **Approved**. Page state that appears by itself. Menu item: Messages.
- Title: Messages / الرسائل
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-MsgEmpty--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-MsgEmpty--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-MsgEmpty--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-MsgEmpty--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-MsgEmpty--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-MsgEmpty--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-MsgEmpty--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-MsgEmpty--phone-ar.html)
- Sections: No messages yet / لا توجد رسائل بعد

### 378. New message (`Shared-NewMsg`)

Choice of a person connected to the training.

- **Approved**. Dialog (phone: sheet). Opens over `Shared-Group`. Menu item: Messages 2.
- Title: New message / رسالة جديدة
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-NewMsg--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-NewMsg--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-NewMsg--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-NewMsg--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-NewMsg--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-NewMsg--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-NewMsg--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-NewMsg--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| RM Rania Masri University supervisor | ر م رانيا المصري مشرفة الجامعة | radio | - |  |
| SN Sami Nasser Company supervisor | س ن سامي ناصر مشرف الشركة | radio | - |  |
| HK Huda Karam University coordinator | ه ك هدى كرم منسقة الجامعة | radio | - |  |

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Menu page "Messages" |
| Open conversation | فتح المحادثة | Open the conversation with the chosen person |

### 380. Private conversation, file did not upload (`Shared-Private`)

One-to-one conversation, with a file that did not upload.

- **Approved**. Page. Menu item: Messages 2.
- Title: Messages / الرسائل
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-Private--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Private--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-Private--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Private--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-Private--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Private--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-Private--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Private--phone-ar.html)
- Sections: Rania Masri / رانيا المصري

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Search conversations | بحث في المحادثات | search | No | Placeholder: Search conversations |
| Write a message | كتابة رسالة | text | No | Placeholder: Write a message |

| Control | Arabic | Result |
|---|---|---|
| New message | رسالة جديدة | Open the "New message" dialog |
| Training group 10:24 Sami: The plan for this week is attached. 2 | مجموعة التدريب 10:24 سامي: خطة هذا الأسبوع مرفقة. 2 | Open the training group conversation |
| RM Rania Masri 9:05 Please add the hours for week 3. | ر م رانيا المصري 9:05 يرجى إضافة ساعات الأسبوع الثالث. | Open the private conversation with this person |
| SN Sami Nasser Yesterday See you on Sunday. | س ن سامي ناصر أمس إلى اللقاء يوم الأحد. | Open the private conversation with this person |
| HK Huda Karam 3 January Your request was received. | ه ك هدى كرم 3 كانون الثاني تم استلام الطلب. | Open the private conversation with this person |
| weekly-report-3.pdf PDF, 310 KB | weekly-report-3.pdf 310 كيلوبايت، PDF | Open or download the file |
| photos.zip This file did not upload. | photos.zip لم يكتمل رفع الملف. | Open or download the file |
| Try again | إعادة المحاولة | Upload the file again |
| Remove file | إزالة الملف | Remove the chosen file |
| Attach a file | إرفاق ملف | Choose a file to send with the message |
| Send | إرسال | Text or a file is required. Add the message to the conversation |

### 381. Read-only conversation (`Shared-ReadOnly`)

Conversation of a completed training.

- **Approved**. Page. Menu item: Messages 2.
- Title: Read-only conversation / 
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-ReadOnly--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-ReadOnly--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-ReadOnly--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-ReadOnly--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-ReadOnly--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-ReadOnly--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-ReadOnly--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-ReadOnly--phone-ar.html)
- Alert (information): This training is completed, so the conversation is read-only. / اكتمل هذا التدريب، والمحادثة متاحة للقراءة فقط.

## Page: Support tickets

### 382. Support tickets (`Shared-Tickets`)

List of the person's own tickets.

- **Approved**. Page. Menu item: Support.
- Title: Support / الدعم
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-Tickets--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Tickets--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-Tickets--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Tickets--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-Tickets--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Tickets--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-Tickets--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Tickets--phone-ar.html)
- Table columns: Subject, Category, Sent, Status
- Status labels: In progress / قيد المعالجة (warning), Under review / قيد المراجعة (information), Resolved / تم الحل (success), Closed / مغلقة (neutral)

| Control | Arabic | Result |
|---|---|---|
| New ticket | تذكرة جديدة | Open New ticket (`Shared-NewTicket`) |
| Add a company: Zaytoun Systems | إضافة شركة: زيتون للأنظمة | Open the ticket in its present state: `Shared-TicketNew`, `Shared-Ticket` or `Shared-TicketResolved` |
| I cannot open my training plan | تعذّر فتح خطة التدريب | Open the same kind of page for this row |
| Question about my profile name | سؤال عن الاسم في الملف الشخصي | Open the same kind of page for this row |
| Page did not load | صفحة لم تُحمّل | Open Closed ticket (`Shared-TicketClosed`) |
| Add a company: Zaytoun Systems Missing company, 4 January In progress (phone only) | إضافة شركة: زيتون للأنظمة شركة غير موجودة، 4 كانون الثاني قيد المعالجة | Open the ticket in its present state: `Shared-TicketNew`, `Shared-Ticket` or `Shared-TicketResolved` |
| I cannot open my training plan Technical issue, 2 January Under review (phone only) | تعذّر فتح خطة التدريب مشكلة تقنية، 2 كانون الثاني قيد المراجعة | Open the same kind of page for this row |
| Question about my profile name Other, 20 December Resolved (phone only) | سؤال عن الاسم في الملف الشخصي أخرى، 20 كانون الأول تم الحل | Open the same kind of page for this row |
| Page did not load Technical issue, 11 December Closed (phone only) | صفحة لم تُحمّل مشكلة تقنية، 11 كانون الأول مغلقة | Open Closed ticket (`Shared-TicketClosed`) |

### 383. No tickets (`Shared-TicketEmpty`)

Support page before the first ticket.

- **Approved**. Page state that appears by itself. Menu item: Support.
- Title: Support / الدعم
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-TicketEmpty--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-TicketEmpty--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-TicketEmpty--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-TicketEmpty--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-TicketEmpty--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-TicketEmpty--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-TicketEmpty--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-TicketEmpty--phone-ar.html)
- Sections: No tickets yet / لا توجد تذاكر بعد

| Control | Arabic | Result |
|---|---|---|
| New ticket | تذكرة جديدة | Open New ticket (`Shared-NewTicket`) |

## Page: New ticket

### 384. New ticket (`Shared-NewTicket`)

Form with category, subject, description and file.

- **Approved**. Page. Menu item: Support.
- Title: New support ticket / تذكرة دعم جديدة
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-NewTicket--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-NewTicket--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-NewTicket--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-NewTicket--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-NewTicket--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-NewTicket--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-NewTicket--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-NewTicket--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What is it about? | موضوع الطلب | select | Yes |  |
| Subject | العنوان | text | Yes |  |
| What happened? | وصف المشكلة | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Add a file (optional) | إضافة ملف (اختياري) | Choose a file |
| Send ticket | إرسال التذكرة | Open Ticket sent (`Shared-TicketSent`) |
| Cancel | إلغاء | Menu page "Support" |

### 385. Ask to add a company (`Shared-Missing`)

Form to ask Masar to add a company.

- **Approved**. Page. Menu item: Support.
- Title: Ask to add a company / طلب إضافة شركة
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-Missing--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Missing--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-Missing--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Missing--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-Missing--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Missing--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-Missing--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Missing--phone-ar.html)
- Alert (information): Masar contacts the company and verifies it. It appears in Companies only after that. / يتواصل مسار مع الشركة ويتحقق منها، ثم تظهر في قائمة الشركات.

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| What is it about? | موضوع الطلب | select | Yes |  |
| Company name | اسم الشركة | text | Yes |  |
| Contact person | الشخص المسؤول | text | No |  |
| Phone | الهاتف | text | Yes |  |
| Email | البريد الإلكتروني | text | Yes |  |
| Website | الموقع الإلكتروني | text | No |  |
| Anything else we should know? | معلومات إضافية | text area | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Send request | إرسال الطلب | Open Ticket sent (`Shared-TicketSent`) |
| Cancel | إلغاء | Menu page "Support" |

### 386. Ticket sent (`Shared-TicketSent`)

Confirmation that the ticket was sent.

- **Approved**. Page. Menu item: Support.
- Title: Support / الدعم
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-TicketSent--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-TicketSent--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-TicketSent--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-TicketSent--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-TicketSent--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-TicketSent--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-TicketSent--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-TicketSent--phone-ar.html)
- Sections: Your ticket was sent / تم إرسال التذكرة

| Control | Arabic | Result |
|---|---|---|
| Back | رجوع | Close, or go back to the page before |
| View ticket | عرض التذكرة | Open the ticket in its present state: `Shared-TicketNew`, `Shared-Ticket` or `Shared-TicketResolved` |
| Back to support | العودة إلى الدعم | Menu page "Support" |

## Page: One ticket

### 388. Ticket conversation (`Shared-Ticket`)

Ticket with a reply from Masar support.

- **Approved**. Page. Menu item: Support.
- Title: Add a company: Zaytoun Systems / إضافة شركة: زيتون للأنظمة
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-Ticket--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Ticket--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-Ticket--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-Ticket--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-Ticket--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Ticket--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-Ticket--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-Ticket--phone-ar.html)
- Sections: Ticket details / تفاصيل التذكرة
- Status labels: In progress / قيد المعالجة (warning)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Write a message | كتابة رسالة | text | No | Placeholder: Write a message |

| Control | Arabic | Result |
|---|---|---|
| Attach a file | إرفاق ملف | Choose a file to send with the message |
| Send | إرسال | Text or a file is required. Add the message to the conversation |

### 387. Ticket, just sent (`Shared-TicketNew`)

Ticket just sent, without a reply.

- **Approved**. Page. Menu item: Support.
- Title: Add a company: Zaytoun Systems / إضافة شركة: زيتون للأنظمة
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-TicketNew--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-TicketNew--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-TicketNew--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-TicketNew--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-TicketNew--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-TicketNew--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-TicketNew--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-TicketNew--phone-ar.html)
- Sections: Ticket details / تفاصيل التذكرة
- Status labels: Submitted / مُرسلة (information)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Write a message | كتابة رسالة | text | No | Placeholder: Write a message |

| Control | Arabic | Result |
|---|---|---|
| Attach a file | إرفاق ملف | Choose a file to send with the message |
| Send | إرسال | Text or a file is required. Add the message to the conversation |

### 389. Ticket, resolved (`Shared-TicketResolved`)

Ticket marked as resolved.

- **Approved**. Page. Menu item: Support.
- Title: Add a company: Zaytoun Systems / إضافة شركة: زيتون للأنظمة
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-TicketResolved--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-TicketResolved--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-TicketResolved--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-TicketResolved--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-TicketResolved--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-TicketResolved--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-TicketResolved--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-TicketResolved--phone-ar.html)
- Sections: Ticket details / تفاصيل التذكرة
- Status labels: Resolved / تم الحل (success)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Write a message | كتابة رسالة | text | No | Placeholder: Write a message |

| Control | Arabic | Result |
|---|---|---|
| Attach a file | إرفاق ملف | Choose a file to send with the message |
| Send | إرسال | Text or a file is required. Add the message to the conversation |

### 390. Closed ticket (`Shared-TicketClosed`)

Closed ticket, read-only.

- **Approved**. Page. Menu item: Support.
- Title: Page did not load / صفحة لم تُحمّل
- Pictures: [Web, English](../06-visual-references/screens/02-shared-authenticated/Shared-TicketClosed--web-en.png) · [Web, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-TicketClosed--web-ar.png) · [Phone, English](../06-visual-references/screens/02-shared-authenticated/Shared-TicketClosed--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/02-shared-authenticated/Shared-TicketClosed--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/02-shared-authenticated/Shared-TicketClosed--web-en.html) · [Web, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-TicketClosed--web-ar.html) · [Phone, English](../06-visual-references/html/02-shared-authenticated/Shared-TicketClosed--phone-en.html) · [Phone, Arabic](../06-visual-references/html/02-shared-authenticated/Shared-TicketClosed--phone-ar.html)
- Status labels: Closed / مغلقة (neutral)
- Alert (information): This ticket is closed. Open a new ticket if you still need help. / هذه التذكرة مغلقة. يمكن فتح تذكرة جديدة عند الحاجة.

| Control | Arabic | Result |
|---|---|---|
| New ticket | تذكرة جديدة | Open New ticket (`Shared-NewTicket`) |
