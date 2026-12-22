# GitLab Issues

Category: Work, projects and service desks · Comes in as: project, note · Field map: [gitlab-issues.json](gitlab-issues.json) · [All systems](INDEX.md)

## What matters here

GitLab holds engineering work as issues in projects, grouped by milestones, epics and boards. For Crail the useful parts are the projects and milestones other teams depend on, and the issues tied to customers, contracts or incidents.

## Read

If your assistant has a GitLab connector, read with the person's own GitLab access; private and internal projects are visible only if they can see them. Self-managed GitLab instances have their own address; record it as the instance.

| GitLab | Crail type | Key fields |
|---|---|---|
| Project or milestone (as the person chooses) | project | id, path_with_namespace or title, state, start_date, due_date, updated_at |
| Issue | note about the project | id, iid, title, state, labels, assignees, milestone, due_date, created_at, updated_at, web_url |

Bring in opened issues in chosen projects or milestones, or with chosen labels, not every issue. Each note: project and iid with the title, then state, labels, assignees, due date and link. Descriptions and comments (notes) stay out. Issues with an assignee and a due date that are promises to a customer can become commitments with `commitment_create`, after the person confirms.

## Changes since last time

Cursor: `updated_at`. GitLab's issue listing accepts an "updated after" filter; read changes after the cursor `source_status` shows.

## Without a connector

A project's issue list can be exported to CSV (typically Issues → Export as CSV, which emails the file; names vary by plan and version). Run `import_analyse` on the file.

## Matching

- project: project or milestone id as `external_id`, then name.
- note: issue id (global id, not iid) as `external_id`; keep project and iid in the title.
- Assignees: match to Crail people by email where the connector gives it.

## Field authority (coexist)

GitLab should own issue state, labels, assignees, milestones and due dates. Crail can own customer commitments and decisions.

## Reconcile

- Counts: projects or milestones in scope, opened issues per project.
- No money totals.

## Edge cases

- iid is unique only within a project; always match on the global id.
- Group-level milestones and epics span projects; choose one level as the project with the person.
- Confidential issues are visible only to some members; respect that by not copying more than the title and status.
