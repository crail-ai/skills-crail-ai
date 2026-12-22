# MYOB

Category: Accounting and ERP · Comes in as: company, invoice, payment, product · Field map: [myob.json](myob.json) · [All systems](INDEX.md)

## What matters here

MYOB (MYOB Business, AccountRight and related editions) is accounting software used mainly in Australia and New Zealand. It holds customer and supplier cards, sales invoices, purchase bills, customer and supplier payments, and items. In Crail these become companies with roles, receivable and payable invoices, payments and products.

## Read

If your assistant has a MYOB connector, read with the person's own MYOB login for the right company file; user roles decide what is visible. AccountRight company files may be held locally rather than online; those are export-only.

| MYOB object | Crail type | Key fields |
|---|---|---|
| Contact/Customer | company (`customer`) | UID, CompanyName (or individual's name), Addresses[0].Email (domain), SellingDetails.ABN, Addresses[0].Country, terms |
| Contact/Supplier | company (`supplier`) | UID, CompanyName, Email, BuyingDetails.ABN, terms |
| Sale/Invoice | invoice (`receivable`) | UID, Number, Customer.UID, Date, PromisedDate or terms due date, Subtotal, TotalTax, TotalAmount, BalanceDueAmount, Status |
| Purchase/Bill | invoice (`payable`) | UID, Number, SupplierInvoiceNumber, Supplier.UID, Date, TotalAmount, BalanceDueAmount, Status |
| Sale/CustomerPayment, Purchase/SupplierPayment | payment | UID, ReceiptNumber or PaymentNumber, Date, AmountReceived or AmountPaid, PaymentMethod, Invoices or Bills applied |
| Inventory/Item | product | UID, Number, Name, SellingDetails.BaseSellingPrice, IsActive |

## Changes since last time

Cursor: LastModified. MYOB's API generally supports filtering on LastModified; ask for records changed after the cursor `source_status` shows. Otherwise re-read open invoices and bills each run.

## Without a connector

Card lists, items and transactions can be exported (in AccountRight usually via File → Import/Export Data; in MYOB Business from list views and reports such as Aged Receivables and Aged Payables; names vary by edition and version). Run `import_analyse` on each file and confirm the mapping.

## Matching

- company: ABN (Australia) or NZBN or GST number (New Zealand), then email domain, then name to review.
- invoice: Number for sales; SupplierInvoiceNumber with supplier for bills.
- payment: UID as `external_id`, linked with `pays` to each invoice or bill applied.
- product: item Number, then name.

## Field authority (coexist)

MYOB should own invoices, bills, balances, payments and GST. Crail can own approvals, commitments and notes.

## Reconcile

- Counts: customers, suppliers, open invoices, open bills.
- Totals: receivables (BalanceDueAmount of open invoices) against Aged Receivables, payables against Aged Payables. Most files are single-currency (AUD or NZD) unless multi-currency is switched on.

## Edge cases

- Individual cards (sole traders) carry first and last names: these are personal; bring them in only if needed.
- amount_paid is TotalAmount minus BalanceDueAmount.
- Several company files under one login: register each as its own instance.
- Invoice layouts (Item, Service, Professional, Time Billing, Miscellaneous) are different endpoints; read all that are in use.
