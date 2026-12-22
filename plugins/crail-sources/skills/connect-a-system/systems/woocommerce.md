# WooCommerce

Category: Commerce and operations · Comes in as: product, invoice, payment · Field map: [woocommerce.json](woocommerce.json) · [All systems](INDEX.md)

## What matters here

WooCommerce runs a shop inside a WordPress site: Products (with SKUs), Orders and the payments taken through whichever gateway the shop uses (Stripe, PayPal, others). Crail needs products, sales as receivable invoices at the level the books need, and payments received. The gateway usually holds the payout detail, so take payouts from that gateway's profile (for example [stripe](stripe.md) or [paypal](paypal.md)).

## Read

If your assistant has a WooCommerce connector, read with the person's own store role (shop manager or administrator); never ask for the site's REST API keys.

| WooCommerce object | Crail type | Key fields |
|---|---|---|
| Product and variation | product (`good`, or `service` for virtual products) | id, name, sku, regular_price, status, virtual |
| Order (or a daily or monthly summary) | invoice (`receivable`) | id, number, status, date_created, currency, total, total_tax, date_paid |
| Paid order's payment | payment (`received`) | order id, transaction_id, payment_method, date_paid, total |

For busy shops, agree daily or monthly summary invoices instead of one per order. Billing and shipping names, emails and addresses on consumer orders stay out by default.

## Changes since last time

Cursor: `date_modified` on orders and products (the WooCommerce REST API supports a modified-after filter in recent versions; connectors may expose it). Read by modified date so refunds and status changes are picked up.

## Without a connector

Products export to CSV from Products → Export in the WordPress admin. Order export often needs a report or an export plugin, or the Analytics area's download; names and availability vary by version and installed plugins. Run `import_analyse` on each file.

## Matching

- product: SKU, then name.
- invoice: order number; order id as `external_id`.
- payment: gateway transaction id as `external_id`, linked with `pays` to the order's invoice; match against the gateway's own records if that gateway is also connected.

## Field authority (coexist)

WooCommerce owns products, prices and orders. Crail owns commitments to customers and notes.

## Reconcile

- Counts: published products; orders in the period by status.
- Totals: order totals and refunds per currency; payments against the gateway or bank.

## Edge cases

- Order status maps to invoice status: completed or processing → paid, on-hold or pending → issued, refunded or cancelled or failed → void.
- Refunds are separate records attached to an order; reduce `amount_paid` or record a negative invoice, as `import_analyse` proposes.
- Plugins add custom fields and order types (subscriptions, bookings); check what the store actually has.
- Multi-site installs: each shop is its own instance.
