# Adobe Acrobat Sign

Category: Contracts and e-signature · Comes in as: agreement · Field map: [adobe-acrobat-sign.json](adobe-acrobat-sign.json) · [All systems](INDEX.md)

## What matters here

Adobe Acrobat Sign (formerly Adobe Sign and EchoSign) holds agreements sent for signature, with their participants, status and signed files. The useful records are completed agreements: each is a signed agreement. In Crail each becomes an agreement with status `signed`, the signed PDF stored with `document_store` and linked, and its dates and obligations extracted afterwards by the **extract-obligations** Skill (crail-legal). Drafts and declined agreements stay in Adobe Acrobat Sign unless the person asks.

## Read

If your assistant has an Adobe Acrobat Sign connector, read with the person's own access. Most users see only the agreements they sent or signed; an account admin may see more (shared folders or account-wide views, depending on plan). Say which scope was covered.

| Acrobat Sign object | Crail type | Key fields |
|---|---|---|
| Agreement | agreement | agreement id, name, status, created date, signed or completed date, participant sets (for the counterparty domain only), form field data where relevant |
| Combined document | stored document | the signed PDF and audit report |

Status: signed or completed → `signed`. Leave out out-for-signature, cancelled and expired agreements.

## Changes since last time

Cursor: the agreement's last-event or modified date where the connector exposes it; otherwise list agreements and re-read those whose status changed since the last run. Acrobat Sign also supports webhooks, but those are an admin setup outside this procedure.

## Without a connector

A sender can filter Manage (or the agreements list) by Completed and download PDFs; an account or group admin can export agreement data to CSV from reports (names vary by plan and version). Then download the signed PDFs (or a combined archive) for the agreements that matter, store each with `document_store`, and run `import_analyse` on the list.

## Matching

- agreement: the agreement id as `external_id`; title only as a fallback for review.
- counterparty: the signer's email domain (ignore personal webmail domains) matched to a company already in Crail; link it with `party_to`. Do not create companies from signer domains without asking.
- Signer names and emails are personal: use them to find the counterparty, never copy them onto the agreement.

## Field authority (coexist)

Adobe Acrobat Sign should own signature status, signing dates and the signed document. Crail owns the agreement's commercial terms, obligations, renewal and notice dates (as commitments), and who internally owns it.

## Reconcile

- Counts: completed agreements in the period; agreements in Crail with this source.
- Totals: none (e-signature records rarely carry values); check instead that every completed agreement has a stored signed document.

## Edge cases

- Library templates and web forms produce many small agreements (for example consent forms); bring them in only if the person asks.
- Agreements cancelled or expired before signing are not agreements; leave them out.
- Group-level sharing changes what an admin sees; check scope before reconciling counts.
