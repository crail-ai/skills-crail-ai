# monday.com

Category: Work, projects and service desks · Comes in as: project, note · Field map: [monday.json](monday.json) · [All systems](INDEX.md)

## What matters here

monday.com boards usually hold a team's projects, client work or delivery plans, and the items on them are the tasks, deliverables and promised dates. In Crail a board (or a group, if one board holds several projects) becomes a project, and the items that matter become short notes about it, so other teams' assistants can see what is in flight without opening monday.com. For the sales CRM product, use the monday sales CRM profile (monday-crm) listed in [INDEX.md](INDEX.md).

## Read

If your assistant has a monday.com connector, read with the person's own sign-in; monday.com shows them only the workspaces and boards they belong to, so say in the report which boards were in scope.

| monday.com | Crail type | Key fields |
|---|---|---|
| Board (or group) | project | id, name, state, workspace, timeline or date columns, owners |
| Item | note about the project | id, name, status column, people column, date column, created_at, updated_at |

Columns are defined per board. Read a sample of items, then let `import_analyse` propose which column is the status, which the owner and which the due date.

Do not bring in every item by default. Bring in open items, or the groups and boards the person chooses. Each note carries the item name as title and a short body: status, owner, due date and a link back. Item updates (comments) stay out; they are often personal and bulky. Items with an owner and a due date that are promises to a customer or colleague can become commitments with `commitment_create`, once the person confirms each one.

## Changes since last time

Cursor: the item's `updated_at`. Read items updated after the cursor `source_status` shows; if your connector cannot filter by it, read the board's items and let `source_ingest` skip unchanged ones. Archived or deleted items drop out of normal reads, so run a full `reconcile_run` from time to time.

## Without a connector

Each board can be exported to Excel from the board menu (typically the board's "More actions" or "..." menu → Export board to Excel; names vary by plan and version). An admin can also export a whole account's data. Run `import_analyse` on each file.

## Matching

- project: monday.com board id as `external_id`, then board name.
- note: item id as `external_id`.
- People columns hold monday.com users; match the owner to an existing Crail person by email where the connector gives it, rather than creating people from monday.com.

## Field authority (coexist)

monday.com should own item status, owners and dates. Crail can own commitments made to customers, decisions and the links between the project and its customer, agreement or invoices.

## Reconcile

- Counts: boards in scope, open items per board.
- No money totals unless a board holds a budget column the person wants checked.

## Edge cases

- Subitems are separate items with their own ids; bring them in only if the person asks.
- Status labels are free text per board; map them to project status once with the person.
- Boards connected to other boards (mirror and connect columns) can show the same item twice; keep the item's own board.
