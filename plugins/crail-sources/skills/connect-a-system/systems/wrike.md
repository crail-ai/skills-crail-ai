# Wrike

Category: Work, projects and service desks · Comes in as: project, note · Field map: [wrike.json](wrike.json) · [All systems](INDEX.md)

## What matters here

Wrike holds projects (folders with project status, dates and owners) and the tasks inside them, often for client delivery or marketing work. In Crail a Wrike project becomes a project and the tasks that matter become short notes about it.

## Read

If your assistant has a Wrike connector, read with the person's own sign-in; Wrike's sharing rules decide which folders and projects they see, so say which spaces were in scope.

| Wrike | Crail type | Key fields |
|---|---|---|
| Project (folder with project settings) | project | id, title, project.status, project.startDate, project.endDate, project.ownerIds, updatedDate |
| Task | note about the project | id, title, status, importance, responsibleIds, dates.due, createdDate, updatedDate, permalink |

Bring in active tasks in the projects the person chooses, not every task. Each note: task title, then status, assignees, due date and link. Descriptions and comments stay out. Tasks with an assignee and a due date that are promises to a client can become commitments with `commitment_create`, after the person confirms.

## Changes since last time

Cursor: `updatedDate`. Wrike's task queries can usually filter on an updated-date range; read changes after the cursor `source_status` shows. Deleted tasks go to the Recycle Bin and stop appearing; a periodic full `reconcile_run` catches them.

## Without a connector

Projects and task lists can be exported to Excel from a folder or project view (typically the view's "..." menu → Export to Excel; names vary by plan and version). Run `import_analyse` on the file.

## Matching

- project: Wrike project id as `external_id`, then title.
- note: task id as `external_id`.
- Owners and assignees are Wrike contact ids; match them to existing Crail people by email where the connector resolves it.

## Field authority (coexist)

Wrike should own task status, assignees and dates, and project status and dates. Crail can own commitments to clients, decisions and the link to the client's agreement and invoices.

## Reconcile

- Counts: projects in scope, active tasks per project.
- Totals only if the person tracks project budgets in Wrike and wants them checked.

## Edge cases

- Project status is Green, Yellow, Red, Completed, OnHold or Cancelled, plus custom workflow statuses; the first three all mean active.
- A task can sit in several folders or projects; keep the first parent project.
- Custom item types and blueprints vary by account; let `import_analyse` propose them.
