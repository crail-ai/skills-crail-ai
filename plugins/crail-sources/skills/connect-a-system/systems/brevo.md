# Brevo

Category: Marketing · Comes in as: person, company, deal · Field map: [brevo.json](brevo.json) · [All systems](INDEX.md)

## What matters here

Brevo (formerly Sendinblue) is an email, SMS and marketing platform with a sales CRM: Contacts with attributes and list membership, Companies and Deals in pipelines. Bring in companies and deals, contacts linked to them or matching people Crail already knows, and each contact's blocklist status as read-only consent.

## Read

If your assistant has a Brevo connector, read with the person's own sign-in.

| Brevo object | Crail type | Key fields |
|---|---|---|
| Company | company | id, attributes.name, attributes.domain, attributes.owner, linked contacts and deals |
| Contact | person (`customer_contact`) | id, email, attributes.FIRSTNAME / LASTNAME / SMS, emailBlacklisted, smsBlacklisted, listIds, modifiedAt |
| Deal | deal | id, attributes.deal_name, deal_stage, amount, close_date, deal_owner, pipeline, linked companies |

Use Brevo ids as `external_id`. Attribute names for companies and deals are partly customisable; check what the connector returns.

## Changes since last time

Cursor: `modifiedAt` for contacts; Brevo's contacts listing accepts a modifiedSince filter. Companies and deals may not offer the same filter in every connector; re-read them and let unchanged records be skipped.

## Without a connector

Contacts export to CSV (typically Contacts → select all or a list → Export; names vary by plan and version). Companies and deals export from their CRM views where available. Run `import_analyse` on companies first.

## Matching

- company: domain, then name (to review).
- person: email. Bring in contacts linked to a company or deal, or matching an existing person; leave list-only subscribers out unless the person asks.
- deal: id, linked with `deal_with` to the company.
- Stage: Brevo's default stages and won and lost stages map to lead, qualified, proposal, negotiation, won or lost; custom pipelines need the person's confirmation.

## Field authority (coexist)

Brevo owns email and SMS blocklisting and list membership, always: Crail never changes or overrides them. It should also own deal stage, amount and owner while it is the CRM.

## Reconcile

- Counts: companies, matched contacts, open deals.
- Totals: open pipeline (amount of open deals) in the account currency.

## Edge cases

- Blocklisted contacts may still be customers; bring them in if matched, but carry the blocklist flag.
- SMS numbers are personal and carry separate consent; leave them out unless the task needs them.
- Transactional email contacts are not marketing subscribers; do not treat them as having consented.
