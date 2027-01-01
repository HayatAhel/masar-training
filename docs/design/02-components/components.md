# Masar component specifications

Values are in px and were read from the source of the approved screens. Colors and type styles are named in [`design-system.md`](../01-design-system/design-system.md). "Start" and "end" follow the reading direction.

States marked **board** appear on the Phase 1 boards. States marked **rule** were not drawn: they follow from the approved rules and need no new design.

## 1. Button

| Variant | Background | Text | Border | Use |
|---|---|---|---|---|
| Primary | Calypso | White | Calypso | The main action. One per area |
| Secondary | White | Calypso | Calypso | Other actions |
| Text | None | Calypso | None | Low-priority actions |
| On Calypso | Citrine White | Ink | Citrine White | Main action on a blue panel |
| Outline on Calypso | None | White | Spindle | Second action on a blue panel |

- **Size:** 48 high, 22 side padding, corner 10, text 16/500. Compact: 44 high, 16 side padding. Icon 18 or 20, gap 8. Text stays on one line.
- **Phone:** the main action of a form or card is full width. Two actions stack, primary first.
- **Order:** primary first at the start, then secondary.

| State | Look |
|---|---|
| Hover (board) | Primary turns Ink |
| Focus (board) | 2 px white gap, then a 3 px Danube ring |
| Disabled (board) | Line background, Waikawa Gray text. Prefer an enabled button that explains what is missing, as the screens do |
| Loading (rule) | Keep width and label, block a second click, announce the wait |

**Icon button:** 44 x 44, corner 10, no background, Calypso icon 22. Always has an accessible name. A number badge sits at the top end corner.

## 2. Link

Calypso, 500, underlined with a 4 px offset. Hover: Ink. In tables the word is "Open" or "Review". Give each one an accessible name with its row, such as "Open Lina Haddad".

## 3. Text field

- Label above, 16/500, gap 6. "(optional)" after the label in 400 Calypso. Required fields have no mark.
- Box: 48 high, 14 side padding, corner 10, white, 1 px Waikawa Gray.
- Hint under the box: 14, Calypso.

| State | Look |
|---|---|
| Focus (board) | Calypso border, 3 px Danube ring |
| Error | 2 px `#A3271F` border. The sentence under it replaces the hint, 14, `#A3271F` |
| Read only | Mist background, Line border, Ink text, with a hint that says who can change it |
| Disabled | Mist background, Line border |

- **Password:** eye button at the end edge shows or hides it.
- **Email, web address, number codes:** `dir="ltr"`, aligned to the right in Arabic.
- **Search:** search icon at the start, 44 start padding, filters while typing. No result opens the empty state.
- **Text area:** 10 x 14 padding, line height 1.6, no resize handle, white background set explicitly.

## 4. Select

Same box as a text field. Chevron-down 14 from the end edge, 44 end padding. Filters above a list have no visible label but an accessible name, and sit beside the search field (210 wide, or sharing a row on phone).

## 5. Checkbox, radio and choice card

- Checkbox and radio: 22 x 22, Calypso when selected, label 12 away, the whole row is clickable.
- **Choice card** (supervisor, person to message): radio, avatar 40, name, and a small line such as "8 students now". 10 x 14 padding, corner 12, 1 px Line border. Selected: 2 px Calypso border.

## 6. Tabs

Button group: 4 padding, 1 px Line border, corner 12, white on desktop and Mist on phone. Each tab: 44 high, 18 side padding (12 on phone), corner 8. Selected: Calypso with white text. Counts are in the label: "Requests (3)".

On desktop the tabs sit in the title row, before the main button. On phone they are the first item under the header. Three tabs or fewer may scroll sideways. With four tabs the text becomes 14 and side padding 8 so that all fit.

## 7. Attendance choice

Three buttons: Present, Excused, Absent. 44 high, corner 10, gap 6. Not selected: white with a Line border. Selected: 2 px border, text and background in the success, warning or error tone. Choosing Excused or Absent sets the hours to 0 and disables the field. Choosing Present again restores 8.

## 8. Status label

Pill with a 7 px dot and words: 4 x 12 padding, 14/500, one line. Neutral labels have no dot and a 1 px Line border. All labels, Arabic words and tones are in [`status-labels.md`](status-labels.md).

## 9. Alert

One sentence inside the page: 14 x 16 padding, corner 10, icon 20, gap 12, in a status tone. Check for success, help for information, warning for warning and error.

## 10. Message after an action (toast)

A short line after an action, such as "Saved". The approved screens do not contain a drawing of it. The prototype shows an Ink box at the bottom center, white text, corner 12, 12 x 18 padding, for 3.6 seconds. Announce it with `role="status"`. The exact words, in both languages, are in `04-flows/navigation.json`.

## 11. Card

White, 1 px Line border, corner 16. Padding 18 in dense pages, 24 in wide ones. Gap 12 to 16. Title 18/600.

- **"Your next step" card:** Calypso, white text, label in Citrine White, title 26 (22 on phone), one sentence, one button, cropped brand art at the end. Padding 20 x 28, phone 22 x 20. It is the first item of every Overview.
- **Number tile:** corner 16, 12 x 18 padding, label 16, number Alexandria 24. First tile Citrine White, the others `#E3EDF7`. Four in a row, two on phone.
- **Details list:** label in Calypso at the start, value 500 at the end, 12 vertical padding, Line divider.
- **Quote** (note, message, reason): Mist, 1 px Line border, corner 12, small label, then the text.
- **Progress:** track 10 high, Line, full corners, Calypso fill. Always beside words such as "86.5 of 160 hours".

## 12. Table and list

- **Desktop:** corner 16, 1 px Line border, white. Head: Mist, 14/500 Calypso, 12 x 18 padding. Cells: 9 x 18 padding, Line divider, first column 500. The action is the last column.
- **Phone:** never shrink a table. Each row becomes a card: corner 16, 14 x 16 padding, first column as the title, then label and value lines at 14, then the status at the start and the action at the end. Cards 12 apart.
- **Empty list:** show the empty state instead of the table.

## 13. Dialog and phone sheet

- **Desktop:** centered, 520 wide (at most the window minus 48), corner 16, padding 20 28 28, gap 18, Top shadow. Title 22 and a close button in one row.
- **Phone:** sheet at the bottom, full width, top corners 16, padding 16 20 24, title 20. It covers the bottom bar. Actions are full width and stacked.
- The overlay covers the whole window. A long dialog scrolls inside itself.
- Used for confirmations, reasons and short forms. Close, Cancel and Escape change nothing.
- When a text is required and empty, the dialog stays open and shows the error in the field.

## 14. Menu and panel

- **Account menu:** 330 wide, under the avatar, corner 16, Raised shadow. Role switch first when the person has more than one role (selected role `#E3EDF7` with a check), then Profile, Settings, and Sign out in `#A3271F`. Phone: a sheet.
- **Notification panel:** desktop only. On phone the bell opens the Notifications page.
- A click outside or Escape closes them.

## 15. Notification row

Icon tile 40 (corner 10, in a status tone), title, one line, time. New: Mist background, title 500, 10 px Calypso dot with the accessible name "New". Read: white, title 400, no dot. Opening one marks it as read and opens its item. If the person lost access, show `Shared-NotifDenied`.

## 16. App shell

- **Sidebar, desktop:** 240 wide, full height, Calypso, 22 x 14 padding, logo 26. Items 44 high, icon 20, gap 12, white. Current item: Citrine White with Ink text. Messages shows the number of unread ones.
- **Top bar, desktop:** 68 high, white, Line border. Organization name at the start. Language, bell, divider, avatar, name, role and chevron at the end.
- **Top bar, phone:** 64 high. Main pages: title 24, bell, avatar. Inner pages: back button and title 18.
- **Bottom bar, phone:** five items, 56 high, icon 22 above a 12 label. Current item: Citrine White. Conversations hide this bar.
- The header, sidebar and bottom bar stay in place while the content scrolls.

## 17. Public page frame

- **Desktop:** Calypso side panel (flexible, from 380 wide, 40 x 48 padding) and a white area with the language button at the top end and the content centered. Content is at most 440 wide, or 640 for forms with two columns.
- **Side panel content:** one sentence with the brand art, or the steps of a registration.
- **Registration steps:** road 8 wide, circles 28. Done: Citrine White with a check. Now: Citrine White ring. Later: Danube ring.
- **Phone:** logo and language at the top, then bars for the steps with "Step 2 of 3: Representative", then the form.

## 18. Message page

Centered in both languages: icon tile 64 (corner 16, icon 32, in a status tone), title 24, text, then actions. Support lines are centered too. Hayat asked for this on 30 December 2026.

## 19. Empty state

Citrine White, corner 16, 40 x 24 padding, centered: mark 56, title 20, one sentence (at most 380 wide), and an action when there is one.

## 20. Loading and failed

- **Loading:** grey bars (Line, 14 high, corner 7) in the same cards the page will have. `role="status"` with the name "Loading". The shell stays visible.
- **Failed:** a message page inside the shell, with "Try again".

## 21. Five start conditions

Company confirms, University approves, Company supervisor, University supervisor, Agreed start date. Each row: circle 30 (done: Calypso with a check, otherwise a 3 px Danube ring), name, one line of detail, and a status: Done, Waiting or Not yet. Above it: "2 of 5 ready". The order never changes.

## 22. File upload

- **Box:** 1.5 dashed Waikawa Gray border, corner 16, Mist, icon tile, "Drop your file here" and a "Choose file" button. Phone: "Choose your file", no dropping.
- **Chosen file:** file name (always left to right), size, and a remove button.
- **States:** empty, file chosen, missing, too large, upload failed with "Try again" and "Choose another file".
- **Application form:** one row per document: CV and transcript required, portfolio and supporting files optional. PDF or Word, 10 MB each (assumption, see `OPEN-QUESTIONS-AND-DATABASE.md`).

## 23. Conversation

- **Desktop:** list at the start (search, New message, conversations), thread at the end on Mist. **Phone:** list and thread are two pages.
- **Bubble:** corner 16, 10 x 16 padding, at most 72% wide (84% on phone). Own: Calypso with white text, at the end. Others: white on desktop or Mist on phone, Line border, at the start, with the name.
- **File in a message:** document icon, name, size, 1 px border. Failed upload: red border and text with "Try again".
- **Writing row:** attach button, field, send button 48 x 48. The send icon turns around in Arabic.
- **Read only:** the writing row is replaced by a sentence that explains why.
- **Internal note** (administrator only): dashed Waikawa Gray border, Citrine White, with the words "only administrators see it".

## 24. Avatar and badge

Avatar: circle in Spindle, two initials, 38 to 44 in rows and 72 on profiles. No photos were designed. Badge: 22 high, 13/600, Calypso or Citrine White. Hide it at zero.
