# Microsoft Dynamics NAV (on-premises)

Category: Legacy systems worked on screen · Comes in as: company, invoice, payment, product, purchase_order · Field map: [dynamics-nav.json](dynamics-nav.json) · [All systems](INDEX.md)

## What matters here

Microsoft Dynamics NAV (Navision) is the on-premises predecessor of Business Central. Older installations run the Classic client; later ones the RoleTailored client (Windows or web). The records match [Business Central](dynamics-365-business-central.md): customers, vendors, posted sales and purchase invoices, ledger entries, payments, items and purchase orders. Use this profile when the only way in is the person's NAV client; if web services or a connector are available, use the Business Central profile.

## Read

There is rarely a connector. Read through the person's own NAV session; their permission sets and the company they open decide what is visible.

| NAV page (typical RoleTailored page) | Crail type | Key fields |
|---|---|---|
| Customer List | company (`customer`) | No., Name, VAT Registration No., Country/Region Code, Payment Terms Code, E-Mail |
| Vendor List | company (`supplier`) | No., Name, VAT Registration No., Country/Region Code, Payment Terms Code |
| Posted Sales Invoices; Customer Ledger Entries | invoice (`receivable`) | Document No., Customer No., Posting Date, Due Date, Currency Code, Amount, Remaining Amount, Open |
| Posted Purchase Invoices; Vendor Ledger Entries | invoice (`payable`) | Document No., External Document No. (vendor's number), Vendor No., Posting Date, Due Date, Amount, Remaining Amount |
| Customer and Vendor Ledger Entries (document type Payment) | payment | Document No., Posting Date, Amount, applied entries |
| Purchase Orders | purchase_order | No., Buy-from Vendor No., Order Date, Status, Amount, Currency Code |
| Item List | product | No., Description, Unit Price, Blocked |

Page names vary by version, localisation and customisation; confirm with the person.

## Changes since last time

Cursor: Posting Date on ledger entries and posted documents; Last Date Modified on customer, vendor and item cards. List pages filter on any column (the filter pane, or the Classic client's field filter); read from the cursor `source_status` shows, overlapping by a day. Re-read open ledger entries weekly as payments apply.

## Without a connector

RoleTailored list pages usually offer "Send to Microsoft Excel" or an export action; reports can be saved as PDF or Excel. Either is an export: store the file and run `import_analyse`. Use computer use when export is disabled or files cannot leave the remote desktop.

## Working it by computer use

Follow **work-a-legacy-system**. Names vary by version and configuration.

- **Lists**: open from the role centre or search; set filters (Open = Yes, Posting Date range); read the list a screenful at a time.
- **Cards** open one record; use View, not Edit, to read.
- **Totals to reconcile against**: the Aged Accounts Receivable and Aged Accounts Payable reports, and the Balance (LCY) totals on the customer and vendor lists.
- **Write-back**: customer and vendor cards only as approved external actions. Vendor bank accounts, purchase invoice posting, payment journals and general journal posting need an approved decision first. Re-open the card or posted document in view mode to read back.
- **Quirks**: dates follow the person's regional settings; the Classic client has its own key shortcuts; posting is a separate action from saving.

## Matching

- company: VAT Registration No., then email domain, then name to review.
- invoice: receivables by Document No.; payables by External Document No. with vendor, keeping NAV's Document No. as `external_id`.
- payment: Document No. with Posting Date; link with `pays` to applied entries.
- purchase_order: No. product: No.

## Field authority (coexist)

NAV should own posted documents, ledger entries, cards and order status. Crail can own approvals before posting, commitments and notes.

## Reconcile

- Counts per company: customers, vendors, open entries each way, open purchase orders.
- Totals per currency, weekly: aged receivables and payables reports against Crail. Capture as evidence.

## Edge cases

- Several companies in one database; register each as its own instance.
- Credit memos are separate posted documents; bring them as negative invoices.
- Customisations (add-ons, verticals) are common; trust the person's screen over this profile.
