# Adyen

Category: Billing, payments and subscriptions · Comes in as: payment · Field map: [adyen.json](adyen.json) · [All systems](INDEX.md)

## What matters here

Adyen processes card and local payment methods, typically at scale. Customers and invoices live in the organisation's own commerce or billing system, so from Adyen Crail takes the money: what was settled, refunded or charged back, and in which settlement batch. That lets finance tie payouts in the bank to individual sales.

## Read

Adyen is usually read through its reports, not record by record. If your assistant has an Adyen connector that can fetch reports, use it with the access the person's Adyen user has (a role allowed to download reports). Otherwise use the export below. Which reports are available, and their exact columns, depend on the account's configuration; check the real headings.

| Report | Crail type | Key columns (typical) |
|---|---|---|
| Settlement detail report (per batch) | payment | Psp Reference, Merchant Reference, Payment Method, Creation Date, Type (Settled, Refunded, Chargeback, Fee...), Gross Currency, Gross Debit, Gross Credit, Net Currency, Batch Number |
| Payment accounting report (optional) | payment (status updates only) | Psp Reference, Record Type, Booking Date |

Bring in rows of Type Settled, Refunded and Chargeback; fee, merchant payout and balance-transfer rows are for the reconciliation totals, not separate payments.

## Changes since last time

Cursor: the last settlement batch number read (or the report date). Each new batch produces a new settlement detail report; read the batches after the cursor `source_status` shows.

## Without a connector

In the Customer Area, reports are typically under Finance or Reports, where each generated report can be downloaded as CSV (names vary by account and version). Download the settlement detail reports for the period and run `import_analyse` on each.

## Matching

- payment: Psp Reference as `external_id`.
- Merchant Reference is the organisation's own order or invoice reference: use it to link with `pays` to an invoice already in Crail from the billing or accounting system.

## Field authority (coexist)

Adyen owns settlement amounts, fees and dates. Crail holds no fields Adyen should defer to; it only links Adyen's payments to invoices and customers.

## Reconcile

- Counts: settled, refunded and chargeback rows per batch.
- Totals: gross per currency, and net payout per batch, which should equal the payout the bank feed shows.

## Edge cases

- Several merchant accounts under one company account: register each merchant account as its own instance, or one instance with the merchant account kept on each payment's reference.
- Currency conversion can make Gross Currency differ from Net Currency; reconcile in the net currency against the bank.
- Card details are never in these reports beyond the payment method; do not bring in anything more.
