# GitHub Issues

Category: Work, projects and service desks · Comes in as: project, note · Field map: [github-issues.json](github-issues.json) · [All systems](INDEX.md)

## What matters here

GitHub holds engineering work as issues in repositories, grouped by milestones and by GitHub Projects boards. Most of it does not need to be in Crail. What does: the projects and milestones other teams depend on (a release date promised to a customer), and the issues tied to customers, contracts or incidents.

## Read

If your assistant has a GitHub connector, read with the person's own GitHub access; private repositories are visible only if they can see them, and organisation policies may restrict what a connector can read. Say in the report which repositories were in scope.

| GitHub | Crail type | Key fields |
|---|---|---|
| Repository, milestone or Projects board (as the person chooses) | project | id, name or title, state, due_on (milestones), updated_at |
| Issue | note about the project | id, number, title, state, labels, assignees, milestone, created_at, updated_at, html_url |

Bring in open issues in the chosen repositories, milestones or with chosen labels (for example "customer"), not every issue. Pull requests also appear in issue listings; leave them out. Each note: repository, number and title, then state, labels, assignees, milestone and link. Bodies and comments stay out. A fix or feature promised to a customer by a date can become a commitment with `commitment_create`, after the person confirms.

## Changes since last time

Cursor: `updated_at`. GitHub's issue listing accepts a "since" parameter (issues updated at or after a time); read changes after the cursor `source_status` shows.

## Without a connector

There is no general issue export in the web interface. Options: the GitHub CLI (`gh issue list` with JSON output, run by the person on their own machine), or a Projects board's table view, which can be copied or exported depending on the plan. Run `import_analyse` on the result.

## Matching

- project: repository, milestone or project id as `external_id`, then name.
- note: issue id as `external_id`; keep repository and number in the title.
- Assignees are GitHub logins; match them to Crail people only where the organisation records the mapping (for example in the directory); otherwise leave the owner unset.

## Field authority (coexist)

GitHub should own issue state, labels, assignees and milestones. Crail can own the customer commitment and the decision about what is promised.

## Reconcile

- Counts: repositories or milestones in scope, open issues per project.
- No money totals.

## Edge cases

- Issues transferred between repositories keep their id but change number; match on id.
- GitHub Projects (the newer boards) have their own fields (status, iteration); bring them into the note body if the person relies on them.
- Public repositories may have issues from external users with personal handles; keep only what the task needs.
