# DocuSign

Category: Contracts and e-signature · Comes in as: agreement · Field map: [docusign.json](docusign.json) · [All systems](INDEX.md)

## What matters here

DocuSign eSignature holds envelopes sent for signature: who signed, when, and the signed documents. DocuSign CLM (where licensed) also keeps a contract repository. The useful records are completed envelopes: each is a signed agreement. In Crail each becomes an agreement with status `signed`, the signed PDF stored with `document_store` and linked, and its dates and obligations extracted afterwards by the **extract-obligations** Skill (crail-legal). Drafts and declined envelopes stay in DocuSign unless the person asks.

## Read

If your assistant has a DocuSign connector, read with the person's own access. Most users see only the envelopes they sent or signed; an account admin may see more (shared folders or account-wide views, depending on plan). Say which scope was covered.

| DocuSign object | Crail type | Key fields |
|---|---|---|
| Envelope | agreement | envelope id, email subject (as title), status, sent, completed date, sender, recipients (for the counterparty domain only), custom fields, folder or template name |
| Document in an envelope | stored document | the combined signed PDF and certificate of completion |

Status: completed → `signed`. Leave out sent, delivered, declined and voided envelopes.

## Changes since last time

Cursor: the envelope's status-changed date. DocuSign's envelope listing typically supports a from-date filter on status changes; connectors may expose it as a "changed since" option. Read completed envelopes changed since the cursor.

## Without a connector

A sender or admin can filter the envelope list by Completed and a date range and download envelopes, or an admin can run an envelope report and export it to CSV (names vary by plan and version). Then download the signed PDFs (or a combined archive) for the agreements that matter, store each with `document_store`, and run `import_analyse` on the list.

## Matching

- agreement: the envelope id as `external_id`; title only as a fallback for review.
- counterparty: the signer's email domain (ignore personal webmail domains) matched to a company already in Crail; link it with `party_to`. Do not create companies from signer domains without asking.
- Signer names and emails are personal: use them to find the counterparty, never copy them onto the agreement.

## Field authority (coexist)

DocuSign should own signature status, signing dates and the signed document. Crail owns the agreement's commercial terms, obligations, renewal and notice dates (as commitments), and who internally owns it.

## Reconcile

- Counts: completed envelopes in the period; agreements in Crail with this source.
- Totals: none (e-signature records rarely carry values); check instead that every completed envelope has a stored signed document.

## Edge cases

- Envelopes signed internally (for example HR forms) are often employment records and personal; leave them out unless the person asks, and mark them `employment` if brought in.
- One envelope can hold several documents (the agreement and its order form); keep one agreement per envelope unless the person wants them split.
- Voided envelopes are not agreements; leave them out.
- If DocuSign CLM is in use, its repository records carry richer fields (counterparty, value, dates); prefer them where the connector reaches them.
