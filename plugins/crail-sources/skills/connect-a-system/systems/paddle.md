# Paddle

Category: Billing, payments and subscriptions · Comes in as: company, invoice, agreement, product · Field map: [paddle.json](paddle.json) · [All systems](INDEX.md)

## What matters here

Paddle sells on the organisation's behalf as merchant of record, so the customer pays Paddle and Paddle pays out the net amount. What matters to Crail: who the customers are (Customers and Businesses), the catalogue (Products and Prices), Subscriptions, and billed Transactions, which carry the invoice number. Customer payments are collected by Paddle, so they are not brought in as payments here; payouts arrive through the bank feed.

## Read

If your assistant has a Paddle connector, read with the access the person's Paddle account has. Paddle Billing (the current platform) and Paddle Classic differ; the field map follows Paddle Billing. For Classic, use exports and `import_analyse`.

| Paddle object | Crail type | Key fields |
|---|---|---|
| Customer, Business, Address | company | id, name, email (domain), business.name, tax_identifier, country_code |
| Product, Price | product | id, name, status, unit_price (amount, currency_code), billing_cycle |
| Subscription | agreement (`customer_contract`, renewal `auto`) | id, customer_id, business_id, status, started_at, next_billed_at, scheduled_change, canceled_at |
| Transaction (billed or completed) | invoice (`receivable`) | id, invoice_number, status, billed_at, currency_code, details.totals (subtotal, tax, grand_total) |

Amounts are strings in the smallest currency unit; divide by 100 (not for zero-decimal currencies).

## Changes since last time

Cursor: `updated_at`. Lists can be filtered and sorted by updated_at; ask for records changed since the cursor `source_status` shows. Paddle also keeps a list of events (notifications) that a connector may expose.

## Without a connector

The dashboard exports transactions, subscriptions and customers to CSV (typically from each list's export action or the Reports area; names vary by version). Run `import_analyse` on each and send companies, products, agreements, then invoices.

## Matching

- company: business tax identifier (VAT number), then email domain, then name to review. Consumer purchases with no business: leave as no company unless the task needs them.
- invoice: `invoice_number` (Paddle issues it; only billed or completed transactions have one).

## Field authority (coexist)

Paddle should own prices, subscription status, transaction status and amounts, and tax. Crail can own renewal decisions, commitments to the customer and notes.

## Reconcile

- Counts: customers, active subscriptions, billed transactions for the period.
- Totals: billed `total_amount` per currency. Payouts are net of Paddle's fees and tax; check them against the bank feed, not against transaction totals.

## Edge cases

- Because Paddle is the seller of record, the legal invoice is from Paddle to the customer; say so when someone asks who invoiced whom.
- Adjustments (refunds, credits, chargebacks) change what was collected; reflect them as `import_analyse` proposes rather than editing the original invoice amount.
- Sandbox and live are separate accounts; read live only.
