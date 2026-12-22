# Mainframe applications (3270)

Category: Legacy systems worked on screen · Comes in as: company, invoice, payment · Field map: [mainframe-3270.json](mainframe-3270.json) · [All systems](INDEX.md)

## What matters here

Large organisations (banks, insurers, public bodies, utilities, manufacturers) still run in-house business applications on IBM Z mainframes, worked through 3270 terminal emulators, usually as CICS or IMS transactions. This profile covers them generically: customer or account records, invoices or billing records, and payments. What each screen holds is specific to the application; work it out with the person.

## Read

There is no connector. Read through the person's own 3270 session; their mainframe user and the application's security decide what is visible. Screens are usually reached by a transaction code or a menu.

| Typical screen | Crail type | Key fields |
|---|---|---|
| Customer or account enquiry | company (`customer`) | account number, name, tax or registration number, country, status |
| Supplier or vendor enquiry | company (`supplier`) | supplier number, name, tax number, status |
| Billing or invoice enquiry | invoice | invoice or bill number, account, date, due date, amount, balance |
| Payment or receipt enquiry | payment | reference, date, amount, account, items paid |

## Changes since last time

Cursor: the transaction or posting date where the enquiry accepts one. Many mainframe enquiries look up one key at a time and have no list screen; there, read only the records the task needs (for example a list of account numbers from Crail or a report), and re-read them weekly.

## Without a connector

Mainframe applications usually produce printed batch reports (held output viewed through a spool viewer, or distributed as files or PDFs to departments). A report already distributed to the person is an export: store it and run `import_analyse`. Extracts from the mainframe's files are an IT job; ask them rather than attempt one.

## Working it by computer use

Follow **work-a-legacy-system**, and its patterns page for green screens.

- **Navigate** with the transaction code or menu the person normally uses, typed on a cleared screen. Do not use system screens (TSO, ISPF, spool viewers or operator consoles) unless the person routinely uses them for this work and agrees.
- **Keys**: Enter sends; PF3 usually returns; PF7 and PF8 usually page back and forward; Clear clears the screen (in CICS it can end the transaction). Follow the key legend at the foot of each screen.
- **Lists**: browse screens show a page of lines; select one with the character the screen asks for (often S) to display it.
- **Totals to reconcile against**: control totals on summary screens or batch reports (for example a daily balances or aged debt report); capture them as evidence.
- **Write-back**: update screens only as approved external actions, one record at a time; anything that moves money, changes bank details or posts to the ledger needs an approved decision first. Re-display the record to read it back; mainframe transactions often confirm with a message on the bottom line, which is not proof by itself.
- **Quirks**: upper-case text; EBCDIC characters; dates as YYMMDD, YYYYDDD or similar; amounts with implied decimals or trailing signs.

## Matching

- company: tax or registration number, then name to review.
- invoice: invoice or bill number with account.
- payment: reference with date and account; link with `pays`.

## Field authority (coexist)

The mainframe application should own everything it holds. Crail can own approvals before entry, commitments and notes.

## Reconcile

- Counts where a list or summary shows them.
- Totals per currency, weekly, against the application's own control totals or reports.

## Edge cases

- One-record-at-a-time enquiries are slow; agree a scope (for example the top 200 accounts by balance) rather than reading everything.
- Online systems may be unavailable during the nightly batch window; plan sessions in working hours.
