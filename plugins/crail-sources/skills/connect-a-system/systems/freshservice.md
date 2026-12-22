# Freshservice

Category: Work, projects and service desks · Comes in as: note, agreement · Field map: [freshservice.json](freshservice.json) · [All systems](INDEX.md)

## What matters here

Freshservice is an IT and business service desk. Its tickets are mostly internal requests and incidents, and its asset management module often holds supplier contracts (software licences, maintenance, leases) with costs, end dates and renewal terms. For Crail the contracts matter most (renewals, notice dates, software spend); tickets come in only when they affect customers or the person asks.

## Read

If your assistant has a Freshservice connector, read with the person's own sign-in; agent roles decide what they can see.

| Freshservice | Crail type | Key fields |
|---|---|---|
| Contract | agreement (`supplier_contract`) | id, name, contract_type, vendor, status, cost, start_date, end_date, auto_renew, notify_before, updated_at |
| Ticket | note | id, subject, status, priority, group, created_at, updated_at |

Bring in all active contracts. Bring in tickets only for the queues the person chooses (for example major incidents), never employees' personal HR or IT requests by default. Each note: ticket number and subject, then status, priority, group and link; descriptions and conversations stay out. A contract's notice date can become a commitment with `commitment_create`, after the person confirms.

## Changes since last time

Cursor: `updated_at`. Freshservice's list endpoints can usually filter by "updated since"; read changes after the cursor `source_status` shows.

## Without a connector

Contracts and tickets can be exported to CSV from their list views (typically the Export option in the list; names vary by plan and version). Run `import_analyse` on each file.

## Matching

- agreement: contract id as `external_id`, then name.
- vendor company: domain, then name (name-only matches go to review).
- note: ticket id as `external_id`.

## Field authority (coexist)

Freshservice should own ticket status and assignment, and contract dates and costs if that is where the team maintains them. Crail can own renewal decisions and commitments.

## Reconcile

- Counts: contracts, tickets in scope.
- Totals: contract cost, per currency.

## Edge cases

- contract_type distinguishes lease, maintenance, software licence and warranty; software licences also feed the software review.
- notify_before is in days in most accounts; check against a real record.
- Freshservice and Freshdesk are separate products; see [freshdesk.md](freshdesk.md) for customer support.
