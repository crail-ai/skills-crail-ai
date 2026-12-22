---
name: source-pipedrive
description: Bring Pipedrive organisations, people and deals into Crail alongside Pipedrive, matched to other systems. Use when the user says sales runs in Pipedrive or asks to sync Pipedrive.
---

# Pipedrive → Crail

Follow **connect-a-system** with these specifics; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-pipedrive"`). Pipedrive stays the source of truth; never write to it here.

Crail never asks the person to sign in to Pipedrive and never holds its credentials. If your assistant has a Pipedrive connector, the person signs in there with their own Pipedrive permissions. If it has none, ask for exports of organisations, people and deals (Pipedrive exports each list as CSV or Excel). Never ask for passwords or API tokens.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. Deals need `deal` (pack `crm`); if it is missing, preview `pack_install` with `pack_id: "crm"` and `dry_run: true` and install once the person agrees (owners, admins and schema editors only). Without it, bring in organisations and people only.
- `source_status`: reuse an existing Pipedrive connection and its cursor.
- Read the pipelines and stages first: deals carry a stage id, not a name.

## 2. Read

| Object | Fields | Incremental field |
|---|---|---|
| Organizations | id, name, address (country only), website if a custom field holds it, owner_id | update_time |
| Persons | id, name, primary email, primary phone, org_id | update_time |
| Deals | id, title, value, currency, status (open, won, lost), stage_id, pipeline_id, probability, expected_close_date, lost_reason, org_id | update_time |
| Stages | id, name, pipeline_id, order | none: read in full |

Leave out notes, activities, emails and secondary personal contact details. The mapping is in [field-map.json](field-map.json).

## 3. Register

`source_register` with `system: "pipedrive"`, `instance`: the company domain (for example `acme.pipedrive.com`), `object_types: ["company", "person", "deal"]`, `sync_expected_hours: 24`, and the `field_map` from field-map.json.

## 4. Send

In this order, up to 1,000 records per `source_ingest` call:

1. **Organizations** as `company`, `external_id` the id. `roles`: `customer` if they have a won deal, otherwise `prospect`.
2. **Persons** as `person`, `external_id` the id, `relationship: "customer_contact"`, linked `works_at` their `org_id`.
3. **Deals** as `deal`, `external_id` the id, `name` from `title`, `amount` from `value`, linked `deal_with` their `org_id`. Stage: `won` and `lost` from `status`; for open deals, map stage names to `lead`, `qualified`, `proposal` or `negotiation` with the person.

Pass `cursor` (the largest `update_time`) and `query`. Large exports: `source_upload_url` with `purpose: "records"`, the `source_id`, `type` and `id_column`, then `upload_status`. If `to_review` is above zero, go through `object_match_review`.

Won deals are handed over in **kick-off-deal** (crail-crm).

## 5. Keep it in step

- Next time read only records with `update_time` after the cursor `source_status` shows.
- If your assistant can run scheduled or recurring tasks, offer one that runs this Skill daily. Otherwise the person re-runs it; Crail flags Pipedrive as stale when a sync is late.
- Changes made through Crail to fields Pipedrive owns become external actions: make each in Pipedrive only with the person's agreement, then `external_action_confirm`.

## 6. Check

`reconcile_run` for `company`, `person` and `deal` with complete snapshots and `totals: ["amount"]` for `deal`. Compare open pipeline per currency with Pipedrive's own deals report on the same day.
