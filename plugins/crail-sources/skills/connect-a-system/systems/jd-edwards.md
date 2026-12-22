# JD Edwards

Category: Legacy systems worked on screen · Comes in as: company, invoice, payment, purchase_order · Field map: [jd-edwards.json](jd-edwards.json) · [All systems](INDEX.md)

## What matters here

JD Edwards comes in two forms: EnterpriseOne (E1, a web client) and World (green-screen, on IBM i). Both keep everyone in the Address Book, then customer and supplier ledgers, payments and purchase orders. In Crail these become companies with roles, invoices both ways, payments and purchase orders.

## Read

There is rarely a connector. Read through the person's own session: their roles and business units decide what is visible.

| JD Edwards application (typical E1 numbers) | Crail type | Key fields |
|---|---|---|
| Address Book (P01012), Customer Master (P03013) | company (`customer`) | address number, alpha name, tax id, country, payment terms |
| Address Book, Supplier Master (P04012) | company (`supplier`) | address number, alpha name, tax id, country, payment terms |
| Customer Ledger Inquiry (P03B2002) | invoice (`receivable`) | document number, type and company, invoice date, due date, gross amount, open amount, currency |
| Supplier Ledger Inquiry (P0411 or its inquiry form) | invoice (`payable`) | document number, supplier invoice number, invoice date, due date, gross amount, open amount, currency, pay status |
| Receipts and payments inquiries | payment | payment or receipt number, date, amount, currency, documents paid |
| Purchase Orders (P4310) and order inquiries | purchase_order | order number, type and company, supplier, order date, amount, status codes, business unit |

In World, the same information is on green-screen menus (for example the Accounts Receivable and Accounts Payable inquiry menus). Application numbers and menus vary by release and by the organisation's tailoring; confirm them with the person.

## Changes since last time

Cursor: the G/L date or invoice date on ledger inquiries, and the order date on purchase orders. Most inquiry forms have date-range fields in the header (the "query by example" row in E1). Read from the cursor `source_status` shows, overlapping by a day; re-read open items weekly as payments apply.

## Without a connector

E1 grids usually offer Export (an export to spreadsheet from the grid's Tools or Export menu), subject to security. Standard reports (R-numbered batch versions, for example the A/R and A/P aging reports) produce PDF or CSV output in the Submitted Job Search. Either is an export: store the file and run `import_analyse`. Use computer use when export is disabled, or for World screens without a spool file the person can reach.

## Working it by computer use

Follow **work-a-legacy-system**. Names vary by version and configuration.

- **E1**: open applications by Fast Path (the application number) or the menu. Use the query-by-example row above the grid to filter, then Find. Page with the grid's next-page control; the grid shows how many records were loaded ("1 - 10 of 250", or more as you page).
- **World**: green-screen rules apply (see the patterns page of **work-a-legacy-system**); use display options only.
- **Totals to reconcile against**: the A/R and A/P aging or open-item reports, and the ledger inquiry totals by company and currency.
- **Write-back**: Address Book and supplier or customer master changes only as approved external actions. Supplier bank accounts, voucher entry and approval, payments (the automatic payment process or manual payments) and journal entries need an approved decision first. Re-open in inquiry mode to read back.
- **Quirks**: tables store dates as Julian dates (CYYDDD), though screens usually show them formatted; document keys are number plus type plus company; amounts can show with trailing minus signs.

## Matching

- company: tax id, then name to review. Customers and suppliers share one address number; link both roles to one Crail company.
- invoice: document number with document type and company as `external_id`; payables also by supplier invoice number with supplier.
- payment: payment or receipt number; link with `pays`.
- purchase_order: order number with order type and company.

## Field authority (coexist)

JD Edwards should own posted documents, balances, Address Book data and order status. Crail can own approvals before entry, commitments and notes.

## Reconcile

- Counts per company: customers, suppliers, open items each way, open purchase orders.
- Totals per currency, weekly: open receivables and payables against the aging reports. Capture them as evidence.

## Edge cases

- Pay items: one invoice can have several pay items (instalments); sum them per document.
- Business units are often used as cost centres; propose them through `import_analyse` if needed.
- Voided documents remain with a void status; treat as void.
