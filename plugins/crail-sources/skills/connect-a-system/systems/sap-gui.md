# SAP ECC through SAP GUI

Category: Legacy systems worked on screen · Comes in as: company, invoice, purchase_order, goods_receipt, cost_centre · Field map: [sap-gui.json](sap-gui.json) · [All systems](INDEX.md)

## What matters here

Older SAP ERP (ECC 6.0 and earlier R/3 releases) is usually worked through the SAP GUI desktop client, often with no connector the assistant can use. The records are the same as in [SAP S/4HANA](sap-s4hana.md): customers and vendors, open receivable and payable items, purchase orders, goods receipts and cost centres. In Crail these become companies with roles, invoices both ways, purchase orders with their goods receipts, and cost centres. Use this profile when the only way in is the person's SAP GUI session; if the organisation has OData services or a connector, use the S/4HANA profile instead.

## Read

There is rarely a connector for ECC. Read through the person's own SAP GUI session: their SAP user's authorisations and company codes decide what is visible. Say which company codes were read.

| SAP GUI screen (typical) | Crail type | Key fields |
|---|---|---|
| Customer list (for example S_ALR_87012179) or customer display (XD03 / FD03) | company (`customer`) | customer number (KUNNR), name, VAT registration number, country, payment terms |
| Vendor list (for example S_ALR_87012086) or vendor display (XK03 / FK03) | company (`supplier`) | vendor number (LIFNR), name, VAT registration number, country, payment terms |
| Customer line items (FBL5N), open items | invoice (`receivable`) | document number, reference, customer, document date, net due date, currency, amount, clearing status |
| Vendor line items (FBL1N), open items | invoice (`payable`) | document number, reference (supplier's invoice number), vendor, document date, net due date, currency, amount, payment block |
| Purchase order lists (ME2N by number, ME2L by vendor, ME2K by account assignment) | purchase_order | PO number, vendor, document date, net value, currency, still to be delivered or invoiced, cost centre |
| Material documents list (MB51, movement type 101) | goods_receipt | material document, year, posting date, PO number, amount |
| Cost centre master data report (KS13) | cost_centre | cost centre, name, valid to |

Transaction codes and report names vary by release, by configuration and by which reports the organisation uses; confirm them with the person.

## Changes since last time

Cursor: the posting date or entry date on line item reports, the document date or change date on PO lists. Most list transactions take a date range on the selection screen; read from the cursor `source_status` shows, overlapping by a day. Master data changes show in the change display (for example "Display changes" from the customer or vendor menu) but are easier to catch by re-reading the full list weekly.

## Without a connector

Almost every SAP list (ALV grid) can be saved to a local file: List or the grid's Export button, then Spreadsheet or Local File (the exact menu depends on the GUI version and the person's authorisations). If that works, it is an export: save the file, `document_store` it and run `import_analyse`. Use computer use only when saving locally is blocked or the person's role does not allow it.

## Working it by computer use

Follow **work-a-legacy-system**. Names vary by version and configuration.

- **Navigate** by typing the transaction code in the command field (top left) only from the agreed list. Use display transactions (ending 03, or reports) to read; never change transactions (02) unless carrying out an approved external action.
- **Selection screens**: fill company code, customer or vendor range, open items at key date or posting date range, then Execute (F8). Save no variants unless the person asks.
- **ALV grids**: set the layout to show the columns you need for this session only; do not save layouts. Page with Page Down; the status bar and the totals line show counts and sums.
- **Totals to reconcile against**: the totals rows in FBL5N and FBL1N (open items at key date), customer and vendor balance reports (for example S_ALR_87012172 and S_ALR_87012082), and the "still to be invoiced" totals in ME2N.
- **Write-back**: vendor and customer changes (XK02 / FK02, XD02 / FD02), PO changes (ME22N) only as approved external actions. Supplier bank details, invoice posting (MIRO), payment runs (F110) and outgoing payments (F-53), releasing payment blocks and posting journals all need an approved decision first. After saving, re-open in display (XK03, ME23N, FB03) to read back.
- **Quirks**: amounts may show a trailing minus; dates follow the user's settings (check under the person's own defaults, do not change them); document numbers repeat across company codes and fiscal years.

## Matching

- company: VAT registration number, then tax number, then name to review. A business that is both customer and vendor has two numbers in ECC; both link to one Crail company with roles customer and supplier.
- invoice: receivables by document number with company code and fiscal year; payables by the supplier's reference with vendor.
- purchase_order: PO number. Goods receipts link with `received_against`, vendor invoices with `invoiced_against`, POs to cost centres with `charged_to`.

## Field authority (coexist)

SAP should own every posted document, balance, PO status, master data and cost centre. Crail can own approvals and decisions before documents are raised, commitments, and notes.

## Reconcile

- Counts per company code: customers, vendors, open items each way, open purchase orders, cost centres.
- Totals per currency, weekly: open receivables against the FBL5N totals or customer balance report, open payables against FBL1N or the vendor balance report. Capture each totals screen as evidence.

## Edge cases

- Keep company code and fiscal year in `external_id`; document numbers repeat.
- Reversed documents stay with a reversal document; treat the original as void.
- Parked documents are not posted; leave them out unless the person asks.
- One-time vendors and customers (CPD accounts) hold many unrelated parties; read their name from the document, and send them to review.
