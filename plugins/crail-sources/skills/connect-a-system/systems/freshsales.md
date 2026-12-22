# Freshsales

Category: CRM and sales · Comes in as: company, person, deal · Field map: [freshsales.json](freshsales.json) · [All systems](INDEX.md)

## What matters here

Freshsales (Freshworks CRM) keeps customer companies (Accounts, called Sales Accounts in the API), their people (Contacts) and the pipeline (Deals). Bring in those three; activities and emails stay in Freshsales unless the person asks for a summary as a note.

## Read

If your assistant has a Freshsales connector, read with the person's own sign-in; Freshsales applies their role and territory, so say if they cannot see every record.

| Freshsales object | Crail type | Key fields |
|---|---|---|
| Sales account | company | name, website, country, address, city, zipcode, owner_id |
| Contact | person (`customer_contact`) | first_name, last_name, email, work_number or mobile_number, job_title, sales_accounts |
| Deal | deal | name, deal_stage_id, deal_pipeline_id, amount, currency_id, probability, expected_close, sales_account_id, deal_reason_id (lost) |

Each record has a numeric id; use it as `external_id`. Stage, pipeline and currency come as ids: read the selector lists once to turn them into names.

## Changes since last time

Cursor: `updated_at`. Read views sorted by updated_at descending and stop at the cursor `source_status` shows, or use a filtered search on updated_at where the connector supports it. Deleted records are missed; a periodic full `reconcile_run` catches them.

## Without a connector

Export from each module's list view or from the admin's data export (typically Admin Settings → Export, or a list view's export action; names vary by plan and version). The export arrives as CSV, sometimes by email. Run `import_analyse` on accounts first, then contacts and deals.

## Matching

- company: domain of website, then name (to review).
- person: email.
- deal: id only, linked with `deal_with` to the sales account.
- Stages are configurable per pipeline; map each to lead, qualified, proposal, negotiation, won or lost with the person once. Closed won and closed lost stages map to won and lost.

## Field authority (coexist)

Freshsales should own deal stage, amount, probability, expected close and owner, plus contact details. Crail can own commitments to the customer, decisions and agreements.

## Reconcile

- Counts: accounts, contacts, open deals.
- Totals: open pipeline (amount of deals not won or lost) per currency.

## Edge cases

- A contact can belong to several accounts; link `works_at` to each, with the primary first.
- Freshsales Suite bundles chat and support data; leave those out here and use the Freshdesk profile for tickets.
- Custom fields usually appear under a custom_field object with cf_ names; let `import_analyse` propose them.
