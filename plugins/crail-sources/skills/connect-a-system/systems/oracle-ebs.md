# Oracle E-Business Suite

Category: Legacy systems worked on screen · Comes in as: company, invoice, payment, purchase_order · Field map: [oracle-ebs.json](oracle-ebs.json) · [All systems](INDEX.md)

## What matters here

Oracle E-Business Suite (EBS, releases 11i and R12) runs finance and purchasing in many larger organisations. It is worked through Oracle Forms screens and self-service web pages, chosen by responsibility (for example Payables Manager, Receivables Manager, Purchasing Super User). For Crail what matters is customers and suppliers, receivable transactions, payable invoices, payments and purchase orders. These become companies with roles, invoices both ways, payments and purchase orders.

## Read

There is rarely a connector. Read through the person's own EBS session: their responsibilities and operating units decide what is visible. Say which operating units were read.

| EBS screen or report (typical) | Crail type | Key fields |
|---|---|---|
| Customers (R12 Customers page; Customers form in 11i) | company (`customer`) | account number, party name, tax registration number, country, payment terms |
| Suppliers (R12 Supplier pages; Suppliers form in 11i) | company (`supplier`) | supplier number, name, tax registration number, country, payment terms |
| Receivables Transactions form, or the aging report (for example Aging - 7 Buckets) | invoice (`receivable`) | transaction number, bill-to customer, transaction date, due date, currency, amount, balance due |
| Payables Invoices workbench, or the Invoice Register report | invoice (`payable`) | invoice number, supplier, invoice date, due date, currency, amount, amount paid, validation and approval status |
| Payables Payments form, Receipts form | payment (`paid`, `received`) | payment or receipt number, date, amount, currency, method, invoices applied |
| Purchase Orders summary form, or the Purchase Order Detail report | purchase_order | PO number, supplier, status, amount, currency, need-by date, charge account |

Form and report names vary by release, responsibility and configuration; confirm them with the person.

## Changes since last time

Cursor: the GL date or creation date on transaction screens, and the "last update" date where a find window offers it. Most find windows take a date range; read from the cursor `source_status` shows, overlapping by a day. Re-read open invoices each week, since amounts due change as payments are applied.

## Without a connector

Many Forms screens can export the queried records to a tab-delimited file (File, then Export, where enabled). Standard reports run as concurrent requests (View, then Requests) and their output opens as text or PDF, which can be saved. Either is an export: store the file and run `import_analyse`. Use computer use only when export is disabled or the output does not hold what is needed.

## Working it by computer use

Follow **work-a-legacy-system**. Names vary by version and configuration.

- **Choose the responsibility** the person normally uses; do not switch to one they do not use for this work.
- **Find windows and query mode**: Forms screens open a Find window, or use query mode (Enter Query, typically F11; Run Query, typically Ctrl+F11). Use the narrowest criteria and a date range.
- **Multi-record blocks** show a few rows at a time; scroll with the arrow keys or the scroll bar and watch the record counter on the status line ("Record 3/40").
- **Reports**: submit standard reports through Submit Request with the person's agreement (they use the concurrent manager's capacity), then open the output and keep it as evidence. Do not schedule recurring requests.
- **Totals to reconcile against**: the Receivables aging report and the Payables trial balance (Accounts Payable Trial Balance) per operating unit and currency; open PO totals from the PO summary.
- **Write-back**: supplier and customer updates only as approved external actions. Supplier bank accounts, invoice approval and validation, payment batches or single payments, and journal entries all need an approved decision first. Save once, then re-query the record and read it back.
- **Quirks**: Forms screens use a Java client that may be slow to repaint; wait for the status line before reading. Dates usually show as DD-MON-YYYY. Flexfields (the account code) show as segments joined by a separator.

## Matching

- company: tax registration number, then name to review. Party and account are separate in R12; use the account number as `external_id` and keep the party name.
- invoice: receivables by transaction number; payables by invoice number with supplier.
- payment: payment or receipt number with bank account; link with `pays` to each applied invoice.
- purchase_order: PO number with operating unit; invoices matched to a PO link with `invoiced_against`.

## Field authority (coexist)

EBS should own posted transactions, balances, supplier and customer master data, payments and PO status. Crail can own approvals and decisions before documents are raised, commitments and notes.

## Reconcile

- Counts per operating unit: customers, suppliers, open receivables, open payables, open POs.
- Totals per currency, weekly: open receivables against the aging report, open payables against the Payables trial balance. Capture both as evidence.

## Edge cases

- Multi-org: the same supplier can have sites in several operating units; one Crail company, with sites noted.
- Credit memos and debit memos adjust balances; bring them as negative invoices.
- Cancelled invoices remain with zero amount; treat as void.
