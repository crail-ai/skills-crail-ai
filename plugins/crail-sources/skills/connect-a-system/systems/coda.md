# Coda

Category: Files, documents and data · Comes in as: project, note, company · Field map: [coda.json](coda.json) · [All systems](INDEX.md)

## What matters here

Coda docs combine pages and tables. Teams use the tables as lightweight systems: project trackers, customer or partner lists, OKRs, meeting notes and decision logs. Each table usually holds one kind of record, so treat each like a sheet: find what it is from its columns, then map it. Pages of free text come in as notes.

## Read

If your assistant has a Coda connector, read with the person's own sign-in; they see only docs shared with them. Agree the doc and the tables first.

| Coda item | Crail type | Key fields |
|---|---|---|
| Table of projects or initiatives | project | row id, name, status, owner, start and end dates, budget |
| Table of customers, partners or suppliers | company | row id, name, website or domain, type |
| Meeting notes or decision log table, or a page | note | row or page id, title, date, text |

Use the heading hints in the field map to recognise tables, and `import_analyse` with the rows to propose the actual mapping. Columns that are people (Coda's person column) hold names and emails: link owners with `owned_by` by email, and do not create people from them unless the task needs it.

## Changes since last time

Cursor: a row's updatedAt time where the connector returns it, or a "Modified" column if the table has one. Otherwise re-read the whole table each time: unchanged rows are skipped.

## Without a connector

Tables can be copied or downloaded as CSV (from the table's options menu; names vary by plan and version), and pages exported as Markdown, HTML or PDF from doc settings. Attach the files, then `import_analyse`.

## Matching

- project: row id as `external_id`, then name.
- company: domain or website, then name to review.
- note: row or page id; linked with `about` to the project or company it concerns.

## Field authority (coexist)

If the team keeps using the Coda table, Coda owns status, dates and owner; Crail owns commitments and decisions recorded from it. If the table was a stop-gap, suggest keeping the records in Crail and retiring the table with `source_retire` once agreed.

## Reconcile

- Counts: rows per table versus records created.
- Totals: budget columns per currency, if present.

## Edge cases

- Formulas and lookups: take the displayed value, not the formula.
- Select lists map to Crail enums (project status: proposed, planned, active, on_hold, done, cancelled); agree the mapping once.
- Cross-doc tables and synced Packs show data from other systems (Jira, Salesforce); connect the original system instead where possible.
