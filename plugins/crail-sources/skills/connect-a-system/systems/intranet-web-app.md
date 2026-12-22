# In-house intranet web applications

Category: Legacy systems worked on screen · Comes in as: company, person, invoice, project, note · Field map: [intranet-web-app.json](intranet-web-app.json) · [All systems](INDEX.md)

## What matters here

Many organisations have an in-house web system on the intranet: an order desk, a supplier portal, a job tracker, a billing screen built years ago, sometimes only working in an older browser. Each is different. What matters is the list pages the team relies on, the record ids in their links, and any print or download views. In Crail these become companies, people, invoices, projects or notes.

## Read

There is no connector. Read through the person's own browser session, signed in by them (often by single sign-on). The application's own roles decide what they see.

| What to look for | Crail type | Key fields |
|---|---|---|
| Customer, client or supplier list page | company | id (often in the record's link), name, company or VAT number, website, country |
| Contacts page | person | name, email, phone, company |
| Invoices or billing page | invoice | invoice number, company, date, due date, amount, paid |
| Jobs, projects or orders page | project | number, name, status, owner, dates |
| Requests or activity log | note | id, subject, status, date, about which record |

## Changes since last time

Cursor: a "last updated" column or filter, if the list has one; otherwise the record's own date. Read from the cursor `source_status` shows; if there is no date at all, re-read the list weekly.

## Without a connector

Look for "Export", "Download CSV", "Excel" or "Print" links on list pages, and page-size options. A downloaded file or printed-to-PDF page is an export: store it and run `import_analyse`.

## Working it by computer use

Follow **work-a-legacy-system**, and its patterns page for old web applications.

- **List pages**: set the largest page size offered, filter by date or status, then read page by page. Record ids are often in each row's link; use them as `external_id`.
- **Detail pages**: open only for fields the list does not show.
- **Totals to reconcile against**: record counts ("Showing 1 to 50 of 1,240") and any totals row or summary page.
- **Write-back**: edit forms only as approved external actions; anything touching money or bank details needs an approved decision first. Submit once; if the page shows an error or times out, do not resubmit: re-open the record and read it back first.
- **Quirks**: the browser's back button can resubmit forms; navigate with the application's own links. Sessions time out quietly; check you are still signed in after each batch.

## Matching

- company: company or VAT number, then domain, then name to review.
- person: email.
- invoice: invoice number. project: number or name. note: id.

## Field authority (coexist)

The application should own what its team maintains in it. Where another system (accounting, CRM) holds the same records, decide field by field with `source_field_authority`.

## Reconcile

- Counts per list page.
- Totals for money lists, weekly.

## Edge cases

- Pages built for an old browser may render oddly; ask the person to open it as they normally do rather than changing settings.
- Do not follow links that perform actions (Delete, Approve, Send) while reading.
