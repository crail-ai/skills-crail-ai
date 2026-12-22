# Gorgias

Category: Work, projects and service desks · Comes in as: person, note · Field map: [gorgias.json](gorgias.json) · [All systems](INDEX.md)

## What matters here

Gorgias is a help desk for online shops. It holds Customers (shoppers, usually linked to the shop's orders) and Tickets across email, chat and social channels. For Crail, the value is seeing open issues such as refunds, delivery problems and complaints next to the order and payment records from the shop (for example Shopify).

## Read

If your assistant has a Gorgias connector, read with the person's own access.

| Gorgias | Crail type | Key fields |
|---|---|---|
| Customer | person (`customer_contact`) | id, name, email, created_datetime, updated_datetime |
| Ticket | note about the customer | id, subject, status, channel, assignee_user, tags, created_datetime, updated_datetime |

Shoppers are consumers, so their data is personal. Bring in only customers with open tickets, or those the task needs, and only name and email. Each ticket note: number and subject, then status, channel, assignee, tags and link. Message bodies stay out. A promised refund or replacement can become a commitment with `commitment_create`, after the person confirms.

## Changes since last time

Cursor: `updated_datetime`. Gorgias lists can usually be ordered by update time; read changes after the cursor `source_status` shows, or re-read open tickets and let `source_ingest` skip unchanged ones.

## Without a connector

Tickets can be exported from a view or from statistics to CSV (names vary by plan and version). Run `import_analyse` on the file.

## Matching

- person: email.
- note: ticket id as `external_id`.
- If the shop's orders are in Crail (for example from Shopify; see [INDEX.md](INDEX.md)), a ticket that names an order number can also be linked to that order's invoice.

## Field authority (coexist)

Gorgias should own ticket status, assignment and tags. The shop platform should own customer and order details.

## Reconcile

- Counts: open tickets; customers brought in.
- Totals only if the person wants promised refunds checked against payments.

## Edge cases

- Consumer data is personal and often subject to erasure requests; keep it minimal and use `subject_erase` when asked.
- Social-media tickets may have no email; leave the person out and keep the note about the ticket only.
- Spam and auto-closed tickets are not real issues.
