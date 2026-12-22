# Stripe

Category: Billing, payments and subscriptions · Comes in as: company, invoice, payment, agreement, product · Field map: [stripe.json](stripe.json) · [All systems](INDEX.md)

## What matters here

Stripe knows who pays (Customers), what they pay for (Subscriptions, Products and Prices), what was billed (Invoices) and what money actually arrived (Charges or Payment Intents, Refunds and Payouts). In Crail these become the customer record, the recurring agreement, receivable invoices and received payments, so finance, sales and support see the same billing picture.

## Read

If your assistant has a Stripe connector, read with the access the person's Stripe account allows; prefer a restricted, read-only access set up by the account's admin. Read live mode only, unless the person explicitly asks for test data.

| Stripe object | Crail type | Key fields |
|---|---|---|
| Customer | company (or a person, for consumer customers; see edge cases) | id, name, email (domain), address.country, tax_ids, metadata |
| Subscription | agreement (`customer_contract`, renewal `auto`) | id, customer, status, current_period_start/end, cancel_at, items (price, quantity) |
| Product, Price | product (`subscription` or `service`) | product.id, name, active, price.unit_amount, price.currency |
| Invoice | invoice (`receivable`) | id, number, customer, status, created, due_date, currency, subtotal, tax, total, amount_paid |
| Charge or PaymentIntent (succeeded), Refund | payment (`received`, refunds as `paid`) | id, amount, currency, created, payment_method_details.type, invoice |

Amounts are in the currency's smallest unit (cents, pence); divide by 100, or by 1 for zero-decimal currencies such as JPY. Currency codes come lower-case; upper-case them.

## Changes since last time

Cursor: `created` for append-only objects (charges, refunds, payouts). Invoices and subscriptions change after creation, so either re-read open ones each run or read the Events list since the cursor (Stripe keeps about 30 days of events). Store the newest timestamp you read as the `source_ingest` cursor.

## Without a connector

The Dashboard exports most lists to CSV (Customers, Subscriptions, Invoices, Payments, Balance or payout reconciliation reports; names vary by account and Dashboard version). Download each, run `import_analyse`, then send them in the order companies, products, agreements, invoices, payments.

## Matching

- company: email domain (ignore personal webmail domains), then tax id (VAT number), then name to review.
- invoice: `number` (Stripe's invoice number, not the id).
- payment: Stripe id as `external_id`; link it to the invoice it paid (rel_type `pays`, by the invoice id) where the charge names one.

## Field authority (coexist)

Stripe should own invoice status, amounts and amount paid, subscription status and billing periods, and prices. Crail can own the customer's commitments, renewal decisions and notes.

## Reconcile

- Counts: customers, active subscriptions, invoices for the period.
- Totals: open receivables (`total_amount` minus `amount_paid` of open invoices) and payments received in the period, per currency. Payouts should match the bank: check them against the bank feed, not against charges, because fees and refunds are netted.

## Edge cases

- Consumer customers without a company: bring them in as a person with relationship `customer_contact` only if the task needs it; otherwise keep the Stripe customer id on the invoice and leave people out.
- Several Stripe accounts (per region or brand): register each as its own instance.
- Credit notes reduce an invoice without changing its number; reflect them in `amount_paid` or a separate negative invoice, as `import_analyse` proposes.
- Disputes put a payment back into question; mark the invoice `disputed` while one is open.
