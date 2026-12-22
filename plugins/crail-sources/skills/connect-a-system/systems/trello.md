# Trello

Category: Work, projects and service desks · Comes in as: project, note · Field map: [trello.json](trello.json) · [All systems](INDEX.md)

## What matters here

A Trello board is usually a project or a team's pipeline, its lists are stages, and its cards are pieces of work. In Crail a board becomes a project and the cards that matter become short notes about it.

## Read

If your assistant has a Trello connector, read with the person's own sign-in; Trello shows them only boards they are a member of (and Workspace-visible boards), so say which boards were in scope.

| Trello | Crail type | Key fields |
|---|---|---|
| Board | project | id, name, closed, dateLastActivity, Workspace |
| Card | note about the project | id, name, list name, members, due, dueComplete, labels, shortUrl, dateLastActivity |

Bring in open cards, or cards on the lists the person chooses (for example "In progress" and "Waiting on client"). Each note gets the card name as title and a short body: list, members, due date and link. Card descriptions, comments and attachments stay out. Cards with a member and a due date that are promises to someone can become commitments with `commitment_create`, after the person confirms.

## Changes since last time

Cursor: `dateLastActivity`. Read cards whose last activity is after the cursor `source_status` shows; if the connector cannot filter, read the board and let `source_ingest` skip unchanged cards. A card's creation time is encoded in its id; the connector may expose it as a created date.

## Without a connector

Board menu → Print, export and share → Export as JSON (CSV on some paid plans; names vary by plan and version). Run `import_analyse` on the file.

## Matching

- project: board id as `external_id`, then name.
- note: card id as `external_id`.
- Members: match to existing Crail people by email if the connector gives it; Trello often shows only a display name, in which case leave the owner unset.

## Field authority (coexist)

Trello should own card list, members and due dates. Crail can own commitments, decisions, and the link from the board's project to its customer.

## Reconcile

- Counts: boards in scope, open cards per board.
- No money totals.

## Edge cases

- Archived cards (closed) are excluded by default; include them only for a full reconcile.
- Lists are stages, not projects; map list names to project status only if the board is one project.
- Power-Up data (custom fields) may need to be requested explicitly.
