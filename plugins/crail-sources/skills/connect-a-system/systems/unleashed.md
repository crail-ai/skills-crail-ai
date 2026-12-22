# Unleashed

Category: Commerce and operations · Comes in as: product, purchase_order, company, invoice · Field map: [unleashed.json](unleashed.json) · [All systems](INDEX.md)

## What matters here

Unleashed is an inventory system for wholesalers and manufacturers: products with codes, suppliers and customers, purchase orders, and sales orders with invoices. For Crail, suppliers and purchase orders feed purchasing and the match with supplier invoices; customers and sales invoices feed collections; products give one catalogue across systems.

## Read

If your assistant has an Unleashed connector, read with the person's own user role. Never ask for API keys.

| Unleashed object | Crail type | Key fields |
|---|---|---|
| Product | product (`good`) | Guid, ProductCode, ProductDescription, DefaultSellPrice, IsSellable, Obsolete |
| Supplier | company (`supplier`) | Guid, SupplierCode, SupplierName, Email (domain), GSTVATNumber, Currency |
| Customer | company (`customer`) | Guid, CustomerCode, CustomerName, Email (domain), GSTVATNumber, Currency |
| Purchase order | purchase_order | Guid, OrderNumber, OrderStatus, Supplier, OrderDate, DeliveryDate, Total, Currency |
| Sales invoice | invoice (`receivable`) | Guid, InvoiceNumber, InvoiceStatus, InvoiceDate, DueDate, SubTotal, TaxTotal, Total, Customer, Currency |

Purchase order status (Parked, Placed, Receipted, Costed, Complete, Deleted) maps to the procure-to-pay pack's purchase order status; agree the table once.

## Changes since last time

Cursor: `LastModifiedOn`. Unleashed's API supports a modifiedSince filter on most lists, which connectors may expose.

## Without a connector

Most lists can be exported to CSV or Excel from their screens or the Reports area (names vary by plan and version). Export suppliers and customers before orders and invoices, then `import_analyse` each file.

## Matching

- product: ProductCode as `sku`.
- company: email domain, then VAT or GST number, then name to review; codes (SupplierCode, CustomerCode) are kept as aliases.
- purchase_order: order number, linked with `ordered_from` to the supplier.
- invoice: invoice number, linked with `billed_to` to the customer; often the same invoice exists in Xero or QuickBooks, which Unleashed feeds, so match by number.

## Field authority (coexist)

Unleashed owns products, stock, purchase order and sales invoice status. The accounting system owns payment status. Crail owns approvals, budget checks and commitments.

## Reconcile

- Counts: sellable products; open purchase orders; invoices in the period.
- Totals: open purchase order value; invoice totals per currency.

## Edge cases

- Obsolete products: bring them in as inactive only if they appear on open orders.
- Unleashed dates in some API responses use a /Date(...)/ format; convert to dates.
- Credit notes are separate documents; reflect them as `import_analyse` proposes.
