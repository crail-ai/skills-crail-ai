# Patterns for reading and typing into legacy screens

How to work the kinds of screen legacy systems use. Profiles in [connect-a-system/systems](../connect-a-system/systems/INDEX.md) name the specific screens; this page covers what they have in common.

## Kinds of screen

### Green-screen terminals: IBM i 5250 and mainframe 3270

Reached through a terminal emulator on the person's machine (for example IBM i Access Client Solutions for 5250, or a TN3270 emulator; the organisation's emulator may differ).

- The screen is a fixed grid, typically 24 rows by 80 columns (some sessions use 27 by 132). Read it as text where the emulator lets you copy the screen; otherwise read the screenshot. Prefer copied screen text as evidence (`screen_text`) alongside a screenshot.
- Move between fields with Tab or Field Exit, not the mouse. Enter sends the screen; nothing is saved until it is sent.
- Function keys do the work: on IBM i, F3 usually exits, F12 cancels, F4 prompts, Page Down (Roll Up) pages forward; "More..." at the bottom right means there is another page and "Bottom" means the last. On 3270, PF7 and PF8 usually page back and forward, PF3 returns, and Clear clears the screen. Labels at the foot of the screen say what each key does on that screen; follow them.
- Lists (subfiles) often have an option column: type a number next to a line (for example 5 = Display) and press Enter. Use display options only, unless carrying out an approved external action.
- When the keyboard locks (an "X" or "X SYSTEM" indicator), wait; do not press keys repeatedly. After an input error, use the emulator's Reset key before typing again.
- Do not use a command line, even if the menu offers one, unless the profile and the person both say a specific display command is routine for them.

### Remote desktops and published applications (Citrix, Remote Desktop, RemoteApp)

- The application runs on a server; you see a picture of it. There is usually no text to copy and no accessibility tree, so read from screenshots carefully and zoom in on small fonts.
- Clipboard and file saving may be blocked by policy. Do not try to get round that; a report printed to PDF on the server may not reach the person's machine.
- Sessions disconnect when idle and may reconnect at a different screen size. Re-check where you are before clicking.
- Ask the person to set a readable window size once at the start; do not change the remote session's own settings.

### Desktop thick clients (Windows applications)

- Many have grids with "Export to Excel", "Send to", print preview or "Save as" options. Using them is an export, not computer use: prefer them, and store the file as evidence.
- Keyboard shortcuts are often faster and more reliable than clicking small toolbar icons; use the ones shown in menus.
- Modal dialogues block everything behind them; read and answer each (cautiously) before continuing.

### Old intranet web applications

- May need a specific browser or compatibility mode; the person opens it. Do not change browser settings.
- Look for print views, "export" or "download CSV" links and page-size selectors (show 100 per page) before paging through 10 at a time.
- Pages may time out on the server without warning; check after each batch that you are still on the same results.

## Reading tables off a screen

- **Fixed-width columns.** Work out each column's start and end from the heading line and keep them fixed across lines. Long values may be truncated; open the record only if the truncated field matters (for example a supplier name used for matching).
- **Wrapped records.** Some reports print one record over two or three lines; group them by the indent pattern before splitting into columns.
- **Headings repeat per page** in printed reports, and page footers carry page totals; drop both from the data but use the totals to check the page.
- **Subtotals and group headings** (per customer, per currency, per period) are not records. Use them as checks.
- **Blank versus zero.** A blank amount is not the same as 0.00; keep it empty.

## Dates

- Confirm the date order from a record you know (or from today's date shown on the screen): DD/MM/YY and MM/DD/YY are easily confused. Record the format in the `query` note.
- Older systems use compact forms: YYMMDD, CYYMMDD (IBM i, where C is 0 for 1900s and 1 for 2000s), Julian dates such as CYYDDD (JD Edwards), or 7-digit day numbers. Convert to YYYY-MM-DD before sending.
- Two-digit years: settle the century with the person once, and apply it consistently.
- Period numbers (period 13, period 0 for opening balances) are accounting periods, not months.

## Numbers and money

- Negative amounts appear as a trailing minus (1,234.56-), CR or Cr, brackets, or a separate debit and credit column. Dr and Cr suffixes are common in ledgers. Settle the sign convention from a known record.
- Thousands and decimal separators differ by locale (1.234,56 versus 1,234.56) and some systems group digits in the Indian style (1,23,456.00). Read them per the system's settings, never by guessing per line.
- Currency may be shown once in a header rather than per line. Carry it onto every record.
- Amounts may be shown in thousands or rounded on summary screens; reconcile with the unrounded report where one exists.

## Character sets

- Terminal systems store text in EBCDIC code pages, and older Windows systems in a local code page. Accented letters, currency symbols (£, €) and some punctuation may display wrongly or as substitutes. Read a record you know to see how they appear, and correct consistently (for example a "#" or "$" where "£" belongs). Note any substitution in the evidence.
- Names may be upper case only. Keep them as the system has them; do not re-case names used for matching.

## Paging and batches

- Prefer the largest page the screen allows, and the narrowest selection that covers what you need.
- One batch per page or per report file: capture, store, send, then move on. That way an interruption loses at most one page.
- Keep a running count and compare it with any total the screen shows.
- Record where you are (`cursor` and the selection in `query`) with every batch, so the next run, or a restart after a timeout, resumes cleanly.
