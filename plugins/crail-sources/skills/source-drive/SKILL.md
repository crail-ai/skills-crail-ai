---
name: source-drive
description: Bring contracts from a Google Drive folder into Crail - store each document, record the agreement and its parties, then extract obligations. Use when the user says contracts are kept in Drive.
---

# Google Drive contract folder → Crail

Follow **connect-a-system** with these specifics; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-drive"`). The files stay in Drive; never move, rename or edit them here.

Crail never asks the person to sign in to Google and never holds their credentials. If your assistant has a Google Drive connector, the person signs in there and you see only the files they can open. If it has none, ask the person to download the folder (as a zip or the individual PDFs) and attach the files. Never ask for passwords.

## 1. Before you start

- `organisation_describe`, then `schema_describe` for `agreement`.
- `source_status`: reuse an existing connection for this folder and its cursor.
- Ask which folder holds the contracts (and whether to include subfolders), and whether any of it is legally privileged advice or HR material. Privileged documents are stored with `privileged: true`; personnel files are left out unless the person with the `people` role asks.

## 2. Read

- List the files in the folder: file id, name, MIME type, modified time, size, owner. Include PDFs, Word files and Google Docs (exported as PDF or text). Skip drafts marked as such, duplicates of the same file and unrelated documents; show what you are skipping.
- For each contract, read enough to record the agreement: the parties, title, kind (customer contract, supplier contract, order, statement of work, NDA, lease), status (signed or draft: look for signatures and dates), value and currency, start and end dates, renewal (none, auto, manual), notice period and payment terms. Where a value is not stated, leave it empty; do not guess.
- Mapping: [field-map.json](field-map.json). Incremental field: the file's `modifiedTime`.

## 3. Register

`source_register` with `system: "google-drive"`, `instance`: the folder path (and folder id), `object_types: ["agreement", "company"]`, `sync_expected_hours: 168` (weekly), and the `field_map`.

## 4. Confirm once

Show a table: file name, counterparty, kind, status, end date, renewal, notice period. Mark which values you read from the document and which are missing. Ask once before recording anything. Status `signed` is only recorded for a document that is plainly executed; otherwise use `draft` or `negotiating`.

## 5. Record

For each confirmed contract:

1. **Counterparty:** `object_search` type `company` by domain, then name. Create or match it through `source_ingest` `type: "company"` with `external_id` `party:<normalised name>`.
2. **Agreement:** `source_ingest` `type: "agreement"`, `external_id` the Drive file id, `attrs` as read, `links: [{"rel_type": "party_to", "external_id": "party:<normalised name>", "reverse": true}]`, provenance `kind: "model_judgement"` with `inputs` `drive:<file id>` (the terms were read from the document, not copied from a system). Pass `cursor` (the largest `modifiedTime`) and `query` (the folder).
3. **Document:** `document_store` the file with `kind: "contract"`, `object_id` the agreement (from the ingest result, or `object_search`), `name` the file name, `idempotency_key` `drive:<file id>:<modifiedTime>`, and `privileged` where it applies. Files over 10 MB: `source_upload_url` with `purpose: "document"`, `kind: "contract"` and the `object_id`, then `upload_status`.

## 6. Hand over to legal

When the agreements are recorded, offer the next steps from the crail-legal plugin:

- **extract-obligations** for each signed agreement, so what each side must do becomes commitments with owners and dates;
- **renewals-and-notices** for agreements with an end date or auto-renewal.

Do not create obligations or notice commitments from this Skill.

## 7. Keep it in step

- Next time list only files modified after the cursor `source_status` shows. A new version of a known file updates its agreement (after the person confirms the changed terms) and stores the new version; the old one stays in the history.
- If your assistant can run scheduled or recurring tasks, offer one that checks the folder weekly. Otherwise the person re-runs it; Crail flags the folder as stale when a check is late.

## 8. Check

`reconcile_run` for `agreement` with every contract file in the folder (file id and attributes), and `totals: ["value"]`. List any file without an agreement record, and any agreement whose document is missing from the folder.
