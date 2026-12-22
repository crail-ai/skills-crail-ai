# Epicor ERP

Category: Legacy systems worked on screen · Comes in as: company, invoice, payment, purchase_order, product · Field map: [epicor.json](epicor.json) · [All systems](INDEX.md)

## What matters here

Epicor ERP (Kinetic, Epicor 10 and earlier Epicor 9, Vantage and Vista) is ERP for manufacturers and distributors, often on-premises and worked through a desktop or browser client. It holds customers, suppliers, AR and AP invoices, cash receipts and payments, purchase orders and parts. In Crail these become companies with roles, invoices both ways, payments, purchase orders and products.

## Read

Newer versions have a REST API that a connector may use; use it if your assistant has one. Otherwise read through the person's own session; their security groups and the company and site they are in decide what is visible.

| Epicor screen (typical) | Crail type | Key fields |
|---|---|---|
| Customer Maintenance, Customer Tracker | company (`customer`) | Customer ID, Name, Tax ID, Country, Terms |
| Supplier Maintenance, Supplier Tracker | company (`supplier`) | Supplier ID, Name, Tax ID, Country, Terms |
| AR Invoice Tracker; Aged Receivables report | invoice (`receivable`) | Invoice Num, Customer, Invoice Date, Due Date, Currency, Invoice Amount, Balance |
| AP Invoice Tracker; Aged Payables (AP Aging) report | invoice (`payable`) | Invoice Num (supplier's), Supplier, Invoice Date, Due Date, Invoice Amount, Balance |
| Cash Receipt and payment trackers | payment | check or reference number, date, amount, invoices applied |
| Purchase Order Tracker | purchase_order | PO Num, Supplier, Order Date, Open, Total, Currency |
| Part Maintenance, Part Tracker | product | Part Num, Description, Type, Unit Price, Inactive |

Screen names vary by version and configuration; Kinetic renamed some screens. Confirm with the person.

## Changes since last time

Cursor: invoice date or apply date on trackers, order date on POs; Business Activity Queries (BAQs) can often show a changed date where the organisation has built one. Read from the cursor `source_status` shows, overlapping by a day.

## Without a connector

Most grids can copy or export to Excel (right-click on the grid), and BAQs or dashboards can export their results. Reports print to preview, PDF or Excel. Any of these is an export: store the file and run `import_analyse`.

## Working it by computer use

Follow **work-a-legacy-system**. Names vary by version and configuration.

- **Trackers** are read-only views of a record; prefer them to Maintenance or Entry screens for reading.
- **Search** windows list matching records; set the filter, then read the grid.
- **Totals to reconcile against**: Aged Receivables and Aged Payables report totals per currency, and the AR and AP control accounts.
- **Write-back**: customer and supplier maintenance only as approved external actions. Supplier bank details, AP invoice entry and posting, payment groups and journal entries need an approved decision first. Re-open in the tracker to read back.
- **Quirks**: invoice groups must be posted separately; a saved invoice in an unposted group is not posted.

## Matching

- company: Tax ID, then name to review.
- invoice: receivables by Invoice Num; payables by supplier's invoice number with supplier.
- payment: reference with date; link with `pays`.
- purchase_order: PO Num. product: Part Num.

## Field authority (coexist)

Epicor should own posted documents, balances, master records, part data and PO status. Crail can own approvals before entry, commitments and notes.

## Reconcile

- Counts per company: customers, suppliers, open invoices each way, open POs.
- Totals per currency, weekly: aged receivables and payables against Crail. Capture as evidence.

## Edge cases

- Multi-company: register each company as its own instance.
- Customised screens and BAQs are common; trust the person's screen over this profile.
