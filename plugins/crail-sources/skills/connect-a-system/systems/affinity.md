# Affinity

Category: CRM and sales · Comes in as: company, person, deal · Field map: [affinity.json](affinity.json) · [All systems](INDEX.md)

## What matters here

Affinity is a relationship CRM used mostly by investment, advisory and banking teams. It keeps Organisations and Persons (largely built from email and calendar), and Lists that act as pipelines: a deal list, a portfolio list, a fundraising list. A list entry on a pipeline list becomes a Crail deal; the organisation behind it becomes a company.

## Read

If your assistant has an Affinity connector, read with the person's own sign-in; Affinity respects list sharing, so ask which lists matter.

| Affinity object | Crail type | Key fields |
|---|---|---|
| Organization | company | name, domain, domains, location (if a field), global (shared catalogue entry) |
| Person | person (`customer_contact` or other) | first_name, last_name, primary_email, emails, organization_ids |
| List entry on a pipeline list | deal | entity (organisation), Status field, Amount or deal-size field, Owners field, created_at |

Ids are numeric; the list entry id is the deal's `external_id`, the organisation id is the company's.

## Changes since last time

Field value changes are recorded in Affinity's field value history; some connectors can read changes since a time. If yours cannot, re-read the lists in full: unchanged records are skipped. Organisations and persons change rarely; refresh only those on the lists you bring in.

## Without a connector

Lists export to CSV (typically from the list view's export action; exports may need an admin's permission; names vary by plan and version). Export each pipeline list with its fields, then run `import_analyse`.

## Matching

- company: domain, then name (to review). Global organisations without a relationship to the team should be left out.
- person: email. Bring in only people connected to a listed organisation; Affinity holds many personal contacts from inboxes.
- deal: list entry id, linked with `deal_with` to the organisation.
- Stage: the list's Status options map to lead, qualified, proposal, negotiation, won or lost (for an investment list, for example Sourced → lead, Diligence → negotiation, Invested → won, Passed → lost). Agree the table once.

## Field authority (coexist)

Affinity should own list status, owners and its relationship data. Crail can own commitments, decisions (for example investment committee outcomes) and agreements.

## Reconcile

- Counts: entries on each pipeline list, organisations on them.
- Totals: amount on open entries per currency, if the list has an amount field.

## Edge cases

- Relationship strength and interaction dates are derived from inboxes: personal and sensitive; leave them out.
- One organisation can sit on several lists; each entry is its own deal.
- Persons are often individuals in a personal capacity (founders, angels); set relationship to other where they are not a customer contact.
