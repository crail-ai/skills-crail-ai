# Capsule CRM

Category: CRM and sales · Comes in as: company, person, deal, project · Field map: [capsule-crm.json](capsule-crm.json) · [All systems](INDEX.md)

## What matters here

Capsule keeps Parties (each one an Organisation or a Person), Opportunities (the sales pipeline) and Projects (called Cases in older versions) for post-sale work. Organisations become companies, people become contacts linked to them, opportunities become deals and projects become Crail projects for the customer.

## Read

If your assistant has a Capsule connector, read with the person's own sign-in; Capsule applies the user's team and record access.

| Capsule object | Crail type | Key fields |
|---|---|---|
| Party, type organisation | company | name, websites (URL), addresses (country, street, city, zip), owner, tags |
| Party, type person | person (`customer_contact`) | firstName, lastName, emailAddresses, phoneNumbers, jobTitle, organisation |
| Opportunity | deal | name, milestone, value (amount, currency), probability, expectedCloseOn, closedOn, lostReason, party, owner |
| Project (Case) | project | name, status (OPEN, CLOSED), stage, opportunity, party, closedOn |

Ids are numeric; use them as `external_id`.

## Changes since last time

Cursor: `updatedAt`. Capsule's list endpoints accept a since parameter on most record types; where the connector exposes it, read records changed after the cursor `source_status` shows. Deletions are listed separately in the API; if the connector cannot read them, the periodic `reconcile_run` finds them.

## Without a connector

Capsule exports contacts, opportunities and projects to CSV (typically from each list's export action, or Account Settings → Export; names vary by plan and version). Export organisations and people first, then opportunities and projects, and run `import_analyse`.

## Matching

- company: domain of the website, then name (to review).
- person: email.
- deal and project: id; deals link with `deal_with`, projects with `for_customer` to the organisation.
- Stage: Capsule milestones are customisable; Won and Lost are fixed. Map the others to lead, qualified, proposal or negotiation with the person once.
- Project status: OPEN → active, CLOSED → done.

## Field authority (coexist)

Capsule should own opportunity milestone, value, probability and expected close, and project status. Crail can own commitments, decisions and agreements.

## Reconcile

- Counts: organisations, people, open opportunities, open projects.
- Totals: open pipeline (value of open opportunities) per currency.

## Edge cases

- Opportunity value can be fixed or recurring (durationBasis and duration); multiply out to a total before totals and say so.
- People without an organisation are often individual customers; bring them in only if the task needs them.
- Tags often mark customer, supplier or partner; use them to set company roles, after checking with the person.
