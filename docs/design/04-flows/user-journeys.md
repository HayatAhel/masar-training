# User journeys

The ten essential journeys, step by step, as they run in the prototype. Names, dates and organizations are sample data. Screens that open automatically, or through an email, say so. The same data is in [`journeys.json`](journeys.json).

## 1. Register an organization / تسجيل جهة جديدة

Registration, admin check, first coordinator, staff invitation.

| Step | Who | Screen | What happens | Arabic |
|---|---|---|---|---|
| 1 | Visitor | [Choose account type](../06-visual-references/screens/01-public-and-authentication/Start--web-en.png) | A company representative starts here. Choose "I represent a company". | يبدأ ممثل الشركة من هنا. اختيار "أمثّل شركة". |
| 2 | Visitor | [Organization details](../06-visual-references/screens/01-public-and-authentication/Org1--web-en.png) | Check the organization details, then continue. | مراجعة بيانات الجهة ثم المتابعة. |
| 3 | Visitor | [Representative](../06-visual-references/screens/01-public-and-authentication/Org2--web-en.png) | Send the registration. | إرسال طلب التسجيل. |
| 4 | Visitor | [Confirm email](../06-visual-references/screens/01-public-and-authentication/ConfirmEmail--web-en.png) | Masar sends an email to confirm the address. *Then, outside this screen: Open the link in the email.* | يرسل مسار رسالة لتأكيد البريد. |
| 5 | Visitor | [Email confirmed](../06-visual-references/screens/01-public-and-authentication/EmailConfirmed--web-en.png) | The email is confirmed. View the status. | تم تأكيد البريد. عرض حالة الطلب. |
| 6 | Visitor | [Under review](../06-visual-references/screens/01-public-and-authentication/OrgReview--web-en.png) | Rimal Software now waits for a Masar administrator. | تنتظر رمال للبرمجيات الآن قرار مدير المنصة. |
| 7 | Platform administrator | [Registrations to review](../06-visual-references/screens/08-platform-administrator/Admin-Queue--web-en.png) | Open the registration of Rimal Software. | فتح طلب رمال للبرمجيات. |
| 8 | Platform administrator | [Check a registration](../06-visual-references/screens/08-platform-administrator/Admin-Registration--web-en.png) | The three checks are done. Verify the organization. Try clearing one check to see the error. | اكتملت خطوات التحقق الثلاث. توثيق الجهة. يمكن إلغاء خطوة لرؤية رسالة الخطأ. |
| 9 | Platform administrator | [Verify a company](../06-visual-references/screens/08-platform-administrator/Admin-VerifyCompany--web-en.png) | Confirm the verification. | تأكيد التوثيق. |
| 10 | Platform administrator | [Organization verified](../06-visual-references/screens/08-platform-administrator/Admin-Verified--web-en.png) | The activation link goes to Omar Khalil. | يصل رابط التفعيل إلى عمر خليل. |
| 11 | Visitor | [Verified, activate account](../06-visual-references/screens/01-public-and-authentication/OrgActivate--web-en.png) | Omar sets a password and activates the account. | يعيّن عمر كلمة المرور ويفعّل الحساب. |
| 12 | Company coordinator | [First time after verification](../06-visual-references/screens/06-company-coordinator/Company-HomeFirst--web-en.png) | Omar is the first coordinator. Open Staff. | عمر هو المنسق الأول. فتح صفحة الموظفين. |
| 13 | Company coordinator | [Staff list](../06-visual-references/screens/06-company-coordinator/Company-Staff--web-en.png) | Invite a company supervisor. | دعوة مشرف للشركة. |
| 14 | Company coordinator | [Invite staff](../06-visual-references/screens/06-company-coordinator/Company-InviteStaff--web-en.png) | Send the invitation. | إرسال الدعوة. |
| 15 | Company coordinator | [Staff list](../06-visual-references/screens/06-company-coordinator/Company-Staff--web-en.png) | The invitation is waiting for an answer. | الدعوة بانتظار القبول. |
| 16 | Visitor | [Staff invitation](../06-visual-references/screens/01-public-and-authentication/InviteStaff--web-en.png) | The supervisor opens the invitation and creates the account. | يفتح المشرف الدعوة وينشئ الحساب. |
| 17 | Company supervisor | [No trainees assigned yet](../06-visual-references/screens/07-company-supervisor/Trainer-NoTrainees--web-en.png) | The organization is verified, and its first supervisor is ready. | تم توثيق الجهة، وأصبح أول مشرف جاهزًا. |

## 2. Join as a student / انضمام طالبة

Account request, university approval, first sign-in.

| Step | Who | Screen | What happens | Arabic |
|---|---|---|---|---|
| 1 | Visitor | [Student request](../06-visual-references/screens/01-public-and-authentication/StudentRequest--web-en.png) | Lina asks for an account with a university email. | تطلب لينا حسابًا ببريدها الجامعي. |
| 2 | Visitor | [Student account, confirm email](../06-visual-references/screens/01-public-and-authentication/StudentConfirm--web-en.png) | Masar sends an email to confirm the address. *Then, outside this screen: Open the link in the email.* | يرسل مسار رسالة لتأكيد البريد. |
| 3 | Visitor | [Waiting for approval](../06-visual-references/screens/01-public-and-authentication/StudentPending--web-en.png) | The account waits for the university. | الحساب بانتظار موافقة الجامعة. |
| 4 | University coordinator | [Registration requests](../06-visual-references/screens/04-university-coordinator/Coordinator-Registrations--web-en.png) | Open the request of Lina Haddad. | فتح طلب لينا حداد. |
| 5 | University coordinator | [Review a registration](../06-visual-references/screens/04-university-coordinator/Coordinator-Registration--web-en.png) | Confirm the major, enter the student number, and approve the account. | تأكيد التخصص وإدخال الرقم الجامعي ثم الموافقة على الحساب. |
| 6 | University coordinator | [Registration requests](../06-visual-references/screens/04-university-coordinator/Coordinator-Registrations--web-en.png) | The request is answered, and an email goes to Lina. | تم الرد على الطلب، وتصل رسالة إلى لينا. |
| 7 | Visitor | [Approved, activate account](../06-visual-references/screens/01-public-and-authentication/StudentActivate--web-en.png) | Lina sets a password. | تعيّن لينا كلمة المرور. |
| 8 | Student | [Overview, no placement yet](../06-visual-references/screens/03-student/Student-Start--web-en.png) | The student dashboard shows the next step. | تعرض لوحة الطالبة الخطوة التالية. |

## 3. Join by university invitation / انضمام بدعوة من الجامعة

Invitation, account, first sign-in.

| Step | Who | Screen | What happens | Arabic |
|---|---|---|---|---|
| 1 | University coordinator | [Student invitations](../06-visual-references/screens/04-university-coordinator/Coordinator-Invitations--web-en.png) | The coordinator invites students by email. | تدعو المنسقة الطلبة بالبريد. |
| 2 | University coordinator | [Invite students](../06-visual-references/screens/04-university-coordinator/Coordinator-Invite--web-en.png) | Send the two invitations. | إرسال الدعوتين. |
| 3 | University coordinator | [Student invitations](../06-visual-references/screens/04-university-coordinator/Coordinator-Invitations--web-en.png) | The invitation of Lina is waiting. | دعوة لينا بانتظار القبول. |
| 4 | Visitor | [Student invitation](../06-visual-references/screens/01-public-and-authentication/InviteStudent--web-en.png) | Lina accepts, chooses her major and creates the account. | تقبل لينا الدعوة وتختار التخصص وتنشئ الحساب. |
| 5 | University coordinator | [Student invitations](../06-visual-references/screens/04-university-coordinator/Coordinator-Invitations--web-en.png) | Lina accepted. Open her row to confirm the major. | قبلت لينا الدعوة. فتح الصف لتأكيد التخصص. |
| 6 | University coordinator | [Confirm the major of an invited student](../06-visual-references/screens/04-university-coordinator/Coordinator-InvitedStudent--web-en.png) | Check the major, enter the student number, and confirm. | مراجعة التخصص وإدخال الرقم الجامعي ثم التأكيد. |
| 7 | University coordinator | [Student invitations](../06-visual-references/screens/04-university-coordinator/Coordinator-Invitations--web-en.png) | The student record is complete. | اكتمل سجل الطالبة. |
| 8 | Student | [Overview, no placement yet](../06-visual-references/screens/03-student/Student-Start--web-en.png) | The student dashboard is ready. | لوحة الطالبة جاهزة. |

## 4. Apply to a company until training starts / التقديم على شركة حتى بدء التدريب

Company search, application, both approvals, supervisors, start date.

| Step | Who | Screen | What happens | Arabic |
|---|---|---|---|---|
| 1 | Student | [Overview, no placement yet](../06-visual-references/screens/03-student/Student-Start--web-en.png) | Browse the verified companies. | تصفح الشركات الموثّقة. |
| 2 | Student | [Verified companies](../06-visual-references/screens/03-student/Student-Companies--web-en.png) | Open Rimal Software, which is accepting interns. | فتح رمال للبرمجيات، وهي تستقبل متدربين. |
| 3 | Student | [Company profile](../06-visual-references/screens/03-student/Student-Company--web-en.png) | Choose "Apply now". | اختيار "التقديم الآن". |
| 4 | Student | [Apply to a company](../06-visual-references/screens/03-student/Student-Apply--web-en.png) | The CV and transcript are attached. Send the application. Remove one first to see the error. | السيرة الذاتية وكشف العلامات مرفقان. إرسال الطلب. يمكن حذف أحدهما لرؤية رسالة الخطأ. |
| 5 | Student | [Application sent](../06-visual-references/screens/03-student/Student-ApplySent--web-en.png) | The application is sent. Open My applications. | تم إرسال الطلب. فتح طلبات التقديم. |
| 6 | Student | [My applications](../06-visual-references/screens/03-student/Student-Applications--web-en.png) | Lina can follow the answer here. | تتابع لينا الرد هنا. |
| 7 | Company coordinator | [Applications](../06-visual-references/screens/06-company-coordinator/Company-Applications--web-en.png) | Omar sees the application of Lina. Review it. | يرى عمر طلب لينا. مراجعة الطلب. |
| 8 | Company coordinator | [One application with documents](../06-visual-references/screens/06-company-coordinator/Company-Application--web-en.png) | Read the documents, then accept the student. | قراءة الوثائق ثم قبول الطالبة. |
| 9 | Company coordinator | [Accept and set the dates](../06-visual-references/screens/06-company-coordinator/Company-Accept--web-en.png) | Set the dates and the company supervisor, then send to the university. | تحديد التواريخ ومشرف الشركة، ثم الإرسال إلى الجامعة. |
| 10 | Company coordinator | [Student accepted](../06-visual-references/screens/06-company-coordinator/Company-Accepted--web-en.png) | Accepting counts as the company confirmation. Lina sends no second request. | القبول هو تأكيد الشركة، ولا ترسل لينا طلبًا ثانيًا. |
| 11 | University coordinator | [Requests waiting for approval](../06-visual-references/screens/04-university-coordinator/Coordinator-Queue--web-en.png) | The university sees the request, already confirmed by the company. Open it. | يصل الطلب إلى الجامعة مؤكدًا من الشركة. فتح الطلب. |
| 12 | University coordinator | [Review a training request](../06-visual-references/screens/04-university-coordinator/Coordinator-Request--web-en.png) | Approve the training. | الموافقة على التدريب. |
| 13 | University coordinator | [Assign a supervisor](../06-visual-references/screens/04-university-coordinator/Coordinator-Assign--web-en.png) | Assign Rania Masri as the university supervisor. | تعيين رانيا المصري مشرفة من الجامعة. |
| 14 | University coordinator | [Approved, before the start](../06-visual-references/screens/04-university-coordinator/Coordinator-Before--web-en.png) | Four of the five conditions are ready. Only the start date is left. | اكتملت أربعة شروط من خمسة، ويبقى تاريخ البدء. |
| 15 | Student | [Overview, waiting for the start date](../06-visual-references/screens/03-student/Student-HomeReady--web-en.png) | Lina is told when the training starts. Open the progress. | تعرف لينا موعد البدء. فتح صفحة التقدم. |
| 16 | Student | [Tracker, waiting for the start date](../06-visual-references/screens/03-student/Student-TrackerReady--web-en.png) | Nobody presses a start button. Masar starts the training when the date arrives. *Then, outside this screen: Move to 3 January, the start date.* | لا يوجد زر للبدء. يبدأ التدريب تلقائيًا في موعده. |
| 17 | Student | [Overview, first day of training](../06-visual-references/screens/03-student/Student-HomeNew--web-en.png) | The training is active. Open Attendance. | أصبح التدريب نشطًا. فتح صفحة الحضور. |
| 18 | Student | [Attendance, first day](../06-visual-references/screens/03-student/Student-AttendanceNew--web-en.png) | Attendance is open and ready for the first day. | الحضور مفتوح وجاهز لليوم الأول. |

## 5. Request an agreed placement / طلب تدريب متفق عليه

For students who agreed with the company outside Masar.

| Step | Who | Screen | What happens | Arabic |
|---|---|---|---|---|
| 1 | Student | [Company profile](../06-visual-references/screens/03-student/Student-Company--web-en.png) | Lina already agreed with this company. Choose "Request placement". | يوجد اتفاق مسبق مع الشركة. اختيار "طلب تدريب". |
| 2 | Student | [Placement request](../06-visual-references/screens/03-student/Student-Request--web-en.png) | Send the agreed dates. | إرسال التواريخ المتفق عليها. |
| 3 | Student | [Request sent](../06-visual-references/screens/03-student/Student-RequestSent--web-en.png) | Open the progress. | فتح صفحة التقدم. |
| 4 | Student | [Tracker, waiting for the company](../06-visual-references/screens/03-student/Student-TrackerRequested--web-en.png) | The company must confirm first. | يلزم تأكيد الشركة أولًا. |
| 5 | Company coordinator | [Requests to confirm](../06-visual-references/screens/06-company-coordinator/Company-Requests--web-en.png) | Open the request of Lina. | فتح طلب لينا. |
| 6 | Company coordinator | [Confirm a request](../06-visual-references/screens/06-company-coordinator/Company-Request--web-en.png) | Confirm the training. | تأكيد التدريب. |
| 7 | Company coordinator | [Assign a supervisor](../06-visual-references/screens/06-company-coordinator/Company-Assign--web-en.png) | Assign Sami Nasser as the company supervisor. | تعيين سامي ناصر مشرفًا من الشركة. |
| 8 | Company coordinator | [Before the start](../06-visual-references/screens/06-company-coordinator/Company-Before--web-en.png) | The company part is done. The request goes to the university. | اكتمل دور الشركة، وينتقل الطلب إلى الجامعة. |
| 9 | University coordinator | [Requests waiting for approval](../06-visual-references/screens/04-university-coordinator/Coordinator-Queue--web-en.png) | The university sees the request, already confirmed by the company. Open it. | يصل الطلب إلى الجامعة مؤكدًا من الشركة. فتح الطلب. |
| 10 | University coordinator | [Review a training request](../06-visual-references/screens/04-university-coordinator/Coordinator-Request--web-en.png) | Approve the training. | الموافقة على التدريب. |
| 11 | University coordinator | [Assign a supervisor](../06-visual-references/screens/04-university-coordinator/Coordinator-Assign--web-en.png) | Assign Rania Masri as the university supervisor. | تعيين رانيا المصري مشرفة من الجامعة. |
| 12 | University coordinator | [Approved, before the start](../06-visual-references/screens/04-university-coordinator/Coordinator-Before--web-en.png) | Four of the five conditions are ready. Only the start date is left. | اكتملت أربعة شروط من خمسة، ويبقى تاريخ البدء. |
| 13 | Student | [Overview, waiting for the start date](../06-visual-references/screens/03-student/Student-HomeReady--web-en.png) | Lina is told when the training starts. Open the progress. | تعرف لينا موعد البدء. فتح صفحة التقدم. |
| 14 | Student | [Tracker, waiting for the start date](../06-visual-references/screens/03-student/Student-TrackerReady--web-en.png) | Nobody presses a start button. Masar starts the training when the date arrives. *Then, outside this screen: Move to 3 January, the start date.* | لا يوجد زر للبدء. يبدأ التدريب تلقائيًا في موعده. |
| 15 | Student | [Overview, first day of training](../06-visual-references/screens/03-student/Student-HomeNew--web-en.png) | The training is active. Open Attendance. | أصبح التدريب نشطًا. فتح صفحة الحضور. |
| 16 | Student | [Attendance, first day](../06-visual-references/screens/03-student/Student-AttendanceNew--web-en.png) | Attendance is open and ready for the first day. | الحضور مفتوح وجاهز لليوم الأول. |

## 6. Record and correct attendance / تسجيل الحضور وتصحيحه

Daily entry, student progress, correction with a reason.

| Step | Who | Screen | What happens | Arabic |
|---|---|---|---|---|
| 1 | Company supervisor | [Overview](../06-visual-references/screens/07-company-supervisor/Trainer-Home--web-en.png) | Sami records attendance for today. | يسجّل سامي حضور اليوم. |
| 2 | Company supervisor | [Attendance for one day](../06-visual-references/screens/07-company-supervisor/Trainer-Daily--web-en.png) | Change the status or hours of Lina if you like, then save. More than 8 hours is refused. | يمكن تغيير حالة لينا أو ساعاتها، ثم الحفظ. لا يُقبل أكثر من 8 ساعات. |
| 3 | Company supervisor | [Attendance saved](../06-visual-references/screens/07-company-supervisor/Trainer-Saved--web-en.png) | The day is saved. The student and the university see it now. | تم حفظ اليوم، ويظهر الآن للطالبة والجامعة. |
| 4 | Student | [Attendance and hours](../06-visual-references/screens/03-student/Student-Attendance--web-en.png) | The new day is on top, and the hours changed. | يظهر اليوم الجديد في الأعلى وتغيّرت الساعات. |
| 5 | Company supervisor | [Attendance of one trainee](../06-visual-references/screens/07-company-supervisor/Trainer-TraineeAttendance--web-en.png) | A saved day changes only through a correction. Correct Sunday 17 January. | لا يتغير اليوم المحفوظ إلا بتصحيح. تصحيح الأحد 17 كانون الثاني. |
| 6 | Company supervisor | [Correct a day](../06-visual-references/screens/07-company-supervisor/Trainer-Correct--web-en.png) | A reason is required. Clear it to see the error, or save the correction. | السبب مطلوب. يمكن حذفه لرؤية رسالة الخطأ، أو حفظ التصحيح. |
| 7 | Company supervisor | [Attendance of one trainee](../06-visual-references/screens/07-company-supervisor/Trainer-TraineeAttendance--web-en.png) | The corrected hours are saved, with the old value and the reason. | تم حفظ الساعات المصححة مع القيمة السابقة والسبب. |
| 8 | Student | [Attendance and hours](../06-visual-references/screens/03-student/Student-Attendance--web-en.png) | Lina opens the corrected day. | تفتح لينا اليوم المصحّح. |
| 9 | Student | [Corrected day](../06-visual-references/screens/03-student/Student-Correction--web-en.png) | Lina sees the old hours, the new hours and the reason, and cannot change them. | ترى لينا الساعات السابقة والجديدة والسبب، ولا يمكنها التعديل. |

## 7. Send, review and revise a document / إرسال وثيقة ومراجعتها وتعديلها

First version, feedback, new version, both approvals.

| Step | Who | Screen | What happens | Arabic |
|---|---|---|---|---|
| 1 | Student | [Documents and deadlines](../06-visual-references/screens/03-student/Student-Documents--web-en.png) | Weekly report 3 is not submitted yet. Open it. | لم يُرسل التقرير الأسبوعي 3 بعد. فتح التقرير. |
| 2 | Student | [Send a document](../06-visual-references/screens/03-student/Student-Submit--web-en.png) | Choose the file, then send it. | اختيار الملف ثم إرساله. |
| 3 | Student | [Report sent, waiting for both supervisors](../06-visual-references/screens/03-student/Student-ReviewFirst--web-en.png) | Both supervisors must approve this version. | يلزم اعتماد المشرفين لهذه النسخة. |
| 4 | Company supervisor | [Documents to review](../06-visual-references/screens/07-company-supervisor/Trainer-Queue--web-en.png) | Sami opens the report. | يفتح سامي التقرير. |
| 5 | Company supervisor | [Review a document](../06-visual-references/screens/07-company-supervisor/Trainer-Review--web-en.png) | Approve the report. | الموافقة على التقرير. |
| 6 | Company supervisor | [Waiting for the university supervisor](../06-visual-references/screens/07-company-supervisor/Trainer-WaitingUniversity--web-en.png) | One approval is done. The university supervisor is next. | اكتملت الموافقة الأولى. الدور على مشرفة الجامعة. |
| 7 | University supervisor | [Documents to review](../06-visual-references/screens/05-university-supervisor/Supervisor-Queue--web-en.png) | Rania opens the report. | تفتح رانيا التقرير. |
| 8 | University supervisor | [Review a first version](../06-visual-references/screens/05-university-supervisor/Supervisor-ReviewFirst--web-en.png) | Ask for a change. | طلب تعديل. |
| 9 | University supervisor | [Ask for changes to a first version](../06-visual-references/screens/05-university-supervisor/Supervisor-AskChangesFirst--web-en.png) | Feedback is required. Send it. | الملاحظات مطلوبة. إرسالها. |
| 10 | University supervisor | [Documents to review](../06-visual-references/screens/05-university-supervisor/Supervisor-Queue--web-en.png) | The report goes back to Lina. | يعود التقرير إلى لينا. |
| 11 | Student | [Documents and deadlines](../06-visual-references/screens/03-student/Student-Documents--web-en.png) | The report now needs a revision. Open it. | أصبح التقرير بحاجة إلى تعديل. فتح التقرير. |
| 12 | Student | [Feedback and new version](../06-visual-references/screens/03-student/Student-Revise--web-en.png) | Read the feedback, choose the new file and send it. | قراءة الملاحظات، واختيار الملف الجديد، ثم إرساله. |
| 13 | Student | [New version sent, waiting for both supervisors](../06-visual-references/screens/03-student/Student-ReviewSecond--web-en.png) | Version 2 replaces version 1. Both supervisors review it again. | تحل النسخة 2 محل النسخة 1، ويراجعها المشرفان من جديد. |
| 14 | Company supervisor | [Documents to review](../06-visual-references/screens/07-company-supervisor/Trainer-Queue--web-en.png) | Sami opens version 2. | يفتح سامي النسخة 2. |
| 15 | Company supervisor | [Review a document](../06-visual-references/screens/07-company-supervisor/Trainer-Review--web-en.png) | Approve version 2. | الموافقة على النسخة 2. |
| 16 | Company supervisor | [Waiting for the university supervisor](../06-visual-references/screens/07-company-supervisor/Trainer-WaitingUniversity--web-en.png) | Only the university supervisor is left. | تبقى موافقة مشرفة الجامعة فقط. |
| 17 | University supervisor | [Documents to review](../06-visual-references/screens/05-university-supervisor/Supervisor-Queue--web-en.png) | Rania opens version 2. | تفتح رانيا النسخة 2. |
| 18 | University supervisor | [Review a document](../06-visual-references/screens/05-university-supervisor/Supervisor-Review--web-en.png) | Approve version 2. | الموافقة على النسخة 2. |
| 19 | University supervisor | [Approved by both supervisors](../06-visual-references/screens/05-university-supervisor/Supervisor-Final--web-en.png) | Both supervisors approved the same version. It is final. | اعتمد المشرفان النسخة نفسها، وأصبحت نهائية. |
| 20 | Student | [Documents and deadlines](../06-visual-references/screens/03-student/Student-Documents--web-en.png) | The report is approved. Open it. | اعتُمد التقرير. فتح التقرير. |
| 21 | Student | [Approved document](../06-visual-references/screens/03-student/Student-Approved--web-en.png) | Lina sees the approved version and both approvals. | ترى لينا النسخة المعتمدة والموافقتين. |

## 8. Notifications and messages / الإشعارات والرسائل

Notification, group conversation, attachment, history.

| Step | Who | Screen | What happens | Arabic |
|---|---|---|---|---|
| 1 | Student | [Overview, training in progress](../06-visual-references/screens/03-student/Student-Active--web-en.png) | Open the notifications, then the new message from Sami. | فتح الإشعارات، ثم الرسالة الجديدة من سامي. |
| 2 | Student | `Msg-g` | Write a message, attach a file and send it. | كتابة رسالة وإرفاق ملف ثم الإرسال. |
| 3 | University supervisor | `Msg-g` | Rania sees the message in the same group. Write an answer. | تظهر الرسالة لرانيا في المجموعة نفسها. كتابة رد. |
| 4 | Student | `Msg-g` | Lina sees the answer. Only the people of this training are in the group. | يظهر الرد للينا. تضم المجموعة أطراف هذا التدريب فقط. |
| 5 | Student | [History](../06-visual-references/screens/03-student/Student-History--web-en.png) | Older conversations stay with the completed training. Open Wadi Data. | تبقى المحادثات السابقة مع التدريب المكتمل. فتح وادي داتا. |
| 6 | Student | [Completed training, read-only](../06-visual-references/screens/03-student/Student-Archived--web-en.png) | Open Conversations. | فتح المحادثات. |
| 7 | Student | [Read-only conversation](../06-visual-references/screens/02-shared-authenticated/Shared-ReadOnly--web-en.png) | The old conversation can be read, but not changed. | يمكن قراءة المحادثة السابقة دون تغييرها. |

## 9. Ask support to add a company / طلب إضافة شركة عبر الدعم

Missing company, ticket, admin answer, resolved.

| Step | Who | Screen | What happens | Arabic |
|---|---|---|---|---|
| 1 | Student | [Company not found](../06-visual-references/screens/03-student/Student-NoCompany--web-en.png) | The company is not in Masar. Ask to add it. | الشركة غير موجودة في مسار. طلب إضافتها. |
| 2 | Student | [Ask to add a company](../06-visual-references/screens/02-shared-authenticated/Shared-Missing--web-en.png) | Send the details of the company. | إرسال بيانات الشركة. |
| 3 | Student | [Ticket sent](../06-visual-references/screens/02-shared-authenticated/Shared-TicketSent--web-en.png) | View the ticket. | عرض التذكرة. |
| 4 | Student | [Ticket, just sent](../06-visual-references/screens/02-shared-authenticated/Shared-TicketNew--web-en.png) | Lina follows the answer here. | تتابع لينا الرد هنا. |
| 5 | Platform administrator | [Support tickets](../06-visual-references/screens/08-platform-administrator/Admin-Tickets--web-en.png) | The administrator opens the ticket. | يفتح المدير التذكرة. |
| 6 | Platform administrator | [Request to add a company, new](../06-visual-references/screens/08-platform-administrator/Admin-MissingNew--web-en.png) | Invite the company to register. You can also write an answer. | دعوة الشركة للتسجيل. يمكن أيضًا كتابة رد. |
| 7 | Platform administrator | [Invite the company to register](../06-visual-references/screens/08-platform-administrator/Admin-InviteCompany--web-en.png) | Send the invitation. The student is not named. | إرسال الدعوة دون ذكر اسم الطالبة. |
| 8 | Platform administrator | [Request to add a company, new](../06-visual-references/screens/08-platform-administrator/Admin-MissingNew--web-en.png) | The company was verified later. Mark the ticket as resolved. | تم توثيق الشركة لاحقًا. وضع علامة تم الحل. |
| 9 | Platform administrator | [Mark the company request as resolved](../06-visual-references/screens/08-platform-administrator/Admin-ResolveMissing--web-en.png) | Send the last answer. | إرسال الرد الأخير. |
| 10 | Platform administrator | [Support tickets](../06-visual-references/screens/08-platform-administrator/Admin-Tickets--web-en.png) | The ticket leaves the open list. | تخرج التذكرة من القائمة المفتوحة. |
| 11 | Student | [Support tickets](../06-visual-references/screens/02-shared-authenticated/Shared-Tickets--web-en.png) | Lina opens the resolved ticket. | تفتح لينا التذكرة المحلولة. |
| 12 | Student | [Ticket, resolved](../06-visual-references/screens/02-shared-authenticated/Shared-TicketResolved--web-en.png) | The answer and the new status are here. | يظهر الرد والحالة الجديدة هنا. |

## 10. Complete and archive a training / إنهاء التدريب وأرشفته

Final report, final approval, archive, student history.

| Step | Who | Screen | What happens | Arabic |
|---|---|---|---|---|
| 1 | Student | [Overview, final report needed](../06-visual-references/screens/03-student/Student-HomeFinishing--web-en.png) | All 160 hours are done. Open the training. | اكتملت الساعات 160. فتح التدريب. |
| 2 | Student | [Finishing requirements](../06-visual-references/screens/03-student/Student-Finishing--web-en.png) | The final report is the last requirement. | التقرير النهائي هو آخر المتطلبات. |
| 3 | Student | [Send a document](../06-visual-references/screens/03-student/Student-Submit--web-en.png) | Choose the file, then send it. | اختيار الملف ثم إرساله. |
| 4 | Student | [Finishing, report under review](../06-visual-references/screens/03-student/Student-FinishingSent--web-en.png) | Sami has approved the report. Rania is next. | اعتمد سامي التقرير، والدور على رانيا. |
| 5 | University supervisor | [Documents to review](../06-visual-references/screens/05-university-supervisor/Supervisor-Queue--web-en.png) | Open the final report. | فتح التقرير النهائي. |
| 6 | University supervisor | [Review a first version](../06-visual-references/screens/05-university-supervisor/Supervisor-ReviewFirst--web-en.png) | Approve the final report. | الموافقة على التقرير النهائي. |
| 7 | University supervisor | [Approved by both supervisors](../06-visual-references/screens/05-university-supervisor/Supervisor-Final--web-en.png) | All documents are approved now. | اعتُمدت كل الوثائق الآن. |
| 8 | University coordinator | [Trainings in progress](../06-visual-references/screens/04-university-coordinator/Coordinator-Active--web-en.png) | The training of Lina is ready to complete. Open it. | تدريب لينا جاهز للإنهاء. فتح التدريب. |
| 9 | University coordinator | [Ready for final approval](../06-visual-references/screens/04-university-coordinator/Coordinator-Finish--web-en.png) | Hours and documents are approved. Complete the training. | الساعات والوثائق معتمدة. إنهاء التدريب. |
| 10 | University coordinator | [Complete a training](../06-visual-references/screens/04-university-coordinator/Coordinator-Complete--web-en.png) | Confirm. After this, nothing can change. | التأكيد. لا يمكن تغيير شيء بعد ذلك. |
| 11 | University coordinator | [Archive](../06-visual-references/screens/04-university-coordinator/Coordinator-Archive--web-en.png) | The training is in the archive. Open it. | انتقل التدريب إلى الأرشيف. فتحه. |
| 12 | University coordinator | [Archived training, read-only](../06-visual-references/screens/04-university-coordinator/Coordinator-Archived--web-en.png) | The record is read-only. | السجل للقراءة فقط. |
| 13 | Student | [Overview, training completed](../06-visual-references/screens/03-student/Student-HomeDone--web-en.png) | Lina is told that the training is completed. Open the history. | يصل خبر اكتمال التدريب إلى لينا. فتح السجل. |
| 14 | Student | [History](../06-visual-references/screens/03-student/Student-History--web-en.png) | Open the completed training. | فتح التدريب المكتمل. |
| 15 | Student | [Completed training, read-only](../06-visual-references/screens/03-student/Student-Archived--web-en.png) | Lina keeps read-only access to the hours, documents and result. | تبقى الساعات والوثائق والنتيجة متاحة للينا للقراءة فقط. |
