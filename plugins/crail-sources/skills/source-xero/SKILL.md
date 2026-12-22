---
name: source-xero
description: Bring Xero customers, suppliers, invoices, bills, payments and bank balances into Crail alongside Xero. Use when the user says the accounts are in Xero or asks to sync Xero.
---

# Xero → Crail

Follow **connect-a-system** with these specifics; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-xero"`). Xero stays the ledger and the source of truth; never write to Xero here.

Crail never asks the person to sign in to Xero and never holds Xero credentials. If your assistant has a Xero connector, the person signs in there, with their own Xero permissions, and you read through it. If it has none, ask for exports from Xero (contacts, invoices, bills, payments, bank summary) as CSV or Excel. Never ask for passwords or API keys.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. Invoices and bills use the starter `invoice` type. Payments need `payment` (pack `order-to-cash`) and bank balances need `bank_account` (pack `cash-forecast`). If either is missing, preview `pack_install` with `dry_run: true` and install once the person agrees; only owners, admins and schema editors can.
- `source_status`: if Xero is already connected, reuse its `source_id` and cursor.
- Ask which Xero organisation (tenant) to read, and the currency it reports in.

## 2. Read

What to request, the filters and the incremental field are in [queries.md](queries.md). Mapping is in [field-map.json](field-map.json). Read a sample first and show the mapping (step 3 of **connect-a-system**).

## 3. Register

`source_register` with `system: "xero"`, `instance`: the Xero organisation's name or short code, `object_types: ["company", "invoice", "payment", "bank_account"]` (leave out types not installed), `sync_expected_hours: 24`, and the `field_map` from field-map.json. Add `monthly_cost` and `currency` if the person knows the subscription cost.

## 4. Send

Up to 1,000 records per `source_ingest` call, in this order so links resolve:

1. **Contacts** as `company`, `external_id` = `ContactID`. `roles`: `customer` if `IsCustomer`, `supplier` if `IsSupplier` (both if both; `["customer"]` if neither is set but they have sales invoices). Include `TaxNumber` and `CompanyNumber` so they match records from other systems.
2. **Invoices and bills** as `invoice`, `external_id` = `InvoiceID`. `direction`: `receivable` for `ACCREC`, `payable` for `ACCPAY`. Status mapping is in queries.md. Link `{"rel_type": "billed_to", "external_id": "<ContactID>"}`.
3. **Payments** as `payment`, `external_id` = `PaymentID`, `direction` `received` or `paid` from the payment type. Link `{"rel_type": "pays", "external_id": "<InvoiceID>"}`.
4. **Bank accounts** as `bank_account`, `external_id` = the account's `AccountID`, with `balance` and `balance_as_of` from the bank summary for today. Bank lines themselves go through **source-bank-feed**.

Pass `cursor` (the largest `UpdatedDateUTC` you read) and `query` (what you asked for). For an export too large to send in calls, `source_upload_url` with `purpose: "records"`, the `source_id`, the `type` and `id_column`, upload the file, then check `upload_status`.

Records are matched to ones already in Crail (tax number, company number, domain, invoice number). If the result shows `to_review` above zero, go through `object_match_review` with the person; `object_match` shows why one record looks like another.

## 5. Keep it in step

- Next time, read only what changed after the cursor `source_status` shows.
- If your assistant can run scheduled or recurring tasks, offer to set one up that runs this Skill each morning. Otherwise the person asks you to "bring Xero up to date". Either way, Crail flags Xero as stale when a sync is more than `sync_expected_hours` late.
- Changes made through Crail to fields Xero owns come back as external actions: make each one in Xero through your connector only with the person's agreement, then `external_action_confirm`.

## 6. Check

`reconcile_run` for each type with a complete fresh snapshot, and these `totals`:

- `invoice`: `total_amount` and `amount_paid`, once for receivables and once for payables (compare with Xero's Aged Receivables and Aged Payables totals);
- `payment`: `amount`;
- `bank_account`: `balance` (compare with Xero's bank summary).

Report differences with record ids, and offer **attention-today** to show what the new records reveal (late invoices, bills due).
