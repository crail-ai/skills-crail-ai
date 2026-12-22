---
name: source-salesforce
description: Bring Salesforce accounts, contacts, opportunities, quotes, products with price books, contracts and cases into Crail alongside Salesforce. Use when sales or service runs in Salesforce.
---

# Salesforce → Crail

Follow **connect-a-system** with these specifics; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-salesforce"`). Salesforce stays the source of truth for the fields it owns; never write to it here except to carry out an approved external action (step 6).

Crail never asks the person to sign in to Salesforce and never holds its credentials. If your assistant has a Salesforce connector, the person signs in there with their own Salesforce permissions, so you see only what they can see. If it has none, ask for report exports as CSV (accounts, contacts, opportunities, and as needed quotes, products with their price book entries, contracts and cases). Never ask for passwords, security tokens or API keys.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. Accounts and contacts use the starter `company` and `person` types, products the starter `product` type and contracts the starter `agreement` type.
- Opportunities need `deal` (pack `crm`), quotes need `quote` (pack `order-to-cash`) and cases need `case` (pack `support`). If one is missing, preview `pack_install` with that `pack_id` and `dry_run: true`, and install once the person agrees (owners, admins and schema editors only). Without it, leave that object out.
- `source_status`: reuse an existing Salesforce connection and its cursor.
- Ask whether the person's view covers the whole organisation's data. If their role sees only their own accounts, say the import will be partial.
- Ask which objects they want: accounts, contacts and opportunities by default; quotes, products, contracts and cases only if they use them in Salesforce (Quotes and Contracts are features an org may not have enabled; Cases are usually Service Cloud).

## 2. Read

Objects, fields, filters, stage and status mappings and the incremental field are in [queries.md](queries.md); the mapping is in [field-map.json](field-map.json). Read about 20 of each first and show the mapping, including how your stage names map to Crail's, and how quote and contract statuses map.

## 3. Register

`source_register` with `system: "salesforce"`, `instance`: the org's My Domain or org id, `object_types` from `["company", "person", "deal", "quote", "product", "agreement", "case"]` (only the ones agreed and installed), `sync_expected_hours: 24`, and the `field_map` from field-map.json, with the custom contract fields agreed in step 4 added under `agreement`.

Mode: `mirror` (the default) when Crail only reads. Use `coexist`, with `field_authority` as in step 6, when colleagues will update deals in Crail and want Salesforce kept in step.

## 4. Send

In this order, up to 1,000 records per `source_ingest` call:

1. **Accounts** as `company`, `external_id` the 18-character `Id`. `roles`: `customer` when `Type` is a customer type, `partner` for partners, otherwise `prospect` (confirm with the person what their `Type` values mean).
2. **Contacts** as `person`, `external_id` `Id`, `full_name` from `FirstName` and `LastName`, `relationship: "customer_contact"`, linked `{"rel_type": "works_at", "external_id": "<AccountId>"}`. Only work email, phone and title.
3. **Products** as `product`, `external_id` the `Product2` `Id`. `prices`: one entry per active price book entry, in every price book and currency the person wants (`price_list` the price book's `Name`, `currency` `CurrencyIsoCode`, `unit_price` `UnitPrice`). `unit_price` and `currency` stay the default: the standard price book entry in the currency agreed with the person. See queries.md.
4. **Opportunities** as `deal`, `external_id` `Id`, linked `{"rel_type": "deal_with", "external_id": "<AccountId>"}`. Stage from the agreed mapping.
5. **Quotes** as `quote`, `external_id` `Id`, `number` from `QuoteNumber`, linked `{"rel_type": "quote_for", "external_id": "<AccountId>"}`. Status from the agreed mapping.
6. **Contracts** as `agreement`, `external_id` `Id`, linked `{"rel_type": "party_to", "external_id": "<AccountId>", "reverse": true}`. Status from the agreed mapping; `start_date` from `StartDate`; `end_date` from `EndDate`, or, where `EndDate` is empty, `StartDate` plus `ContractTerm` months (say which records were worked out). Salesforce has no standard field for contract value, notice period or renewal terms (`OwnerExpirationNotice` is a reminder, not the notice period). Ask the person once which fields hold them: usually custom fields (ending `__c`) such as a contract value, a notice period in days, or an auto-renewal flag; read a few records to check the values make sense (a notice period in days, not months). Map them to `value`, `notice_period_days` and `renewal`, and save the mapping in the source's `field_map` by registering again (step 3), for example `{"agreement": {"Contract_Value__c": "value", "Notice_Period_Days__c": "notice_period_days"}}`, so later runs use it without asking. Fields the person cannot name stay empty.
7. **Cases** as `case`, `external_id` `Id`, `number` `CaseNumber`, `subject` `Subject`, linked `{"rel_type": "case_for", "external_id": "<AccountId>"}` and, where `ContactId` is set, `{"rel_type": "raised_by", "external_id": "<ContactId>"}`. Status and priority from the agreed mappings; `opened_at` `CreatedDate`, `resolved_at` `ClosedDate`, `channel` from `Origin`, `category` from `Type` or `Reason` as the person prefers. Leave `Description` and case comments in Salesforce unless the person wants a one-line summary. Then offer **support-cases** (crail-crm) to set response and resolution times as commitments; Salesforce entitlements and milestones, where used, are the service levels to start from.

Pass `cursor` (the largest `SystemModstamp` you read) and `query` (the SOQL or report name). For large exports, `source_upload_url` with `purpose: "records"`, the `source_id`, `type` and `id_column: "Id"`, then check `upload_status`. If `to_review` is above zero, go through `object_match_review`; `object_match` explains a likely duplicate.

Won deals are handed over in **kick-off-deal** (crail-crm); do not create agreements or commitments from opportunities here.

### Contracts: renewal and notice dates

Do not create commitments from this Skill. Once contracts are recorded, offer the crail-legal Skills:

- **renewals-and-notices** for agreements with an end date, so the last day to give notice and the renewal decision become commitments with owners;
- **extract-obligations** for contracts whose signed document the person can share (from Salesforce Files through the connector, or a download), stored with `document_store` and `kind: "contract"` against the agreement.

## 5. Keep it in step

- Next time read only records with `SystemModstamp` after the cursor `source_status` shows. Deleted records: if your connector can read them, archive the matching Crail records with the person's agreement.
- If your assistant can run scheduled or recurring tasks, offer one that runs this Skill daily. Otherwise the person re-runs it; Crail flags Salesforce as stale when a sync is late.

## 6. Coexist: who owns what, and writing back

Salesforce stays the truth for selling; Crail holds what other teams add. Set `source_field_authority` (or `field_authority` at registration) with the person:

| Crail type | Salesforce owns | Crail owns |
|---|---|---|
| `deal` | `name`, `stage` (StageName), `amount` (Amount), `currency`, `expected_close` (CloseDate), `probability`, `source` | `lost_reason` (unless the org has a loss-reason field the person maps), notes, commitments, approvals, links to projects and agreements |
| `company`, `person` | every mapped field | `roles` beyond customer and prospect (for example `supplier`), notes |
| `product`, `quote` | every mapped field, including `prices` | notes |
| `agreement` | `title`, `status`, `start_date`, `end_date`, `currency`, and `value`, `notice_period_days` or `renewal` where mapped from a custom field | the same three when not mapped, `payment_terms_days`, commitments, obligations, documents |
| `case` | `number`, `subject`, `status`, `priority`, `channel`, `category`, `opened_at`, `resolved_at` | `first_response_at` (unless the org tracks it in a field the person maps), service-level commitments, notes |

Commitments, decisions and notes always live in Crail and are never written to Salesforce.

When a colleague changes a Salesforce-owned field through Crail (for example **crm-pipeline** moves a deal to `negotiation`), Crail keeps Salesforce's value and lists a pending external action. For each one in `external_action_pending`:

1. Check that your Salesforce connector can update records. If it is read-only, tell the person the change must be made in Salesforce by someone with access; once it is, read the record back and `external_action_confirm` with outcome `done` and `method: "manual"`.
2. Get the person's agreement for this record and say exactly what will change: map the Crail value back to Salesforce's own (`won` to the org's Closed Won stage, `lost` to Closed Lost, other stages by the agreed mapping in reverse), and include `CloseDate` and `Probability` if they changed too.
3. Update the Opportunity through the connector with the person's own permissions; change only the fields in the action.
4. Read the Opportunity back, then `external_action_confirm` with outcome `done`, `external_id` the Opportunity `Id`, `method: "connector"` and the values read back as the `response`.
5. If Salesforce refuses (a validation rule, a required field, no permission), `external_action_confirm` with outcome `failed` and Salesforce's message. Do not work round a validation rule.

## 7. Check

`reconcile_run` per type with complete snapshots: `company`, `person`, `product`, `agreement` and `case` (open cases) for counts; `deal` and `quote` with `totals: ["amount"]`. Then compare, on the same day:

- **Open pipeline per currency:** Crail's deals not won or lost against Salesforce's open opportunities (`IsClosed` false), summed per `CurrencyIsoCode`.
- **Won in the period:** Crail's `won` deals with `expected_close` in the period against Salesforce's won opportunities (`IsWon` true) with `CloseDate` in the period, per currency.

Report differences with record ids.
