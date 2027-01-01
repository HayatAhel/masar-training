# Masar design system

Approved by Hayat on 30 December 2026. Exact values are in [`tokens.json`](tokens.json). Pictures of the approved boards are in [`boards/`](boards/).

**Which source wins.** If two sources differ, follow this order: the approved screens in `06-visual-references/`, then `tokens.json`, then this file, then the Phase 1 boards. The boards came first, and some details were refined when the screens were designed. The differences are listed at the end.

## 1. Brand

- **Name:** Masar, مسار. It means path.
- **Logo:** "The route", an "m" drawn as one road that ends at a destination dot.
- **English:** mark on the left of the name. **Arabic:** mark on the right, mirrored, so the road always moves forward.
- **Wordmark:** Alexandria 600. The SVG files contain outlines, so no font is needed.
- **Proportions:** mark height = 1.17 x the text size. Gap between mark and name = 0.36 x the text size.
- **Sizes in use:** text 24 px on phone and public pages, 26 px in the sidebar, 30 px on the sign-in side panel. The mark is legible down to 16 px.
- **Clear space:** keep free space around the logo on every side, as on the Foundations board.

| Background | Mark, road | Mark, second road and dot | Name | File ending |
|---|---|---|---|---|
| White, Citrine White, Mist | Calypso | Danube | Calypso | `-color` |
| Calypso | Citrine White | Spindle | Citrine White | `-on-calypso` |
| Calypso, one color | White | White | White | `-white` |

**Brand art.** The same mark, very large and cropped by its container, is the only decoration. No photos and no other illustrations.

- Sign-in side panel: 470 px, 96 px below the bottom edge, 52 px from the start edge, Citrine White with Spindle.
- "Your next step" card: 250 px on desktop, 62 px below the edge, 36 px from the end edge. 124 px on phone, 26 px below, 22 px from the end edge.
- Empty states: 56 px, centered, Calypso with Danube.
- It is mirrored in Arabic, and hidden from screen readers.

## 2. Color

| Name | Hex | Use |
|---|---|---|
| Calypso | `#306289` | Primary buttons, links, sidebar, headings on light panels, secondary text |
| Danube | `#6695C6` | Shapes, focus ring, step circles. Never for small text |
| Waikawa Gray | `#5C799D` | Field borders, field icons, dashed upload border |
| Spindle | `#AFCBE6` | Avatars, outline of buttons on Calypso |
| Citrine White | `#FAEDD9` | Selected menu item, empty states, button on Calypso, first number tile |
| Ink | `#1B3A53` | Main text, hover of the primary button, overlay |
| Line | `#D5E0EC` | Dividers, card borders, progress track |
| Mist | `#F4F8FC` | Page background on desktop, table head, read-only fields |
| White | `#FFFFFF` | Cards, fields, page background on phone |

| Status tone | Text | Background | Use |
|---|---|---|---|
| Success | `#1F6B45` | `#E0F2E7` | Approved, done, verified, present |
| Information | `#306289` | `#E3EDF7` | Under review, resubmitted, new |
| Warning | `#7A4B00` | `#FDEBC8` | Waiting for someone, revision requested, excused |
| Error | `#A3271F` | `#FBE5E2` | Rejected, overdue, absent, stopped, field errors |
| Neutral | `#1B3A53` | `#F4F8FC` with a 1 px Line border | Not submitted, not yet, closed, archived |

Every text and background pair used in the 390 screens was measured. The lowest contrast is 5.48 to 1, so all of them pass WCAG AA (4.5 to 1). Do not add new pairs without measuring them.

**Light theme only.** No dark theme was designed. Set `color-scheme: light` on the page. Without it, browsers in dark mode paint text areas black. This happened once in the prototype.

## 3. Typography

Both fonts cover Arabic and Latin. Files and licenses are in `07-assets/fonts/`.

- **Alexandria 600:** headings, large numbers and the wordmark.
- **Readex Pro:** everything else. 400 for text, 500 for labels, buttons and emphasis, 600 for number badges.
- Fallback for both: `'Segoe UI', Tahoma, sans-serif`.

| Style | Font | Size | Weight | Line height, English | Line height, Arabic |
|---|---|---|---|---|---|
| Landing title, desktop | Alexandria | 60 | 600 | 1.25 | 1.45 |
| Landing title, phone | Alexandria | 38 | 600 | 1.25 | 1.45 |
| Page title, public desktop | Alexandria | 36 | 600 | 1.25 | 1.45 |
| Page title, signed-in desktop | Alexandria | 32 | 600 | 1.25 | 1.45 |
| Page title, public phone | Alexandria | 28 | 600 | 1.25 | 1.45 |
| "Your next step" title, desktop | Alexandria | 26 | 600 | 1.35 | 1.5 |
| Section title, phone main page title | Alexandria | 24 | 600 | 1.35 | 1.5 |
| Dialog title, desktop | Alexandria | 22 | 600 | 1.35 | 1.5 |
| Panel, dialog on phone, empty state title | Alexandria | 20 | 600 | 1.35 | 1.5 |
| Card title, phone inner page title | Alexandria | 18 | 600 | 1.5 | 1.5 |
| Text | Readex Pro | 16 | 400 | 1.65 | 1.65 |
| Button, label, row title | Readex Pro | 16 | 500 | 1.5 | 1.5 |
| Small text, status, table head | Readex Pro | 14 | 400 or 500 | 1.5 | 1.5 |
| Badge number, message time | Readex Pro | 13 | 600 or 400 | 1.5 | 1.5 |
| Phone bottom bar label | Readex Pro | 12 | 400, 500 when active | 1.5 | 1.5 |

Use 12 px only for the phone bottom bar and the narrow cells of the weekly attendance table. Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`.

## 4. Spacing, corners and depth

- **Base spacing:** 4, 8, 12, 16, 24, 32, 48, 64 px. Inside components the screens also use 6, 10, 14, 18 and 20 px. Those values are listed with each component.
- **Desktop page padding:** 20 px top, 32 px sides, 14 px bottom, 18 px under the title. Cards 16 to 20 px apart.
- **Phone page padding:** 20 px top and sides, 28 px bottom. Cards 16 px apart. Public pages use 24 px sides.

| Corner | Use |
|---|---|
| 6 px | Checkbox |
| 8 px | Selected tab inside the tab group |
| 10 px | Buttons, fields, menu items, alerts, list icons |
| 12 px | Tab group, icon tiles, choice cards, quotes |
| 16 px | Cards, tables, dialogs, messages, empty states, number tiles. Phone sheets use 16 px on the top corners only |
| Full | Status labels, avatars, badges |

| Depth | Value | Use |
|---|---|---|
| Flat | 1 px Line border, no shadow | Cards, tables |
| Raised | `0 4px 16px rgba(27,58,83,.14)` | Menus, notification panel |
| Top | `0 16px 48px rgba(27,58,83,.24)` | Dialogs |
| Overlay | `rgba(27,58,83,.55)` | Behind dialogs and sheets. It covers the whole window, including the header, sidebar and phone bottom bar |

## 5. Icons

36 line icons on a 24 px grid, 2 px stroke, round ends, no fill, `currentColor`. Common sizes: 20 px in text and menus, 22 px in the phone bottom bar, 24 px in tiles, 32 px in message pages. Files: `07-assets/icons/`. `icons.json` says which ones turn around in Arabic.

Use these files, not a similar icon library. The drawings differ.

## 6. Accessibility rules

- Status always has words, never color alone.
- Buttons are at least 44 px high.
- Focus: 3 px Danube ring, 2 px away from the control.
- Every field has a visible label. Fields in tables and toolbars have an accessible name instead, such as "Hours Lina Haddad".
- Buttons with only an icon have an accessible name.
- The current menu item has `aria-current="page"`. Tabs and choices tell their selected state.
- An error is a 2 px red border and a sentence under the field. Connect the sentence to the field.
- A dialog takes the focus, keeps it, closes with Escape, and gives the focus back to the control that opened it.
- Decorative art is hidden from screen readers. A progress bar has a text value.

## 7. Writing style

- Short, plain sentences. The reader sees what happened, why, and what to do next.
- Buttons name the action: "Suspend training", not "OK". The confirming button repeats the action of the title.
- Reasons are shown to the people they affect, and the form says so before sending.
- Bad news is kind and neutral. A student who is not selected sees "Thank you for applying", never "Rejected".
- Arabic is written for the interface, not translated word for word. Use the approved strings in `05-layout/bilingual-strings.json`.

## 8. Where the screens differ from the Phase 1 boards

The screens were approved later, so they win.

| Detail | Phase 1 board | Approved screens |
|---|---|---|
| Button height | 44 px, 20 px side padding | 48 px, 22 px side padding. Compact buttons in rows and cards: 44 px, 16 px side padding |
| Field height | 46 px | 48 px. 44 px in the attendance rows |
| Tabs | Underlined | Button group with a filled selected tab |
| Red button | Shown for "Suspend" | Not used. Actions like "Suspend training" use the normal primary button inside a confirmation dialog |
| Search | In the top bar | On the pages that have lists |
| Drawer | Shown | Not used by any screen. Filters are select fields above the list |
| Desktop page title | 36 px | 36 px on public pages, 32 px after sign-in |
