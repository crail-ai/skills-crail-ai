# Cin7

Category: Commerce and operations · Comes in as: product, purchase_order, company, invoice · Field map: [cin7.json](cin7.json) · [All systems](INDEX.md)

## What matters here

Cin7 (Cin7 Core, formerly DEAR Inventory, and Cin7 Omni) manages stock across channels: the product list with SKUs, suppliers, purchase orders to those suppliers, and sales (with invoices) to customers. For Crail, the purchase orders and suppliers feed purchasing and the three-way match with supplier invoices, and sales invoices to trade customers feed collections. The two products differ; field names below follow Cin7 Core and may differ in Omni.

## Read

If your assistant has a Cin7 connector, read with the person's own user permissions. Never ask for API keys.

| Cin7 object | Crail type | Key fields |
|---|---|---|
| Product | product (`good`) | ID, SKU, Name, PriceTier1, Status |
| Supplier | company (`supplier`) | ID, Name, Email (domain), TaxNumber, Currency, PaymentTerm |
| Customer (trade customers) | company (`customer`) | ID, Name, Email (domain), TaxNumber, Currency |
| Purchase | purchase_order | ID, OrderNumber, Status, SupplierID, OrderDate, RequiredBy, Total, Currency, Location |
| Sale invoice | invoice (`receivable`) | sale ID, InvoiceNumber, InvoiceDate, InvoiceDueDate, Total, Tax, Paid, Currency, CustomerID |

Purchase order status maps to Crail's purchase order status as the procure-to-pay pack defines it; agree the table once with the person (for example draft, ordered, partly received, received, closed, voided).

## Changes since last time

Cursor: `LastModifiedOn` (Cin7 Core lists support a modified-since filter, which connectors may expose). Sales and purchases change as they are received, invoiced and paid, so read by modified date.

## Without a connector

Products, suppliers, customers, purchases and sales can be exported to CSV from their list screens or the reports area (names vary by product and version). Export suppliers and customers before purchases and sales, then run `import_analyse` on each file.

## Matching

- product: SKU.
- company: email domain, then tax number, then name to review; a supplier here is often also a supplier in the accounting system, so they should match.
- purchase_order: order number; linked with `ordered_from` to the supplier.
- invoice: invoice number; linked with `billed_to` to the customer.

## Field authority (coexist)

Cin7 owns products, stock, purchase order status and sales invoices. The accounting system (often connected to Cin7) owns payment status; Crail owns approvals, budget checks and commitments to suppliers and customers.

## Reconcile

- Counts: active products; open purchase orders; invoices in the period.
- Totals: open purchase order value per currency; receivables (`total_amount` less `amount_paid`).

## Edge cases

- Cin7 often posts invoices to Xero or QuickBooks; if that system is connected too, match by invoice number so each invoice is one record.
- Assemblies and bills of materials are products made from other products; bring in the finished product, not the components, unless asked.
- Several locations or warehouses: keep location on the purchase order description if needed.
