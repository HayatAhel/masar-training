# Navigation and interaction

Every control of every screen, with its result, is in [`navigation.json`](navigation.json) and in the screen files in `../03-screens/`. This file has the rules behind them.

## Areas

| Area | Who | Entry |
|---|---|---|
| Public | Everyone | Landing page |
| Student | Students | Overview |
| University | University coordinator, university supervisor | Overview of the role |
| Company | Company coordinator, company supervisor | Overview of the role |
| Administrator | Platform administrator | Overview |

## Menus after sign-in

| Role | Pages, in order |
|---|---|
| Student | Overview, My training, Companies, Attendance, Documents, Announcements, Messages, Support |
| University coordinator | Overview, Students, Placements, Requirements, Staff, Archive, Announcements, Messages, Support |
| University supervisor | Overview, My students, Attendance, Documents, Announcements, Messages, Support |
| Company coordinator | Overview, Placement requests, Trainees, Staff, Company profile, Archive, Announcements, Messages, Support |
| Company supervisor | Overview, My trainees, Attendance, Documents, Announcements, Messages, Support |
| Platform administrator | Overview, Verification, Organizations, Accounts, Support tickets, Activity log |

Phone bottom bars are in `../05-layout/responsive.md`.

## Tabs inside pages

| Page | Tabs |
|---|---|
| Student, My training | Progress, Requirements, History |
| Student, Companies | Companies, My applications |
| University coordinator, Students | Students, Requests, Invitations |
| University coordinator, Placements | Requests, Before start, In training |
| University coordinator, Requirements | Requirements, Templates, Majors, Terms |
| Company coordinator, Placement requests | Applications, Agreed, Training places |
| Company coordinator, Trainees | In training, Before start |
| Supervisors, My students or My trainees | Current, History |
| Supervisors, Documents | To review, To send, Done |
| Company supervisor, Attendance | One day, Whole week |
| Announcements, four roles that write | Published, Drafts, Archived |
| Administrator, Verification | To review, Correction, Decided |
| Administrator, Support tickets | Open, Mine, Resolved |

Tabs that are separate pages should have their own address, so that Back works.

## General rules

1. **After sign-in** the person lands on the Overview of the role used last. An account with two roles switches in the account menu. The switch changes the menu and the data, and opens the Overview of the new role.
2. **Back** on an inner page goes to the page the person came from.
3. **A decision** (approve, reject, suspend and so on) goes: page, confirmation dialog, the list, and a short message such as "Saved". The item has left the waiting list.
4. **Approve** in a document review needs no confirmation. **Approve training** goes straight to the supervisor choice, which can be skipped with "Later".
5. **Required text missing:** the dialog stays open and shows the error. Nothing is lost.
6. **Leaving with changes:** not designed. Recommended: ask before unsaved text is lost.
7. **Notifications** open the item they are about. Check access again when one is opened. Without access, show `Shared-NotifDenied`.
8. **Not signed in:** go to Sign in, then back to the page that was asked for. **Signed in without permission:** `NoAccess`. **Wrong address:** `NotFound`. **Server problem:** `Error`, or `Shared-Failed` inside the shell.
9. **Email links** open `EmailConfirmed`, the activation pages, the invitation pages or `NewPassword`. Old links open `LinkExpired` or `InviteExpired`.
10. **Hidden is not protected.** A missing button is only good design. The server must check role, organization and assignment for every request.

## Placement status and what each role sees

| Database status | Student sees | Company coordinator | University coordinator |
|---|---|---|---|
| `pending_company_approval` | Request with the company, can withdraw | Agreed: needs an answer | Not yet |
| `pending_company_approval` after a return | Changes needed, with the reason, can edit and send again | Waiting for the student | Not yet |
| `pending_university_approval` | Request in review, can withdraw | With the university | Requests: needs a decision |
| `approved_awaiting_start` | Start conditions, waiting for the date | Before start, can withdraw the confirmation | Before start, can withdraw the approval |
| `in_progress` | Active training, attendance and documents open | In training | In training |
| `suspended` | Suspended, who and why. Attendance and documents closed | Resume or cancel | Resume or cancel |
| `pending_final_requirements` | Finishing: what is left | In training | In training |
| `ready_for_university_approval` | Finishing: waiting for the university | In training | Ready to complete |
| `completed` | Training completed, then History | Archive | Archive |
| `rejected`, `withdrawn`, `cancelled` | The reason, and a way to choose another company | Archive, for cancelled ones | Archive, for cancelled ones |

The training starts by itself when all five conditions are met. There is no start button.

The return to the student has no status of its own in the database. It comes from the latest approval decision, `returned_for_changes`. This mapping is a proposal for technical planning.

## Document status

| Shown | Comes from |
|---|---|
| Not submitted | `not_submitted`, before the due date |
| Overdue | `not_submitted` or `revision_requested`, after the due date |
| Under review | `submitted_under_review`, version 1 |
| Resubmitted | `submitted_under_review`, version 2 or later |
| Revision requested | `revision_requested` |
| Approved | `approved`: every required role approved the same version |
| Replaced | An older version. It is listed with its feedback, but the file cannot be opened |

## Interactions worth care

- **Attendance, one day:** "Everyone present, 8 hours" fills all rows. The daily maximum comes from the requirements of each student's university, so it can differ per row. A wrong row shows its error in place and the day is not saved. Suspended trainees are listed but closed.
- **Attendance, whole week:** numbers for hours, E for excused and A for absent (Arabic: ع and غ). Saved days are locked. Changes go through Correct, with a reason.
- **Search and filters:** filter the list while typing. No result shows the empty state with a next step.
- **Supervisor choice:** each person shows the present number of students.
- **Start conditions:** the same five rows for the student and both coordinators.
