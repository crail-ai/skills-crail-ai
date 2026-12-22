# Attio

Category: CRM and sales · Comes in as: company, person, deal · Field map: [attio.json](attio.json) · [All systems](INDEX.md)

## What matters here

Attio is a flexible CRM: standard objects Companies, People and (when enabled) Deals, plus custom objects and Lists that hold pipelines. Company and person records are often enriched automatically from email and calendar. Bring in companies, people and deals; a list used as a pipeline (for example a sales or fundraising list) can also become deals if the person asks.

## Read

If your assistant has an Attio connector, read with the person's own sign-in and workspace access.

| Attio object | Crail type | Key attributes |
|---|---|---|
| companies | company | name, domains, primary_location (country, address), categories, owner |
| people | person (`customer_contact`) | name (first and last), email_addresses, phone_numbers, job_title, company |
| deals | deal | name, stage, value (amount and currency), owner, associated_company, expected close (custom, if present) |

Each record has a record_id; use it as `external_id`. Attribute values come as arrays of value objects; read the active (current) value.

## Changes since last time

Attio records do not obviously expose a single modified time in every view, and query filters vary; where the connector can sort or filter on an updated or created time, use it as the cursor. Otherwise re-read in full: unchanged records are skipped, so a full read is safe, only slower. Attio can also send webhooks, but that is a system-side setting, not something to arrange from here.

## Without a connector

Each object view and list exports to CSV (typically from the view's menu, Export to CSV; names vary by plan and version). Export companies, people and deals, then run `import_analyse`.

## Matching

- company: domains (Attio's own unique key), then name to review.
- person: email.
- deal: record_id, linked with `deal_with` to the associated company.
- Stage: the deal stage status options map to lead, qualified, proposal, negotiation, won or lost. Agree the table once.

## Field authority (coexist)

Attio should own deal stage, value and owner, and enriched company attributes. Crail can own commitments, decisions and agreements.

## Reconcile

- Counts: companies, people, deals.
- Totals: open pipeline (value of deals not won or lost) per currency.

## Edge cases

- Automatic enrichment creates many companies and people from email traffic; bring in only those with a deal, a customer category or an owner, unless the person asks for all.
- Enriched attributes are third-party data; record the source as Attio enrichment where `import_analyse` shows it.
- A company can have several domains; send all, the first as `domain`.
