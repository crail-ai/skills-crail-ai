# Maxio

Category: Billing, payments and subscriptions · Comes in as: company, invoice, payment, agreement, product · Field map: [maxio.json](maxio.json) · [All systems](INDEX.md)

## What matters here

Maxio (formed from Chargify and SaaSOptics) holds subscription Customers, Products and price points, Subscriptions, Invoices and Payments. In Crail these become the customer, products, recurring agreements, receivable invoices and payments. The field map follows Maxio Advanced Billing (the former Chargify); sites still on the SaaSOptics side have different names, so lean on `import_analyse`.

## Read

If your assistant has a Maxio connector, read with the access the person's Maxio user has. Confirm the site (production, not a test site).

| Maxio object | Crail type | Key fields |
|---|---|---|
| Customer | company | id, reference, organization, email (domain), country, address, vat_number |
| Product, price point | product | id, handle, name, price_in_cents, archived_at |
| Subscription | agreement (`customer_contract`, renewal `auto`) | id, customer, product, state, activated_at, current_period_ends_at, canceled_at |
| Invoice | invoice (`receivable`) | uid, number, status, issue_date, due_date, subtotal_amount, tax_amount, total_amount, paid_amount, customer, subscription_id |
| Payment (invoice payment or transaction) | payment | transaction_id, amount, applied_at, payment_method, invoice uid |

## Changes since last time

Cursor: `updated_at`. Lists accept a date filter on updated_at with start and end dates; read records updated since the cursor `source_status` shows.

## Without a connector

Maxio offers CSV exports of customers, subscriptions, invoices and transactions (typically from each list view or the reporting area; names vary by product and version). Run `import_analyse` on each and send companies, products, agreements, invoices, payments in that order.

## Matching

- company: `reference` is often the organisation's own customer id; then email domain, VAT number, name to review.
- invoice: `number`.
- payment: transaction id; link to invoices with `pays`.

## Field authority (coexist)

Maxio should own subscription state and periods, prices, invoice status and amounts. Crail can own renewal decisions, commitments to the customer and notes.

## Reconcile

- Counts: customers, active subscriptions, invoices for the period.
- Totals: open receivables (total minus paid on open invoices) and payments in the period, per currency.

## Edge cases

- Amounts on subscriptions and products may be in cents while invoice amounts are decimal strings; check against the real data.
- Component (usage or quantity) charges can change each period; the agreement holds the terms, invoices hold what was billed.
- Parent and child customers (grouped billing): link to one company only if the person wants that.
