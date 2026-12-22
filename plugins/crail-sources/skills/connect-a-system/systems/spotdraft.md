# SpotDraft

Category: Contracts and e-signature · Comes in as: agreement · Field map: [spotdraft.json](spotdraft.json) · [All systems](INDEX.md)

## What matters here

SpotDraft is a contract management platform for drafting, review, approval, signature and a repository with key metadata. The useful records are signed contracts. In Crail each becomes an agreement with status `signed`, the signed PDF stored with `document_store` and linked, and its dates and obligations extracted afterwards by the **extract-obligations** Skill (crail-legal). Drafts and declined contracts stay in SpotDraft unless the person asks.

## Read

If your assistant has a SpotDraft connector, read with the person's own access. Most users see only the contracts they sent or signed; an account admin may see more (shared folders or account-wide views, depending on plan). Say which scope was covered.

| SpotDraft object | Crail type | Key fields |
|---|---|---|
| Contract | agreement | contract id, title, contract type, status, counterparty, key pointers or metadata (value, currency, start date, end date, renewal, notice), executed date |
| Executed document | stored document | the signed PDF |

Status: executed → `signed`; others only if the person asks.

## Changes since last time

Cursor: the contract's updated time where the connector exposes it; otherwise re-read contracts not yet executed and recently executed ones each run.

## Without a connector

A user can export the repository or contract list, with its metadata, from the repository or reports view, and download executed documents (names vary by plan and version). Then download the signed PDFs (or a combined archive) for the agreements that matter, store each with `document_store`, and run `import_analyse` on the list.

## Matching

- agreement: the contract id as `external_id`; title only as a fallback for review.
- counterparty: the signer's email domain (ignore personal webmail domains) matched to a company already in Crail; link it with `party_to`. Do not create companies from signer domains without asking.
- Signer names and emails are personal: use them to find the counterparty, never copy them onto the agreement.

## Field authority (coexist)

SpotDraft should own the contract record, its metadata and the signed document. Crail owns the commitments derived from it (notices, renewals, obligations), renewal decisions and links to invoices and projects.

## Reconcile

- Counts: completed contracts in the period; agreements in Crail with this source.
- Totals: `value` per currency where the metadata holds it; also check that every completed contract has a stored signed document.

## Edge cases

- Contract types and metadata are configured per workspace; let `import_analyse` propose the mapping.
- Counterparty records in SpotDraft may carry a legal name and address; match them to companies by registration number or domain where available.
