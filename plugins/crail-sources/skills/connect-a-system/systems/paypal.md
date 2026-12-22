# PayPal

Category: Billing, payments and subscriptions · Comes in as: payment, invoice · Field map: [paypal.json](paypal.json) · [All systems](INDEX.md)

## What matters here

A PayPal Business account holds money received and paid (the transaction history) and, where the organisation uses PayPal Invoicing, the invoices sent from it. In Crail these become payments, and receivable invoices linked to them. The payer's details are personal; bring in only the company domain needed to match a customer.

## Read

If your assistant has a PayPal connector, read with the access the person's PayPal business login has. The transaction history is the main source; invoices only if the organisation invoices from PayPal.

| PayPal data | Crail type | Key fields |
|---|---|---|
| Transactions (transaction search or activity) | payment | transaction_id, transaction_event_code, transaction_initiation_date, transaction_amount (value, currency_code), fee_amount, transaction_status, invoice_id, payer email (domain only) |
| Invoices (PayPal Invoicing) | invoice (`receivable`) | id, detail.invoice_number, status, invoice_date, payment_term.due_date, amount, payments.paid_amount, recipient email |

## Changes since last time

Cursor: the transaction date. Transaction search works over date ranges (of at most about a month per request, and data can lag by a few hours); read from the cursor `source_status` shows, overlapping by a day, and rely on ids to skip duplicates. For invoices, use the last update time.

## Without a connector

Activity downloads are available from the business account (typically Activity or Reports → Activity download, choose CSV and a date range; names vary by country and version). Invoices can be exported from the invoicing list. Run `import_analyse` on each and send invoices before payments.

## Matching

- invoice: `number` (detail.invoice_number).
- payment: transaction id; link to an invoice with `pays` when invoice_id is set.
- Customer: match the payer's email domain to a company already in Crail; do not create people from payers.

## Field authority (coexist)

PayPal owns transaction amounts, fees, status and PayPal invoice status. Crail owns links to customers and invoices from other systems, and collection commitments.

## Reconcile

- Counts: transactions per period, invoices.
- Totals: received and paid amounts per currency; the account balance per currency at the period end should match PayPal's balance report. Transfers from PayPal to the bank should also appear in the bank feed.

## Edge cases

- Amounts are signed: money in is positive, money out negative; set direction from the sign and store the absolute amount.
- Fees appear as a separate field or row; keep them out of payment amounts and include them in the reconciliation totals.
- Currency conversions create paired rows; bring in only the row in the currency actually received or paid.
- Pending and held transactions can reverse; bring in completed ones only.
