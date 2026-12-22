---
name: source-bamboohr
description: Bring the minimum from BambooHR into Crail - employees' work details, start dates for onboarding and who they report to. Use when the user says people records live in BambooHR or asks to sync it.
---

# BambooHR → Crail

Follow **connect-a-system** with these specifics; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-bamboohr"`). BambooHR stays the HR system of record; never write to it here.

Crail never asks the person to sign in to BambooHR and never holds its credentials. If your assistant has a BambooHR connector, the person signs in there with their own BambooHR access level, so you see only what they are allowed to see. If it has none, ask for an export of a custom report with only the fields below. Never ask for passwords or API keys.

## Keep it minimal

Crail needs to know who works here, how to reach them at work, what they do and who they report to. Nothing else.

- **Bring in:** display name, work email, job title, department, employment status, start date (only to plan onboarding), manager.
- **Never bring in:** salary or pay, date of birth, home address, personal email or phone, national insurance or social security numbers, bank details, gender, ethnicity, health, absence reasons, performance notes, emergency contacts, photos. Map these to `null` in the `field_map` so they are never stored, even if an export includes them.
- `full_name` and `email` are personal fields: Crail encrypts them per person, and `subject_erase` removes them. Do not copy names into non-personal fields such as titles or notes.

This needs someone with the `people` role, an admin or an owner. Check with `whoami`; if the person has none of these, stop and name who to ask.

## 1. Before you start

- `organisation_describe`, then `schema_describe` for `person`. Employees are the starter `person` type with `relationship: "employee"` (or `contractor`).
- Start date and manager: check `schema_describe` and `schema_discover` for a start-date field on `person` and a reporting-line relationship (for example `reports_to`). If they do not exist, ask an admin whether to add them (`schema_define` for a `start_date` field marked personal, `relationship_type_define` for `reports_to` from person to person). Without them, use start dates only to plan onboarding and leave the reporting line out.
- `source_status`: reuse an existing BambooHR connection and its cursor.

## 2. Read

| Field (BambooHR) | Crail |
|---|---|
| id | `external_id` |
| displayName, or firstName + lastName | `full_name` (personal) |
| workEmail | `email` (personal) |
| jobTitle | `job_title` |
| department | the person's team (see step 4) |
| status, employmentHistoryStatus | `relationship` `employee` or `contractor`; inactive people are archived, not imported |
| hireDate | start date, if the field exists |
| supervisorEId | reporting line, if the relationship exists |
| lastChanged | cursor |

Use the changed-since filter on re-runs. The mapping is in [field-map.json](field-map.json).

## 3. Register

`source_register` with `system: "bamboohr"`, `instance`: the company subdomain, `object_types: ["person"]`, `sync_expected_hours: 24`, and the `field_map` from field-map.json, with every sensitive field mapped to `null`.

## 4. Send

1. Show the count and three example records, then ask once.
2. `source_ingest` `type: "person"`, `external_id` the BambooHR id. People are matched by work email to records already in Crail.
3. Reporting line, if the relationship exists: `links: [{"rel_type": "reports_to", "external_id": "<supervisorEId>"}]`. Send managers before their reports, or send everyone, then send the links in a second pass.
4. Departments: compare with teams from `identity_memberships`. Do not invite anyone or change teams here; suggest **onboard-employee** for people who are not yet in Crail.
5. Leavers (status inactive): ask before archiving their person record with `object_update` (`archive: true`). Removing their Crail access is for an admin.

Pass `cursor` (the largest `lastChanged`) and `query` (the report used).

## 5. Start dates

People whose start date is in the future are new starters. List them for the person and offer **onboard-employee** for each. Do not create onboarding commitments from here.

## 6. Keep it in step

- Next time read only employees changed after the cursor `source_status` shows.
- If your assistant can run scheduled or recurring tasks, offer one that runs this Skill each morning, so new starters and leavers appear quickly. Otherwise the person re-runs it; Crail flags BambooHR as stale when a sync is late.

## 7. Check

`reconcile_run` for `person` with the complete list of active employees from BambooHR (ids and work emails only). Compare the count with BambooHR's headcount on the same day. Report missing people by id, never by listing personal details in a shared note.
