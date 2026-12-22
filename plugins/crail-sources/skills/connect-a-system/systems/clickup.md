# ClickUp

Category: Work, projects and service desks · Comes in as: project, note · Field map: [clickup.json](clickup.json) · [All systems](INDEX.md)

## What matters here

ClickUp organises work as Workspace → Space → Folder → List → Task. A List (or a Folder, if the team uses one Folder per project) is usually the project; tasks are the deliverables with owners and due dates. In Crail they become a project and short notes about it.

## Read

If your assistant has a ClickUp connector, read with the person's own sign-in; ClickUp applies their permissions, so private Spaces and Lists they cannot see are not imported. Ask the person which level is "the project" before reading.

| ClickUp | Crail type | Key fields |
|---|---|---|
| List (or Folder) | project | id, name, start_date, due_date, archived, status |
| Task | note about the project | id, name, status.status, assignees, due_date, date_created, date_updated, url |

Bring in open tasks, or the Lists the person chooses, not the whole Workspace. Each note holds the task name, and a short body with status, assignees, due date and a link. Descriptions and comments stay out. Tasks with an owner and a due date that are promises to someone outside the team can become commitments with `commitment_create`, after the person confirms.

## Changes since last time

Cursor: `date_updated` (milliseconds since 1970). ClickUp's task listing can usually filter by "date updated greater than"; if your connector cannot, re-read the List and let `source_ingest` skip unchanged tasks. Closed and archived tasks may need an explicit option to be included.

## Without a connector

A Workspace owner or admin can export data to CSV (typically Settings → Workspace → Import/Export, or a List view's export; names vary by plan and version). Run `import_analyse` on the file and confirm which columns are status, assignee and due date.

## Matching

- project: List or Folder id as `external_id`, then name.
- note: task id (or custom task id, if the Workspace uses them) as `external_id`.
- Assignees: match to existing Crail people by email; do not create people from ClickUp.

## Field authority (coexist)

ClickUp should own task status, assignees and dates. Crail can own commitments to customers, decisions and the link from the project to its customer and agreement.

## Reconcile

- Counts: Lists in scope, open tasks per List.
- Totals only if the person tracks a budget or time estimate they want checked.

## Edge cases

- Statuses are custom per Space or List; map them to Crail project status once with the person.
- Tasks can live in several Lists; keep the home List as the project.
- Subtasks and checklists stay out unless asked for.
