---
name: source-hubspot
description: Bring HubSpot companies, contacts and support tickets into Crail alongside HubSpot, matched to other systems. Use when customer records or tickets live in HubSpot, or to sync HubSpot.
---

# HubSpot → Crail

Follow **connect-a-system** with these specifics. HubSpot remains the source of truth; never write to HubSpot here. Crail never asks for HubSpot logins, private app tokens or API keys: read through the person's own HubSpot connector, or from exports they download.

## Read

Use the HubSpot connector available to you. Read companies and contacts with the properties listed in [field-map.json](field-map.json), and tickets if the person wants them (Service Hub). For a re-run, read only records with `hs_lastmodifieddate` after the last import date the user gives (or the date of the most recent `import` entry in a company's `object_timeline`).

## Register

`source_register` with `system: "hubspot"`, `instance`: the portal's domain or id, `object_types: ["company", "person"]` (add `"case"` when tickets come in), `sync_expected_hours: 24`, and this `field_map` (HubSpot property → Crail attribute):

```json
{"company": {"name": "name", "domain": "domain", "website": "website", "country": "country", "address": "address", "hs_object_id": null, "hs_lastmodifieddate": null},
 "person": {"email": "email", "phone": "phone", "jobtitle": "job_title", "hs_object_id": null, "lastmodifieddate": null}}
```

## Send

- **Companies** first: `source_ingest` `type: "company"`, `external_id` = `hs_object_id`. Set `roles` to `["customer"]` when `lifecyclestage` is `customer`, otherwise `["prospect"]`.
- **Contacts**: `type: "person"`, `external_id` = `hs_object_id`, `full_name` = firstname + " " + lastname, `relationship: "customer_contact"`, and `links: [{"rel_type": "works_at", "external_id": "<associated company id>"}]`.
- `cursor`: the largest `hs_lastmodifieddate` you read. On the next run, read only records modified after the cursor `source_status` shows.
- **Tickets** (only if the person wants them): they need `case` (pack `support`); if `schema_discover` does not show it, preview `pack_install` with `pack_id: "support"` and `dry_run: true`, and install once the person agrees (owners, admins and schema editors only). Read open tickets (and recently closed ones if asked) with the ticket properties in the field map. `type: "case"`, `external_id` = `hs_object_id`, `number` the ticket id, `subject`, `status` from the ticket's pipeline stage, mapped once with the person (default pipeline: New to `new`, Waiting on contact to `waiting`, Waiting on us to `open`, Closed to `closed`; custom pipelines and stages differ), `priority` from `hs_ticket_priority` (LOW, MEDIUM, HIGH, URGENT to `low`, `normal`, `high`, `urgent`), `channel` from the ticket's Source property (email, chat, form, phone), `category` from `hs_ticket_category`, `opened_at` `createdate`, `resolved_at` `closed_date`, and `first_response_at` from the first agent reply date property where the portal has it. `links`: `{"rel_type": "case_for", "external_id": "<associated company id>"}` and `{"rel_type": "raised_by", "external_id": "<associated contact id>"}`. The ticket's `content` and its emails stay in HubSpot. Then offer **support-cases** (crail-crm) to set response and resolution times as commitments.
- Deals are brought in by the CRM pack, not here.

## Check

`reconcile_run` for `company` and `person` (and `case`, open tickets) with the full lists you read. Report anything missing on either side with the record ids.
