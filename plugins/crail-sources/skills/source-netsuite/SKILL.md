---
name: source-netsuite
description: Bring NetSuite customers, vendors, sales orders, invoices, bills, payments and bank balances into Crail alongside NetSuite. Use when finance runs on NetSuite or the user asks to sync it.
---

# NetSuite → Crail

Follow **connect-a-system** with these specifics; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-netsuite"`). NetSuite stays the ledger and the source of truth; never write to it here.

Crail never asks the person to sign in to NetSuite and never holds its credentials. If your assistant has a NetSuite connector, the person signs in there with their own NetSuite role, and you read through it (a saved search or a SuiteQL query, whichever it offers). If it has none, ask the person to export saved searches as CSV. Never ask for passwords, tokens or API keys.

NetSuite accounts are heavily customised. Field ids, statuses and custom fields differ between accounts, so read a sample and confirm the mapping before importing anything.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. Invoices and bills use the starter `invoice` type. Sales orders need `sales_order` and payments `payment` (both pack `order-to-cash`), and balances need `bank_account` (pack `cash-forecast`). If either is missing, preview `pack_install` with `dry_run: true` and install once the person agrees; only owners, admins and schema editors can.
- `source_status`: reuse an existing NetSuite connection and its cursor.
- Ask which subsidiaries to include. With several subsidiaries, register one source per subsidiary (`instance` `<account id>/<subsidiary>`) so totals reconcile per legal entity.

## 2. Read

Record types, fields, filters and the incremental field are in [queries.md](queries.md); the mapping is in [field-map.json](field-map.json).

## 3. Register

`source_register` with `system: "netsuite"`, `instance` as above, `object_types: ["company", "sales_order", "invoice", "payment", "bank_account"]` (leave out types not installed), `sync_expected_hours: 24`, and the `field_map` agreed with the person.

## 4. Send

In this order, up to 1,000 records per `source_ingest` call:

1. **Customers** and **vendors** as `company`, `external_id` `customer:<internal id>` or `vendor:<internal id>`, `roles` `["customer"]` or `["supplier"]`. Leave out individuals (`isperson` true) unless the person asks; they would be people, not companies.
2. **Sales orders** (if the business takes orders in NetSuite) as `sales_order`, `external_id` `salesorder:<internal id>`, `number` `tranid`, `customer_po` `otherrefnum`, `order_date` `trandate`, `requested_delivery` `shipdate` where set, `currency`, `amount` the order's total before tax in the order's currency (see queries.md), `status` from the order status as agreed; linked `{"rel_type": "order_for", "external_id": "customer:<entity>"}`. Open orders plus those closed or billed in the last 12 months by default.
3. **Invoices** (`receivable`) and **vendor bills** (`payable`) as `invoice`, `external_id` the transaction's internal id, linked `billed_to` the entity and, for an invoice created from a sales order (`createdfrom`), `bills_order` the order (`salesorder:<id>`). Use foreign-currency amounts, not base-currency amounts.
4. **Customer payments** (`received`) and **vendor payments** (`paid`) as `payment`, linked `pays` each applied transaction.
5. **Bank accounts** as `bank_account` with today's balance.

Pass `cursor` (the largest `lastmodifieddate` you read) and `query` (the saved search or query used). For a large export, `source_upload_url` with `purpose: "records"`, the `source_id`, `type` and `id_column`, then check `upload_status`. Go through `object_match_review` with the person if `to_review` is above zero.

## 5. Keep it in step

- Next time read only records modified after the cursor `source_status` shows.
- If your assistant can run scheduled or recurring tasks, offer one that runs this Skill each morning. Otherwise the person re-runs it; Crail flags NetSuite as stale when a sync is late.
- Changes made through Crail to fields NetSuite owns become external actions: make each in NetSuite only with the person's agreement, then `external_action_confirm`.

## 6. Check

`reconcile_run` per type and subsidiary with a complete snapshot and `totals`: `sales_order` (`amount`, open orders per currency against NetSuite's open sales orders), `invoice` (`total_amount`, `amount_paid`) against the A/R and A/P aging reports, `payment` (`amount`), `bank_account` (`balance`) against the balance sheet on the same date. Report differences with record ids.
