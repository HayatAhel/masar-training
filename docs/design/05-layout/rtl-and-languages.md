# Arabic, English and direction

Arabic (right to left) and English (left to right) are equally complete. Every screen exists in both. Neither is an optional extra.

## Language

- The language button shows the **other** language, in its own script: "العربية" in English, "English" in Arabic.
- Changing the language keeps the person on the same page and keeps what they typed.
- Save the choice. Signed in: `users.preferred_language` (`en` or `ar`). Signed out: in the browser.
- Set `lang` and `dir` on the page root: `<html lang="ar" dir="rtl">` or `<html lang="en" dir="ltr">`.
- Never translate what people wrote: names, notes, messages, feedback, file names. Show them as written, with `dir="auto"`.
- Organizations and majors have an Arabic and an English name. Show the one for the current language. Recommended: show the other one if it is empty.

## Mirroring

Use logical properties (`margin-inline-start`, `inset-inline-end`, `text-align: start`) instead of left and right. In Tailwind: `ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`.

| Turns around in Arabic | Stays the same |
|---|---|
| Sidebar side, top bar, columns, tables | Check, close, clock, search and other icons without a direction |
| Logo mark and all brand art | Numbers, dates and hours inside a text |
| Icons: chevron-next, chevron-back, send, sign-out | Email, web address, phone number, file name, registration number |
| Progress bars fill from the right | Hour fields, which are centered |
| Order of buttons and tabs | Centered message pages and empty states |
| Own messages on the left, others on the right | |

`07-assets/icons/icons.json` has `mirrorInRTL` for every icon. The Arabic logo files are already mirrored: do not mirror them again.

## Left-to-right pieces inside Arabic

Wrap emails, web addresses, file names and codes in `<bdi dir="ltr">`. Fields for them have `dir="ltr"` and are aligned to the right in Arabic.

## Type

- Same fonts and sizes in both languages.
- Arabic headings need more line height: 1.45 for page titles and 1.5 for other headings (English: 1.25 and 1.35).
- Never use letter spacing, all capitals or italics in Arabic.
- Let text wrap. Do not fix the width of buttons or labels to the length of one language.

## Numbers, dates and plurals

- Digits are 0 to 9 in both languages, as in the screens.
- Months: "19 January" and "19 كانون الثاني" (the names used in Jordan). Check the output of the date library: with the locale `ar-JO` and Latin digits (`ar-JO-u-nu-latn`), months should read كانون الثاني, شباط.
- Time zone for business dates: `Asia/Amman`.
- Arabic has six plural forms. Use i18next plurals (`zero`, `one`, `two`, `few`, `many`, `other`), never "number + word". Example: يوم واحد, يومان, 3 أيام, 11 يومًا.
- Initials in avatars come from the name in the current language. Arabic initials have a space between them (ل ح).

## Gender in Arabic

The sample student is Lina and the sample supervisor is Rania, so many approved Arabic texts are feminine: طالبة, مشرفة الجامعة, منسقة الجامعة. **Do not ship these words for everybody.** `bilingual-strings.json` lists both forms where the screens have them, such as مشرف الجامعة and مشرفة الجامعة.

The database stores no gender. Until Hayat decides otherwise, use the general form (طالب, مشرف الجامعة, منسق الجامعة) when a text is about a person, and prefer wording without gender when the person is addressed, as most approved texts already do.

## Approved texts

[`bilingual-strings.json`](bilingual-strings.json) has every text of the 390 screens in both languages, with the screens that use it. It was read from the designs, so it also contains sample data.

- **Interface texts:** use them exactly.
- **Sample data** (names, organizations, dates, numbers, emails ending in `.example`): replace with real data.
- **One English text with several Arabic texts:** `variants` lists them. The choice depends on the screen, so look at the picture. Usually the gender or the noun differs: "Approved" is معتمدة for a document (وثيقة), and "Archive" is الأرشيف for the page but أرشفة for the button.
