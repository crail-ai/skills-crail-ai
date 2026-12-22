# HCL Notes and Domino applications

Category: Legacy systems worked on screen · Comes in as: company, person, agreement, note · Field map: [lotus-notes.json](lotus-notes.json) · [All systems](INDEX.md)

## What matters here

Lotus Notes (now HCL Notes and Domino) hosts in-house applications: customer and contact registers, contract databases, request and approval workflows, discussion databases. Each is different. What matters is the views the team relies on and the documents behind them. In Crail these become companies, people, agreements and notes.

## Read

There is rarely a connector. Read through the person's own Notes client (or the application's web pages, if it is web-enabled), signed in with their own Notes ID. Access control lists and reader fields decide what they can see.

| What to look for | Crail type | Key fields |
|---|---|---|
| Customer or company view | company | name, company or VAT number, website, country, document unique id |
| Contacts view | person | name, email, phone, company |
| Contracts view | agreement | title, counterparty, start date, end date, renewal or notice date, value, attachment |
| Request, issue or activity view | note | subject, status, date, owner, about which company |

## Changes since last time

Cursor: the last-modified date, which many views can show or sort by. Read documents changed since the cursor `source_status` shows; otherwise re-read the view weekly.

## Without a connector

The Notes client can export a view to a structured or tabular text file or CSV (File, then Export, from an open view), subject to the application's settings. That is an export: store the file and run `import_analyse`. Attachments (signed contracts) can be saved and stored with `document_store`.

## Working it by computer use

Follow **work-a-legacy-system**.

- **Views** list documents in columns, often grouped by category with twisties; expand all, then read a screenful at a time.
- **Documents** open in read mode by default; stay in read mode, and close without saving if asked.
- **Totals to reconcile against**: document counts per category (some views show totals rows), and value totals in contract views where present.
- **Write-back**: edit documents only as approved external actions; workflow buttons (Approve, Submit, Reject) are decisions: press them only when the action is an approved decision. Re-open the document in read mode to read back.
- **Quirks**: replica copies on the person's machine may be out of date; prefer the server copy. Dates follow the client's locale.

## Matching

- company: company or VAT number, then domain, then name to review.
- person: email.
- agreement: title with counterparty; keep the document's unique id as `external_id`.
- note: document unique id.

## Field authority (coexist)

The Notes application should own what its team maintains in it. Crail can own commitments and decisions taken outside it.

## Reconcile

- Counts per view or category.
- Totals for contract values, if held, weekly.

## Edge cases

- Response documents hang under a parent; bring them as notes about the parent's record.
- Encrypted fields will not display without the right key; leave them out.
