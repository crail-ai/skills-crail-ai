# Claris FileMaker solutions (in-house)

Category: Legacy systems worked on screen · Comes in as: company, person, invoice, project, product · Field map: [filemaker.json](filemaker.json) · [All systems](INDEX.md)

## What matters here

FileMaker (FileMaker Pro, now Claris FileMaker) databases are in-house solutions: a CRM, a job tracker, an invoicing system, a stock list, often built by a consultant years ago and shared from FileMaker Server. Each is different. What matters is the layouts the team uses, the record ids, and the found sets they work from. In Crail these become companies, people, invoices, projects or products.

## Read

FileMaker Server can offer an API that a connector may use, if the organisation has enabled it; use it if your assistant has one. Otherwise read through the person's own FileMaker Pro session (or FileMaker WebDirect in a browser), signed in by them. Their privilege set decides what is visible.

| What to look for | Crail type | Key fields |
|---|---|---|
| Companies, clients or suppliers layout | company | id (primary key or serial), name, company or VAT number, website, country |
| Contacts layout | person | id, name, email, phone, company id |
| Invoices layout | invoice | invoice number, company, date, due date, total, paid |
| Jobs or projects layout | project | job number, name, status, owner, dates |
| Products layout | product | code, description, price, active |

## Changes since last time

Cursor: a modification timestamp field, which most well-built solutions have; find records modified after the cursor `source_status` shows. Otherwise re-read the found set weekly.

## Without a connector

Records > Export Records (or Save/Send Records As Excel or PDF) exports the found set, if the person's privilege set allows exporting. That is an export: store the file and run `import_analyse`.

## Working it by computer use

Follow **work-a-legacy-system**.

- **Browse mode only.** Never enter Layout mode, never open Manage Database, Scripts or Security, and never run scripts the person does not normally run.
- **Find mode**: enter criteria (for example a date range in the modified field), perform the find, then read the found set. The status toolbar shows "Found: 120 / Total: 3,400".
- **List and Table views** show many records at once; switch with the View menu if the layout allows it.
- **Totals to reconcile against**: found-set counts and any summary fields on list layouts.
- **Write-back**: edit in Browse mode only as approved external actions; anything touching money or bank details needs an approved decision first. FileMaker commits a record when you leave it; commit deliberately, then re-find the record and read it back.
- **Quirks**: scripts may run when a layout opens or a field is exited; if a dialogue appears that you do not expect, stop and hand back.

## Matching

- company: company or VAT number, then domain, then name to review.
- person: email.
- invoice: invoice number. project: job number. product: code.

## Field authority (coexist)

The solution should own what its team maintains in it. Where an accounting system holds the same invoices, that system is the truth for amounts; set that with `source_field_authority`.

## Reconcile

- Counts per layout's found set.
- Totals for money layouts, weekly.

## Edge cases

- Portals show related records inside a layout (for example invoices on a company layout); read them from their own layout for paging and counts.
- Hosted files can be locked by another user; if a record is in use, stop.
