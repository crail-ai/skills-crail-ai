# CSV or other export file

Category: Files, documents and data · Comes in as: company, person, agreement, invoice, project, product · Field map: [csv.json](csv.json) · [All systems](INDEX.md)

## What matters here

The fallback for any system without a profile or a connector, and the usual route for a one-off list: a CSV, TSV or JSON export, or a spreadsheet saved as CSV. One file usually holds one kind of record (a customer list, a contract register, an invoice listing). If a file mixes kinds, split it with the person first.

## Read

The person attaches the file in the conversation or puts it where your assistant can read it. Look at the headings and about 20 rows before anything else.

- Small files (up to about 1,000 rows): send the rows to `import_analyse`, then `import_apply` with the agreed mapping, or `source_ingest` if the file is an export from a registered system.
- Larger files: store the file with `document_store`, or get an upload link with `source_upload_url` (purpose `records`, with the `source_id` and the Crail type the rows become, and the id column), then follow progress with `upload_status`.

The field map lists heading hints for each Crail type; `import_analyse` proposes the actual mapping from the real headings and values.

## Changes since last time

Cursor: a last-modified or updated column if the file has one; keep the newest value as the cursor and ask for an export of rows changed since then. If there is none, re-export the whole file each time: unchanged rows are skipped, so re-sending is safe. Re-use the same import name in `import_apply` so the same records are updated, not duplicated.

## Without a connector

This profile is the no-connector path. Ask for an export from the system that holds the data (most offer CSV or Excel from a list view or a reports area; names vary by plan and version), with an id column, a modified-date column where available, and dates in an unambiguous format (YYYY-MM-DD).

## Matching

- company: domain or website, then company or VAT number, then name (name-only matches go to review).
- person: email.
- agreement: title plus counterparty; invoice: invoice number; product: SKU, then name; project: name.
- If there is no id column, agree one with the person (for example the invoice number); without a stable id, rows cannot be updated reliably on the next run.

## Field authority (coexist)

A file is a snapshot, not a live system: leave it in `mirror` mode. If the file is the only place a list lives (a contract register kept by hand), suggest that Crail becomes the place it is kept from now on, and retire the file with `source_retire` once the person agrees.

## Reconcile

- Counts: rows in the file versus records created, updated, unchanged and failed.
- Totals: any money column (invoice totals, contract values), per currency.

## Edge cases

- Encoding and separators: semicolon-separated files and comma decimals are common outside the UK and US; check a few numbers by eye.
- Dates such as 03/04/2026 are ambiguous; confirm day-month order with the person.
- Excel exports may carry totals rows, merged headings or notes below the data; leave those out.
- Personal columns (names, emails, phone numbers, salaries, home addresses) come in only if the task needs them; map the rest to null.
- Dates that are deadlines (renewal notice, due date) can become tracked commitments through `import_apply`; propose them, do not create them silently.
