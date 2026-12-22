# Acumatica

Category: Accounting and ERP · Comes in as: company, invoice, payment, purchase_order, product · Field map: [acumatica.json](acumatica.json) · [All systems](INDEX.md)

## What matters here

Acumatica Cloud ERP holds customers and vendors, AR invoices, AP bills, payments both ways, stock and non-stock items, and purchase orders. In Crail these become companies with roles, receivable and payable invoices, payments, products and purchase orders.

## Read

If your assistant has an Acumatica connector, read with the person's own Acumatica user; roles and branch or company access decide what is visible. Acumatica's contract-based REST endpoints are versioned; field names below are from the Default endpoint and may differ.

| Acumatica entity | Crail type | Key fields |
|---|---|---|
| Customer | company (`customer`) | CustomerID, CustomerName, MainContact.Email (domain), MainContact.WebSite, TaxRegistrationID, country, Terms, Status |
| Vendor | company (`supplier`) | VendorID, VendorName, MainContact.Email, TaxRegistrationID, Terms, Status |
| Invoice (AR) | invoice (`receivable`) | ReferenceNbr, Type, CustomerID, Date, DueDate, CurrencyID, Amount, TaxTotal, Balance, Status |
| Bill (AP) | invoice (`payable`) | ReferenceNbr, VendorRef (supplier's number), Vendor, Date, DueDate, CurrencyID, Amount, Balance, Status |
| Payment (AR), Check (AP) | payment | ReferenceNbr, Type, ApplicationDate, PaymentAmount, CurrencyID, PaymentMethod, documents to apply |
| StockItem, NonStockItem | product | InventoryID, Description, DefaultPrice, ItemStatus |
| PurchaseOrder | purchase_order | OrderNbr, OrderType, VendorID, Status, OrderTotal, CurrencyID, PromisedOn |

## Changes since last time

Cursor: LastModifiedDateTime. Ask for records modified after the cursor `source_status` shows (the REST API generally accepts an OData-style filter on it). Re-read open documents each run as their balance changes.

## Without a connector

Generic inquiries and list screens export to Excel (Customers, Vendors, Invoices and Memos, Bills and Adjustments, Purchase Orders; the AR Aged Period-Sensitive and AP Aged reports; names vary by version and edition). Run `import_analyse` on each file and confirm the mapping.

## Matching

- company: TaxRegistrationID, then email or website domain, then name to review. A business that is both a customer and a vendor links to one Crail company.
- invoice: ReferenceNbr with document type for AR; VendorRef with vendor for AP.
- payment: Type with ReferenceNbr as `external_id`, linked with `pays` to each applied document.
- purchase_order: OrderType with OrderNbr; bills from a receipt or PO link back with `invoiced_against`.

## Field authority (coexist)

Acumatica should own documents, balances, payments, items and purchase order status. Crail can own approvals, commitments, decisions and notes.

## Reconcile

- Counts: customers, vendors, open AR invoices, open AP bills, open purchase orders.
- Totals per currency: receivables (Balance of open AR documents) against the AR aged report, payables against the AP aged report; at period end both should agree to the trial balance control accounts.

## Edge cases

- Credit memos and debit adjustments share entities with invoices and bills; the Type field tells them apart.
- Multi-company or multi-branch tenants: keep the branch on each record or register each company as its own instance.
- Values come wrapped as objects with a value property; take the value.
