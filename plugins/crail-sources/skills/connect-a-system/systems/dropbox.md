# Dropbox

Category: Files, documents and data · Comes in as: agreement, note · Field map: [dropbox.json](dropbox.json) · [All systems](INDEX.md)

## What matters here

Dropbox often holds the signed copies of contracts, statements of work and NDAs, plus meeting notes and minutes kept as documents. Crail does not copy a whole drive: it brings in the documents that are records (signed agreements, minutes) and links each to the company or project it concerns. Spreadsheets kept in Dropbox are read as files through the **source-excel** Skill or the [csv](csv.md) profile.

## Read

If your assistant has a Dropbox connector, read with the person's own sign-in; they see only the folders shared with them. Agree the folders first (for example "Legal/Signed contracts" and "Board/Minutes"); never crawl the whole account.

| Dropbox item | Crail type | Key fields |
|---|---|---|
| Signed contract file (PDF, DOCX) in an agreed folder | agreement | path, name, id, server_modified, content_hash |
| Meeting notes or minutes document | note | path, name, id, server_modified |

For each agreement, store the file with `document_store` (or keep a link to it if the person prefers the file to stay only in Dropbox), and create the agreement with its title, counterparty and status `signed`. Dates, values, notice periods and obligations are read from the document by the **extract-obligations** Skill, with the person checking the result.

## Changes since last time

Cursor: `server_modified` of the newest file read, or the folder listing cursor if your connector exposes one (Dropbox's API supports listing changes since a cursor; connectors vary). New or changed files since the cursor are read again; an unchanged `content_hash` means the file is unchanged.

## Without a connector

The person downloads the folder (Dropbox's web interface offers a download of a folder as a zip; names vary by plan and version) and attaches the files, or uploads them with `source_upload_url` (purpose `document`).

## Matching

- agreement: Dropbox file id as `external_id`; counterparty by company domain or name; the same contract signed through an e-signature system (DocuSign and others) should be matched by title, counterparty and signature date and linked, not duplicated.
- note: file id; linked with `about` to the company, project or agreement it concerns.

## Field authority (coexist)

Dropbox owns the file itself. Crail owns the agreement record built from it: status, dates, notice periods and the commitments in it.

## Reconcile

- Counts: files in the agreed folders versus agreements and notes created.
- Totals: none (values come from extraction, not from Dropbox).

## Edge cases

- Duplicates: drafts, "final", "final v2" and signed copies often sit side by side; bring in only the signed version, and ask when it is unclear.
- Scanned PDFs need text recognition before extraction; say so when text cannot be read.
- Files in personal folders that were never shared stay out unless their owner runs the import.
- Privileged legal documents: store with the privileged flag on `source_upload_url` and say so.
