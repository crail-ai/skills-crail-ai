# SugarCRM

Category: CRM and sales · Comes in as: company, person, deal · Field map: [sugarcrm.json](sugarcrm.json) · [All systems](INDEX.md)

## What matters here

SugarCRM (Sugar Sell, Sugar Enterprise) keeps Accounts, Contacts and Opportunities, with Leads for unqualified prospects and often Quotes and Revenue Line Items. Bring in accounts, contacts and opportunities; leads only if the person asks.

## Read

If your assistant has a SugarCRM connector, read with the person's own sign-in; Sugar's teams and roles decide what they can see.

| Sugar module | Crail type | Key fields |
|---|---|---|
| Accounts | company | name, website, billing_address_country / street / city / postalcode, account_type, assigned_user_id |
| Contacts | person (`customer_contact`) | first_name, last_name, email1 (primary email), phone_work, title, account_id |
| Opportunities | deal | name, sales_stage (or sales_status with Revenue Line Items), amount, currency_id, probability, date_closed, account_id, lead_source |

Records have GUID ids: use them as `external_id`.

## Changes since last time

Cursor: `date_modified`. Sugar's REST filter API supports conditions on date_modified (for example greater than the cursor), where your connector passes filters. Deleted records carry a deleted flag on some reads; otherwise the periodic `reconcile_run` finds them.

## Without a connector

List views can export selected or all records to CSV (typically the bulk action menu, Export; an admin may need to allow it; names vary by version and edition). Export accounts first, then contacts and opportunities, and run `import_analyse`.

## Matching

- company: domain of website, then name (to review).
- person: email.
- deal: GUID, linked with `deal_with` to account_id.
- Stage: Closed Won → won, Closed Lost → lost; Prospecting → lead, Qualification and Needs Analysis → qualified, Value Proposition, Id. Decision Makers and Proposal/Price Quote → proposal, Perception Analysis and Negotiation/Review → negotiation. Customised dropdowns need the person's confirmation.

## Field authority (coexist)

Sugar should own opportunity stage, amount, probability and close date, account assignment and contact details. Crail can own commitments, decisions and agreements.

## Reconcile

- Counts: accounts, contacts, open opportunities.
- Totals: open pipeline (amount of open opportunities) per currency; Sugar also keeps amount_usdollar in the base currency.

## Edge cases

- In Sugar Sell with Revenue Line Items, the opportunity's stage and amount roll up from its line items; read the rolled-up values.
- Sugar runs in the cloud or on the organisation's own servers; the instance is its site URL.
- Custom fields end in _c; let `import_analyse` propose them.
