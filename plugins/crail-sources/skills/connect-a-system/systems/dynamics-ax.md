# Microsoft Dynamics AX (on-premises)

Category: Legacy systems worked on screen · Comes in as: company, invoice, payment, purchase_order, cost_centre · Field map: [dynamics-ax.json](dynamics-ax.json) · [All systems](INDEX.md)

## What matters here

Microsoft Dynamics AX (Axapta; AX 2009 and AX 2012) is the on-premises predecessor of [Dynamics 365 Finance](dynamics-365-finance.md), worked through the AX Windows client, often on a remote desktop. For Crail what matters is customers, vendors, open customer and vendor transactions, payments, purchase orders and the cost centre dimension. Use this profile when the only way in is the person's AX client.

## Read

There is rarely a connector. Read through the person's own AX session; their security roles and legal entity (company account) decide what is visible.

| AX form (typical AX 2012 path) | Crail type | Key fields |
|---|---|---|
| Accounts receivable, Customers, All customers | company (`customer`) | Customer account, Name, Tax exempt number or VAT number, Country/region, Terms of payment |
| Accounts payable, Vendors, All vendors | company (`supplier`) | Vendor account, Name, Tax exempt number or VAT number, Country/region, Terms of payment |
| Customer transactions; Open transactions | invoice (`receivable`) | Invoice, Voucher, Customer account, Date, Due date, Currency, Amount, Remaining amount |
| Vendor transactions; Open transactions; Invoice journal | invoice (`payable`) | Invoice (vendor's number), Voucher, Vendor account, Date, Due date, Amount, Remaining amount |
| Customer and vendor transactions (payment vouchers) | payment | Voucher, Date, Amount, settled invoices |
| Procurement and sourcing, Purchase orders, All purchase orders | purchase_order | Purchase order, Vendor account, Approval status, Status, Delivery date, Amount, Currency |
| Financial dimension values (Cost centre or Department) | cost_centre | dimension value, description, suspended |

Menu paths and form names vary by version, model and customisation; confirm with the person.

## Changes since last time

Cursor: Date (transaction date) for transactions; Modified date time on master records where the grid can show it. Forms filter by field (filter by grid, or advanced filter); read from the cursor `source_status` shows, overlapping by a day.

## Without a connector

AX grids usually export to Excel (Export to Microsoft Excel, often Ctrl+T in AX 2012), and reports print to screen, file or PDF. Either is an export: store the file and run `import_analyse`. Use computer use when export is disabled or blocked on the remote desktop.

## Working it by computer use

Follow **work-a-legacy-system**. Names vary by version and configuration.

- **List pages and grids**: filter on columns, sort by date, page through. The legal entity shows in the window title or status bar; check it.
- **Transactions**: from a customer or vendor, the Transactions button shows all; Open transactions shows what is unsettled.
- **Totals to reconcile against**: the customer and vendor aging reports, the Balance column on the customer and vendor lists, and the summation accounts in the trial balance.
- **Write-back**: customer and vendor records only as approved external actions; vendor bank accounts, invoice registration and approval, payment journals and general journals need an approved decision first. Re-open the record (not in edit mode) to read back.
- **Quirks**: dates follow the person's settings; financial dimensions show as segmented strings.

## Matching

- company: VAT number, then name to review. A party that is customer and vendor links to one Crail company.
- invoice: receivables by Invoice with legal entity; payables by vendor's Invoice with vendor account, keeping the Voucher as `external_id`.
- payment: Voucher; link with `pays` to settled invoices.
- purchase_order: Purchase order with legal entity. cost_centre: dimension value.

## Field authority (coexist)

AX should own posted transactions, balances, master data, PO status and dimensions. Crail can own approvals before entry, commitments and notes.

## Reconcile

- Counts per legal entity: customers, vendors, open transactions each way, open purchase orders.
- Totals per currency, weekly: aging reports against Crail. Capture as evidence.

## Edge cases

- Several legal entities; register each as its own instance or keep the entity in `external_id`.
- Intercompany transactions appear in both entities; do not count them twice.
