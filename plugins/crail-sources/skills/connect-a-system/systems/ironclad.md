# Ironclad

Category: Contracts and e-signature · Comes in as: agreement, company · Field map: [ironclad.json](ironclad.json) · [All systems](INDEX.md)

## What matters here

Ironclad is a contract lifecycle platform: workflows that draft, review, approve and sign contracts, and a repository of executed records with structured properties (counterparty, contract type, value, dates, renewal and notice terms). In Crail executed records become agreements and their counterparties companies, so renewals, notices and obligations are tracked as commitments alongside the rest of the organisation's records.

## Read

If your assistant has an Ironclad connector, read with the person's own access; repository permissions decide which records they see (legal often sees all, others only their department's). Say which scope was covered.

| Ironclad object | Crail type | Key fields |
|---|---|---|
| Record (repository) | agreement | record id, name, record type, properties (counterparty name, agreement date, expiration date, auto-renew, renewal and notice terms, contract value, currency), status, owner, attachments |
| Counterparty (property on records) | company | counterparty name, address, registration number or domain where captured |
| Workflow (in progress) | agreement (`negotiating`) | workflow id, title, step, record type, counterparty; only if the person asks |

## Changes since last time

Cursor: the record's last-updated time. Ironclad's API typically supports filtering records by update time; connectors may expose it differently.

## Without a connector

A user with repository access can export records with their properties to CSV or Excel from the repository view or reports (names vary by plan and version), and download executed documents. Send companies first, then agreements. Run `import_analyse` on the export.

## Matching

- company: registration number, then domain, then name to review; counterparties in Ironclad are often free text, so expect review items.
- agreement: the Ironclad record id as `external_id`; link the company with `party_to`. Contract type maps to Crail's `kind` (customer contract, supplier contract, NDA, order form, statement of work, employment, lease, other).
- owner: link `owned_by` only to a person already in Crail matched by email.

## Field authority (coexist)

Ironclad should own the executed record, its properties and the signed document. Crail owns commitments derived from it (notices, renewals, obligations), decisions about renewal, and links to invoices and projects.

## Reconcile

- Counts: executed records by type; active agreements in Crail from this source.
- Totals: `value` of active agreements per currency.

## Edge cases

- Properties are configured per organisation and per record type; let `import_analyse` propose the mapping from real records.
- Amendments are often separate records linked to a parent; link them to the parent agreement rather than treating them as new contracts.
- Employment and HR records may be restricted and personal; leave them out unless the person is entitled and asks.
- Store executed PDFs with `document_store` and run **extract-obligations** (crail-legal) to turn terms into commitments.
