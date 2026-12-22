# ContractWorks

Category: Contracts and e-signature · Comes in as: agreement · Field map: [contractworks.json](contractworks.json) · [All systems](INDEX.md)

## What matters here

ContractWorks is a contract repository: signed contracts in folders, tagged with metadata such as counterparty, dates and value, with alerts for key dates. Its e-signature add-on can also hold signed documents. The useful records are the stored, signed contracts. In Crail each becomes an agreement with status `signed`, the signed PDF stored with `document_store` and linked, and its dates and obligations extracted afterwards by the **extract-obligations** Skill (crail-legal). Drafts and declined documents stay in ContractWorks unless the person asks.

## Read

If your assistant has a ContractWorks connector, read with the person's own access. Most users see only the documents they sent or signed; an account admin may see more (shared folders or account-wide views, depending on plan). Say which scope was covered.

| ContractWorks object | Crail type | Key fields |
|---|---|---|
| Document with tags | agreement | document id, name, folder, tags (counterparty, contract type, effective date, expiry date, renewal, value, owner) |
| File | stored document | the contract PDF |

Status: a stored, signed contract is `active` until its expiry date, then `expired`.

## Changes since last time

Cursor: the document's uploaded or modified date where available; otherwise re-read the folders in scope and rely on unchanged records being skipped.

## Without a connector

An admin can run a report of documents with their tags and export it to Excel or CSV, and download documents by folder (names vary by plan and version). Then download the signed PDFs (or a combined archive) for the agreements that matter, store each with `document_store`, and run `import_analyse` on the list.

## Matching

- agreement: the document id as `external_id`; title only as a fallback for review.
- counterparty: the signer's email domain (ignore personal webmail domains) matched to a company already in Crail; link it with `party_to`. Do not create companies from signer domains without asking.
- Signer names and emails are personal: use them to find the counterparty, never copy them onto the agreement.

## Field authority (coexist)

ContractWorks should own the contract record, its metadata and the signed document. Crail owns the commitments derived from it (notices, renewals, obligations), renewal decisions and links to invoices and projects.

## Reconcile

- Counts: completed documents in the period; agreements in Crail with this source.
- Totals: `value` per currency where the metadata holds it; also check that every completed document has a stored signed document.

## Edge cases

- Tags are configured per account; map them with `import_analyse`.
- Several files can make one agreement (amendments, schedules); keep the main contract as the agreement and store the others as linked documents.
