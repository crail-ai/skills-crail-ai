# ActiveCampaign

Category: Marketing · Comes in as: person, company, deal · Field map: [activecampaign.json](activecampaign.json) · [All systems](INDEX.md)

## What matters here

ActiveCampaign combines email marketing with a light CRM: Contacts, Accounts (companies) and Deals in pipelines. Bring in accounts and deals as the sales picture, contacts that belong to an account or deal, and each contact's subscription status as read-only consent.

## Read

If your assistant has an ActiveCampaign connector, read with the person's own sign-in and user permissions.

| ActiveCampaign object | Crail type | Key fields |
|---|---|---|
| Account | company | name, accountUrl, owner, updated_timestamp |
| Contact | person (`customer_contact`) | email, firstName, lastName, phone, account (via account contacts), list statuses (subscribed, unsubscribed, bounced), udate |
| Deal | deal | title, value (in cents), currency, stage, status (0 open, 1 won, 2 lost), percent, nextdate or a close date field, account, owner, mdate |

Ids are numeric; use them as `external_id`.

## Changes since last time

Cursor: the record's updated time (udate for contacts, mdate for deals, updated_timestamp for accounts). Some list endpoints accept filters such as updated after a date; where your connector does not, re-read and let unchanged records be skipped.

## Without a connector

Contacts export to CSV from the contacts list (typically the Export action after a search or segment); deals export from the pipeline view; accounts from the accounts list. Names vary by plan and version. Run `import_analyse` on accounts first.

## Matching

- company: domain of accountUrl, then name (to review).
- person: email. Bring in contacts linked to an account or deal, or matching an existing person; leave list-only subscribers out unless the person asks.
- deal: id, linked with `deal_with` to the account.
- Stage: status 1 → won, 2 → lost; open deals map their stage title to lead, qualified, proposal or negotiation. Agree the table once.

## Field authority (coexist)

ActiveCampaign owns list subscription and unsubscribe status, always: Crail never changes or overrides them. It should also own deal stage, value and owner while it is the CRM.

## Reconcile

- Counts: accounts, matched contacts, open deals.
- Totals: open pipeline (value of open deals) per currency.

## Edge cases

- Deal values are in cents; divide by 100.
- A contact can be on many lists with different statuses; the most restrictive one is the consent to respect.
- Lead and engagement scores are model outputs; leave them out.
