# Smartsheet

Category: Work, projects and service desks · Comes in as: project, note, company · Field map: [smartsheet.json](smartsheet.json) · [All systems](INDEX.md)

## What matters here

Smartsheet is a spreadsheet-shaped work tool. A sheet may be one project plan (rows are tasks), a portfolio (rows are projects) or a register (rows are customers, suppliers or contracts). Decide with the person what each sheet is before importing.

## Read

If your assistant has a Smartsheet connector, read with the person's own sign-in; it sees only sheets shared with them.

| Smartsheet | Crail type | Typical columns |
|---|---|---|
| Project plan sheet | project (the sheet) + note per task row | Task Name, Assigned To, Start, Finish, Status, % Complete |
| Portfolio sheet | project per row | Project, Owner, Status, Start, End, Budget |
| Register sheet | company per row | Company, Website or Email, Type |

Column titles differ by sheet. Read a sample, then let `import_analyse` propose the type and mapping from the real columns; the header hints in the field map are only clues. For a project plan, bring in open task rows, not every row; each becomes a short note (task, status, assignee, due date, row link). Rows with an assignee and a finish date that are promises to someone can become commitments with `commitment_create`, after the person confirms.

## Changes since last time

Cursor: the row's `modifiedAt`. Smartsheet's API can return rows modified since a given time; read changes after the cursor `source_status` shows. Register each sheet as its own instance.

## Without a connector

File → Export → Export to Microsoft Excel or CSV (names vary by plan and version). Run `import_analyse` on the file.

## Matching

- project: sheet id (plan sheets) or row id (portfolio rows) as `external_id`, then name.
- note: row id as `external_id`.
- company: domain from a website or email column, then name.
- Contact-list columns hold emails; match assignees to existing Crail people by email.

## Field authority (coexist)

The sheet should own task and project status, assignees and dates. Crail can own commitments, decisions and links between projects, customers and agreements.

## Reconcile

- Counts: rows per sheet brought in.
- Totals: budget column, if the sheet has one, per currency.

## Edge cases

- Parent rows (hierarchy) group tasks; they are usually phases, not tasks. Leave them out or use them as the note's title prefix.
- Formula and system columns (auto-number, modified by) are not data to import.
- Reports and dashboards draw from other sheets; read the source sheets instead.
