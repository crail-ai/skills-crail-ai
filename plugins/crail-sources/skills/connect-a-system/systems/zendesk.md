# Zendesk

Category: Work, projects and service desks · Comes in as: company, person, case, note · Field map: [zendesk.json](zendesk.json) · [All systems](INDEX.md)

## What matters here

Zendesk knows which customers (Organizations) and which people (end users) contact support, and what is open with them (Tickets). In Crail that lets sales, finance and account managers see that a customer has an open escalation before they chase an invoice or a renewal. Ticket conversations stay in Zendesk.

## Read

If your assistant has a Zendesk connector, read with the person's own sign-in; agents with restricted access see only their groups' tickets, so say in the report what was in scope.

| Zendesk | Crail type | Key fields |
|---|---|---|
| Organization | company (`customer`) | id, name, domain_names, external_id, updated_at |
| User (role end-user) | person (`customer_contact`) | id, name, email, phone, organization_id, updated_at |
| Ticket | case for the organization, raised by the end user | id, subject, status, priority, type, via.channel, group, assignee, organization_id, requester_id, created_at, updated_at; ticket metrics (reply time, solved_at) where the connector reads them |

Bring in open tickets (new, open, pending, on hold), or those for the customers the person cares about, not the whole history. Tickets come in as `case` records (pack `support`): if `schema_discover` does not show `case`, an owner or admin can add it with `pack_install` (`pack_id: "support"`, `dry_run: true` first). Without it, bring tickets in as notes as below. Each case: `number` the ticket id, `subject`, `status` (new to `new`, open to `open`, pending and on-hold to `waiting`, solved to `resolved`, closed to `closed`), `priority` as Zendesk has it (low, normal, high, urgent), `channel` from `via.channel`, `category` from the ticket type or a field the person names, `opened_at` `created_at`, and `first_response_at` and `resolved_at` from ticket metrics where readable; linked `case_for` the organization and `raised_by` the requester. Comment bodies stay out: they are personal and bulky; add a one-line `description` only if the person wants one. Without the pack, each ticket is a note (number and subject, then status, priority, group and a link) about the company or person.

Response and resolution times are set in **support-cases** (crail-crm) as commitments on each case, starting from the customer's agreement or Zendesk's SLA policies as the person describes them; Zendesk's own SLA timers are not imported. Agents (staff users) are not brought in as customer contacts.

## Changes since last time

Cursor: `updated_at`. Zendesk's incremental export endpoints return records changed since a start time; read changes after the cursor `source_status` shows. Deleted tickets and users show up in the incremental export with a deleted status, if the connector exposes it.

## Without a connector

An admin can export data (typically Admin Center → Account → Tools → Reports or Data export; full JSON/CSV export may need to be enabled and depends on plan). Ticket views can also be exported to CSV. Run `import_analyse` on each file, organizations before users and tickets.

## Matching

- company: `domain_names`, then name (name-only matches go to review).
- person: email.
- case (or note): ticket id as `external_id`.
- If the organization has an external id that is the CRM account id, record it; it is the best link to the CRM's company.

## Field authority (coexist)

Zendesk should own ticket status, priority, assignment and timestamps (the case's `status`, `priority`, `channel`, `opened_at`, `first_response_at`, `resolved_at`); Crail owns the service-level commitments and notes, and end users' contact details as support knows them. The CRM, not Zendesk, should usually own company names and domains; set that with `source_field_authority` if both are connected.

## Reconcile

- Counts: organizations, end users, open tickets (as cases).
- No money totals.

## Edge cases

- End users without an organization: link the case `raised_by` the person only, and ask whether the requester's email domain matches a company in Crail.
- Users can have several identities (emails); match on the primary one.
- Suspended tickets and spam are not real tickets; leave them out.
- Sandboxes and several brands under one account: register by subdomain.
