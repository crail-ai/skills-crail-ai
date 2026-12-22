# Dropbox Sign

Category: Contracts and e-signature · Comes in as: agreement · Field map: [dropbox-sign.json](dropbox-sign.json) · [All systems](INDEX.md)

## What matters here

Dropbox Sign (formerly HelloSign) holds signature requests with their signers, status and signed files. The useful records are completed signature requests: each is a signed agreement. In Crail each becomes an agreement with status `signed`, the signed PDF stored with `document_store` and linked, and its dates and obligations extracted afterwards by the **extract-obligations** Skill (crail-legal). Drafts and declined signature requests stay in Dropbox Sign unless the person asks.

## Read

If your assistant has a Dropbox Sign connector, read with the person's own access. Most users see only the signature requests they sent or signed; an account admin may see more (shared folders or account-wide views, depending on plan). Say which scope was covered.

| Dropbox Sign object | Crail type | Key fields |
|---|---|---|
| Signature request | agreement | signature request id, title or subject, is_complete, created at, signatures (signed-at times; signer email domains only), metadata |
| Files | stored document | the signed PDF |

Status: complete → `signed`. Leave out awaiting-signature, declined and cancelled requests.

## Changes since last time

Cursor: the signature request's created time plus completion; list requests and re-read those not yet complete each run. Store the newest completed time you read.

## Without a connector

Users can download signed documents from the Documents list; team admins may be able to export a list of requests or download in bulk (names vary by plan and version). Build a short list (title, completed date, counterparty) if no export exists. Then download the signed PDFs (or a combined archive) for the agreements that matter, store each with `document_store`, and run `import_analyse` on the list.

## Matching

- agreement: the signature request id as `external_id`; title only as a fallback for review.
- counterparty: the signer's email domain (ignore personal webmail domains) matched to a company already in Crail; link it with `party_to`. Do not create companies from signer domains without asking.
- Signer names and emails are personal: use them to find the counterparty, never copy them onto the agreement.

## Field authority (coexist)

Dropbox Sign should own signature status, signing dates and the signed document. Crail owns the agreement's commercial terms, obligations, renewal and notice dates (as commitments), and who internally owns it.

## Reconcile

- Counts: completed signature requests in the period; agreements in Crail with this source.
- Totals: none (e-signature records rarely carry values); check instead that every completed signature request has a stored signed document.

## Edge cases

- Requests are visible to the sender and signers; team-wide visibility depends on plan and admin settings.
- Declined or cancelled requests are left out.
- Embedded signing from another product may appear here; ask whether those agreements belong to that product's records instead.
