# Microsoft Dynamics 365 Business Central

Category: Accounting and ERP · Comes in as: company, invoice, payment, product, sales_order, purchase_order · Field map: [dynamics-365-business-central.json](dynamics-365-business-central.json) · [All systems](INDEX.md)

## What matters here

Business Central (the successor to Dynamics NAV, or Navision) is ERP for small and mid-sized organisations. It holds customers and vendors, posted sales invoices and purchase invoices, customer and vendor ledger entries (which show what is open and paid), payments, items, sales orders and purchase orders. In Crail these become companies with roles, receivable and payable invoices, payments, products, sales orders and purchase orders.

## Read

If your assistant has a Business Central connector, read with the person's own Microsoft Entra sign-in; their Business Central permission sets decide what is visible. Choose the right environment (production, not sandbox) and company.

| Business Central entity | Crail type | Key fields |
|---|---|---|
| customers | company (`customer`) | id, number, displayName, email (domain), website, taxRegistrationNumber, country, paymentTermsId |
| vendors | company (`supplier`) | id, number, displayName, email, taxRegistrationNumber, country, paymentTermsId |
| salesInvoices | invoice (`receivable`) | id, number, customerId, invoiceDate, dueDate, currencyCode, totalAmountExcludingTax, totalTaxAmount, totalAmountIncludingTax, remainingAmount, status |
| purchaseInvoices | invoice (`payable`) | id, number, vendorInvoiceNumber, vendorId, invoiceDate, dueDate, currencyCode, totalAmountIncludingTax, status |
| customerPayments, vendorPayments (journal lines), or customer and vendor ledger entries | payment | id, documentNumber, postingDate, amount, appliesToInvoiceNumber |
| items | product | id, number, displayName, type, unitPrice, blocked |
| salesOrders | sales_order | id, number, customerId, orderDate, requestedDeliveryDate, externalDocumentNumber (customer PO), currencyCode, totalAmountExcludingTax, status, fullyShipped |
| purchaseOrders | purchase_order | id, number, vendorId, status, totalAmountIncludingTax, currencyCode, requestedReceiptDate |

## Changes since last time

Cursor: lastModifiedDateTime. The standard API generally allows filtering on it; ask for records changed after the cursor `source_status` shows. Posted documents rarely change, but their remaining amount does as payments are applied, so re-read open invoices each run.

## Without a connector

Most list pages can be opened in Excel or exported (Customers, Vendors, Items, Posted Sales Invoices, Posted Purchase Invoices, Purchase Orders), and reports such as Aged Accounts Receivable and Aged Accounts Payable save to Excel (names vary by version and localisation). Run `import_analyse` on each file and confirm the mapping.

## Matching

- company: taxRegistrationNumber (VAT), then email or website domain, then name to review. One business can be both a customer and a vendor with different numbers; link both to one Crail company.
- invoice: number for sales; vendorInvoiceNumber with vendor for purchases.
- payment: ledger entry number or id as `external_id`, linked with `pays` to the invoice it is applied to.
- sales_order: number. Sales orders need `sales_order` (pack `order-to-cash`); without it, leave them out. Status: Draft to `draft`, Open or Released to `confirmed`, partly shipped to `in_fulfilment`, `fullyShipped` true to `fulfilled`; posted in full, the order disappears from the open list and its posted sales invoice (with `orderNumber`) links back with `bills_order` (so mark it `invoiced`). Confirm with the person how their order statuses are used.
- purchase_order: number; purchase invoices raised from it link back with `invoiced_against`.

## Field authority (coexist)

Business Central should own posted documents, balances, payments, items, and sales and purchase order status. Crail can own approvals before posting, commitments, decisions and notes.

## Reconcile

- Counts: customers, vendors, open sales invoices, open purchase invoices, open sales orders, open purchase orders.
- Totals: open sales orders (`amount`) per currency against the Sales Orders list.
- Totals per currency: receivables against Aged Accounts Receivable, payables against Aged Accounts Payable; both should agree to the receivables and payables accounts in the trial balance.

## Edge cases

- Several companies in one environment: register each company as its own instance.
- Amounts in the API are in the document currency; an empty currencyCode means the local currency.
- Localisations add fields and change names; let `import_analyse` propose from real data.
- Draft (unposted) sales invoices are separate from posted ones; bring drafts only if asked.
