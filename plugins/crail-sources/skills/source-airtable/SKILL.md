---
name: source-airtable
description: Bring Airtable tables (customers, contracts, projects, suppliers) into Crail as linked shared records. Use when the user says a list or tracker lives in Airtable or asks to sync a base.
---

# Airtable → Crail

Follow **connect-a-system** with these specifics; it also covers systems without a dedicated Skill. Recognising what rows are works as in **source-google-sheets**. Follow **crail-foundation** (`skill: "crail-sources/source-airtable"`). Airtable stays the source of truth; never write to it here.

Crail never asks the person to sign in to Airtable and never holds its credentials. If your assistant has an Airtable connector, the person signs in there with their own permissions. If it has none, ask for a CSV download of each table (or view) that matters. Never ask for passwords or personal access tokens.

## 1. Before you start

- `organisation_describe`, then `schema_discover`.
- `source_status`: reuse an existing connection for this base and its cursor.
- Ask which base and which tables matter. Prefer a view the person maintains (for example "Active customers") over the whole table.

## 2. Read

- Read the base's table list and field types first. Each table is one Crail type, decided as in **source-google-sheets** ([field-map.json](field-map.json) lists the hints).
- Field types: single select → map to the Crail type's allowed values and show the mapping; currency and number → numbers, with the currency from the field's format (ask if unclear); date → `YYYY-MM-DD`; checkbox → true or false.
- Linked record fields are Airtable's relationships. Keep them: they become `links` (for example a Contracts table linked to Customers becomes `party_to`).
- Lookups, rollups and formulas repeat other data: leave them out unless they are the only place a value lives.
- Attachments: leave them out unless the person asks. Then store each contract with `document_store` against its agreement record, as in **source-drive**.
- Incremental field: the record's last modified time (a "Last modified time" field if the table has one; otherwise read the whole view each time).

## 3. Register

`source_register` with `system: "airtable"`, `instance`: the base name (and id), `object_types` for the tables you bring in, `sync_expected_hours: 24`, and the `field_map` agreed with the person (Airtable field name → Crail attribute, `null` for fields to leave out).

## 4. Send

- `external_id`: the Airtable record id (`rec...`), stable across renames.
- `source_ingest` one table at a time, the tables others link to first (customers before contracts), up to 1,000 records per call, with `links` by the linked records' ids.
- Pass `cursor` (the largest last-modified time) and `query` (table and view).
- Large tables: `source_upload_url` with `purpose: "records"`, the `source_id`, `type` and `id_column`, then `upload_status`.
- Go through `object_match_review` with the person if `to_review` is above zero.

## 5. Keep it in step

- Next time read only records modified after the cursor `source_status` shows, or the whole view if there is no last-modified field (unchanged records are skipped).
- If your assistant can run scheduled or recurring tasks, offer one that runs this Skill daily. Otherwise the person re-runs it; Crail flags the base as stale when a sync is late.
- Changes made through Crail to fields Airtable owns become external actions: make each in Airtable only with the person's agreement, then `external_action_confirm`.

## 6. Check

`reconcile_run` per type with every record in the view, and `totals` for money fields. Compare counts and totals with the view's summary bar.
