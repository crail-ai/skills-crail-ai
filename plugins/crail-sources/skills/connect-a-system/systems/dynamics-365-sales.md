# Microsoft Dynamics 365 Sales

Category: CRM and sales · Comes in as: company, person, deal, product · Field map: [dynamics-365-sales.json](dynamics-365-sales.json) · [All systems](INDEX.md)

## What matters here

Dynamics 365 Sales keeps customers (Accounts), the people at them (Contacts), the pipeline (Opportunities) and a product catalogue (Products, with price lists). Leads are unqualified people and companies; bring them in only if the person asks. Data lives in Microsoft Dataverse, so table and column names are the Dataverse logical names.

## Read

If your assistant has a Dynamics 365 or Dataverse connector, read with the person's own sign-in; Dynamics applies their security roles and business units, so the import covers what they can see. Say so in the report if that is not the whole organisation.

| Dataverse table | Crail type | Key columns |
|---|---|---|
| account | company | name, websiteurl, address1_country, address1_line1/city/postalcode, customertypecode, ownerid |
| contact | person (`customer_contact`) | firstname, lastname, emailaddress1, telephone1, jobtitle, parentcustomerid |
| opportunity | deal | name, salesstagecode or stepname, statecode, estimatedvalue, transactioncurrencyid, closeprobability, estimatedclosedate, parentaccountid |
| product | product | name, productnumber, price (from the default price list), statecode |

Each row has a GUID id (accountid, contactid, opportunityid, productid): use it as `external_id`.

## Changes since last time

Cursor: `modifiedon`. Ask for rows with modifiedon after the cursor `source_status` shows (an OData filter such as modifiedon gt the cursor, where the connector allows filters). Dataverse change tracking may also be available if the admin has enabled it per table; do not rely on it. Deleted rows do not appear; a periodic full `reconcile_run` catches them.

## Without a connector

Export each view to Excel from the list (an Export to Excel action on the command bar; names vary by version and app). Use a view with the columns above and all rows, not just "My" records. An admin can also use the Data Management export or Advanced Find. Export accounts first, then contacts and opportunities, run `import_analyse` on each file and confirm the mapping.

## Matching

- company: domain of websiteurl, then name (name-only goes to review).
- person: emailaddress1.
- deal: GUID only; linked with `deal_with` to parentaccountid.
- Stage: statecode Won or Lost decides won/lost; open opportunities map their sales stage or business process stage to lead, qualified, proposal or negotiation. Agree the table with the person once.

## Field authority (coexist)

Dynamics should own opportunity stage, estimated value, probability and close date, account ownership and contact details. Crail can own commitments to the customer, decisions and agreements signed outside the CRM.

## Reconcile

- Counts: active accounts, active contacts, open opportunities.
- Totals: open pipeline (estimatedvalue of open opportunities) per currency.

## Edge cases

- Lookups (parentcustomerid, parentaccountid) return an id plus a type: a contact's parent can be another contact; link only when the type is account.
- Several environments (production, sandbox) can exist; register only production, as its own instance URL.
- Many organisations use custom tables and columns (prefixed with a publisher prefix such as new_); let `import_analyse` propose them.
- estimatedvalue is in the opportunity's transaction currency; the _base columns are in the organisation's base currency. Reconcile per currency.
