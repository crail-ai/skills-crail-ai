# Juro

Category: Contracts and e-signature · Comes in as: agreement · Field map: [juro.json](juro.json) · [All systems](INDEX.md)

## What matters here

Juro is a contract platform where contracts are drafted, negotiated, approved and signed in the browser, with smart fields (counterparty, value, dates) on each contract. The useful records are signed contracts. In Crail each becomes an agreement with status `signed`, the signed PDF stored with `document_store` and linked, and its dates and obligations extracted afterwards by the **extract-obligations** Skill (crail-legal). Drafts and declined contracts stay in Juro unless the person asks.

## Read

If your assistant has a Juro connector, read with the person's own access. Most users see only the contracts they sent or signed; an account admin may see more (shared folders or account-wide views, depending on plan). Say which scope was covered.

| Juro object | Crail type | Key fields |
|---|---|---|
| Contract | agreement | contract id, name, template, status, smart fields (counterparty, value, currency, start date, end date, renewal and notice terms), signed date, owner |
| Signed PDF | stored document | the executed contract |

Status: signed → `signed`; drafts and negotiating contracts only if the person asks.

## Changes since last time

Cursor: the contract's updated time where the connector exposes it; otherwise re-read contracts not yet signed each run and signed ones since the last run.

## Without a connector

A user with the right permissions can export the contracts table, with its smart fields as columns, to CSV from the contracts list (names vary by plan and version). Download signed PDFs for the contracts that matter. Then download the signed PDFs (or a combined archive) for the agreements that matter, store each with `document_store`, and run `import_analyse` on the list.

## Matching

- agreement: the contract id as `external_id`; title only as a fallback for review.
- counterparty: the signer's email domain (ignore personal webmail domains) matched to a company already in Crail; link it with `party_to`. Do not create companies from signer domains without asking.
- Signer names and emails are personal: use them to find the counterparty, never copy them onto the agreement.

## Field authority (coexist)

Juro should own the contract record, its metadata and the signed document. Crail owns the commitments derived from it (notices, renewals, obligations), renewal decisions and links to invoices and projects.

## Reconcile

- Counts: completed contracts in the period; agreements in Crail with this source.
- Totals: `value` per currency where the metadata holds it; also check that every completed contract has a stored signed document.

## Edge cases

- Juro's smart fields are configured per template; check which carry value, dates and notice terms before mapping, and let `import_analyse` propose them.
- Contracts still in negotiation may be brought in with status `negotiating` if the person wants pipeline visibility.
- The owner field is a Juro user; link `owned_by` only to a person already in Crail matched by email.
