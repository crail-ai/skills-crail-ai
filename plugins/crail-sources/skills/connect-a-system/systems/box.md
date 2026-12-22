# Box

Category: Files, documents and data · Comes in as: agreement, note · Field map: [box.json](box.json) · [All systems](INDEX.md)

## What matters here

Box is often where legal and finance keep signed contracts, and where boards and teams keep minutes. Crail brings in the documents that are records (signed agreements, minutes and meeting notes) and links each to the company, project or agreement it concerns; it does not copy the whole account. Google Drive and SharePoint have their own Skills (**source-drive**, **source-sharepoint**); this profile follows the same approach.

## Read

If your assistant has a Box connector, read with the person's own sign-in; Box applies their folder permissions. Agree the folders first and read only those.

| Box item | Crail type | Key fields |
|---|---|---|
| Signed contract file in an agreed folder | agreement | id, name, path_collection, modified_at, sha1, metadata (if the organisation uses a contract metadata template) |
| Minutes or meeting notes document | note | id, name, modified_at |

For each agreement, store the file with `document_store` (or keep a link if the file should stay only in Box), then create the agreement with title, counterparty and status `signed`. Dates, values and obligations are read from the document by the **extract-obligations** Skill and checked with the person. If the organisation already fills a Box metadata template for contracts (counterparty, end date, value), use those values first and extract only what is missing.

## Changes since last time

Cursor: `modified_at` of the newest file read. Read the agreed folders for files modified after the cursor; an unchanged `sha1` means the content is unchanged. Box also keeps an events stream for the enterprise, which some connectors expose; do not rely on it.

## Without a connector

The person downloads the folder from the Box web app (select the folder, then Download, which produces a zip; names vary by plan and version) and attaches the files, or uploads them with `source_upload_url` (purpose `document`). Box metadata can usually be exported from the admin console or a metadata view as CSV.

## Matching

- agreement: Box file id as `external_id`; counterparty by company domain, registration number or name; match against the same contract from an e-signature system by title, counterparty and signature date, and link rather than duplicate.
- note: file id, linked with `about` to what it concerns.

## Field authority (coexist)

Box owns the file and its version history. Crail owns the agreement record and the commitments in it; Box metadata fields, if used, can stay owned by Box with `source_field_authority`.

## Reconcile

- Counts: files in the agreed folders versus agreements and notes created.

## Edge cases

- Box keeps versions of a file; bring in the current version and record the version id if the connector returns it.
- Drafts and signed copies in the same folder: bring in only signed versions; ask when unclear.
- Shared links to external parties do not change what comes in; folders owned by another organisation (collaborations) should be confirmed with the person first.
- Mark privileged legal material as privileged when storing it.
