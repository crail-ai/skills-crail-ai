# Linear

Category: Work, projects and service desks · Comes in as: project, note · Field map: [linear.json](linear.json) · [All systems](INDEX.md)

## What matters here

Linear holds product and engineering work: Projects (with target dates and status), Issues grouped by Team, and Cycles. For Crail the useful parts are the projects and their delivery dates, and the issues that matter to customers or other teams (for example a promised fix).

## Read

If your assistant has a Linear connector, read with the person's own sign-in; private teams they are not in are left out.

| Linear | Crail type | Key fields |
|---|---|---|
| Project | project | id, name, state, startDate, targetDate, lead, updatedAt |
| Issue | note about the project | id, identifier (e.g. ENG-123), title, state.name, assignee, priority, dueDate, createdAt, updatedAt, url |

Bring in open issues in the projects the person chooses, or issues with a customer label or customer request attached, not every issue in the workspace. Each note: identifier and title, then state, assignee, due date and link. Descriptions and comments stay out. Issues promised to a customer by a date can become commitments with `commitment_create`, after the person confirms.

## Changes since last time

Cursor: `updatedAt`. Linear's API filters on updatedAt; read issues and projects updated after the cursor `source_status` shows. Archived issues may need an explicit option.

## Without a connector

Linear can export issues to CSV (typically Settings → Workspace → Import/Export → Export; names vary by plan and version). Projects may need a separate view export. Run `import_analyse` on the file.

## Matching

- project: Linear project id as `external_id`, then name.
- note: issue id as `external_id`; keep the identifier (ENG-123) in the title so people can find it.
- Lead and assignee: match to existing Crail people by email.
- If an issue names a customer (Linear's customer requests, or a label), link the note to that company as well.

## Field authority (coexist)

Linear should own issue and project state, assignee, priority and dates. Crail can own the commitment to the customer, decisions and the link to the customer's agreement.

## Reconcile

- Counts: projects in scope, open issues per project.
- No money totals.

## Edge cases

- Project state values: backlog, planned, started, paused, completed, canceled; map to proposed, planned, active, on_hold, done, cancelled.
- Issues can move between teams, which changes the identifier; the id stays the same.
- Sub-issues stay out unless asked for.
