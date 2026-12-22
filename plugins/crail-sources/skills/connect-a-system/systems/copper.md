# Copper

Category: CRM and sales · Comes in as: company, person, deal · Field map: [copper.json](copper.json) · [All systems](INDEX.md)

## What matters here

Copper is a CRM built around Google Workspace. It keeps Companies, People and Opportunities, plus Leads (unqualified) and Projects (post-sale work). Bring in companies, people and opportunities; leads and projects only if the person asks.

## Read

If your assistant has a Copper connector, read with the person's own sign-in; Copper's team permissions decide which records they can see.

| Copper object | Crail type | Key fields |
|---|---|---|
| Company | company | name, email_domain, websites[0].url, address.country / street / city / postal_code, assignee_id, contact_type_id |
| Person | person (`customer_contact`) | name, emails[0].email, phone_numbers[0].number, title, company_id |
| Opportunity | deal | name, pipeline_stage_id, status (Open, Won, Lost, Abandoned), monetary_value, monetary_unit, win_probability, close_date, company_id, loss_reason_id |

Each record has a numeric id; use it as `external_id`. Dates may arrive as Unix timestamps; convert them.

## Changes since last time

Cursor: `date_modified`. Copper's search endpoints can usually filter or sort by date_modified; read records modified after the cursor `source_status` shows. If the connector cannot filter, sort descending and stop at the cursor.

## Without a connector

Copper exports each record type to CSV (typically Settings → Export, or the list view's export action; names vary by plan and version). Export companies, people and opportunities, then run `import_analyse` on each.

## Matching

- company: email_domain, then domain of the website, then name (to review).
- person: email.
- deal: id only, linked with `deal_with` to company_id.
- Stage: status Won → won, Lost or Abandoned → lost; open opportunities map their pipeline stage name to lead, qualified, proposal or negotiation. Agree the table once.

## Field authority (coexist)

Copper should own opportunity stage, value, probability and close date, the assignee, and contact details. Crail can own commitments, decisions and agreements.

## Reconcile

- Counts: companies, people, open opportunities.
- Totals: open pipeline (monetary_value of open opportunities) per currency.

## Edge cases

- contact_type_id (for example Customer, Potential customer, Partner) sets roles; read the contact types list once to get the names.
- Copper can create people automatically from Gmail activity; many may be one-off correspondents. Bring in only those linked to a company, unless the person asks.
- Custom fields come as custom_fields with definition ids; read the definitions once.
