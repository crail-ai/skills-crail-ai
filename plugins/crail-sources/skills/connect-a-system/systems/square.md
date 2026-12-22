# Square

Category: Billing, payments and subscriptions · Comes in as: payment, invoice, product · Field map: [square.json](square.json) · [All systems](INDEX.md)

## What matters here

Square holds what the organisation sells (the Catalog), money taken in person and online (Payments and Refunds) and, where used, Square Invoices. In Crail these become products, payments and receivable invoices. Square customers are often members of the public; leave them out unless they are business customers the task needs.

## Read

If your assistant has a Square connector, read with the access the person's Square account has. Confirm which locations to include; Square keeps payments per location.

| Square object | Crail type | Key fields |
|---|---|---|
| Catalog item and variation | product | id, item_data.name, variation name, sku, price_money (amount, currency), is_deleted |
| Invoice | invoice (`receivable`) | id, invoice_number, status, primary_recipient, payment_requests (due_date, total_completed_amount_money), order_id |
| Payment, Refund | payment | id, amount_money, created_at, status, source_type, card brand (never the card number), order_id, location_id |

Amounts are in the smallest currency unit; divide by 100 where the currency has decimals.

## Changes since last time

Cursor: `updated_at`. Payments can be listed from a begin time; the catalog can be searched for objects updated since a time; invoices are searched per location and sorted. Read from the cursor `source_status` shows. Bring in payments with status COMPLETED only.

## Without a connector

The Square Dashboard exports transactions, items and invoices to CSV (typically Reports → Transactions → Export, Items → Export library, Invoices → Export; names vary by country and version). Run `import_analyse` on each and send products, invoices, then payments.

## Matching

- product: SKU, then name.
- invoice: `number` (invoice_number).
- payment: Square id; link to the invoice whose order_id matches with `pays`. In-person sales without an invoice stay as unlinked payments.
- invoice to company: only when the recipient has a company name and the person wants business customers linked.

## Field authority (coexist)

Square owns prices, payment and refund amounts, and invoice status. Crail owns links to customers, agreements and commitments.

## Reconcile

- Counts: catalog items, invoices, payments per period and location.
- Totals: payments and refunds per currency for the period. Payouts (net of fees) should match the bank feed.

## Edge cases

- Cash payments appear as payments with method other; they never reach the bank as a payout.
- Tips and taxes are inside the payment amount; reconcile with the totals Square's sales summary shows.
- Several locations: keep location in the payment reference or register one instance per location.
