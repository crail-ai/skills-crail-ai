---
name: source-quickbooks
description: Bring QuickBooks customers, vendors, invoices, bills, payments and bank balances into Crail alongside QuickBooks. Use when the user says the books are in QuickBooks or asks to sync it.
---

# QuickBooks → Crail

Follow **connect-a-system** with these specifics; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-quickbooks"`). QuickBooks stays the ledger and the source of truth; never write to it here.

Crail never asks the person to sign in to QuickBooks and never holds its credentials. If your assistant has a QuickBooks connector, the person signs in there with their own QuickBooks permissions, and you read through it. If it has none, ask for exports (customer list, vendor list, invoice list, bill list, payments, balance sheet or bank register) as CSV or Excel. Never ask for passwords or API keys.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. Invoices and bills use the starter `invoice` type. Payments need `payment` (pack `order-to-cash`) and balances need `bank_account` (pack `cash-forecast`). If either is missing, preview `pack_install` with `dry_run: true` and install once the person agrees; only owners, admins and schema editors can.
- `source_status`: if QuickBooks is already connected, reuse its `source_id` and cursor.
- Ask which company file to read (QuickBooks Online or Desktop) and its home currency.

## 2. Read

Objects, fields, filters and the incremental field are in [queries.md](queries.md); the mapping is in [field-map.json](field-map.json). Read a sample first and show the mapping.

## 3. Register

`source_register` with `system: "quickbooks"`, `instance`: the company name or realm id, `object_types: ["company", "invoice", "payment", "bank_account"]` (leave out types not installed), `sync_expected_hours: 24`, and the `field_map` from field-map.json.

## 4. Send

In this order, up to 1,000 records per `source_ingest` call:

1. **Customers** then **vendors** as `company`. Use `external_id` `customer:<Id>` and `vendor:<Id>`, because QuickBooks numbers them separately. `roles` `["customer"]` or `["supplier"]`. A customer and a vendor that are the same business are matched by tax id or domain, or queued for review.
2. **Invoices** (`direction: "receivable"`, `external_id` `invoice:<Id>`) and **bills** (`direction: "payable"`, `external_id` `bill:<Id>`) as `invoice`, linked `billed_to` the customer or vendor. Status from `Balance` (see queries.md).
3. **Payments** (customer payments, `direction: "received"`) and **bill payments** (`direction: "paid"`) as `payment`, linked `pays` each invoice or bill in their lines.
4. **Bank accounts** (`AccountType` Bank) as `bank_account` with `balance` = `CurrentBalance` and `balance_as_of` today.

Pass `cursor` (the largest `MetaData.LastUpdatedTime` you read) and `query`. For a large export, `source_upload_url` with `purpose: "records"`, the `source_id`, the `type` and `id_column`, then check `upload_status`.

If the result shows `to_review` above zero, go through `object_match_review` with the person; `object_match` explains a likely duplicate.

## 5. Keep it in step

- Next time read only what changed after the cursor `source_status` shows (a change-data or "modified since" query, or an export filtered by last modified).
- If your assistant can run scheduled or recurring tasks, offer one that runs this Skill each morning. Otherwise the person re-runs it. Crail flags QuickBooks as stale when a sync is late.
- Changes made through Crail to fields QuickBooks owns come back as external actions: make each in QuickBooks only with the person's agreement, then `external_action_confirm`.

## 6. Check

`reconcile_run` per type with a complete snapshot and `totals`: `invoice` with `total_amount` and `amount_paid` (receivables against the A/R Aging Summary, payables against the A/P Aging Summary), `payment` with `amount`, `bank_account` with `balance` (against the balance sheet on the same date). Report differences with record ids.
