# ServiceNow

Category: Work, projects and service desks · Comes in as: case, note, agreement · Field map: [servicenow.json](servicenow.json) · [All systems](INDEX.md)

## What matters here

ServiceNow is a large platform; most organisations use it for IT service management (incidents, requests, changes) and many also for contract and software asset management. For Crail, three things matter: customer cases (where Customer Service Management is used), open incidents and requests that affect customers or key services, and supplier contracts (with their values, end dates and renewal terms), which feed renewals and the software review.

## Read

If your assistant has a ServiceNow connector, read with the person's own sign-in; ServiceNow's roles and access controls decide which tables and rows they can read. Ask an admin which tables are in use before reading, as instances are heavily customised.

| ServiceNow table | Crail type | Key fields |
|---|---|---|
| sn_customerservice_case (Customer Service Management) | case for the account, raised by the contact | sys_id, number, short_description, state, priority, contact_type, category, account, contact, opened_at, resolved_at, sys_updated_on |
| incident, sc_request (and sc_req_item) | note (or case, for a customer's incident the person wants tracked as one) | sys_id, number, short_description, state, priority, assignment_group, opened_at, sys_updated_on, company |
| ast_contract | agreement (`supplier_contract`) | sys_id, number, short_description, vendor, state, starts, ends, payment_amount or cost, renewable |

**Customer cases** come in as `case` records (pack `support`): if `schema_discover` does not show `case`, an owner or admin can add it with `pack_install` (`pack_id: "support"`, `dry_run: true` first). Each case: `number`, `subject` the short description, `status` from `state` agreed with the person (typically New to `new`, Open or Work in Progress to `open`, Awaiting Info to `waiting`, Resolved to `resolved`, Closed or Cancelled to `closed`; the numeric codes vary by instance), `priority` (1 Critical to `urgent`, 2 High to `high`, 3 Moderate to `normal`, 4 Low and 5 Planning to `low`), `channel` from `contact_type`, `category`, `opened_at`, `resolved_at`; linked `case_for` the account (a company matched by name or domain) and `raised_by` the contact if brought in. Response and resolution times are set in **support-cases** (crail-crm) as commitments; the instance's SLA definitions are a starting point the person confirms. Without the pack, customer cases come in as notes like incidents.

Bring in open incidents and requests that the person cares about (for example priority 1 and 2, or those for a named customer), not the whole queue. Each note: number and short description, then state, priority, group and link. Work notes and comments stay out. A committed resolution or a change scheduled for a customer can become a commitment with `commitment_create`, after the person confirms.

Contracts come in as agreements with the vendor as a party (a supplier company matched by name or domain).

## Changes since last time

Cursor: `sys_updated_on`. Use an encoded query such as `sys_updated_on>=<cursor>` through the connector; read changes after the cursor `source_status` shows.

## Without a connector

Any list view can be exported (typically right-click the list header → Export → CSV or Excel; names vary by version, and large exports may be limited by the instance's settings). Run `import_analyse` on each file.

## Matching

- agreement: sys_id as `external_id`, then contract number and title.
- vendor company: domain, then name (name-only matches go to review).
- case: sys_id as `external_id`; the number (CS0012345) is the case `number`.
- note: sys_id as `external_id`; keep the number (INC0012345) in the title.

## Field authority (coexist)

ServiceNow should own case, incident and request state, priority, assignment and timestamps, and contract dates and values if contract management is done there. Crail can own renewal decisions, commitments and notice-date reminders.

## Reconcile

- Counts: open customer cases, open incidents and requests in scope, contracts.
- Totals: contract value, per currency.

## Edge cases

- Field names are often customised (u_ prefixed fields); let `import_analyse` propose them from real data.
- Contract value may sit on related cost or rate-card records rather than the contract itself.
- Instances with Customer Service Management keep customer issues in the case table (`sn_customerservice_case`); read cases there rather than incidents.
