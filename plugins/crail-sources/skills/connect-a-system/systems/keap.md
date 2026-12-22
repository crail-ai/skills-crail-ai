# Keap

Category: CRM and sales · Comes in as: company, person, deal · Field map: [keap.json](keap.json) · [All systems](INDEX.md)

## What matters here

Keap (formerly Infusionsoft) is a CRM and marketing tool for small businesses. Its centre is the Contact, often a consumer, optionally linked to a Company; the pipeline is held as Opportunities (deals). Keap also takes orders and payments; if those matter, bring them from the payment processor or accounting system instead, where the totals reconcile.

## Read

If your assistant has a Keap connector, read with the person's own sign-in and user permissions.

| Keap object | Crail type | Key fields |
|---|---|---|
| Company | company | company_name, website, address.country_code / line1 / locality / postal_code |
| Contact | person (`customer_contact`) | given_name, family_name, email_addresses (EMAIL1), phone_numbers (PHONE1), job_title, company.id, tag ids |
| Opportunity | deal | opportunity_title, stage.name, projected_revenue_high or low, estimated_close_date, contact.id, user (owner) |

Ids are numeric; use them as `external_id`.

## Changes since last time

Cursor: `last_updated` (contacts) and the opportunity's last updated time where shown. Keap's contact listing supports a since or until filter on last update in its REST API; use it if the connector exposes it. Otherwise re-read and let unchanged records be skipped.

## Without a connector

Contacts, companies and opportunities export to CSV from their list views (typically the Actions or export menu on a saved search; names vary by plan and version, and Max Classic differs from Keap Pro). Export companies, then contacts, then opportunities, and run `import_analyse`.

## Matching

- company: domain of website, then name (to review).
- person: email.
- deal: id, linked with `deal_with` to the contact's company. Opportunities on consumer contacts without a company: ask whether to bring them in at all.
- Stage: the pipeline stage names map to lead, qualified, proposal, negotiation, won or lost. Agree the table once.

## Field authority (coexist)

Keap should own contact details, tags, opt-in status and opportunity stage. Crail can own commitments, decisions and agreements.

## Reconcile

- Counts: companies, contacts brought in, open opportunities.
- Totals: open pipeline (projected revenue) in the account's currency.

## Edge cases

- Email opt-in status (marketable, unsubscribed) stays in Keap; never override it from Crail.
- Many contacts are list subscribers rather than customers. Bring in only those linked to a company or opportunity, unless they match a customer already in Crail.
- Keap has one currency per account; set currency from the account's settings.
