# Close

Category: CRM and sales · Comes in as: company, person, deal · Field map: [close.json](close.json) · [All systems](INDEX.md)

## What matters here

In Close the main record is the Lead, which is a company (or a household), with Contacts nested inside it and Opportunities attached to it. Leads that have a won opportunity, or a customer status, are customers; the rest are prospects. Calls, emails and SMS stay in Close.

## Read

If your assistant has a Close connector, read with the person's own sign-in and the permissions of their role in the Close organisation.

| Close object | Crail type | Key fields |
|---|---|---|
| Lead | company | display_name, url, addresses[0].country / address_1 / city / zipcode, status_label |
| Contact (inside a lead) | person (`customer_contact`) | name, emails[0].email, phones[0].phone, title, lead_id |
| Opportunity | deal | note or lead name, status_type (active, won, lost), status_label, value (in cents), value_currency, confidence, date_won or expected date, lead_id, user_id |

Ids look like lead_..., cont_..., oppo_...; use them as `external_id`. Opportunity value is in the currency's smallest unit (divide by 100).

## Changes since last time

Cursor: `date_updated`. Close supports filtering on date_updated (for example in a search or Smart View query), so read leads and opportunities updated after the cursor `source_status` shows. Contacts change with their lead; re-read the contacts of updated leads.

## Without a connector

Leads, contacts and opportunities can be exported to CSV or JSON from search results or Smart Views (typically an Export action on the list; names vary by plan and version). Export all leads with their contacts, then opportunities, and run `import_analyse`.

## Matching

- company: domain of url, then a contact email domain when the lead has no url (ignore webmail), then name to review.
- person: email.
- deal: opportunity id, linked with `deal_with` to its lead.
- Stage: status_type won → won, lost → lost; active statuses map by status_label to lead, qualified, proposal or negotiation. Agree the table once.

## Field authority (coexist)

Close should own opportunity status, value, confidence and dates, lead status and contact details. Crail can own commitments, decisions and agreements.

## Reconcile

- Counts: leads, contacts, active opportunities.
- Totals: open pipeline (value of active opportunities) per currency; won value in the period.

## Edge cases

- Leads are often individuals for consumer businesses; when a lead has one contact and no url, ask whether it should be a person rather than a company.
- Opportunity value can be one-off, monthly or annual (value_period); convert to the agreed basis before totals and say which.
- Custom fields appear as custom.cf_... keys; let `import_analyse` propose them.
