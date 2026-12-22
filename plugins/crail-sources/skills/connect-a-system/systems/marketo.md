# Marketo Engage

Category: Marketing · Comes in as: person, company · Field map: [marketo.json](marketo.json) · [All systems](INDEX.md)

## What matters here

Marketo Engage (Adobe) is a B2B marketing automation platform. It holds Leads (people, whether or not they are customers), Companies (when not synchronised from a CRM), lists, programme membership and consent. For Crail, people and companies that match records already known, and their consent status, are what matter. If Marketo synchronises with Salesforce or Dynamics, bring people and companies from the CRM instead and use Marketo only for consent.

## Read

If your assistant has a Marketo connector, read with the access the person's Marketo user allows.

| Marketo object | Crail type | Key fields |
|---|---|---|
| Lead | person | id, email, firstName, lastName, phone, title, company, unsubscribed, emailInvalid, marketingSuspended, updatedAt |
| Company | company | id, company, website, billingCountry, billingStreet, billingCity, billingPostalCode, updatedAt |

Use Marketo ids as `external_id`. Many fields are available only when requested by name; ask for the ones listed.

## Changes since last time

Cursor: `updatedAt`. Marketo's REST API offers activity paging tokens (changes since a time), and bulk lead extracts filtered by updatedAt; whether your connector uses either varies. Otherwise read a smart list of leads updated since the cursor.

## Without a connector

Export a smart list or static list to CSV (typically from the list's actions, Export List; names vary by version). Choose the columns above, including unsubscribed. Then `import_analyse`.

## Matching

- company: domain of website, then name (to review).
- person: email. By default bring in only leads whose email matches an existing person, or who belong to a company already in Crail. Leave list-only leads out unless the person asks.

## Field authority (coexist)

Marketo owns unsubscribed, marketing suspension and email validity: Crail never changes or overrides them. If a CRM is synchronised, the CRM owns names, titles and company details.

## Reconcile

- Counts: matched people by consent state; companies.
- No money totals.

## Edge cases

- Duplicate leads with the same email are common in Marketo; Crail matches them to one person, and lists the ids in the report.
- Lead score and behaviour fields are model outputs; leave them out.
- Workspaces and partitions split data; ask which ones apply.
