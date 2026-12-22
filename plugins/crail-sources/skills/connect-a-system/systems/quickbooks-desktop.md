# QuickBooks Desktop

Category: Legacy systems worked on screen · Comes in as: company, invoice, payment, product, purchase_order · Field map: [quickbooks-desktop.json](quickbooks-desktop.json) · [All systems](INDEX.md)

## What matters here

QuickBooks Desktop (Pro, Premier, Enterprise, and hosted versions on a remote desktop) is installed accounting software with a company file. It holds customers and jobs, vendors, invoices and bills, payments both ways, purchase orders and items. In Crail these become companies with roles, invoices both ways, payments, purchase orders and products. QuickBooks Online is a different product with its own Skill (**source-quickbooks**).

## Read

There is rarely a connector. Read through the person's own QuickBooks session with the company file they normally open; their QuickBooks user role decides what is visible.

| QuickBooks list or report (typical) | Crail type | Key fields |
|---|---|---|
| Customer Center; Customer Contact List report | company (`customer`) | Customer name, Company name, email, country, Terms, Tax ID where held |
| Vendor Center; Vendor Contact List report | company (`supplier`) | Vendor name, Company name, Tax ID, Terms |
| Open Invoices report; A/R Aging Detail | invoice (`receivable`) | Num, Customer, Date, Due Date, Amount, Open Balance |
| Unpaid Bills Detail; A/P Aging Detail | invoice (`payable`) | Ref No., Vendor, Date, Due Date, Amount, Open Balance |
| Transaction List by Date (Payment, Bill Pmt types) | payment | Num, Date, Name, Amount, applied to |
| Open Purchase Orders report | purchase_order | Num, Vendor, Date, Deliv Date, Amount |
| Item List | product | Item name, Description, Type, Price, Active |

Report names vary by edition, year and region (for example US and UK editions); confirm with the person.

## Changes since last time

Cursor: the Date Modified (or Last modified) column, which many reports can add through Customize Report, or the transaction date. Filter the report by date or by modified date; read from the cursor `source_status` shows, overlapping by a day.

## Without a connector

Every QuickBooks report has an Excel button (create a new worksheet, or a .csv file), and lists can export through the same route. That is an export: store the file and run `import_analyse`. Use computer use when exporting is blocked on a hosted desktop or the person's role cannot export.

## Working it by computer use

Follow **work-a-legacy-system**. Names vary by version and configuration.

- **Reports**: Reports menu, then Customers and Receivables, Vendors and Payables, Purchases, or Lists. Set the date range, then read the report a screenful at a time. Use Customize Report only for this session; do not memorise the report.
- **Centres** (Customer, Vendor) show one party's transactions with a date filter.
- **Totals to reconcile against**: A/R Aging Summary and A/P Aging Summary totals, and the Accounts Receivable and Accounts Payable balances on the Balance Sheet.
- **Write-back**: customer and vendor edits only as approved external actions. Vendor bank details, entering or paying bills, writing cheques, payments, and general journal entries need an approved decision first. Re-open the record or transaction to read back.
- **Quirks**: never switch to single-user mode, never run Verify or Rebuild Data, and never accept an update prompt; hand back. Customer:Job names are joined by a colon.

## Matching

- company: Tax ID where held, then email domain, then name to review.
- invoice: receivables by Num; payables by Ref No. with vendor.
- payment: Num with date and name; link with `pays` to applied invoices.
- purchase_order: Num. product: Item name.

## Field authority (coexist)

QuickBooks should own transactions, balances, list records and items. Crail can own approvals before entry, commitments and notes.

## Reconcile

- Counts: customers, vendors, open invoices, unpaid bills, open purchase orders.
- Totals, weekly: A/R and A/P aging summary totals against Crail. Capture the report as evidence.

## Edge cases

- Jobs under customers: bring the customer as the company and the job as a project only if the person asks.
- Multicurrency is optional; without it, everything is in the home currency.
- Several company files: each is its own instance.
