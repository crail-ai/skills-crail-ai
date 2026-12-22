# Microsoft Dynamics GP

Category: Legacy systems worked on screen · Comes in as: company, invoice, payment, purchase_order, product · Field map: [dynamics-gp.json](dynamics-gp.json) · [All systems](INDEX.md)

## What matters here

Microsoft Dynamics GP (formerly Great Plains) is on-premises accounting and distribution, often run on a remote desktop. It holds customers (Receivables Management), vendors (Payables Management), their documents, purchase orders and inventory items. In Crail these become companies with roles, invoices both ways, payments, purchase orders and products.

## Read

There is rarely a connector. Read through the person's own GP session; their security roles and the company they sign in to decide what is visible.

| GP window or list (typical) | Crail type | Key fields |
|---|---|---|
| Customer Maintenance; SmartList Customers | company (`customer`) | Customer ID, Customer Name, Tax Registration Number, Country, Payment Terms |
| Vendor Maintenance; SmartList Vendors | company (`supplier`) | Vendor ID, Vendor Name, Tax Registration Number, Country, Payment Terms |
| SmartList Receivables Transactions; Receivables Transaction Inquiry | invoice (`receivable`) | Document Number, Document Type, Customer ID, Document Date, Due Date, Document Amount, Current Trx Amount, Currency ID |
| SmartList Payables Transactions; Payables Transaction Inquiry | invoice (`payable`) | Voucher Number, Document Number (vendor's), Vendor ID, Document Date, Due Date, Document Amount, Current Trx Amount |
| Payments and cash receipts (document types PMT, CASH) | payment | document number, date, amount, applied documents |
| SmartList Purchase Order Line Items; Purchase Order Inquiry | purchase_order | PO Number, Vendor ID, PO Status, Document Date, Subtotal, Currency ID |
| Item Maintenance; SmartList Items | product | Item Number, Item Description, Item Type, current price |

Window and SmartList names vary by version and by add-ons; confirm with the person.

## Changes since last time

Cursor: Modified Date where SmartList offers it (customer, vendor and item lists usually do), and Document Date or Posting Date for transactions. SmartList search criteria accept date ranges; read from the cursor `source_status` shows, overlapping by a day.

## Without a connector

SmartList can export results to Excel (the Excel button), subject to security. Inquiry windows and standard reports can print to screen or file. Any of these is an export: store the file and run `import_analyse`. Use computer use when export is disabled or files cannot leave the remote desktop.

## Working it by computer use

Follow **work-a-legacy-system**. Names vary by version and configuration.

- **SmartList** is the best list view: choose the list, set search criteria (Search button), and read the grid. It shows a record count at the foot; it may stop at a maximum count, so narrow the search if it does.
- **Inquiry windows** (Inquiry menu, Sales or Purchasing) show one customer's or vendor's documents with amounts remaining.
- **Totals to reconcile against**: the Historical Aged Trial Balance reports for Receivables and Payables, by currency, and the receivables and payables control accounts.
- **Write-back**: customer and vendor maintenance only as approved external actions. Vendor bank details (EFT setup), payables transaction entry and posting, payment batches and cheque runs, and general ledger journal entries need an approved decision first. After Save, close and re-open the window (or re-run the inquiry) to read back.
- **Quirks**: batches: many entries are saved to a batch and posted later; a saved but unposted entry is not posted. Dates follow Windows regional settings.

## Matching

- company: Tax Registration Number, then name to review. A business that is both customer and vendor has two IDs; link both to one Crail company.
- invoice: receivables by Document Number and Type; payables by vendor's Document Number with Vendor ID, keeping the Voucher Number as `external_id`.
- payment: document number; link with `pays` to applied documents.
- purchase_order: PO Number. product: Item Number.

## Field authority (coexist)

GP should own posted documents, balances, master records, PO status and items. Crail can own approvals before entry, commitments and notes.

## Reconcile

- Counts per company: customers, vendors, open documents each way, open POs.
- Totals per currency, weekly: Historical Aged Trial Balance (Receivables and Payables) against open invoices in Crail. Capture as evidence.

## Edge cases

- Several companies in one installation; register each as its own instance.
- Unapplied payments and credits: keep as payments or negative invoices as `import_analyse` proposes.
- Voided documents move to history with a voided flag; treat as void.
