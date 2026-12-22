# Chargebee

Category: Billing, payments and subscriptions · Comes in as: company, invoice, payment, agreement, product · Field map: [chargebee.json](chargebee.json) · [All systems](INDEX.md)

## What matters here

Chargebee holds who subscribes (Customers), on what terms (Subscriptions, and the catalogue of Items and Item Prices, or Plans and Addons on older sites), what was billed (Invoices and Credit Notes) and what was collected (Transactions). In Crail these become the customer, a recurring agreement, products, receivable invoices and received payments.

## Read

If your assistant has a Chargebee connector, read with the access the person's Chargebee user has; a read-only role set up by the site's admin is best. Read the live site, not the test site, unless the person asks.

| Chargebee object | Crail type | Key fields |
|---|---|---|
| Customer | company | id, company, email (domain), billing_address, vat_number |
| Item Price (or Plan, Addon) | product | id, item_id, name, price, currency_code, period, status |
| Subscription | agreement (`customer_contract`, renewal `auto`) | id, customer_id, status, started_at, current_term_end, cancelled_at |
| Invoice | invoice (`receivable`) | id, customer_id, subscription_id, status, date, due_date, sub_total, tax, total, amount_paid |
| Transaction | payment | id, type (payment or refund), amount, currency_code, date, payment_method, linked_invoices |

Amounts are in the currency's smallest unit; divide by 100 (or not at all for zero-decimal currencies).

## Changes since last time

Cursor: `updated_at`, which every list supports as a filter (for example updated_at after the cursor). Ask for records changed since the cursor `source_status` shows, sorted by updated_at. Deleted records do not appear; the next full `reconcile_run` catches them.

## Without a connector

Chargebee offers data exports from its settings (typically Settings → Import and Export Data → Export Data, or the export action on a list view; names vary by plan and version). Export Customers, Subscriptions, Invoices, Credit Notes and Transactions, run `import_analyse` on each, and send them in the order companies, products, agreements, invoices, payments.

## Matching

- company: email domain (ignore webmail domains), then VAT number, then name to review.
- invoice: Chargebee's invoice id is the printed invoice number on most sites; use it as `number`.
- payment: transaction id as `external_id`; link each to the invoices it paid (`pays`).

## Field authority (coexist)

Chargebee should own subscription status and terms, prices, invoice status, amounts and amounts paid. Crail can own renewal decisions, commitments to the customer and notes.

## Reconcile

- Counts: customers, active subscriptions, invoices for the period.
- Totals: open receivables (total minus amount paid on unpaid invoices) and payments in the period, per currency. Compare payouts with the bank feed rather than with transactions.

## Edge cases

- Consumer customers without a company name: bring them in only if the task needs it, as a person with relationship `customer_contact`; otherwise leave people out.
- Credit notes reduce what is owed without changing the invoice; reflect them as `import_analyse` proposes.
- Several Chargebee sites (per region or brand) are separate instances; register each.
- Invoices with status not_paid after dunning are still owed; mark them `disputed` only when the customer actually disputes.
