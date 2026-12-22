# Zoho CRM

Category: CRM and sales · Comes in as: company, person, deal, product · Field map: [zoho-crm.json](zoho-crm.json) · [All systems](INDEX.md)

## What matters here

Zoho CRM holds the customer list (Accounts), the people at those customers (Contacts), the pipeline (Deals) and often a product catalogue (Products). Leads are people not yet qualified; bring them in only if the person asks, as they are usually noisy and personal.

## Read

If your assistant has a Zoho CRM connector, read with the person's own sign-in; Zoho applies their role and profile permissions, so the import covers what they can see. Say so in the report if they cannot see the whole organisation's records.

| Zoho module | Crail type | Key fields |
|---|---|---|
| Accounts | company | Account_Name, Website, Billing_Country, Billing_Street/City/Code, Account_Type, Owner |
| Contacts | person (`customer_contact`) | First_Name, Last_Name, Email, Phone, Title, Account_Name (lookup) |
| Deals | deal | Deal_Name, Stage, Amount, Currency, Probability, Closing_Date, Account_Name (lookup), Lost reason |
| Products | product | Product_Name, Product_Code, Unit_Price, Product_Active |

Every record has an `id` (use it as `external_id`) and `Modified_Time`.

## Changes since last time

Cursor: `Modified_Time`. Ask for records modified after the cursor `source_status` shows (Zoho's API supports an If-Modified-Since style filter; connectors may expose it as a "modified since" option or a search on Modified_Time). Deleted records do not appear in a modified-since read; a periodic full `reconcile_run` catches them.

## Without a connector

An admin can export each module to CSV (typically Setup → Data Administration → Export, or a module list view's export action; names vary by edition). Export Accounts before Contacts and Deals so the account names in the lookups can be linked. Run `import_analyse` on each file and confirm the mapping it proposes.

## Matching

- company: website domain, then account name (name-only matches go to review).
- person: email.
- deal: Zoho id only; deals are linked to their company with `deal_with`.
- Stages are customisable per layout and pipeline. Map each stage name to Crail's lead, qualified, proposal, negotiation, won or lost with the person once, and keep that table in the field map.

## Field authority (coexist)

Zoho CRM should own deal stage, amount, probability and expected close, the account owner and contact details. Crail can own commitments made to the customer, decisions and agreements signed outside the CRM.

## Reconcile

- Counts: accounts, contacts, deals.
- Totals: open pipeline (`amount` of deals not won or lost), split by currency.

## Edge cases

- Multi-currency organisations store Amount in the deal's currency plus an exchange rate; reconcile per currency, never summed across currencies.
- Account_Name on a Contact or Deal is a lookup object (id and name): link by its id.
- Custom modules and fields are common; propose them through `import_analyse` rather than assuming them.
- Zoho data centres differ by region (.com, .eu, .in, .com.au); the instance is the organisation's own domain.
