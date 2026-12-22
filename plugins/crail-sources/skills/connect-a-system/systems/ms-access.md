# Microsoft Access databases (in-house)

Category: Legacy systems worked on screen · Comes in as: company, person, invoice, project, product · Field map: [ms-access.json](ms-access.json) · [All systems](INDEX.md)

## What matters here

Many teams run an in-house Microsoft Access database built years ago: a customer or supplier register, a job or project tracker, an invoice log, a price list. Each is different. What matters is the lists the team relies on, the ids it uses, and the reports it prints. In Crail these become companies, people, invoices, projects or products, as the content suggests.

## Read

There is no connector. Read through the person's own copy of the database (often a front-end file linked to a shared back-end), opened the way they normally open it. Many open to a switchboard or menu form; use it.

| What to look for | Crail type | Key fields |
|---|---|---|
| Customer or supplier form or report | company | id (AutoNumber or code), name, VAT or company number, email or website, country |
| Contacts form or report | person | id, name, email, phone, company id |
| Invoice log form or report | invoice | invoice number, company, date, due date, amount, paid |
| Jobs or projects list | project | job number, name, status, owner, dates |
| Products or price list | product | code, description, price, active |

## Changes since last time

Cursor: a "date modified" or "updated" field if the forms show one; otherwise a date the record is about (invoice date, job start). Many in-house databases have no change date; re-read the full list each time, and let Crail skip unchanged records.

## Without a connector

Access can export any table, query or report to Excel, text or PDF (External Data tab, or right-click, Export), unless the database hides it. A report printed to PDF is also an export. Any of these is an export: store the file and run `import_analyse`. Ask the database's owner first which table or report is the real list; there are often old copies.

## Working it by computer use

Follow **work-a-legacy-system**.

- **Use forms and reports, not design.** Never open Design View or Layout View, never edit tables, queries, macros or VBA, and never run a query marked with an exclamation mark (action queries change data).
- **Datasheet and continuous forms** show many records; use the record navigator at the bottom ("Record 1 of 532") for counts, and the form's filter or Find to narrow.
- **Reports**: open in Print Preview and read page by page; the page count is at the bottom.
- **Totals to reconcile against**: totals on summary reports or the record counter; if there are none, counts per status.
- **Write-back**: edit through the form only as approved external actions. Anything touching money or bank details needs an approved decision first. Access saves a record as soon as you leave it; move off the record deliberately, then re-open it to read back.
- **Quirks**: "Enable content" or security warnings on opening are for the person to decide, not you. Shared back-ends can lock records; if a lock message appears, stop.

## Matching

- company: VAT or company number, then domain, then name to review.
- person: email.
- invoice: invoice number. project: job number or name. product: code.

## Field authority (coexist)

The database should own what its team maintains in it. Where another system (for example the accounting system) holds the same invoices, that system is the truth for amounts; set that with `source_field_authority`.

## Reconcile

- Counts per list, from the record navigator or report.
- Totals for any money list (for example the invoice log's total outstanding), weekly.

## Edge cases

- AutoNumber ids are stable within one database but not across copies; register each copy as its own instance only if both are genuinely in use.
- Linked tables may point to SQL Server; if so, IT may offer a better route (a connector or an export from the server).
