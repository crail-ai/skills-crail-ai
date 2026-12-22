# Freshdesk

Category: Work, projects and service desks · Comes in as: company, person, case, note · Field map: [freshdesk.json](freshdesk.json) · [All systems](INDEX.md)

## What matters here

Freshdesk holds the customers who contact support (Companies and Contacts) and what is open with them (Tickets). Bringing them into Crail lets other teams see a customer's open issues alongside its agreements, invoices and commitments. Conversations stay in Freshdesk.

## Read

If your assistant has a Freshdesk connector, read with the person's own sign-in; agents scoped to groups see only those tickets, so say what was in scope.

| Freshdesk | Crail type | Key fields |
|---|---|---|
| Company | company (`customer`) | id, name, domains, updated_at |
| Contact | person (`customer_contact`) | id, name, email, phone, job_title, company_id, updated_at |
| Ticket | case for the company, raised by the contact | id, subject, status, priority, source, type, group_id, responder_id, company_id, requester_id, created_at, updated_at; stats (first_responded_at, resolved_at) where returned |

Bring in open and pending tickets, or the customers the person cares about. Tickets come in as `case` records (pack `support`): if `schema_discover` does not show `case`, an owner or admin can add it with `pack_install` (`pack_id: "support"`, `dry_run: true` first). Without it, bring tickets in as notes as below. Status and priority come as numbers; translate them, and check custom statuses with the person: status 2 open to `open`, 3 pending to `waiting`, 4 resolved to `resolved`, 5 closed to `closed`; priority 1 low, 2 medium (`normal`), 3 high, 4 urgent. Each case: `number` the ticket id, `subject`, `channel` from `source` (translate the code with the person), `category` from `type`, `opened_at` `created_at`, `first_response_at` and `resolved_at` from the ticket's stats where the connector returns them; linked `case_for` the company and `raised_by` the requester. Descriptions and conversations stay out. Without the pack, each ticket is a note (number and subject, then status, priority, group and link).

Response and resolution times are set in **support-cases** (crail-crm) as commitments on each case, starting from the customer's agreement or the Freshdesk SLA policy the person describes.

## Changes since last time

Cursor: `updated_at`. Freshdesk's ticket and contact lists can usually filter by "updated since"; read changes after the cursor `source_status` shows. The ticket list may default to recent tickets only; ask for older ones explicitly when doing a full read.

## Without a connector

An admin can export tickets, contacts and companies to CSV (typically Admin → Account → Account exports, or the Export option on the Tickets, Contacts and Companies lists; names vary by plan and version). Run `import_analyse` on each, companies first.

## Matching

- company: domains, then name.
- person: email.
- case (or note): ticket id as `external_id`.

## Field authority (coexist)

Freshdesk should own ticket status, priority, assignment and timestamps; Crail owns the service-level commitments and notes. The CRM should usually own company names and domains when both are connected.

## Reconcile

- Counts: companies, contacts, open tickets (as cases).
- No money totals.

## Edge cases

- Contacts can belong to several companies on some plans; link to the primary one (company_id) and mention the others.
- Deleted and spam tickets are excluded from normal lists; leave them out.
- Freshdesk and Freshservice are separate products with separate accounts; see [freshservice.md](freshservice.md) for the IT service desk.
