---
name: source-asana
description: Bring Asana projects into Crail, and track dated tasks that are real promises as commitments. Use when the user says work is planned in Asana or asks which Asana deadlines we owe.
---

# Asana → Crail

Follow **connect-a-system** with these specifics; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-asana"`) and **review-commitments**. Asana stays where the work is planned; never write to Asana here.

Crail never asks the person to sign in to Asana and never holds its credentials. If your assistant has an Asana connector, the person signs in there with their own permissions. If it has none, ask for a CSV export of each project that matters. Never ask for passwords or access tokens.

Not every task is a promise. Bring in the projects, and only the dated tasks that someone outside the team relies on.

## 1. Before you start

- `organisation_describe`. Projects use the starter `project` type; promises become commitments.
- `source_status`: reuse an existing Asana connection and its cursor.
- Ask which workspace and projects matter, and what marks a promise: a milestone task, a tag (for example `customer-commitment`), a custom field, or a section such as "Client deliverables".

## 2. Read

| Object | Fields | Incremental field |
|---|---|---|
| Projects | gid, name, owner (email), start_on, due_on, archived, current_status (on track, at risk, off track), team | modified_at |
| Tasks in those projects that match the promise rule | gid, name, resource_subtype (milestone or default), assignee (email), due_on, completed, completed_at, tags, the agreed custom field, permalink_url, modified_at | modified_at |

Leave out task notes, comments, attachments and followers. The mapping is in [field-map.json](field-map.json).

## 3. Register

`source_register` with `system: "asana"`, `instance`: the workspace name, `object_types: ["project"]`, `sync_expected_hours: 24`, and the `field_map` from field-map.json.

## 4. Send projects

`source_ingest` `type: "project"`, `external_id` the project gid, `start_date` from `start_on`, `end_date` from `due_on`. `status`: `done` if archived, `on_hold` if the person says so, otherwise `active`. When `current_status` is "at risk" or "off track", record the status update as a `note` linked `about` the project (provenance `kind: "import"`) and mention it in the report. Link the owner `owned_by` and the customer `for_customer` (with `relationship_link`) when known.

## 5. Track promises as commitments

1. List the tasks that match the rule: name, assignee, due date, customer if any.
2. Show the list and ask once. Only confirmed items become commitments.
3. For each, `commitment_create` with `title` the task name, `kind: "deliver"` and `direction: "we_owe"` with `counterparty_id` when owed to a customer, otherwise `kind: "task"` and `direction: "internal"`; `owner_id` the assignee (`identity_resolve` by email); `due` from `due_on`; `subject_id` the project record; `details: {"asana": "<task gid>", "url": "<permalink>"}`; `idempotency_key` `asana:<workspace>:<task gid>`; provenance `kind: "import"`.
4. Already recorded (`commitment_outstanding` with `subject_id` the project)? `commitment_update` the `due` if the date moved and tell the owner.

## 6. Keep it in step

- Next time read only projects and tasks with `modified_at` after the cursor `source_status` shows; pass the new `cursor` to `source_ingest`.
- A completed task: `commitment_fulfil` with evidence `asana:<task gid>` and `completed_at`. A deleted task: `commitment_cancel` with `confirm: false` first.
- If your assistant can run scheduled or recurring tasks, offer one that runs this Skill each morning. Otherwise the person re-runs it; Crail flags Asana as stale when a sync is late.

## 7. Check

`reconcile_run` for `project` with the full project list. Compare open promise tasks with open commitments carrying `details.asana` for the same projects, and list any mismatch.
