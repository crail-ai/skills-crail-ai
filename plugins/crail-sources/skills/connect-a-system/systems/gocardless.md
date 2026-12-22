# GoCardless

Category: Billing, payments and subscriptions · Comes in as: company, payment, agreement · Field map: [gocardless.json](gocardless.json) · [All systems](INDEX.md)

## What matters here

GoCardless collects bank-to-bank payments (Direct Debit and similar schemes) from Customers under Mandates, optionally on Subscriptions, and pays the money out in Payouts. In Crail: the paying customer, the mandate or subscription as an agreement to collect, and each collected payment. The invoices themselves usually live in the accounting or billing system; link payments to them only when the payment's reference or metadata names the invoice.

## Read

If your assistant has a GoCardless connector, read with the access the person's GoCardless user has; a read-only access is enough. Never import bank account numbers: keep only the last two to four digits that GoCardless shows.

| GoCardless object | Crail type | Key fields |
|---|---|---|
| Customer | company | id, company_name, given_name, family_name, email (domain), country_code, address |
| Mandate, Subscription | agreement (`customer_contract`) | mandate id, status, scheme, created_at; subscription amount, currency, interval, start_date, end_date |
| Payment, Refund | payment (`direct_debit`) | id, amount, currency, charge_date, status, reference, description, metadata, links.mandate |

Amounts are in pence or cents; divide by 100.

## Changes since last time

Cursor: `created_at` (lists filter on created_at after a date). Payment status changes after creation (pending, confirmed, paid_out, failed, charged_back), so also re-read payments that were not yet paid_out on the last run. Bring in payments with status confirmed or paid_out; record failed and charged_back ones as reasons to chase.

## Without a connector

The dashboard exports customers, mandates, subscriptions, payments and payouts to CSV (typically each list's export button; names vary by version). Run `import_analyse` on each and send companies, agreements, then payments.

## Matching

- company: email domain, then company name to review. Individuals paying in their own name: leave the person out unless the task needs them.
- payment: GoCardless id as `external_id`; if reference or metadata carries an invoice number, link it with `pays` to that invoice.

## Field authority (coexist)

GoCardless should own mandate and payment status, amounts and charge dates. Crail can own the collection decisions and commitments to chase failed payments.

## Reconcile

- Counts: active mandates, active subscriptions, payments for the period.
- Totals: confirmed and paid-out payment amounts per currency. Payouts are net of fees; compare them with the bank feed.

## Edge cases

- Late failures and chargebacks can arrive days after a payment looked confirmed; treat recent payments as provisional.
- One customer can have several mandates (different bank accounts or schemes).
- GoCardless also offers bank account data (formerly Nordigen) as a separate open-banking product; for bank statements use **source-bank-feed**.
