# Basecamp

Category: Work, projects and service desks · Comes in as: project, note · Field map: [basecamp.json](basecamp.json) · [All systems](INDEX.md)

## What matters here

Basecamp projects often correspond one-to-one with client jobs or internal initiatives, and their to-do lists record who promised what by when. In Crail a Basecamp project becomes a project and open to-dos become short notes about it. Message boards, chat and documents stay in Basecamp unless the person asks for a specific item.

## Read

If your assistant has a Basecamp connector, read with the person's own sign-in; they see only projects they have been added to, so say which projects were in scope.

| Basecamp | Crail type | Key fields |
|---|---|---|
| Project | project | id, name, description, status, created_at, updated_at |
| To-do (in a to-do list) | note about the project | id, content, completed, assignees, due_on, created_at, updated_at, app_url |

Bring in open to-dos, or the lists the person chooses. Each note: to-do content as title, then list, assignees, due date and link. To-do notes and comments stay out. To-dos assigned to someone with a due date, especially ones visible to the client, can become commitments with `commitment_create`, after the person confirms.

## Changes since last time

Cursor: `updated_at`. Basecamp's API lists recordings by type with a sort on updated time; read changes after the cursor `source_status` shows. If the connector cannot filter, re-read the chosen lists and let `source_ingest` skip unchanged to-dos.

## Without a connector

An account owner can export all account data (typically Adminland → Export data; names vary by version). The export is a large archive of HTML and files; it is usually simpler to copy the to-do lists that matter into a sheet and run `import_analyse` on it.

## Matching

- project: Basecamp project id as `external_id`, then name.
- note: to-do id as `external_id`.
- Assignees: match to existing Crail people by email; clients added to a project are customer contacts, not employees.

## Field authority (coexist)

Basecamp should own to-do completion, assignees and due dates. Crail can own commitments, decisions and the link from the project to the client company and agreement.

## Reconcile

- Counts: projects in scope, open to-dos per project.
- No money totals.

## Edge cases

- Archived and trashed projects are excluded by default; map archived to done and trashed to cancelled if they are read.
- Basecamp 2 and Basecamp (current) accounts differ in structure; confirm which one the person uses.
- Client-visible to-dos are often the real promises; prefer them when choosing what to bring in.
