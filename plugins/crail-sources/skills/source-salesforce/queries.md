# Salesforce: what to read

Standard object and field API names. Custom fields end in `__c`; bring them in only if the person asks and a Crail attribute exists for them.

| Object | Filter | Fields | Incremental field |
|---|---|---|---|
| Account | `IsDeleted = false` | Id, Name, Website, Type, Industry, BillingCountry, OwnerId | SystemModstamp |
| Contact | `IsDeleted = false`, `AccountId != null` | Id, FirstName, LastName, Email, Phone, Title, AccountId | SystemModstamp |
| Opportunity | first run: open, plus closed in the last 24 months | Id, Name, AccountId, StageName, Amount, CurrencyIsoCode (multi-currency orgs), Probability, CloseDate, IsClosed, IsWon, LeadSource, OwnerId | SystemModstamp |
| Product2 | `IsActive = true` on the first run (inactive products only if quotes or contracts refer to them) | Id, Name, ProductCode, Family, IsActive | SystemModstamp |
| Pricebook2 | `IsActive = true` (and the standard price book) | Id, Name, IsStandard, IsActive | SystemModstamp |
| PricebookEntry | `IsActive = true`, in the price books the person wants (all active ones by default) | Id, Product2Id, Pricebook2Id, Pricebook2.Name, Pricebook2.IsStandard, UnitPrice, CurrencyIsoCode, IsActive | SystemModstamp |
| Quote (if Quotes are enabled) | first run: not expired, plus created in the last 24 months | Id, Name, QuoteNumber, AccountId, OpportunityId, Status, ExpirationDate, TotalPrice, GrandTotal, Discount, CurrencyIsoCode, IsSyncing | SystemModstamp |
| Contract | `StatusCode != 'Draft'` unless the person wants drafts | Id, ContractNumber, AccountId, Status, StatusCode, StartDate, EndDate, ContractTerm, CurrencyIsoCode, OwnerId, plus the custom value, notice and renewal fields the person names (saved in the source's field map) | SystemModstamp |
| Case (if the org uses Cases) | first run: `IsClosed = false`, plus closed in the last 90 days if the person wants them | Id, CaseNumber, AccountId, ContactId, Subject, Status, IsClosed, Priority, Origin, Type, Reason, CreatedDate, ClosedDate, OwnerId, and EntitlementId where entitlements are used | SystemModstamp |

Example re-run query: `SELECT Id, Name, ... FROM Opportunity WHERE SystemModstamp > <cursor> ORDER BY SystemModstamp`.

Leave out: Leads (they are not yet customers), Activities and email bodies, personal mobile numbers, Contact birthdates and mailing addresses, quote and contract line items (the totals are enough), Contract `SpecialTerms` and `Description` (free text: the terms come from the signed document in **extract-obligations**), and case `Description`, comments, emails and feed items (the conversation stays in Salesforce).

## Products and prices

A Crail `product` keeps a default price (`unit_price` and `currency`) and a list of `prices`, one per price list and currency.

- **`prices`:** every active `PricebookEntry` in the price books the person wants, all active ones by default: `{"price_list": "<Pricebook2.Name>", "currency": "<CurrencyIsoCode>", "unit_price": <UnitPrice>}`. In a multi-currency org a price book has one entry per currency; bring each one in. Use the standard price book's name as Salesforce shows it (usually "Standard Price Book").
- **`unit_price` and `currency`:** the standard price book entry in the currency agreed with the person (usually the corporate currency). If the product has no entry in that currency, leave the default empty rather than converting.
- Inactive entries and inactive price books stay out unless quotes refer to them.
- Example: `SELECT Id, Product2Id, Pricebook2.Name, Pricebook2.IsStandard, UnitPrice, CurrencyIsoCode FROM PricebookEntry WHERE IsActive = true AND Pricebook2.IsActive = true` (the standard price book may show `IsActive` false in some orgs; include it by `IsStandard = true`).
- On a re-run, read entries with `SystemModstamp` after the cursor and send each changed product with its full `prices` list (read all entries for that product), so a removed entry disappears from Crail too.

`kind` comes from `Family` mapped with the person (`good`, `service` or `subscription`); leave it empty where no family fits.

## Contract dates, value and notice

- `end_date` is `EndDate`. Salesforce works it out from `StartDate` and `ContractTerm` (months) when a contract is saved; if it is empty, work it out the same way and say which contracts you worked out.
- **Value, notice period and renewal** have no standard fields. Ask the person which fields hold them; common custom fields are a contract value (currency field), a notice period (number of days, or months to convert to days with the person's agreement) and an auto-renew checkbox or picklist (`renewal`: `auto`, `manual` or `none`). Read a few contracts to check. Save the agreed fields in the source's `field_map` (`source_register` again with the same `system` and `instance`), for example `{"agreement": {"Contract_Value__c": "value", "Notice_Period_Days__c": "notice_period_days", "Auto_Renew__c": "renewal"}}`, and record anything converted (months to days, a checkbox to `auto` or `none`) in the mapping you show the person.
- `OwnerExpirationNotice` is the owner's reminder setting (15 to 120 days), not the contract's notice period: never map it to `notice_period_days`.

## Stage mapping

Salesforce stage names are set by each organisation. Agree a mapping with the person, for example:

| Salesforce | Crail `stage` |
|---|---|
| Prospecting | `lead` |
| Qualification, Needs Analysis | `qualified` |
| Proposal/Price Quote | `proposal` |
| Negotiation/Review | `negotiation` |
| `IsWon` true | `won` |
| `IsClosed` true and `IsWon` false | `lost` |

## Quote status

Salesforce's standard quote statuses, mapped to Crail `status` (confirm; orgs add their own):

| Salesforce | Crail `status` |
|---|---|
| Draft, Needs Review, In Review, Approved | `draft` |
| Presented | `sent` |
| Accepted | `accepted` |
| Rejected, Denied | `declined` |
| `ExpirationDate` passed and not accepted | `expired` |

`amount` is `TotalPrice` (after discounts, before tax and shipping), which is what the opportunity's amount follows when the quote is syncing; `GrandTotal` includes tax and shipping. `discount_percent` is `Discount`, `valid_until` is `ExpirationDate`. Crail has no link from a quote to a deal; the account link is enough to find it.

## Contract status

| Salesforce `StatusCode` | Crail `status` |
|---|---|
| Draft | `draft` |
| InApproval | `negotiating` |
| Activated | `active` |
| Terminated | `terminated` |
| Expired | `expired` |

`kind` is `customer_contract` unless the person says the org also records supplier contracts in Salesforce (then by record type). `OwnerExpirationNotice` is a reminder setting for the contract owner, not the contract's notice period: do not map it to `notice_period_days`.

## Case status and priority

Case statuses and priorities are set by each organisation; confirm the mapping. Standard values:

| Salesforce `Status` | Crail `status` |
|---|---|
| New | `new` |
| Working, Escalated | `open` |
| statuses the org uses for waiting on the customer (for example "Waiting on Customer") | `waiting` |
| `IsClosed` true | `closed` (or `resolved` for a status the org uses for solved but not yet closed) |

| Salesforce `Priority` | Crail `priority` |
|---|---|
| Low | `low` |
| Medium | `normal` |
| High | `high` |
| Critical or Urgent, where the org has one | `urgent` |

`channel` from `Origin` (Email, Phone, Web, Chat), lower-cased. Entitlements and milestones (`EntitlementId`, `CaseMilestone`), where used, show the service levels the customer has: give them to **support-cases** as the starting point rather than importing milestones.

## Owners

`OwnerId` is a Salesforce user. To link a record to its owner, resolve the owner's work email with `identity_resolve` and link `owned_by` their person record. Skip it if the owner is not in Crail.

## Reconcile

- Counts of accounts, contacts, opportunities, and of products, price book entries (as `prices` entries), quotes, contracts and open cases where brought in.
- Open pipeline: sum of `amount` for deals not won or lost, per currency, against Salesforce opportunities with `IsClosed = false`, summed per `CurrencyIsoCode` from the records you read. In a multi-currency org, aggregate SOQL and summary reports may convert amounts to one currency, so compare per currency from the records rather than against a converted total.
- Won in the period (by default this quarter): sum of `amount` for `won` deals with `expected_close` in the period, per currency, against opportunities with `IsWon = true` and `CloseDate` in the same period (for example `CloseDate = THIS_QUARTER`).
- Open quotes: sum of `amount` for quotes `sent` and not expired, per currency.
