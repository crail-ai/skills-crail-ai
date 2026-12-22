---
name: source-sharepoint
description: Bring contracts from a SharePoint or OneDrive library into Crail - store each file, record the agreement, then extract obligations. Use when contracts are kept in SharePoint or Teams.
---

# SharePoint contract library → Crail

This works like **source-drive**, for Microsoft 365. Follow **connect-a-system** too; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-sharepoint"`). The files stay in SharePoint; never move, rename, check out or edit them here.

Crail never asks the person to sign in to Microsoft 365 and never holds their credentials. If your assistant has a SharePoint or OneDrive connector, the person signs in there and you see only the files they can open. If it has none, ask the person to download the library (or the files) and attach them. Never ask for passwords.

## 1. Before you start

- `organisation_describe`, then `schema_describe` for `agreement`.
- `source_status`: reuse an existing connection for this library and its cursor.
- Ask for the site, document library and folder (a Teams channel's files live in the team's SharePoint site), and whether any of it is legally privileged or HR material. Privileged documents are stored with `privileged: true`; personnel files are left out unless someone with the `people` role asks.

## 2. Read

- List the items: item id, name, file type, last modified time, size, and the library's own columns if it has them (for example Counterparty, Contract type, Expiry date, Status). Library columns are a useful head start, but check them against the document; where they disagree, show both and ask.
- Include PDFs and Word files; skip versions marked draft, duplicates and unrelated files, and show what you skip.
- Read each contract as described in **source-drive** step 2. Mapping: [field-map.json](field-map.json). Incremental field: `lastModifiedDateTime`.

## 3. Register

`source_register` with `system: "sharepoint"`, `instance`: the site and library path, `object_types: ["agreement", "company"]`, `sync_expected_hours: 168`, and the `field_map` (library columns → agreement attributes; `null` for columns to leave out).

## 4. Confirm, record and store

As in **source-drive** steps 4 and 5, with:

- `external_id` the SharePoint item id (stable when a file is renamed or moved within the library);
- provenance `kind: "model_judgement"` for terms read from the document, `kind: "import"` for values taken from library columns the person confirms;
- `document_store` with `kind: "contract"`, `object_id` the agreement and `idempotency_key` `sharepoint:<item id>:<lastModifiedDateTime>`; files over 10 MB through `source_upload_url` with `purpose: "document"`, then `upload_status`.

## 5. Hand over to legal

Offer **extract-obligations** (crail-legal) for each signed agreement, and **renewals-and-notices** for those with an end date or auto-renewal. Do not create obligations here.

## 6. Keep it in step

- Next time list only items modified after the cursor `source_status` shows (a delta query if your connector offers one). A new version updates the agreement after the person confirms the changed terms.
- If your assistant can run scheduled or recurring tasks, offer one that checks the library weekly. Otherwise the person re-runs it; Crail flags the library as stale when a check is late.

## 7. Check

`reconcile_run` for `agreement` with every contract item in the library and `totals: ["value"]`. List files without an agreement record, and agreements whose file has gone.
