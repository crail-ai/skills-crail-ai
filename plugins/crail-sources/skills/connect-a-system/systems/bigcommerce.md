# BigCommerce

Category: Commerce and operations · Comes in as: product, invoice, company · Field map: [bigcommerce.json](bigcommerce.json) · [All systems](INDEX.md)

## What matters here

BigCommerce holds the catalogue (products and variants with SKUs), orders, and for B2B sellers the buying companies (through B2B Edition, where used). Crail needs products, sales as receivable invoices at the level the books need, and B2B company accounts matched to customers from the CRM and accounting system. Payouts come from the payment provider; take them from that provider's profile (for example [stripe](stripe.md), [paypal](paypal.md) or [adyen](adyen.md)).

## Read

If your assistant has a BigCommerce connector, read with the person's own store account permissions. Never ask for API account credentials.

| BigCommerce object | Crail type | Key fields |
|---|---|---|
| Product and variant | product | id, name, sku, price, type (physical or digital), is_visible |
| Order (or a daily or monthly summary) | invoice (`receivable`) | id, status, date_created, currency_code, subtotal_ex_tax, total_tax, total_inc_tax, refunded_amount, payment_status |
| Company (B2B Edition) | company (`customer`) | company id, company name, email (domain), country, extra fields such as VAT number |

Consumer billing and shipping details stay out by default.

## Changes since last time

Cursor: `date_modified`. The orders and catalogue APIs support filters on modified date (for example min_date_modified), which connectors may expose. Read orders by modified date so refunds and status changes come through.

## Without a connector

Products export from Products → Export, orders from Orders → Export (CSV, with templates); B2B companies from the B2B Edition area where enabled. Names vary by plan and version. Run `import_analyse` on each file.

## Matching

- product: SKU, then name.
- invoice: order id as both `number` and `external_id` (BigCommerce orders have no separate invoice number unless the store adds one).
- company: email domain, then VAT number, then name to review.

## Field authority (coexist)

BigCommerce owns products, prices, orders and B2B companies. Crail owns commitments to customers and notes.

## Reconcile

- Counts: visible products; orders in the period; companies.
- Totals: `total_inc_tax` less refunds per currency.

## Edge cases

- Order status maps: Completed or Shipped → paid, Awaiting Payment or Pending → issued, Partially Refunded → paid with the refund noted, Refunded or Cancelled or Declined → void. Stores can rename statuses.
- Multi-storefront and multi-currency: reconcile per currency.
- Incomplete (abandoned) orders appear with status 0 on some reads; leave them out.
