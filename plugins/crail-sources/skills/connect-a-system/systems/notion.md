# Notion

Category: Work, projects and service desks · Comes in as: project, note, company, agreement · Field map: [notion.json](notion.json) · [All systems](INDEX.md)

## What matters here

Notion is flexible: one organisation's workspace may hold a projects database, a customer list, a contracts tracker and meeting notes, all with columns the team invented. Treat each database as its own small source. A database of projects, companies or contracts becomes those Crail types; meeting notes and other pages become notes about the project or company they concern.

## Read

If your assistant has a Notion connector, read with the person's own access; Notion connections only see pages and databases that have been shared with them, so ask the person which databases matter and confirm they are visible.

| Notion | Crail type | Typical properties |
|---|---|---|
| Database of projects | project | title, Status, Owner (person), Timeline or Dates, Client (relation) |
| Database of companies or accounts | company | title, Website, Type, Owner |
| Database of contracts | agreement | title, Counterparty (relation), Status, Start, End or Renewal date, Notice, Value |
| Pages, meeting notes, other database rows | note | title, created_time, url, related project or company |

Property names are whatever the team chose. Read about 20 rows of each database, then let `import_analyse` propose the type and the mapping from the real properties; the header hints in the field map are only clues. For notes, keep a short summary and the page link; do not copy page bodies wholesale.

Rows with an owner and a date that are promises (a contract notice date, a client deliverable) can become commitments with `commitment_create`, after the person confirms.

## Changes since last time

Cursor: `last_edited_time`. Notion's database query can filter on last edited time; read rows edited after the cursor `source_status` shows. Register each database as its own instance (its name or id) so each keeps its own cursor.

## Without a connector

Each database or page can be exported (typically "..." menu → Export → Markdown & CSV; names vary by plan and version). The CSV holds the database's properties. Run `import_analyse` on it, then send it with `source_ingest` or bring it in with `import_apply`.

## Matching

- company: domain from the website property, then name (name-only matches go to review).
- agreement: Notion page id as `external_id`, then title.
- project and note: Notion page id as `external_id`.
- Relation properties hold page ids; link records by those ids (for example a project's Client relation → `for_customer`).
- Person properties are Notion users; match them to existing Crail people by email.

## Field authority (coexist)

The team's Notion database should own whatever it is the working copy of (project status, owners, dates). For contracts and customer lists, agree with the person whether Crail should own them once imported; Notion trackers are often the thing an organisation wants to move off.

## Reconcile

- Counts: rows per database brought in.
- Totals: contract value, if a contracts database has a value column, per currency.

## Edge cases

- Select and status options are free text; map them to Crail status values once with the person.
- Rollups and formulas are computed; bring in the underlying values, not the formula text.
- Linked views show the same rows as the source database; read the source database only.
