# Intercom

Category: Work, projects and service desks · Comes in as: company, person, case, note · Field map: [intercom.json](intercom.json) · [All systems](INDEX.md)

## What matters here

Intercom holds the people who use the product or contact the team (Contacts, both users and leads), the Companies they belong to, and Conversations and Tickets, including those handled by its AI agent (Fin). In Crail the companies and their contacts join the shared customer record, and open tickets (and conversations the person wants tracked) become cases so others see live customer issues.

## Read

If your assistant has an Intercom connector, read with the person's own access in the workspace.

| Intercom | Crail type | Key fields |
|---|---|---|
| Company | company (`customer`) | id, company_id (often the product's account id), name, website, updated_at |
| Contact (role user or lead) | person (`customer_contact`) | id, external_id, name, email, phone, companies, updated_at |
| Ticket, or Conversation | case for the company, raised by the contact | id, ticket_id, title or source subject, ticket state or conversation state, priority, ticket type, source.type, team assignee, admin assignee, created_at, updated_at, statistics (first_admin_reply_at, last_close_at) |

Contacts can be very numerous (every product user). Bring in contacts of companies that are customers, or those the task needs; leads (anonymous or marketing) usually stay out. Bring in open tickets, and open conversations only where the person wants them tracked as cases (many conversations are quick questions). Tickets come in as `case` records (pack `support`): if `schema_discover` does not show `case`, an owner or admin can add it with `pack_install` (`pack_id: "support"`, `dry_run: true` first). Without it, bring tickets in as notes as below. Each case: `number` the ticket id (or conversation id), `subject` the title or first line, `status` (ticket states submitted to `new`, in progress to `open`, waiting on customer to `waiting`, resolved to `resolved`; conversations open to `open`, snoozed to `waiting`, closed to `closed`), `priority` (a prioritised conversation is `high`, otherwise `normal`; tickets by the mapping agreed with the person), `channel` from `source.type`, `category` the ticket type, `opened_at` `created_at`, `first_response_at` and `resolved_at` from the conversation statistics where returned; linked `case_for` the contact's company and `raised_by` the contact. Message bodies stay out. Without the pack, each is a note (subject or first line, state, team and link).

Response and resolution times are set in **support-cases** (crail-crm) as commitments on each case; Intercom's own SLA rules, if used, are a starting point the person confirms.

## Changes since last time

Cursor: `updated_at` (Unix seconds). Intercom's search endpoints can filter on updated_at; read changes after the cursor `source_status` shows.

## Without a connector

Contacts and companies can be exported to CSV from their lists (typically Contacts or Companies → select → Export; names vary by plan and version). Conversation data is usually exported through reports. Run `import_analyse` on each file.

## Matching

- company: website domain, then company_id if it matches an account id in another system, then name.
- person: email; external_id if it is the product's user id.
- case (or note): conversation or ticket id as `external_id`.

## Field authority (coexist)

Intercom should own conversation and ticket state, priority and timestamps, and the product-usage attributes it tracks; Crail owns the service-level commitments. The CRM should own company names, domains and account ownership when both are connected.

## Reconcile

- Counts: companies, contacts brought in, open tickets and conversations brought in as cases.
- No money totals (Intercom's monthly spend attribute, if used, belongs to the billing system).

## Edge cases

- Leads and users with the same email: match on email and keep one person.
- Fin-resolved conversations are closed quickly; they rarely need to come in.
- Several workspaces (regions or products) are separate instances.
