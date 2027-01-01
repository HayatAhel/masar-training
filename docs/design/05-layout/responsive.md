# Responsive layout requirements

Two layouts were designed and approved for every page: **web** (drawn at 1280 px) and **phone** (drawn at 390 px). They have the same content and functions.

## Widths

| Window width | Layout | Status |
|---|---|---|
| 1024 px and wider | Web layout | Approved. All 390 screens were measured at 1024 px in English and Arabic: nothing overflows |
| Below 1024 px | Phone layout | Recommended, not drawn between 391 and 1023 px. The web layout breaks here: content of 20 screens is cut at 900 px, and of 66 at 768 px |
| 360 to 390 px | Phone layout | Approved at 390 px. Measured at 360 px: only the landing page is too wide, by up to 30 px at the brand art, so let the art shrink. Tab groups scroll sideways as designed |
| Below 360 px | Not supported by the design | At 320 px, 57 screens are cut |

**Between 391 and 1023 px** (tablets, small windows): use the phone layout, and limit the content to about 640 px, centered. This needs no new design, but it was not approved as a picture. Confirm it at technical planning.

**Above 1280 px:** the content area grows with the window. The sidebar stays 240 px. Forms and reading text keep their own maximum widths.

## What changes between web and phone

| Part | Web | Phone |
|---|---|---|
| Menu | Sidebar with every page | Bottom bar with four pages and More |
| Top bar | Organization, language, bell, account | Page title, bell, avatar. Inner pages: back button |
| Title row | Title, tabs and main button in one row | Title in the top bar, then tabs, then a full-width button |
| Two columns | Flexible main column and a side column of about 340 px | One column. Usually main content first. On the start tracker, the company card comes first |
| Table | Table | One card per row |
| Number tiles | Four in a row | Two in a row |
| Dialog | Centered, 520 px | Sheet at the bottom |
| Notifications | Panel under the bell | Full page |
| Messages | List and thread side by side | Two pages. The thread hides the bottom bar |
| Forms | Two columns when that avoids scrolling | One column, full-width main button |
| Attendance, one day | One line per trainee | Name, three choices, then hours and note |
| Attendance, whole week | Table with five days | One card per trainee with five narrow fields |
| Side panel on public pages | Yes | No. Logo and step bars instead |

## Phone bottom bar

| Role | Items |
|---|---|
| Student | Home, Attendance, Documents, Messages, More |
| University coordinator | Home, Students, Placements, Messages, More |
| University supervisor | Home, My students, Documents, Messages, More |
| Company coordinator | Home, Requests, Trainees, Messages, More |
| Company supervisor | Home, My trainees, Attendance, Messages, More |
| Platform administrator | Home, Verification, Accounts, Tickets, More |

More holds the other pages, Profile, Settings, the language and Sign out. When the open page is under More, More is the highlighted item.

## Height and scrolling

- Only the content scrolls. The sidebar, top bar and bottom bar stay in place.
- Sign-in and short form pages fill the window and must not show a scrollbar when they fit. Hayat asked for this.
- In short web windows the whole page gets slightly smaller: 90% below 670 px of height, 80% below 595 px. You may reduce the spacing instead, if the result also avoids scrolling.
- Landing pages and long phone forms scroll.
- Use `100dvh`, not `100vh`, for full-height phone pages, so the bottom bar stays visible.
- Respect `prefers-reduced-motion`. The design needs no animation.

## Check before you call a page finished

Widths 360, 390, 768, 1024, 1280 and 1920 px, each in English and Arabic: no sideways scrolling, no cut text, no covered buttons.
