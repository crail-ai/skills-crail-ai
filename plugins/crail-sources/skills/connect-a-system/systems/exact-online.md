# Exact Online

Category: Accounting and ERP · Comes in as: company, invoice, payment, product · Field map: [exact-online.json](exact-online.json) · [All systems](INDEX.md)

## What matters here

Exact Online is cloud accounting and ERP used mainly in the Netherlands and Belgium, often shared with the organisation's accountant. It holds accounts (customers and suppliers), sales and purchase invoices, receivables and payables, payments and items. In Crail these become companies with roles, invoices both ways, payments and products.

## Read

If your assistant has an Exact Online connector, read with the person's own Exact login for the right administration (division); their rights decide what is visible. Exact's API is region-specific (for example .nl, .be, .co.uk) and has request limits, so read in pages and avoid re-reading everything.

| Exact entity (API) | Crail type | Key fields |
|---|---|---|
| crm/Accounts | company | ID, Code, Name, Email (domain), Website, VATNumber, ChamberOfCommerce, Country, IsSales, IsSupplier, PaymentConditionSales |
| salesinvoice/SalesInvoices | invoice (`receivable`) | InvoiceID, InvoiceNumber, InvoiceTo, InvoiceDate, DueDate, Currency, AmountFCExclVat, VATAmountFC, AmountFC, Status |
| purchaseentry/PurchaseEntries | invoice (`payable`) | EntryID, YourRef (supplier's number), Supplier, InvoiceDate, DueDate, Currency, AmountFC, VATAmountFC |
| cashflow/Receivables, cashflow/Payments | payment and open amounts | ID, InvoiceNumber, Account, AmountDC, IsFullyPaid, TransactionDate, Status |
| logistics/Items | product | ID, Code, Description, IsSalesItem, IsStockItem, standard sales price |

## Changes since last time

Cursor: Modified. Most entities can be filtered on Modified; Exact also offers sync endpoints that return records changed since a timestamp, where your connector supports them. Ask for records changed after the cursor `source_status` shows.

## Without a connector

Lists and reports export to Excel or CSV (relations, sales invoices, purchase entries, outstanding items for receivables and payables, items; names vary by package and language, often Dutch). Accountants can also export via XML/CSV export options. Run `import_analyse` on each file and confirm the mapping.

## Matching

- company: VATNumber (BTW), then ChamberOfCommerce (KvK) number as registration number, then email or website domain, then name to review.
- invoice: InvoiceNumber for sales; YourRef with supplier for purchases.
- payment: Exact id as `external_id`, linked with `pays` to the invoice number it settles.
- product: item Code, then description.

## Field authority (coexist)

Exact Online should own invoices, open items, payments, VAT and items. Crail can own approvals, commitments, decisions and notes. Where an accountant works in the same administration, agree any coexist write-backs with them.

## Reconcile

- Counts: customers, suppliers, open receivables, open payables.
- Totals per currency: outstanding receivables and payables against the outstanding items reports; at period end these should agree to the debtors and creditors accounts in the trial balance.

## Edge cases

- Each division (administration) has its own data and code numbering; register each as its own instance.
- Amounts come in foreign currency (FC) and default currency (DC); use FC with its Currency for invoices and DC for totals in the base currency.
- Sales invoice Status uses numeric codes (for example 10 draft, 20 open, 50 processed); map them with the person once.
