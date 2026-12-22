# SAP Business One

Category: Accounting and ERP · Comes in as: company, invoice, payment, product, sales_order, purchase_order · Field map: [sap-business-one.json](sap-business-one.json) · [All systems](INDEX.md)

## What matters here

SAP Business One is ERP for small and mid-sized businesses, usually hosted by a partner or on the organisation's own servers. It holds business partners (customers and vendors), A/R and A/P invoices, incoming and outgoing payments, items, sales orders and purchase orders. In Crail these become companies with roles, receivable and payable invoices, payments, products, sales orders and purchase orders.

## Read

SAP Business One is often on premises, so most assistants reach it through exports. If your assistant has an SAP Business One connector (for example one built on the Service Layer by the organisation's partner), read with the person's own B1 user; their authorisations decide what is visible.

| B1 object (Service Layer name, table) | Crail type | Key fields |
|---|---|---|
| BusinessPartners (OCRD), CardType C | company (`customer`) | CardCode, CardName, EmailAddress (domain), Website, FederalTaxID or VatIdUnCmp, Country, PayTermsGrpCode |
| BusinessPartners, CardType S | company (`supplier`) | CardCode, CardName, EmailAddress, FederalTaxID, Country |
| Invoices (OINV) | invoice (`receivable`) | DocEntry, DocNum, CardCode, DocDate, DocDueDate, DocCurrency, VatSum, DocTotal, PaidToDate, DocumentStatus, Cancelled |
| PurchaseInvoices (OPCH) | invoice (`payable`) | DocEntry, DocNum, NumAtCard (supplier's number), CardCode, DocDate, DocDueDate, DocTotal, PaidToDate |
| IncomingPayments (ORCT), VendorPayments (OVPM) | payment | DocEntry, DocNum, DocDate, CashSum + TransferSum + CheckSum + credit card sums, DocCurrency, PaymentInvoices |
| Items (OITM) | product | ItemCode, ItemName, ItemType, Valid or Frozen, price list price |
| Orders (ORDR), sales orders | sales_order | DocEntry, DocNum, CardCode, DocDate, DocDueDate (delivery date), NumAtCard (customer reference), DocCurrency, DocTotal, VatSum, DocumentStatus, Cancelled |
| PurchaseOrders (OPOR) | purchase_order | DocEntry, DocNum, CardCode, DocumentStatus, DocTotal, DocCurrency, DocDueDate |

## Changes since last time

Cursor: UpdateDate (with UpdateTime where available). Ask for records updated after the cursor `source_status` shows. UpdateDate is a date, so re-read the last day each run; unchanged records are skipped on ingest.

## Without a connector

Business partner, item and document lists can be exported to Excel from the client (any list or report via the Excel export button; Customer Receivables Aging and Vendor Liabilities Aging reports; names vary by version and localisation). Partners may also provide query results (saved queries) as CSV. Run `import_analyse` on each file and confirm the mapping.

## Matching

- company: VAT or federal tax id, then email or website domain, then name to review. The same business can have a customer and a vendor card; link both to one Crail company.
- invoice: DocNum for A/R invoices; NumAtCard with vendor for A/P invoices.
- payment: DocEntry as `external_id`, linked with `pays` to each invoice in PaymentInvoices.
- sales_order: DocNum. Sales orders need `sales_order` (pack `order-to-cash`); without it, leave them out. `amount` is DocTotal less VatSum (in DocCurrency; use the foreign-currency totals for orders not in local currency). Status: open to `confirmed`, open with some lines delivered to `in_fulfilment`, closed to `invoiced` when an A/R invoice is based on it (otherwise `fulfilled`, and ask), `Cancelled` to `cancelled`. A/R invoices based on an order link back with `bills_order`.
- purchase_order: DocNum; A/P invoices based on a PO link back with `invoiced_against`.

## Field authority (coexist)

SAP Business One should own documents, balances, payments, items, and sales and purchase order status. Crail can own approvals, commitments, decisions and notes.

## Reconcile

- Counts: customers, vendors, open A/R and A/P invoices, open sales orders, open purchase orders.
- Totals: open sales orders (`amount`) per currency against the open sales orders report.
- Totals per currency: receivables against Customer Receivables Aging, payables against Vendor Liabilities Aging; at period end both should agree to the trial balance control accounts.

## Edge cases

- DocEntry is the internal key; DocNum is what people see and can repeat across numbering series.
- Cancelled documents have a cancellation document; treat the original as void.
- Lead business partners (CardType L) are prospects: bring them only if asked.
- Several company databases: register each as its own instance.
