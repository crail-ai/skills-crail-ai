# Shopify

Category: Commerce and operations · Comes in as: product, invoice, payment · Field map: [shopify.json](shopify.json) · [All systems](INDEX.md)

## What matters here

Shopify holds what is sold (Products and their variants, each with a SKU), what was sold (Orders) and the money that reached the business (Shopify Payments payouts). For Crail, finance and operations usually need sales at the level the books need, not every basket: products, sales as receivable invoices (per order for B2B or low volume, or a daily or monthly summary for a busy shop), and payouts as payments received that should match the bank.

## Read

If your assistant has a Shopify connector, read with the person's own staff permissions in the store; some reports and payouts need finance-level permissions.

| Shopify object | Crail type | Key fields |
|---|---|---|
| Product and variant | product (`good`) | product id, title, variant id, sku, price, currency (store currency), status |
| Order (or a daily or monthly summary of orders) | invoice (`receivable`) | id, name (the order number such as #1001), created_at, currency, subtotal_price, total_tax, total_price, financial_status, refunds |
| Payout (Shopify Payments) | payment (`received`) | id, date, amount, currency, status |

Agree the level with the person first. For a shop with thousands of orders a month, send one summary invoice per day or month (number such as SHOP-2026-12-15), with the order count in the query note, rather than every order. Customer names and addresses on B2C orders stay out by default; they are personal and not needed for the books. B2B companies (Shopify's company accounts, where used) can be matched to existing companies if the task needs them.

## Changes since last time

Cursor: `updated_at` on orders and products (Shopify supports an updated-at-min filter, which connectors may expose). Orders change after creation (refunds, fulfilment, cancellation), so read by updated time, not created time. Payouts: by date.

## Without a connector

Products and orders export to CSV from the admin (Products → Export, Orders → Export; names vary by plan and version). Payouts and transactions can be downloaded from the Shopify Payments or Finance area. Run `import_analyse` on each file.

## Matching

- product: SKU, then title.
- invoice: order name or summary number as `number`; order id as `external_id`.
- payment: payout id; reconciled against the bank feed, where the same amount should arrive.

## Field authority (coexist)

Shopify owns products, prices, orders and payouts. Crail owns commitments to customers (for example a promised delivery on a large order) and notes.

## Reconcile

- Counts: active products; orders in the period.
- Totals: sales (`total_amount`) and refunds in the period, per currency; payouts against the bank. Payouts are net of fees, refunds and chargebacks, so sales and payouts will not match one to one; explain the difference rather than forcing it.

## Edge cases

- `financial_status` maps to invoice status: paid → paid, partially_paid → part_paid, pending or authorized → issued, refunded or voided → void, partially_refunded → paid with the refund recorded.
- Multi-currency selling: orders carry presentment and shop currencies; use the shop currency for finance totals.
- Several stores (by region or brand): register each as its own instance.
- Other payment providers (PayPal, others) pay out outside Shopify Payments; take those from that provider's profile.
