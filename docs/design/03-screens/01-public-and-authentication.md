# Public pages and authentication

**Who:** Everyone who is not signed in: visitors, organization representatives, students asking for an account, and people with an invitation.

**Goal:** Explain Masar, let organizations register and students ask for an account, and sign people in.

12 pages, 38 screens. All approved.

A page is one thing to build. Its other screens are states, versions or dialogs of it.

## Layout

Web: Calypso side panel and a centered form. Phone: logo, language and a step bar above the form. The landing page has its own layout.

## Rules

- The landing page says that Masar manages placements. It is not a job board.
- An organization registers in three steps: organization, representative, confirm email. Then an administrator checks it.
- Students and representatives set a password only after approval. Until then they follow their status through an emailed link.
- Staff cannot register by themselves. They accept an invitation, and the role is shown before they accept.
- A person who already has an account signs in to accept an invitation. No second account is made.
- Sign-in errors never say whether the email or the password was wrong.
- Message pages are centered, with the icon at the top center.

## Pages

| Page | Screens |
|---|---|
| [Landing page](#page-landing-page) | `Landing`, `Menu` |
| [Legal pages](#page-legal-pages) | `Privacy`, `Terms` |
| [Choose account type](#page-choose-account-type) | `Start` |
| [Organization registration](#page-organization-registration) | `Org1`, `Org2`, `ConfirmEmail`, `EmailConfirmed` |
| [Organization registration status](#page-organization-registration-status) | `OrgReview`, `OrgCorrection`, `OrgRejected`, `OrgWithdraw`, `OrgWithdrawn` |
| [Student account request](#page-student-account-request) | `StudentRequest`, `StudentConfirm` |
| [Student account request status](#page-student-account-request-status) | `StudentPending`, `StudentCancel`, `StudentCancelled`, `StudentRejected` |
| [Activate account](#page-activate-account) | `OrgActivate`, `StudentActivate` |
| [Accept an invitation](#page-accept-an-invitation) | `InviteStudent`, `InviteStaff`, `InviteExisting`, `InviteExpired` |
| [Sign in](#page-sign-in) | `SignIn`, `SignInError`, `SignedOut`, `AccountOff` |
| [Password recovery](#page-password-recovery) | `Forgot`, `ResetSent`, `NewPassword`, `PasswordChanged`, `LinkExpired` |
| [System messages](#page-system-messages) | `NoAccess`, `NotFound`, `Error` |

Names, dates and numbers in the screens are sample data. Exact sizes: `../02-components/components.md` and the HTML files.

## Page: Landing page

### 1. Landing page (`Landing`)

Public home page: what Masar does, how a placement works, benefits for students, universities and companies, footer links.

- **Approved**. Page.
- Title: Field training on one clear path / التدريب الميداني على مسار واحد واضح
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/Landing--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/Landing--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/Landing--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/Landing--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/Landing--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/Landing--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/Landing--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/Landing--phone-ar.html)
- Sections: Training starts when five things are ready / يبدأ التدريب عند اكتمال خمسة شروط; Company confirms / موافقة الشركة; University approves / موافقة الجامعة; University supervisor / مشرف الجامعة; Company supervisor / مشرف الشركة; Start date / تاريخ البدء; Three sides, one shared record / ثلاثة أطراف وسجل واحد مشترك; Students / الطلبة; Universities / الجامعات; Companies / الشركات; Everyone on Masar is verified / كل مستخدم في مسار موثّق; Organizations are checked / التحقق من الجهات; Students are approved / اعتماد الطلبة; Staff are invited / دعوة الموظفين; Bring your training onto one path / اجمع تدريبك في مسار واحد

| Control | Arabic | Result |
|---|---|---|
| Sign in | تسجيل الدخول | Open Sign in (`SignIn`) |
| Get started | ابدأ الآن | Open Choose account type (`Start`) |
| How it works | كيف يعمل مسار | Scroll to "How it works" on the landing page |
| Request a student account | طلب حساب طالب | Open Student request (`StudentRequest`) |
| Register a university | تسجيل جامعة | Open Organization details (`Org1`) |
| Register a company | تسجيل شركة | Open Organization details (`Org1`) |
| Privacy | الخصوصية | Open Privacy (`Privacy`) |
| Terms | الشروط | Open Terms (`Terms`) |
| Open menu (phone only) | فتح القائمة | Open Phone menu (`Menu`) |

### 2. Phone menu (`Menu`)

Menu that opens from the landing page on phones: get started, sign in, language.

- **Approved**. Page. Phone only.
- Title: Phone menu / 
- Pictures: [Phone, English](../06-visual-references/screens/01-public-and-authentication/Menu--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/Menu--phone-ar.png)
- HTML: [Phone, English](../06-visual-references/html/01-public-and-authentication/Menu--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/Menu--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close menu | إغلاق القائمة | Open Landing page (`Landing`) |
| Get started | ابدأ الآن | Open Choose account type (`Start`) |
| Sign in | تسجيل الدخول | Open Sign in (`SignIn`) |

## Page: Legal pages

### 3. Privacy (`Privacy`)

What Masar stores and who sees it. Draft text for you to review.

- **Approved**. Page.
- Title: Privacy / الخصوصية
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/Privacy--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/Privacy--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/Privacy--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/Privacy--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/Privacy--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/Privacy--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/Privacy--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/Privacy--phone-ar.html)
- Sections: What we keep / البيانات المحفوظة; Why we keep it / سبب حفظ البيانات; Who can see it / من يمكنه الاطلاع; How long we keep it / مدة الحفظ; Your choices / الخيارات المتاحة; Contact / التواصل
- Status labels: Draft text for review / نص أولي للمراجعة (warning)

| Control | Arabic | Result |
|---|---|---|
| Back to the home page | العودة إلى الصفحة الرئيسية | Open Landing page (`Landing`) |
| Masar (phone only) | مسار | Open Landing page (`Landing`) |

### 4. Terms (`Terms`)

Rules for using Masar. Draft text for you to review.

- **Approved**. Page.
- Title: Terms / الشروط
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/Terms--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/Terms--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/Terms--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/Terms--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/Terms--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/Terms--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/Terms--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/Terms--phone-ar.html)
- Sections: Who can use Masar / من يمكنه الاستخدام; Your account / الحساب; What Masar does / دور مسار; Documents and messages / الوثائق والرسائل; Ending access / إيقاف الوصول; Contact / التواصل
- Status labels: Draft text for review / نص أولي للمراجعة (warning)

| Control | Arabic | Result |
|---|---|---|
| Back to the home page | العودة إلى الصفحة الرئيسية | Open Landing page (`Landing`) |
| Masar (phone only) | مسار | Open Landing page (`Landing`) |

## Page: Choose account type

### 5. Choose account type (`Start`)

Choice between student, university and company before creating an account.

- **Approved**. Page.
- Title: How will you use Masar? / كيف سيكون استخدامك لمسار؟
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/Start--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/Start--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/Start--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/Start--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/Start--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/Start--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/Start--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/Start--phone-ar.html)
- Alert (information): University and company staff join by invitation. Open the link in your invitation email. / ينضم موظفو الجامعات والشركات بدعوة، عبر الرابط في رسالة الدعوة.

| Control | Arabic | Result |
|---|---|---|
| I am a student Your university approves your account. | طالب أو طالبة تعتمد الجامعة الحساب. | Open Student request (`StudentRequest`) |
| I represent a university Masar verifies your university first. | ممثل جامعة يتحقق مسار من الجامعة أولًا. | Open Organization details (`Org1`) |
| I represent a company Masar verifies your company first. | ممثل شركة يتحقق مسار من الشركة أولًا. | Open Organization details (`Org1`) |
| Sign in | تسجيل الدخول | Open Sign in (`SignIn`) |

## Page: Organization registration

### 6. Organization details (`Org1`)

Step 1: organization type, official names in Arabic and English, website, registration number.

- **Approved**. Page.
- Title: Tell us about your organization / بيانات الجهة
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/Org1--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/Org1--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/Org1--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/Org1--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/Org1--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/Org1--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/Org1--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/Org1--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Official name in English | الاسم الرسمي بالعربية | text | Yes |  |
| Official name in Arabic | الاسم الرسمي بالإنجليزية | text | Yes |  |
| Website | الموقع الإلكتروني | text | Yes |  |
| Official email | البريد الإلكتروني الرسمي | text | Yes | Hint: Use your organization’s own domain. / من نطاق الجهة نفسها. |
| Registration number | رقم التسجيل | text | No |  |
| City | المدينة | select | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| University | جامعة | Select this option |
| Company | شركة | Select this option |
| Continue | متابعة | Open Representative (`Org2`) |

### 7. Representative (`Org2`)

Step 2: name, position and work email of the first coordinator, with proof of authority.

- **Approved**. Page.
- Title: Who represents the organization? / من يمثل الجهة؟
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/Org2--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/Org2--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/Org2--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/Org2--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/Org2--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/Org2--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/Org2--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/Org2--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Full name | الاسم الكامل | text | Yes |  |
| Position | المسمى الوظيفي | text | Yes |  |
| Work email | البريد الإلكتروني للعمل | text | Yes | Hint: We will send a link to confirm this address. / سيصل إليه رابط لتأكيد العنوان. |
| I am authorized to represent this organization. | أنا مفوض بتمثيل هذه الجهة. | checkbox | - |  |

| Control | Arabic | Result |
|---|---|---|
| Choose a file | اختيار ملف | Choose a file |
| Send registration | إرسال الطلب | Open Confirm email (`ConfirmEmail`) |
| Back | رجوع | Open Organization details (`Org1`) |

### 8. Confirm email (`ConfirmEmail`)

Step 3: message to open the link sent by email, with send again and change email.

- **Approved**. Page.
- Title: Confirm your email / تأكيد البريد الإلكتروني
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/ConfirmEmail--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/ConfirmEmail--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/ConfirmEmail--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/ConfirmEmail--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/ConfirmEmail--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/ConfirmEmail--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/ConfirmEmail--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/ConfirmEmail--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Send again | إعادة الإرسال | Stay on the page and show the message "Sent" |
| Change email | تغيير البريد | Open Representative (`Org2`) |

### 9. Email confirmed (`EmailConfirmed`)

Confirmation that the email works and the registration went to the Masar team.

- **Approved**. Page state that appears by itself.
- Title: Your email is confirmed / تم تأكيد البريد الإلكتروني
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/EmailConfirmed--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/EmailConfirmed--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/EmailConfirmed--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/EmailConfirmed--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/EmailConfirmed--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/EmailConfirmed--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/EmailConfirmed--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/EmailConfirmed--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| View registration status | عرض حالة الطلب | Open Under review (`OrgReview`) |

## Page: Organization registration status

### 10. Under review (`OrgReview`)

Status page while a Masar administrator checks the organization.

- **Approved**. Page.
- Title: We are checking your organization / نتحقق من بيانات الجهة
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/OrgReview--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/OrgReview--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/OrgReview--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/OrgReview--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/OrgReview--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/OrgReview--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/OrgReview--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/OrgReview--phone-ar.html)
- Status labels: Under review / قيد المراجعة (information)

| Control | Arabic | Result |
|---|---|---|
| Withdraw registration | سحب الطلب | Open Withdraw the registration (`OrgWithdraw`) |

### 11. Correction required (`OrgCorrection`)

Status page with the administrator's note and the detail to correct.

- **Approved**. Page state that appears by itself.
- Title: We need one correction / مطلوب تصحيح واحد
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/OrgCorrection--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/OrgCorrection--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/OrgCorrection--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/OrgCorrection--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/OrgCorrection--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/OrgCorrection--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/OrgCorrection--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/OrgCorrection--phone-ar.html)
- Sections: Note from Masar / ملاحظة من مسار
- Status labels: Correction required / مطلوب تصحيح (warning)
- Alert (warning): The registration number does not match the company name. Please check it. / رقم التسجيل لا يطابق اسم الشركة. يرجى التحقق منه.

| Control | Arabic | Result |
|---|---|---|
| Update registration | تعديل الطلب | Open Organization details (`Org1`) |

### 12. Rejected (`OrgRejected`)

Status page with the reason and a way to start again or contact support.

- **Approved**. Page state that appears by itself.
- Title: We could not verify this organization / تعذر التحقق من الجهة
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/OrgRejected--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/OrgRejected--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/OrgRejected--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/OrgRejected--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/OrgRejected--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/OrgRejected--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/OrgRejected--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/OrgRejected--phone-ar.html)
- Sections: Reason / السبب
- Status labels: Rejected / مرفوض (error)
- Alert (error): We found no official record of this company. / لم نجد سجلًا رسميًا لهذه الشركة.

| Control | Arabic | Result |
|---|---|---|
| Start a new registration | بدء طلب جديد | Open Organization details (`Org1`) |

### 14. Withdraw the registration (`OrgWithdraw`)

Confirmation before an organization withdraws its registration.

- **Approved**. Dialog (phone: sheet). Opens over `OrgReview`.
- Title: Withdraw this registration? / سحب طلب التسجيل؟
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/OrgWithdraw--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/OrgWithdraw--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/OrgWithdraw--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/OrgWithdraw--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/OrgWithdraw--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/OrgWithdraw--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/OrgWithdraw--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/OrgWithdraw--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Under review (`OrgReview`) |
| Withdraw registration | سحب الطلب | Open The registration is withdrawn (`OrgWithdrawn`) |
| Keep registration | إبقاء الطلب | Open Under review (`OrgReview`) |

### 15. The registration is withdrawn (`OrgWithdrawn`)

Final message after the registration is withdrawn.

- **Approved**. Page.
- Title: Your registration is withdrawn / تم سحب طلب التسجيل
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/OrgWithdrawn--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/OrgWithdrawn--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/OrgWithdrawn--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/OrgWithdrawn--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/OrgWithdrawn--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/OrgWithdrawn--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/OrgWithdrawn--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/OrgWithdrawn--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Start a new registration | بدء طلب جديد | Open Organization details (`Org1`) |
| Back to the home page | العودة إلى الصفحة الرئيسية | Open Landing page (`Landing`) |

## Page: Student account request

### 16. Student request (`StudentRequest`)

Form with name, university email, university and major.

- **Approved**. Page.
- Title: Request a student account / طلب حساب طالب
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/StudentRequest--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentRequest--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/StudentRequest--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentRequest--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/StudentRequest--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/StudentRequest--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/StudentRequest--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/StudentRequest--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Full name | الاسم الكامل | text | Yes |  |
| University email | البريد الجامعي | text | Yes | Hint: Personal email addresses are not accepted. / لا يُقبل البريد الشخصي. |
| University | الجامعة | select | Yes | Hint: Not listed? Your university must register on Masar first. / غير موجودة؟ يجب أن تسجّل الجامعة في مسار أولًا. |
| Major | التخصص | select | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Send request | إرسال الطلب | Open Student account, confirm email (`StudentConfirm`) |

### 17. Student account, confirm email (`StudentConfirm`)

Step 2: message to open the link sent to the university email.

- **Approved**. Page.
- Title: Confirm your email / تأكيد البريد الإلكتروني
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/StudentConfirm--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentConfirm--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/StudentConfirm--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentConfirm--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/StudentConfirm--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/StudentConfirm--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/StudentConfirm--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/StudentConfirm--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Send again | إعادة الإرسال | Stay on the page and show the message "Sent" |
| Change email | تغيير البريد | Open Student request (`StudentRequest`) |

## Page: Student account request status

### 18. Waiting for approval (`StudentPending`)

Status page while the university reviews the student's request.

- **Approved**. Page state that appears by itself.
- Title: Your university is reviewing your request / طلبك قيد المراجعة لدى الجامعة
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/StudentPending--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentPending--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/StudentPending--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentPending--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/StudentPending--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/StudentPending--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/StudentPending--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/StudentPending--phone-ar.html)
- Status labels: Waiting for approval / بانتظار الموافقة (information)

| Control | Arabic | Result |
|---|---|---|
| Cancel request | إلغاء الطلب | Open Cancel the account request (`StudentCancel`) |

### 19. Cancel the account request (`StudentCancel`)

Confirmation before the student cancels the account request.

- **Approved**. Dialog (phone: sheet). Opens over `StudentPending`.
- Title: Cancel your account request? / إلغاء طلب الحساب؟
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/StudentCancel--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentCancel--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/StudentCancel--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentCancel--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/StudentCancel--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/StudentCancel--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/StudentCancel--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/StudentCancel--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Close | إغلاق | Open Waiting for approval (`StudentPending`) |
| Cancel request | إلغاء الطلب | Open The account request is cancelled (`StudentCancelled`) |
| Keep request | إبقاء الطلب | Open Waiting for approval (`StudentPending`) |

### 20. The account request is cancelled (`StudentCancelled`)

Final message after the request is cancelled.

- **Approved**. Page.
- Title: Your request is cancelled / تم إلغاء الطلب
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/StudentCancelled--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentCancelled--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/StudentCancelled--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentCancelled--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/StudentCancelled--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/StudentCancelled--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/StudentCancelled--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/StudentCancelled--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Send a new request | إرسال طلب جديد | Open Student request (`StudentRequest`) |
| Back to the home page | العودة إلى الصفحة الرئيسية | Open Landing page (`Landing`) |

### 21. Request rejected (`StudentRejected`)

Status page with the university's reason and a way to send a new request.

- **Approved**. Page state that appears by itself.
- Title: Your university did not approve this request / لم توافق الجامعة على الطلب
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/StudentRejected--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentRejected--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/StudentRejected--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentRejected--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/StudentRejected--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/StudentRejected--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/StudentRejected--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/StudentRejected--phone-ar.html)
- Sections: Reason / السبب
- Status labels: Rejected / مرفوض (error)
- Alert (error): You are registered in Computer Science, not Software Engineering. / التخصص المسجّل هو علم الحاسوب وليس هندسة البرمجيات.

| Control | Arabic | Result |
|---|---|---|
| Send a new request | إرسال طلب جديد | Open Student request (`StudentRequest`) |

## Page: Activate account

### 13. Verified, activate account (`OrgActivate`)

Approved organization: the first coordinator sets a password.

- **Approved**. Page state that appears by itself.
- Title: Rimal Software is verified / تم توثيق رمال للبرمجيات
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/OrgActivate--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/OrgActivate--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/OrgActivate--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/OrgActivate--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/OrgActivate--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/OrgActivate--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/OrgActivate--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/OrgActivate--phone-ar.html)
- Status labels: Verified / موثّقة (success)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Email | البريد الإلكتروني | text | - | Read only |
| Password | كلمة المرور | password | Yes | Hint: Use at least 10 characters. / 10 أحرف على الأقل. |
| Repeat password | إعادة كلمة المرور | password | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Show password | إظهار كلمة المرور | Show or hide the password |
| Activate account | تفعيل الحساب | Open First time after verification (`Company-HomeFirst`) |

### 22. Approved, activate account (`StudentActivate`)

Approved request: the student sets a password.

- **Approved**. Page state that appears by itself.
- Title: Welcome to Masar, Lina / أهلًا بك في مسار يا لينا
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/StudentActivate--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentActivate--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/StudentActivate--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/StudentActivate--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/StudentActivate--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/StudentActivate--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/StudentActivate--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/StudentActivate--phone-ar.html)
- Status labels: Approved / تمت الموافقة (success)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Password | كلمة المرور | password | Yes | Hint: Use at least 10 characters. / 10 أحرف على الأقل. |
| Repeat password | إعادة كلمة المرور | password | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Show password | إظهار كلمة المرور | Show or hide the password |
| Activate account | تفعيل الحساب | Open Overview, no placement yet (`Student-Start`) |

## Page: Accept an invitation

### 23. Student invitation (`InviteStudent`)

Student accepts a university invitation, chooses the major and creates the account.

- **Approved**. Page state that appears by itself.
- Title: Your university invited you / دعوة من جامعتك
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/InviteStudent--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/InviteStudent--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/InviteStudent--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/InviteStudent--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/InviteStudent--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/InviteStudent--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/InviteStudent--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/InviteStudent--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| University email | البريد الجامعي | text | - | Read only |
| Full name | الاسم الكامل | text | Yes |  |
| Major | التخصص | select | Yes | Hint: Your university confirms it. / تؤكده الجامعة بعد القبول. |
| Password | كلمة المرور | password | Yes | Hint: Use at least 10 characters. / 10 أحرف على الأقل. |
| Repeat password | إعادة كلمة المرور | password | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Show password | إظهار كلمة المرور | Show or hide the password |
| Accept and create account | قبول الدعوة وإنشاء الحساب | Open Overview, no placement yet (`Student-Start`) |

### 24. Staff invitation (`InviteStaff`)

Staff member accepts an invitation and creates the account, with the role shown.

- **Approved**. Page state that appears by itself.
- Title: You are invited to join / دعوة للانضمام إلى مسار
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/InviteStaff--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/InviteStaff--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/InviteStaff--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/InviteStaff--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/InviteStaff--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/InviteStaff--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/InviteStaff--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/InviteStaff--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Email | البريد الإلكتروني | text | - | Read only; Hint: The invitation belongs to this address. / الدعوة مخصصة لهذا العنوان. |
| Full name | الاسم الكامل | text | Yes |  |
| Password | كلمة المرور | password | Yes | Hint: Use at least 10 characters. / 10 أحرف على الأقل. |
| Repeat password | إعادة كلمة المرور | password | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Show password | إظهار كلمة المرور | Show or hide the password |
| Accept and create account | قبول الدعوة وإنشاء الحساب | Open No trainees assigned yet (`Trainer-NoTrainees`) |

### 25. Invitation, existing account (`InviteExisting`)

Person who already has an account signs in to add a new role.

- **Approved**. Page state that appears by itself.
- Title: Add a role to your account / إضافة دور إلى حسابك
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/InviteExisting--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/InviteExisting--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/InviteExisting--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/InviteExisting--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/InviteExisting--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/InviteExisting--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/InviteExisting--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/InviteExisting--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Password | كلمة المرور | password | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Show password | إظهار كلمة المرور | Show or hide the password |
| Sign in and accept | تسجيل الدخول والقبول | Open Overview (`Supervisor-Home`) |

### 26. Invitation no longer valid (`InviteExpired`)

Message that the invitation ended or was cancelled.

- **Approved**. Page state that appears by itself.
- Title: This invitation is no longer valid / هذه الدعوة لم تعد صالحة
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/InviteExpired--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/InviteExpired--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/InviteExpired--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/InviteExpired--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/InviteExpired--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/InviteExpired--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/InviteExpired--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/InviteExpired--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Go to sign in | الذهاب لتسجيل الدخول | Open Sign in (`SignIn`) |

## Page: Sign in

### 27. Sign in (`SignIn`)

Email and password form with links to recovery and registration.

- **Approved**. Page.
- Title: Sign in / تسجيل الدخول
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/SignIn--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/SignIn--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/SignIn--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/SignIn--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/SignIn--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/SignIn--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/SignIn--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/SignIn--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Email | البريد الإلكتروني | text | Yes | Placeholder: name@university.example |
| Password | كلمة المرور | password | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Show password | إظهار كلمة المرور | Show or hide the password |
| Forgot your password? | نسيت كلمة المرور؟ | Open Forgot password (`Forgot`) |
| Sign in | تسجيل الدخول | Check the details. If they are wrong: Sign in, wrong details (`SignInError`). If right: the Overview of the person's role |
| Get started | ابدأ الآن | Open Choose account type (`Start`) |

### 28. Sign in, wrong details (`SignInError`)

The sign-in form after a wrong email or password.

- **Approved**. Page.
- Title: Sign in / تسجيل الدخول
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/SignInError--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/SignInError--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/SignInError--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/SignInError--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/SignInError--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/SignInError--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/SignInError--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/SignInError--phone-ar.html)
- Alert (error): The email or password is not correct. Check both and try again. / البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى التحقق والمحاولة مجددًا.

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Email | البريد الإلكتروني | text | Yes | Placeholder: name@university.example |
| Password | كلمة المرور | password | Yes |  |

| Control | Arabic | Result |
|---|---|---|
| Show password | إظهار كلمة المرور | Show or hide the password |
| Forgot your password? | نسيت كلمة المرور؟ | Open Forgot password (`Forgot`) |
| Sign in | تسجيل الدخول | Check the details. If they are wrong: Sign in, wrong details (`SignInError`). If right: the Overview of the person's role |
| Get started | ابدأ الآن | Open Choose account type (`Start`) |

### 34. Signed out (`SignedOut`)

Message after the session ends.

- **Approved**. Page.
- Title: You have been signed out / تم تسجيل الخروج
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/SignedOut--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/SignedOut--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/SignedOut--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/SignedOut--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/SignedOut--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/SignedOut--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/SignedOut--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/SignedOut--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Sign in | تسجيل الدخول | Open Sign in (`SignIn`) |

### 35. Account not active (`AccountOff`)

Message that the account was stopped or its access ended.

- **Approved**. Page state that appears by itself.
- Title: Your account is not active / الحساب غير نشط
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/AccountOff--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/AccountOff--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/AccountOff--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/AccountOff--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/AccountOff--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/AccountOff--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/AccountOff--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/AccountOff--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Back to sign in | العودة لتسجيل الدخول | Open Sign in (`SignIn`) |

## Page: Password recovery

### 29. Forgot password (`Forgot`)

Form that sends a password reset link.

- **Approved**. Page.
- Title: Reset your password / إعادة تعيين كلمة المرور
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/Forgot--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/Forgot--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/Forgot--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/Forgot--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/Forgot--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/Forgot--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/Forgot--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/Forgot--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Email | البريد الإلكتروني | text | Yes | Placeholder: name@university.example |

| Control | Arabic | Result |
|---|---|---|
| Back to sign in | العودة لتسجيل الدخول | Open Sign in (`SignIn`) |
| Send link | إرسال الرابط | Open Reset link sent (`ResetSent`) |

### 30. Reset link sent (`ResetSent`)

Message to check the email for the reset link.

- **Approved**. Page.
- Title: Check your email / تفقد بريدك الإلكتروني
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/ResetSent--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/ResetSent--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/ResetSent--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/ResetSent--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/ResetSent--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/ResetSent--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/ResetSent--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/ResetSent--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Send again | إعادة الإرسال | Stay on the page and show the message "Sent" |
| Back to sign in | العودة لتسجيل الدخول | Open Sign in (`SignIn`) |

### 31. New password, with error (`NewPassword`)

New password form, shown with a "passwords do not match" error.

- **Approved**. Page state that appears by itself.
- Title: Set a new password / تعيين كلمة مرور جديدة
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/NewPassword--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/NewPassword--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/NewPassword--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/NewPassword--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/NewPassword--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/NewPassword--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/NewPassword--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/NewPassword--phone-ar.html)

| Field | Arabic | Type | Required | Notes |
|---|---|---|---|---|
| Password | كلمة المرور | password | Yes | Hint: Use at least 10 characters. / 10 أحرف على الأقل. |
| Repeat password | إعادة كلمة المرور | password | Yes | Error: The passwords do not match. / كلمتا المرور غير متطابقتين. |

| Control | Arabic | Result |
|---|---|---|
| Show password | إظهار كلمة المرور | Show or hide the password |
| Save password | حفظ كلمة المرور | Open Password changed (`PasswordChanged`) |

### 32. Password changed (`PasswordChanged`)

Confirmation, with a button to sign in.

- **Approved**. Page.
- Title: Your password is changed / تم تغيير كلمة المرور
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/PasswordChanged--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/PasswordChanged--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/PasswordChanged--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/PasswordChanged--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/PasswordChanged--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/PasswordChanged--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/PasswordChanged--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/PasswordChanged--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Sign in | تسجيل الدخول | Open Sign in (`SignIn`) |

### 33. Link expired (`LinkExpired`)

Message that the link expired, with a button for a new one.

- **Approved**. Page state that appears by itself.
- Title: This link has expired / انتهت صلاحية الرابط
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/LinkExpired--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/LinkExpired--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/LinkExpired--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/LinkExpired--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/LinkExpired--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/LinkExpired--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/LinkExpired--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/LinkExpired--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Send a new link | إرسال رابط جديد | Open Reset link sent (`ResetSent`) |

## Page: System messages

### 36. No access (`NoAccess`)

Message for a page that belongs to another role or organization.

- **Approved**. Page state that appears by itself.
- Title: You do not have access to this page / لا تملك صلاحية لهذه الصفحة
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/NoAccess--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/NoAccess--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/NoAccess--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/NoAccess--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/NoAccess--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/NoAccess--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/NoAccess--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/NoAccess--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Go to my dashboard | الذهاب إلى لوحتي | Menu page "Overview" |

### 37. Page not found (`NotFound`)

Message for a wrong or old link.

- **Approved**. Page state that appears by itself.
- Title: We cannot find this page / الصفحة غير موجودة
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/NotFound--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/NotFound--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/NotFound--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/NotFound--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/NotFound--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/NotFound--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/NotFound--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/NotFound--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Go to the home page | الذهاب إلى الصفحة الرئيسية | Open Landing page (`Landing`) |

### 38. Something went wrong (`Error`)

Message for a problem on Masar's side.

- **Approved**. Page state that appears by itself.
- Title: Something went wrong / حدث خطأ ما
- Pictures: [Web, English](../06-visual-references/screens/01-public-and-authentication/Error--web-en.png) · [Web, Arabic](../06-visual-references/screens/01-public-and-authentication/Error--web-ar.png) · [Phone, English](../06-visual-references/screens/01-public-and-authentication/Error--phone-en.png) · [Phone, Arabic](../06-visual-references/screens/01-public-and-authentication/Error--phone-ar.png)
- HTML: [Web, English](../06-visual-references/html/01-public-and-authentication/Error--web-en.html) · [Web, Arabic](../06-visual-references/html/01-public-and-authentication/Error--web-ar.html) · [Phone, English](../06-visual-references/html/01-public-and-authentication/Error--phone-en.html) · [Phone, Arabic](../06-visual-references/html/01-public-and-authentication/Error--phone-ar.html)

| Control | Arabic | Result |
|---|---|---|
| Try again | إعادة المحاولة | Open Landing page (`Landing`) |
