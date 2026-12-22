# Concord

Category: Contracts and e-signature · Comes in as: agreement · Field map: [concord.json](concord.json) · [All systems](INDEX.md)

## What matters here

Concord is a contract management platform: contracts drafted, negotiated, signed and stored, with metadata such as counterparty, value and dates. The useful records are signed agreements. In Crail each becomes an agreement with status `signed`, the signed PDF stored with `document_store` and linked, and its dates and obligations extracted afterwards by the **extract-obligations** Skill (crail-legal). Drafts and declined agreements stay in Concord unless the person asks.

## Read

If your assistant has a Concord connector, read with the person's own access. Most users see only the agreements they sent or signed; an account admin may see more (shared folders or account-wide views, depending on plan). Say which scope was covered.

| Concord object | Crail type | Key fields |
|---|---|---|
| Agreement | agreement | id, title, status or stage, metadata (counterparty, value, currency, effective date, expiry date, renewal, notice), signed date, owner |
| Signed document | stored document | the executed PDF |

Status: signed or executed → `signed` (or `active` once the effective date has passed).

## Changes since last time

Cursor: the agreement's last-modified date where the connector exposes it; otherwise re-read active and in-progress agreements each run.

## Without a connector

A user can export the agreements list with its metadata from the reporting or list view, and download executed documents (names vary by plan and version). Then download the signed PDFs (or a combined archive) for the agreements that matter, store each with `document_store`, and run `import_analyse` on the list.

## Matching

- agreement: the agreement id as `external_id`; title only as a fallback for review.
- counterparty: the signer's email domain (ignore personal webmail domains) matched to a company already in Crail; link it with `party_to`. Do not create companies from signer domains without asking.
- Signer names and emails are personal: use them to find the counterparty, never copy them onto the agreement.

## Field authority (coexist)

Concord should own the contract record, its metadata and the signed document. Crail owns the commitments derived from it (notices, renewals, obligations), renewal decisions and links to invoices and projects.

## Reconcile

- Counts: completed agreements in the period; agreements in Crail with this source.
- Totals: `value` per currency where the metadata holds it; also check that every completed agreement has a stored signed document.

## Edge cases

- Metadata fields are configurable; let `import_analyse` propose the mapping.
- Concord's stages (draft, review, signing, signed) map to Crail's draft, negotiating and signed; bring in unsigned stages only if the person asks.
