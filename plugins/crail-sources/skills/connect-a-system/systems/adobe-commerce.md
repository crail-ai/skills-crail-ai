# Adobe Commerce

Category: Commerce and operations · Comes in as: product, invoice, company · Field map: [adobe-commerce.json](adobe-commerce.json) · [All systems](INDEX.md)

## What matters here

Adobe Commerce (and Magento Open Source) runs larger shops, often with B2B features: company accounts, negotiated quotes and payment on account. Crail needs the product catalogue (SKUs), invoices (Magento creates invoices as their own records against orders, which suits finance well) and, for B2B sellers, the company accounts that buy, so they match the customer records from the CRM and accounting system.

## Read

If your assistant has an Adobe Commerce or Magento connector, read with the person's own admin role; access is limited by the role's resources. Never ask for integration tokens.

| Commerce object | Crail type | Key fields |
|---|---|---|
| Product | product (`good`, or `service` for virtual products) | entity id, sku, name, price, status, type_id |
| Invoice (or a daily or monthly summary for consumer sales) | invoice (`receivable`) | entity id, increment_id, order id, state, created_at, order_currency_code, subtotal, tax_amount, grand_total |
| Company (B2B feature) | company (`customer`) | entity id, company_name, company_email (domain), vat_tax_id, country_id, legal address |

Consumer customer names, emails and addresses stay out by default. For B2B, company admins and buyers are people: bring them in only if the task needs it, as `customer_contact` with minimal fields.

## Changes since last time

Cursor: `updated_at`. The REST API's search criteria can filter on updated_at; connectors may expose this. Invoices change state (open, paid, cancelled), so read by updated time.

## Without a connector

Products export to CSV from System → Data Transfer → Export. Invoices can be exported to CSV from Sales → Invoices grid (Export), and companies from Customers → Companies; names vary by edition and version, and B2B features exist only where enabled. Run `import_analyse` on each file.

## Matching

- product: SKU.
- invoice: increment_id as `number` (the human-facing invoice number), entity id as `external_id`.
- company: email domain, then VAT number, then name to review.

## Field authority (coexist)

Adobe Commerce owns products, prices, invoices and B2B company accounts. Crail owns commitments made to the customer, agreements negotiated outside the store and notes.

## Reconcile

- Counts: enabled products; invoices in the period; companies.
- Totals: invoice `total_amount` per currency, compared with the accounting system's sales if connected.

## Edge cases

- Invoice state maps: paid (2) → paid, open (1) → issued, cancelled (3) → void.
- Several websites and store views share one install; currency can differ by website; reconcile per currency.
- Payment on account (B2B credit) leaves invoices open; Crail's collections work can then follow them.
- Heavily customised installs add attributes and order types; check what the data actually holds.
