# Infor M3: what to read

Field codes below are standard M3 six-character codes as MI transactions return them. Which transactions an installation exposes, and which output fields each returns, depend on the M3 version and on what the organisation has enabled: check against a sample before importing. Where a transaction is named as "the one your installation exposes", there is no single standard name to rely on; ask the person or their M3 administrator which list transaction or report they use.

## Calling MI transactions through the ION API Gateway

- The gateway exposes M3's MI programs over REST, typically as `.../M3/m3api-rest/v2/execute/<program>/<transaction>` with the transaction's input fields as query parameters. Your connector may wrap this differently; use what it offers.
- **Company and division.** A call runs in the M3 user's default company (CONO) and division (DIVI) unless they are passed; many transactions take CONO as an input, and the REST call usually accepts company and division parameters. Always set them explicitly when the person works in more than one company, and record which ones you read.
- **Record limit.** List transactions stop at a maximum number of records (the `maxrecs` parameter, often 100 by default). Set it explicitly: small (about 20) for the sample, a few hundred to a thousand per page for the import. Avoid "no limit" on large tables; it can time out and loads the server.
- **Paging.** MI lists have no page token. Page by key: call the list again starting from the last key you read (for example CUNO for LstByNumber), drop the first row if it repeats, and stop when fewer rows than `maxrecs` come back.
- **Columns.** If the connector lets you choose output columns, ask only for those below.
- **Formats.** Dates come as YYYYMMDD, amounts as plain decimal strings, and text padded with spaces: trim it. Empty numeric fields come back as 0.
- **Read only.** Use List (Lst...) and Get transactions only. Add, Chg, Upd, Dlt and anything that posts, approves or releases are writes and are used only for an approved external action (SKILL.md step 8).

## Objects

| Object | Program (screen) | MI transactions | Key output fields | Incremental |
|---|---|---|---|---|
| Customers | CRS610 Customer. Open | CRS610MI LstByNumber to list, CRS610MI GetBasicData for detail | CUNO, CUNM, CUTP (customer type), CUCL (customer group), STAT, CSCD (country), VRNO, TEPY (payment terms code), CUCD, LMDT | LMDT |
| Suppliers | CRS620 Supplier. Open | CRS620MI LstSuppliers to list, CRS620MI GetBasicData for detail | SUNO, SUNM, SUTY (supplier type), STAT, CSCD, VRNO, TEPY, CUCD, LMDT | LMDT |
| Items | MMS001 Item. Open | MMS200MI LstItmByItm to list, MMS200MI GetItmBasic for detail | ITNO, ITDS (name), FUDS (description), ITTY (item type), STAT, UNMS (basic unit of measure), ITGR (item group), LMDT | LMDT |
| Sales prices (if wanted) | OIS017 Sales Price List. Open (price list header in OIS017, prices per item on its lines) | the OIS017MI list transaction your installation exposes, or an export of the price list lines | PRRF (price list), CUCD, FVDT (valid from), LVDT (valid to, where returned), ITNO, SAPR (sales price), SPUN (sales price unit), and the price quantity where the installation prices per 100 or 1,000 | change date where returned; otherwise read the agreed lists in full |
| Payment terms | CRS075 Payment Terms. Open | the CRS075 list your installation exposes, or the list panel's export | TEPY, TX40 or TX15 (description), and how the due date is worked out (days, end of month, discount days) as the program shows it | read in full; rarely changes |
| Customer orders | OIS300 Customer Order. Open Toolbox (list), OIS100 Customer Order. Open (one order) | OIS100MI GetHead and LstLine for a known order; the order list transaction your installation exposes (or an OIS300 export) to list them | Head: ORNO, CUNO, PYNO, ORDT (order date), RLDT (requested delivery date), CUOR (customer's order number), CUCD, ORSL (lowest status), ORST (highest status), ORTP (order type), FACI. Lines: PONR, ITNO, ORQT or ORQA, SAPR, LNAM (line amount) where returned, ORST | order date, or the head's change date where returned |
| Purchase orders | PPS200 Purchase Order. Open | PPS200MI LstHead to list, PPS200MI GetHead for the head, PPS200MI LstLine for lines | Head: PUNO, SUNO, PUDT (order date), PUSL (lowest status), PUST (highest status), CUCD, DWDT (requested delivery date), FACI. Lines: PNLI, ITNO, ORQA, PUPR, PUSL, PUST, DWDT | order date, or the head's change date where returned |
| Customer invoices (open) | the customer ledger display (for example ARS200) | the customer-ledger (FSLEDG) list transaction your installation exposes, or an open-items report export | DIVI, CUNO, PYNO (payer), CINO (invoice number), INYR (invoice year), IVDT (invoice date), DUDT (due date), CUCD, CUAM (amount in invoice currency), TRCD (transaction code) | invoice or entry date |
| Supplier invoices (open) | the supplier ledger display in use | the supplier-ledger (FPLEDG) list transaction your installation exposes, or an open-items report export | DIVI, SUNO, SPYN (payee), SINO (supplier invoice number), PUNO where present, IVDT, DUDT, CUCD, CUAM, TRCD | invoice or entry date |

Notes:

- **Payment terms.** TEPY is a code, not a number of days. Read the codes in use from CRS075 (or ask the person for the list), and agree with the person a table of code, description and days: `30` might mean 30 days net, but codes are free text and terms such as "30 days end of month" or "2% 10, net 30" are not a plain number. Use the net days only for terms the person confirms; leave others empty (map them to null). Save the table in the source's `field_map` under `value_maps` (`{"TEPY": {"<code>": <days or null>}}`) and use it on every run; a TEPY code not in the table is left empty and listed in the report for the person to add.
- **Item prices.** Sales prices usually live in sales price lists (OIS017): one price per price list, currency, item and valid-from date, sometimes with quantity breaks. For each item take, per agreed price list and currency, the price valid today (the latest FVDT on or before today, and not past LVDT) at the lowest quantity break; divide by the price quantity where the installation prices per 100 or 1,000, and give it per the item's basic unit of measure (convert from SPUN only where the person confirms the conversion). Some installations also keep a basic sales price on the item or per warehouse (MMS001 or MMS002); use it for `unit_price` only if that is what the person calls the list price. Customer-specific prices and campaign prices stay out unless asked. Check three items against the OIS017 screen before importing.
- **Customer order amount.** Like the PO head, the order head may not carry a net total. Sum the lines: the line amount (LNAM) where returned, otherwise ordered quantity × sales price (ORQA × SAPR) divided by the price quantity, less line discounts. Check one order against the total on the OIS100 or OIS300 screen. Leave out cancelled lines.
- **PO amount.** The PO head may not carry a total. Sum the lines: the line amount where the transaction returns one, otherwise ordered quantity × price (ORQA × PUPR), divided by the price quantity where the installation prices per 100 or per 1,000. Check one PO against the total on the PPS200 screen.
- **Ledgers.** A ledger holds several transactions per invoice (the invoice, payments, credit notes, write-offs). Open amount per invoice is the sum of its transactions in invoice currency. Confirm against the ledger display for a few invoices before importing.
- **Custom lists.** Some installations have personalised list transactions (CMS100MI lists set up by the administrator, or EXPORTMI selects where enabled) that filter on LMDT or return ledger open items directly. Use them if the connector offers them and the person confirms what they return; do not ask the administrator to create or open anything on your behalf.
- **Without a connector:** export the same lists from H5 or Smart Office (right-click the list, Export to Excel), or download the open-items and aging reports from output management. Column headings there are the screen labels, not the six-character codes; `import_analyse` proposes the mapping from the real headings.

Leave out: customer and supplier contact persons' private details, employee records, bank account numbers (keep only the last four digits if a task needs them), credit limits, internal cost prices and customer-specific prices unless the person asks, and customer order delivery addresses.

## Status proposals (confirm with the person)

Codes and meanings vary by installation. Read the code from the detail panel and agree each mapping; do not import a status nobody has confirmed.

Customers, suppliers and items (STAT): commonly 10 preliminary, 20 definite (active), 50 or 80 phasing out or to be deleted, 90 blocked. Bring in 20 by default; `product.active` is true only for the code the person confirms as active.

Purchase orders, by lowest (PUSL) and highest (PUST) line status:

| M3 (typical, to confirm) | Crail `status` |
|---|---|
| highest below 20 (preliminary or registered, not yet approved) | `draft` |
| 20 to 34 (approved or released, not yet printed or sent) | `approved` |
| 35 to 74 (sent, confirmed, in transit) | `sent` |
| lowest below 75 and highest 75 or more | `part_received` |
| lowest 75 or more and below 85 | `received` |
| lowest 85 or more (invoice matched, closed) | `closed` |
| lines deleted or the order cancelled | `cancelled` |

Customer orders, by lowest (ORSL) and highest (ORST) status of the order lines:

| M3 (typical, to confirm) | Crail `sales_order` `status` |
|---|---|
| highest below 20 (preliminary, or a quotation entered as an order) | `draft` |
| 20 to 33 (registered, reserved, allocated) | `confirmed` |
| highest 44 or more and lowest below 66 (picking under way, part delivered) | `in_fulfilment` |
| lowest 66 or more and below 77 (delivered, not yet invoiced) | `fulfilled` |
| lowest 77 or more (invoiced) | `invoiced` |
| every line deleted, or the order cancelled | `cancelled` |

Order types (ORTP) decide which status steps an order goes through, and some types skip picking; confirm the mapping per order type that matters.

Invoices, from the ledger:

| M3 | Crail `status` |
|---|---|
| open amount equals invoice amount | `issued` (receivable), `approved` (payable, once registered in the ledger) |
| open amount above zero and below invoice amount | `part_paid` |
| open amount zero | `paid` |
| credited in full or reversed | `void` |

`amount_paid` = invoice amount less open amount, both in invoice currency.

## Reconcile

Per company (CONO), and per division (DIVI) for invoices, per currency:

- Counts: customers and suppliers (status 20), active items, open customer orders, open purchase orders, open invoices each way.
- Open customer orders: sum of `amount` for orders not `invoiced` or `cancelled`, per currency, equal to M3's open order value (the OIS300 list totals or the customer order listing report).
- Open receivables: sum of open amounts equal to the customer ledger balance or aging report for the same division and date.
- Open payables: equal to the supplier ledger balance or aging report.
- Open purchase orders: sum of `amount` for orders not `closed` or `cancelled`, equal to M3's open PO value (the PPS200 list totals or the PO listing report).
