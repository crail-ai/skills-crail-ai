# Clay

Category: CRM and sales · Comes in as: company, person · Field map: [clay.json](clay.json) · [All systems](INDEX.md)

## What matters here

Clay is a data enrichment and prospecting tool: tables of companies and people, filled from many third-party data providers, usually to build outbound lists. It is not a system of record for customers; the CRM is. Bring Clay rows into Crail only when the person wants a target list shared (for example accounts for a campaign), and keep it small.

## Read

If your assistant has a Clay connector, read the chosen table with the person's own sign-in. Most often there is none: use an export.

| Clay table (typical) | Crail type | Typical columns |
|---|---|---|
| Companies table | company (`prospect`) | Company Name, Domain, Website, Country, Industry, Employee Count, LinkedIn URL |
| People table | person (`customer_contact`) | Full Name, Work Email, Job Title, Company Domain, LinkedIn URL |

Columns are whatever the table's author created; let `import_analyse` propose the mapping. Use the row id, or the domain (companies) or work email (people), as `external_id`.

## Changes since last time

Clay tables are usually rebuilt rather than updated, and there is no reliable modified-time column in an export. Treat each import as a fresh snapshot: re-run it when the table changes, and unchanged rows are skipped.

## Without a connector

Export the table to CSV (typically from the table's menu, Export or Download CSV; names vary by plan and version), then `import_analyse` and `import_apply`, naming the import after the table.

## Matching

- company: domain, then name (to review). Most rows should match or create prospects; never overwrite a customer's details already in Crail from the CRM.
- person: work email. Leave out rows without a work email.

## Field authority (coexist)

Clay should own nothing in Crail once the CRM has the record: the CRM is the truth for customers and contacts. Register Clay in `mirror` mode and let records from the CRM win on conflicts.

## Reconcile

- Counts: rows exported against records created or matched.
- No money totals.

## Edge cases

- Enriched data is third-party and can be wrong or stale. Record the provenance as Clay enrichment (the `query` names the table and the enrichment providers if shown) so colleagues can tell it apart from data customers gave.
- Personal data obtained from third parties carries notice duties in many jurisdictions (for example UK and EU GDPR); bring in people only when there is a clear purpose, keep fields minimal, and leave personal social profile URLs out.
- Scores, intent signals and AI-written research columns are opinions, not facts: leave them out, or bring them in as a note about the company if the person asks.
