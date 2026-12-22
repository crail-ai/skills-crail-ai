# PandaDoc

Category: Contracts and e-signature · Comes in as: agreement, quote · Field map: [pandadoc.json](pandadoc.json) · [All systems](INDEX.md)

## What matters here

PandaDoc holds proposals, quotes and contracts built from templates, sent for signature, with pricing tables and status. In Crail completed contracts become agreements (status `signed`), and priced proposals become quotes, so sales, finance and legal see what was offered and what was signed. Signed PDFs are stored with `document_store` and linked; dates and obligations are extracted afterwards by the **extract-obligations** Skill (crail-legal).

## Read

If your assistant has a PandaDoc connector, read with the person's own access; members see their own and shared documents, workspace admins more. Say which workspaces were covered.

| PandaDoc object | Crail type | Key fields |
|---|---|---|
| Document (contract template or tagged as contract) | agreement | id, name, status, date created, date completed, grand total and currency, recipients (company domain only), metadata, template |
| Document (proposal or quote) | quote | id, name (or a quote number in metadata), status, grand total, currency, discount, expiration date |

Ask the person which templates or tags mark contracts and which mark quotes; many documents are both (a signed proposal is the order). A signed quote can become both a quote (`accepted`) and an agreement (`order`).

Status maps: draft → draft; sent, viewed, waiting for approval → sent (quote) or negotiating (agreement); completed → accepted (quote) or signed (agreement); declined → declined; expired → expired (quote).

## Changes since last time

Cursor: the document's date modified. PandaDoc's document listing typically supports a modified-from filter; connectors may expose it differently.

## Without a connector

Documents can be filtered by status and date and exported from the documents list or reports to CSV, and signed PDFs downloaded (names vary by plan and version). Run `import_analyse` on the list.

## Matching

- agreement and quote: the PandaDoc document id as `external_id`; a quote number from metadata as `number` where one is used.
- counterparty: the recipient's email domain (ignore webmail) or the company field in metadata, matched to a company already in Crail; link quotes with `quote_for` and agreements with `party_to`. Recipient names and emails are personal and not copied.
- Where a CRM deal is linked (PandaDoc integrates with several CRMs), keep the deal's id in the quote's terms or link it once the deal is in Crail.

## Field authority (coexist)

PandaDoc should own document status, pricing as sent and signing dates. The CRM owns the deal. Crail owns obligations, renewal and notice dates, and internal ownership.

## Reconcile

- Counts: completed documents in the period, open quotes.
- Totals: `amount` of open quotes per currency; `value` of agreements signed in the period.

## Edge cases

- Pricing tables can have optional items and several tables; the grand total is what was accepted.
- Documents duplicated from a previous version keep a new id; link versions by name only after review.
