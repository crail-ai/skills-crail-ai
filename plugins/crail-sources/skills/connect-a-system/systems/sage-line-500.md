# Sage Line 500 and Sage 1000

Category: Legacy systems worked on screen · Comes in as: company, invoice, payment, purchase_order · Field map: [sage-line-500.json](sage-line-500.json) · [All systems](INDEX.md)

## What matters here

Sage Line 500 (later Sage 1000, or Sage ERP 1000) is an older mid-market ERP still run by some UK organisations, often with a character-based or Windows client over a remote desktop. It has sales, purchase and nominal ledgers, and sales and purchase order processing. In Crail these become companies with roles, invoices both ways, payments and purchase orders. This profile is deliberately general: installations differ, and many are heavily tailored. It does not cover Sage X3, which is a different product.

## Read

There is no connector. Read through the person's own session; their menu permissions decide what is visible.

| Area (typical) | Crail type | Key fields |
|---|---|---|
| Sales Ledger customer enquiry or customer listing | company (`customer`) | customer account, name, VAT registration, country, terms |
| Purchase Ledger supplier enquiry or supplier listing | company (`supplier`) | supplier account, name, VAT registration, terms |
| Sales Ledger account enquiry, aged debt report | invoice (`receivable`) | document reference, date, due date, amount, outstanding |
| Purchase Ledger account enquiry, aged creditors report | invoice (`payable`) | supplier's reference, date, due date, amount, outstanding |
| Cash posting or allocation enquiries | payment | reference, date, amount, account |
| Purchase order enquiry | purchase_order | order number, supplier, date, status, value |

Menu names and options vary by release and by tailoring; work them out with the person and note them in the `query`.

## Changes since last time

Cursor: transaction date or period on ledger enquiries. Re-read customer and supplier listings in full weekly.

## Without a connector

Reports usually print to a file or a print queue as well as paper; a report file the person can reach is an export. Ask IT whether an extract already exists before reading screens. Store the file and run `import_analyse`.

## Working it by computer use

Follow **work-a-legacy-system**, and its patterns page for terminal-style screens.

- **Menus**: numbered or lettered menus by ledger; use the enquiry options, not the maintenance ones.
- **Reports**: the aged debt and aged creditors reports, and customer and supplier listings, give the best batches; preview to screen or file where the client allows.
- **Totals to reconcile against**: aged debt and aged creditors totals, and the ledger control totals in the nominal ledger.
- **Write-back**: account maintenance only as approved external actions; supplier bank details, purchase invoice registration and approval, payment runs and nominal journals need an approved decision first. Re-display the account to read back.
- **Quirks**: dates DD/MM/YY; upper-case names; amounts with trailing minus or CR.

## Matching

- company: VAT registration, then name to review.
- invoice: document reference with account.
- payment: reference with date and account; link with `pays`.
- purchase_order: order number.

## Field authority (coexist)

Sage Line 500 should own posted transactions, balances and account records. Crail can own approvals before entry, commitments and notes.

## Reconcile

- Counts: customers, suppliers, open items each way, open purchase orders.
- Totals per currency, weekly, against the aged reports.

## Edge cases

- Tailored screens may differ from the names above; trust what the person's screen shows.
- Several companies or ledgers: register each as its own instance.
