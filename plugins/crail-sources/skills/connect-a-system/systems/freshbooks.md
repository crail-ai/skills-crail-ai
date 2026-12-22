# FreshBooks

Category: Accounting and ERP · Comes in as: company, invoice, payment, project · Field map: [freshbooks.json](freshbooks.json) · [All systems](INDEX.md)

## What matters here

FreshBooks is invoicing-led accounting for service businesses. It holds clients, invoices, payments received, projects (often with time tracked against them) and, on some plans, bills from suppliers. In Crail these become customer companies, receivable invoices, received payments and customer projects. Supplier bills, where used, come in as payable invoices.

## Read

If your assistant has a FreshBooks connector, read with the person's own FreshBooks login; team members with limited roles may not see all clients or payments.

| FreshBooks object | Crail type | Key fields |
|---|---|---|
| Clients | company (`customer`) | id, organization (or fname and lname), email (domain), vat_number, p_country |
| Invoices | invoice (`receivable`) | invoiceid, invoice_number, customerid, create_date, due_date, currency_code, amount, outstanding, paid, v3_status |
| Bills (where used) | invoice (`payable`) | id, bill_number, vendor, issue_date, due_date, currency_code, total_amount, outstanding, status |
| Payments | payment (`received`) | id, invoiceid, date, amount, currency, type |
| Projects | project | id, title, client_id, active, complete, due_date, budget, fixed_price |

## Changes since last time

Cursor: updated (most objects carry an updated timestamp). If your connector supports a filter on updated, ask for records changed after the cursor `source_status` shows; otherwise re-read unpaid invoices and active projects each run and new records by date.

## Without a connector

Clients, invoices and payments can be exported to CSV or Excel from their lists or from Reports (Accounts Aging, Invoice Details, Payments Collected; names vary by plan). Run `import_analyse` on each file and confirm the mapping.

## Matching

- company: VAT number, then email domain, then organisation name to review. Clients without an organisation are individuals: bring them in only if they are real customers, and treat their name as personal.
- invoice: invoice_number.
- payment: FreshBooks payment id as `external_id`, linked with `pays` to its invoice.
- project: FreshBooks id, linked with `for_customer` to its client.

## Field authority (coexist)

FreshBooks should own invoice amounts, status, outstanding balances and payments. Crail can own commitments to clients, decisions and notes; project status belongs to whichever system the team updates.

## Reconcile

- Counts: clients, unpaid invoices, active projects.
- Totals per currency: outstanding receivables against the Accounts Aging report; payments received in the period against Payments Collected.

## Edge cases

- Amounts are often returned as objects with amount and code; take both.
- Invoice statuses include draft, sent, viewed, partial, paid, auto-paid, retry, failed and disputed: map sent and viewed to issued, partial to part_paid.
- Deleted (archived) clients may still have invoices; keep them, marked inactive.
- Several businesses under one login: register each business as its own instance.
