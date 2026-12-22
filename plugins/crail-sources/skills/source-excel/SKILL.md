---
name: source-excel
description: Bring an Excel workbook or CSV file into Crail as shared records, and keep it in step as new versions arrive. Use when the user shares an .xlsx or .csv file of records to import.
---

# Excel or CSV → Crail

This works like **source-google-sheets** (how to recognise what the rows are, clean them and key them) and **connect-a-system**; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-excel"`). The file stays as it is; never edit it here.

Crail never needs access to where the file is kept. If your assistant has a connector to where the file is kept (for example OneDrive, SharePoint or Google Drive), read it through that with the person's own permissions; otherwise ask the person to attach it.

## 1. Before you start

- `organisation_describe`, then `schema_discover`.
- `source_status`: if this workbook was brought in before, reuse its `source_id` and compare with the last import.
- Ask what the file is and who keeps it. A file exported from another system (Xero, Salesforce) should use that system's Skill, so later syncs match.

## 2. Read

- Each worksheet is a separate list. Ask which sheets matter; skip pivot tables, charts, lookup sheets and hidden sheets unless asked.
- Find the header row (it may not be row 1). Ignore totals, subtotals, blank and note rows, and merged title cells.
- Use the values, not the formulas. Dates stored as serial numbers become `YYYY-MM-DD`. Check whether day and month might be swapped (UK and US formats); ask if ambiguous.
- CSV: check the delimiter (comma, semicolon, tab) and encoding; a leading byte-order mark is not part of the first header.
- Decide the Crail type per sheet with the header table in **source-google-sheets** and [field-map.json](field-map.json). Mixed rows become linked records (for example a `company` `party_to` an `agreement`).

## 3. Register

`source_register` with `system: "excel"` (or `"csv"`), `instance`: the file name and its location (for example `Finance/Contracts tracker.xlsx`), `object_types` for the sheets you bring in, and the `field_map` agreed with the person. If the file is replaced on a regular cycle, set `sync_expected_hours` to match (for example 168 for weekly).

## 4. Send

- `external_id`: the sheet's own ID column if it has one, otherwise the row's key column (company name, invoice number, contract reference), prefixed with the sheet name. Never the row number: rows move.
- `source_ingest` one type at a time, companies first, up to 1,000 rows per call. Pass `query` as `<sheet name>!<range>` and `cursor` as the file's last-modified time.
- Over about 5,000 rows, or when the file is too large to send in calls: save each sheet as CSV, `source_upload_url` with `purpose: "records"`, the `source_id`, `type` and `id_column`, upload it, then check `upload_status`.
- Keep the original as evidence: `document_store` the file with `kind: "export"` (or through `source_upload_url` with `purpose: "document"` if over 10 MB).
- Go through `object_match_review` with the person if `to_review` is above zero.

## 5. Keep it in step

A file does not change on its own in Crail. When a new version arrives, run this Skill again on it: unchanged rows are skipped, changed rows update, new rows are created. Rows that have disappeared are listed for the person; archive only with their agreement.

If the file lives somewhere your assistant can read on a schedule, and your assistant can run scheduled or recurring tasks, offer one that re-reads it after each expected update. Otherwise Crail flags the source as stale when `sync_expected_hours` passes, as a reminder to send the new version.

## 6. Check

`reconcile_run` per type with every row you read, and `totals` for money columns (for example `total_amount` for an invoice log, `value` for a contract tracker). Compare row counts and totals with the totals row in the sheet, if it has one, and say which matched.
