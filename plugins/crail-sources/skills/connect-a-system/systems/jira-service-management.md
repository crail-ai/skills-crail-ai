# Jira Service Management

Category: Work, projects and service desks · Comes in as: company, person, case, note · Field map: [jira-service-management.json](jira-service-management.json) · [All systems](INDEX.md)

## What matters here

Jira Service Management (JSM) runs service desks on Jira: customers raise requests, agents work them as issues in service projects, and customers can be grouped into Organizations. For Crail, the customer Organizations and their open requests matter, so account managers and finance see live issues for a customer. Jira Software work (non-service projects) has its own dedicated Skill, **source-jira**; use it for development and delivery projects.

## Read

If your assistant has a Jira or Jira Service Management connector, read with the person's own Atlassian sign-in; they see only the service projects they are an agent or admin on.

| JSM | Crail type | Key fields |
|---|---|---|
| Organization | company (`customer`) | id, name, members (customer emails) |
| Request (issue in a customer-facing service project) | case for the organization, raised by the customer | id, key, summary, status and status category, request type, priority, request channel, assignee, reporter, organizations, created, updated, resolutiondate, SLA fields (time to first response, time to resolution), link |

Bring in open requests (and recently resolved ones, if the person asks), not the whole history. Requests come in as `case` records (pack `support`): if `schema_discover` does not show `case`, an owner or admin can add it with `pack_install` (`pack_id: "support"`, `dry_run: true` first). Without it, bring requests in as notes (key and summary, then status, request type, priority, assignee and link) about the organization. Each case: `number` the key (SUP-123), `subject` the summary, `status` by status category and the workflow's status names, agreed once with the person (waiting for customer to `waiting`, resolved or done to `resolved`, closed or cancelled to `closed`, otherwise `open`; a request nobody has picked up to `new`), `priority` (Highest to `urgent`, High to `high`, Medium to `normal`, Low and Lowest to `low`; schemes vary), `category` the request type, `channel` the request channel where returned, `opened_at` `created`, `resolved_at` `resolutiondate`, and `first_response_at` from the "Time to first response" SLA where the project uses it; linked `case_for` the organization and `raised_by` the reporter if brought in. Descriptions and comments stay out.

Response and resolution times are set in **support-cases** (crail-crm) as commitments on each case. The project's SLA goals (calendars and targets per priority) are the starting point: read them with the person, and check them against the customer's agreement; JSM's own SLA timers are not imported.

Customers (portal users) are people outside the organisation; bring them in only if the task needs them (for example to link who raised a case), as `customer_contact` people matched by email. Internal employees raising IT or HR requests are not customers; their requests stay out unless the person asks.

## Changes since last time

Cursor: the issue's `updated` time. Use a JQL filter such as `project = <key> AND updated >= "<cursor>"` through the connector; read changes after the cursor `source_status` shows.

## Without a connector

Issue search results can be exported to CSV (typically Filters → search → Export → CSV; names vary by plan and version). Organizations can be listed from the service project's Customers page. Run `import_analyse` on each file.

## Matching

- company: domain of the organization's members' emails, then name (name-only matches go to review).
- case (or note): issue id as `external_id`; the key (SUP-123) is the case `number`.
- person: email.

## Field authority (coexist)

JSM should own request status, priority, assignee, timestamps and SLA fields; Crail owns the service-level commitments and notes. The CRM should own the company record when both are connected.

## Reconcile

- Counts: organizations, open requests per service project (as cases).
- No money totals.

## Edge cases

- One Jira site hosts both Jira Software and JSM projects; register the service desk separately from the **source-jira** connection so each keeps its own cursor.
- Request types and statuses are configured per project; map them once with the person.
- Internal-only (IT, HR) service desks contain employees' personal requests; do not bring them in by default.
