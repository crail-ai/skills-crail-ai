---
name: source-jira
description: Bring Jira projects into Crail, and track dated issues that are real promises as commitments. Use when the user says delivery work is tracked in Jira or asks what Jira deadlines we owe.
---

# Jira → Crail

Follow **connect-a-system** with these specifics; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-jira"`) and **review-commitments**. Jira stays where the work is done; never write to Jira here.

Crail never asks the person to sign in to Jira and never holds its credentials. If your assistant has a Jira (Atlassian) connector, the person signs in there with their own permissions, so you see only the projects they can see. If it has none, ask for a CSV export of the issue search below. Never ask for passwords or API tokens.

Not every issue is a promise. Crail needs the projects and the few dated items someone outside the team is relying on, not the whole backlog.

## 1. Before you start

- `organisation_describe`. Projects use the starter `project` type; promises become commitments, not records.
- `source_status`: reuse an existing Jira connection and its cursor.
- Ask which Jira projects matter, and what marks a promise in this team: a label (for example `customer-commitment`), an issue type (Milestone, Epic with a due date), a fix version release date, or a linked customer field.

## 2. Read

What to request and the filters are in [queries.md](queries.md); the mapping is in [field-map.json](field-map.json).

## 3. Register

`source_register` with `system: "jira"`, `instance`: the site (for example `acme.atlassian.net`), `object_types: ["project"]`, `sync_expected_hours: 24`, and the `field_map` from field-map.json.

## 4. Send projects

`source_ingest` `type: "project"`, `external_id` the project key. `status`: `active` unless the project is archived (`done`). When the person names the customer, find it with `object_search` and `relationship_link` the project `for_customer` it. Link the project lead `owned_by` their person record if they are in Crail (`identity_resolve` by work email).

## 5. Track promises as commitments

1. From the issues that match the promise rule, build a list: key, summary, assignee, due date, customer (if any).
2. Show the list and ask once. Recording a promise is a commitment; only confirmed items go in.
3. For each, `commitment_create`:
   - `title`: the summary, prefixed with the issue key;
   - `kind: "deliver"` and `direction: "we_owe"` with `counterparty_id` the customer when it is owed outside the organisation; otherwise `kind: "task"` and `direction: "internal"`;
   - `owner_id`: the assignee via `identity_resolve` (the commitment starts as proposed if it is someone else);
   - `due`: the due date; `subject_id`: the project record;
   - `details: {"jira": "<issue key>", "url": "<issue link>"}`;
   - `idempotency_key` `jira:<site>:<issue key>`; provenance `kind: "import"`, `inputs` `jira:<issue key>`.
4. If a commitment for the issue already exists (`commitment_outstanding` with `subject_id` the project), `commitment_update` its `due` instead when the due date moved, and tell the owner.

## 6. Keep it in step

- Next time read only issues updated after the cursor `source_status` shows, and pass the new `cursor` to `source_ingest`.
- When an issue moves to the Done status category, `commitment_fulfil` it with evidence `jira:<issue key>` and the resolution date. When it is cancelled (Won't Do), `commitment_cancel` with `confirm: false` first and show what depends on it.
- If your assistant can run scheduled or recurring tasks, offer one that runs this Skill each morning. Otherwise the person re-runs it; Crail flags Jira as stale when a sync is late.

## 7. Check

`reconcile_run` for `project` with the complete list of projects. For promises, compare the count of open matching issues with `commitment_outstanding` for the same projects, and list any issue without a commitment or commitment without an open issue.
