---
name: source-infor-m3
description: Bring Infor M3 customers, suppliers, customer and purchase orders, open invoices, items and prices into Crail via API programs, exports or screens. Use when the business runs on M3 or Movex.
---

# Infor M3 → Crail

Follow **connect-a-system** with these specifics; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-infor-m3"`). M3 stays the ledger and the source of truth for everything it holds; never write to it here except to carry out an approved external action (step 8).

Infor M3 (formerly Movex) is ERP for manufacturing and distribution. Its functions are programs with short codes (CRS610 customers, CRS620 suppliers, OIS100 customer orders, PPS200 purchase orders, MMS001 items), used in the H5 web client, the older Smart Office client or, on old installations, green-screen. Most programs have an API program with the same stem and an `MI` suffix (CRS610MI, PPS200MI), whose transactions (LstByNumber, GetBasicData) return fields under M3's six-character codes: CUNO customer number, CUNM customer name, SUNO supplier, ORNO customer order, PUNO purchase order, ITNO item, VRNO VAT registration number, CUCD currency, LMDT change date.

For Crail what matters is customers, suppliers, customer orders, open customer and supplier invoices, purchase orders and the item master with its sales prices. They become companies with roles and payment terms, sales orders, invoices both ways, purchase orders and products with prices.

**Crail never asks the person to sign in to M3 and never holds M3 credentials.** The person's assistant owns the integration. Never ask for passwords, ION API client files (`.ionapi`), client secrets, service-account logins or tokens, and never put one in a Crail record. If a connector needs setting up, that is between the person, their assistant and their M3 administrator.

## 1. Choose the route

Use the first that works, and say which you chose and why:

1. **M3 API programs through the Infor ION API Gateway**, if your assistant has a connector or MCP server that can call M3 MI transactions with the person's own M3 user. The transactions to use are in [queries.md](queries.md). Register with `access_method: "connector"`.
2. **Exports.** Without such a connector, H5 and Smart Office list panels can usually export to Excel (right-click on the list, or the tools menu, subject to security), and standard reports (customer and supplier ledger listings, open-item and aging reports, PO listings) go to M3's output management as files. The person downloads them; store each with `document_store` (or `source_upload_url` for a large one) and run `import_analyse`. Register with `access_method: "export"`.
3. **Computer use**, when there is neither: follow **work-a-legacy-system** with the screen guidance in step 9. Register with `access_method: "computer_use"`.

A connector sees only what the person's M3 roles allow, in the company and division their user works in. If that is not everything, say the import will be partial, or ask someone who can see it all to run it.

## 2. Before you start

- `organisation_describe`, then `schema_discover`. Customers and suppliers use the starter `company` type, invoices the starter `invoice` type and items the starter `product` type. Customer orders need `sales_order` (pack `order-to-cash`) and purchase orders need `purchase_order` (pack `procure-to-pay`); if one is missing, preview `pack_install` with that `pack_id` and `dry_run: true`, and install once the person agrees (owners, admins and schema editors only). Without it, leave those orders out.
- `source_status`: reuse an existing M3 connection for the same company and its cursor.
- Ask which **companies (CONO)** and **divisions (DIVI)** to include. Master data (customers, suppliers, items) belongs to a company; ledgers and invoices belong to a division within it. Register one source per company (step 4) and keep the division in each invoice's id.
- Customer orders (OIS100, OIS300) are in scope by default as `sales_order`: open orders, plus those invoiced in the last 12 months if the person wants order-to-invoice history. Leave them out only if the person says orders do not matter outside M3.

## 3. Read a sample and agree the mapping

Read about 20 of each object first: through the connector with `maxrecs` set low, or from the first rows of each export, or the first page of each list panel. Compare the fields with [field-map.json](field-map.json) and show the mapping. Field codes and which transactions are available depend on the M3 version (CloudSuite or on-premises 13.x) and on what the organisation has enabled; use what the connector actually returns.

Agree with the person before importing:

- **Numeric statuses.** M3 statuses are two-digit codes whose meaning differs by program (customer and supplier STAT, item STAT, the lowest and highest status on a customer order or a purchase order). The proposals in [queries.md](queries.md) are a starting point only: confirm each code with the person, on their screen if need be. Do not guess.
- **Which customer type or customer group means a real customer** rather than a one-time, internal or intercompany customer. Intercompany customers and suppliers stay out of the company list unless the person wants them.
- **Item scope**: which item types (ITTY) to bring in; usually sales and purchased items, not every component, tool and spare part.
- **Payment terms (TEPY).** TEPY is a code, not a number of days. Read the codes in use from the payment terms program (usually CRS075, Payment Terms. Open), or have the person export the list, and agree a table with the person: code, description, days. Terms that are not a plain number of days (end of month plus days, discount terms, instalments) get the days the person agrees, or none; never guess. Save the table in the source's `field_map` (step 4) so later runs use it without asking again, and map `payment_terms_days` only for codes in the table.
- **Prices.** Which sales price lists matter (in M3 usually the sales price lists in OIS017, by price list and currency), which one is the default for `unit_price`, and whether customer-specific prices stay out (they usually should). Price lists, price quantities and validity dates differ by installation: read a few items' prices on screen with the person before importing.

## 4. Register

`source_register` with `system: "infor-m3"`, `instance` `<tenant or host>/<CONO>` (for example `ACME_PRD/100`), the `access_method` from step 1, `object_types: ["company", "invoice", "sales_order", "purchase_order", "product"]` (leave out types not installed or not wanted), `sync_expected_hours` 24 for a connector or 168 (weekly) for exports and computer use, and the `field_map` from field-map.json with the payment terms table agreed in step 3 under `value_maps`, for example `"value_maps": {"TEPY": {"30": 30, "N14": 14, "EOM30": null}}` (null: no plain number of days). Keys that are not record types are kept with the source and not applied as renames; `source_status` shows the stored map on the next run. Multi-company installations get one source per CONO, so counts and totals reconcile per legal entity. Add `monthly_cost` and `currency` if the person knows what M3 costs.

## 5. Send

In this order, up to 1,000 records per `source_ingest` call:

1. **Customers** as `company`, `external_id` `<CONO>:customer:<CUNO>`, `roles: ["customer"]`, `payment_terms_days` from TEPY through the agreed table (empty for codes not in it).
2. **Suppliers** as `company`, `external_id` `<CONO>:supplier:<SUNO>`, `roles: ["supplier"]`, `payment_terms_days` the same way. A business that is both customer and supplier arrives twice and is matched on `tax_id` (VRNO) into one company with both roles; if the two TEPY codes give different days, keep the customer's and tell the person.
3. **Items** as `product`, `external_id` `<CONO>:item:<ITNO>`. Where the person wants prices: `prices` one entry per agreed price list and currency, with the price valid today (`price_list` the price list code and name, `currency`, `unit_price` per basic unit of measure, dividing by the price quantity where prices are per 100 or 1,000); `unit_price` and `currency` from the agreed default price list. See [queries.md](queries.md).
4. **Customer orders** as `sales_order`, `external_id` `<CONO>:co:<ORNO>`, `number` ORNO, `customer_po` CUOR, `order_date` ORDT, `requested_delivery` RLDT, `currency` CUCD, `amount` the order's net value (see [queries.md](queries.md)), `status` from the lowest and highest line status as agreed; linked `{"rel_type": "order_for", "external_id": "<CONO>:customer:<CUNO>"}`.
5. **Purchase orders** as `purchase_order`, `external_id` `<CONO>:po:<PUNO>`, linked `{"rel_type": "ordered_from", "external_id": "<CONO>:supplier:<SUNO>"}`.
6. **Customer invoices** as `invoice` (`direction: "receivable"`), `external_id` `<CONO>:<DIVI>:ar:<invoice year>:<invoice number>`, linked `billed_to` the customer (the payer, if the payer differs and the person prefers it) and, where the invoice carries the customer order number, `bills_order` the sales order.
7. **Supplier invoices** as `invoice` (`direction: "payable"`), `external_id` `<CONO>:<DIVI>:ap:<SUNO>:<supplier invoice number>`, linked `billed_to` the supplier and, where the invoice carries a PO number, `invoiced_against` the purchase order.

Use amounts in the invoice's own currency, not the local-currency equivalents. Pass `cursor` and `query` (the transaction and its inputs, the export's name, or the program and selection) with each call, and `method` matching the route. For computer use, also pass the batch `evidence` as **work-a-legacy-system** describes. If `to_review` is above zero, go through `object_match_review` with the person; `object_match` explains a likely duplicate.

## 6. Matching

- company: `tax_id` (VRNO), then name, which is queued for review. CONO and the customer or supplier number stay in `external_id`, so the same number in two companies never collides.
- invoice: invoice number with year and division (receivable); supplier invoice number with supplier (payable).
- sales_order: order number with company. purchase_order: PO number with company. product: item number with company.

## 7. Keep it in step

- **Cursor.** Master records carry a change date (LMDT, YYYYMMDD); ledger entries an entry or invoice date; customer and purchase orders an order date and a change date on the head. Most MI list transactions do not filter by date, so either read the list in full and let Crail skip unchanged records, or, if the installation has a custom list transaction filtered on LMDT (see [queries.md](queries.md)), read from the cursor `source_status` shows, overlapping by a day.
- **Deletions.** Deleted or blocked masters drop out of lists or change status; the periodic full `reconcile_run` catches them. Archive matching Crail records only with the person's agreement.
- If your assistant can run scheduled or recurring tasks, offer one that runs this Skill daily (connector) or weekly (exports and computer use). Otherwise the person re-runs it; Crail flags M3 as stale when a sync is late.

## 8. Field authority and writing back

Register in `mirror` mode unless the person wants colleagues to change M3-owned fields from Crail. In `coexist` mode, set `source_field_authority` (or `field_authority` at registration):

- **M3 owns** posted documents and balances (every invoice field), master data (company name, `tax_id`, `country`, `payment_terms_days`), item data and prices, customer order and purchase order status, amount and dates.
- **Crail owns** approvals before entry, commitments, notes and links to agreements.

When a colleague changes an M3-owned field through Crail, the result lists pending external actions. For each one in `external_action_pending`:

1. If it shows `requires_decision`, or it touches money or bank details at all (supplier bank accounts, supplier invoice entry or approval, payment proposals, payments, journals, credit limits), do nothing until a person has decided: if no decision exists, `decision_request` it and wait, then check with `decision_get`.
2. Get the person's go-ahead for this record and say exactly what will change.
3. **Connector route:** make the change only if the connector can call the matching change transaction (for example CRS610MI ChgBasicData for a customer's basic data) with the person's own M3 user; never use transactions that post, approve, release or delete. Read the record back with the matching Get transaction, then `external_action_confirm` with outcome `done`, `method: "connector"` and the values read back as the `response`.
4. **Computer-use route:** follow **work-a-legacy-system** step 6 exactly: open the record with option 2 (Change) only for this change, enter exactly the payload, save once, re-open with option 5 (Display), compare field by field, store a screenshot, and `external_action_confirm` with `method: "computer_use"` and `verification`. Anything that differs goes to `needs_review`; do not retry or correct it yourself.
5. If M3 refuses the change, `external_action_confirm` with outcome `failed` and M3's message.

Export-only connections cannot write: tell the person the change must be made in M3 by someone with access, then confirm it once they have.

## 9. Working it by computer use

Follow **work-a-legacy-system** and its [safety rules](../work-a-legacy-system/safety.md). Names vary by version and configuration; confirm them with the person.

- **Programs** open by typing the code (for example CRS610) in the menu search or start field. Panel B is usually the list, panel E the detail.
- **Lists:** set the sorting order and the position fields to start where you need, then page down. Use option 5 (Display) to open a line; avoid option 2 (Change) and option 4 (Delete) except for an approved change.
- **Screens to read:** CRS610 Customer. Open; CRS620 Supplier. Open; CRS075 for payment terms; MMS001 Item. Open; OIS017 for sales price lists; OIS300 (Customer Order. Open Toolbox) to list customer orders and OIS100 to display one; PPS200 Purchase Order. Open; the customer ledger display (for example ARS200) and the supplier ledger display in use. Prefer the list panel's export to Excel, or an output-management report, over reading line by line.
- **Totals to reconcile against:** the customer and supplier ledger balance displays or aging reports, and PO totals in the purchase order displays. Capture each as evidence.
- **Quirks:** dates appear in the user's format (often YYMMDD or YYYY-MM-DD, against YYYYMMDD from MI transactions); statuses are numeric codes, each meaning something different per program, so read the status from the detail panel; amounts may use the user's decimal separator. A prompt to change company or division that was not agreed is a reason to stop and hand back.

## 10. Check

`reconcile_run` per type, per source (company), with a complete snapshot read the same way and `method` matching the route:

- counts per CONO, and per DIVI for invoices: customers, suppliers, active items, open customer orders, open purchase orders, open invoices each way;
- `sales_order` with `totals: ["amount"]`: open order value per currency against M3's customer order listing or the OIS300 totals;
- `invoice` with `totals: ["total_amount", "amount_paid"]`: open receivables and payables per currency and division against M3's customer and supplier ledger balances or aging reports on the same date;
- `purchase_order` with `totals: ["amount"]`: open PO value per currency against M3's purchase order totals.

Weekly for exports and computer use, with the M3 totals screen or report stored as evidence. Report differences with record ids, and make each one a task for the connection's owner.

## Report

Summarise: the route and why, companies and divisions read, records per type (created, linked, updated, unchanged, failed), the status mappings agreed, the cursor for next time, the reconciliation result per company and division, any external actions made and how each was confirmed, the payment terms table and price lists agreed, and what was left out (intercompany partners, item types, customer-specific prices, TEPY codes with no plain number of days) and why.
