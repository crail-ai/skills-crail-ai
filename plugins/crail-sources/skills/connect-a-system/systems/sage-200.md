# Sage 200

Category: Legacy systems worked on screen · Comes in as: company, invoice, payment, purchase_order, product · Field map: [sage-200.json](sage-200.json) · [All systems](INDEX.md)

## What matters here

Sage 200 (Sage 200 Standard and Professional, formerly Sage 200 Extra and MMS) is mid-market accounts and stock, common in the UK and Ireland. It holds customers (Sales Ledger), suppliers (Purchase Ledger), their transactions and allocations, sales and purchase orders, and stock items. In Crail these become companies with roles, invoices both ways, payments, purchase orders and products.

## Read

Professional installations are often on-premises, frequently on a remote desktop. If your assistant has a connector (some organisations expose Sage 200's API), use it with the person's own sign-in. Otherwise, read through their own Sage 200 desktop session; their role decides which features and companies are visible.

| Sage 200 area (typical) | Crail type | Key fields |
|---|---|---|
| Sales Ledger, customer list or Customer Enquiry | company (`customer`) | account reference, name, VAT number, country, terms (days), on hold |
| Purchase Ledger, supplier list or Supplier Enquiry | company (`supplier`) | account reference, name, VAT number, country, terms |
| Customer Enquiry, transactions tab; Aged Debtors report | invoice (`receivable`) | transaction reference, date, due date, type (invoice, credit), gross, outstanding, currency |
| Supplier Enquiry, transactions tab; Aged Creditors report | invoice (`payable`) | supplier's reference, second reference, date, due date, gross, outstanding |
| Receipts and payments in the enquiries (type SR, PP) | payment | reference, date, amount, allocations |
| Purchase Order Processing, purchase order list | purchase_order | order number, supplier, date, status, net and gross value |
| Stock, stock item list | product | item code, name, selling price, status |

Menu names vary by version and by the modules licensed; confirm them with the person.

## Changes since last time

Cursor: the transaction date for ledger transactions; for lists, the last-changed date where a list view can show it. Transaction enquiries accept a date range. Re-read open items weekly as allocations change.

## Without a connector

Most Sage 200 list views can export to Excel (right-click or the list's export option), and reports can be output to file, PDF or Excel. Many organisations also use the Excel reporting add-in. Any of these is an export: store the file and run `import_analyse`. Use computer use when export is disabled for the person's role, or on a remote desktop where files cannot reach their machine.

## Working it by computer use

Follow **work-a-legacy-system**. Names vary by version and configuration.

- **Lists**: open the customer, supplier or order list from the navigation pane; filter with the list's search and column filters; sort by date.
- **Enquiries**: the customer and supplier enquiry screens show the account's transactions with outstanding amounts, with a date filter.
- **Reports**: Aged Debtors and Aged Creditors (detailed or summary) give totals; send to preview and read or save from there.
- **Totals to reconcile against**: Aged Debtors and Aged Creditors totals per currency, and the debtors and creditors control accounts in the Nominal Ledger.
- **Write-back**: customer and supplier amendments only as approved external actions; supplier bank details, purchase invoice entry and authorisation, supplier payments and nominal journals need an approved decision first. Re-open the account in Enquiry to read back.
- **Quirks**: dates DD/MM/YYYY; credits shown as negative or in brackets depending on the report.

## Matching

- company: VAT number, then email domain, then name to review.
- invoice: receivables by transaction reference; payables by the supplier's reference with account.
- payment: Sage's transaction (URN) or reference; link with `pays` via allocations.
- purchase_order: order number. product: item code.

## Field authority (coexist)

Sage 200 should own posted transactions, balances, allocations, account records and stock. Crail can own approvals before entry, commitments and notes.

## Reconcile

- Counts: customers, suppliers, outstanding transactions each way, open purchase orders.
- Totals per currency, weekly: Aged Debtors and Aged Creditors against open receivables and payables in Crail. Capture the report as evidence.

## Edge cases

- Several companies: each is its own instance.
- Unallocated receipts and payments on account reduce the balance without paying a specific invoice; keep them as payments without `pays` links.
- Foreign currency accounts show base and foreign amounts; use the account's currency.
