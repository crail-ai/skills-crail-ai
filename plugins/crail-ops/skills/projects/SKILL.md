---
name: projects
description: Set up a project with milestones as owned commitments and cost and hours budgets in the ledger, then book time and cost. Use when the user says "set up the project" or "book hours to".
---

# Projects

A project is a `project` record with milestones (commitments about it), a cost budget tracked in a cost account and a time budget tracked in a capacity account. Status is worked out from those (see **project-status**). If projects are already run in a work tracker (Jira, Asana), bring them in with **crail-sources** first; nothing there is switched off. Follow **crail-foundation** (`skill: "crail-ops/projects"`, `skill_version: "0.1.0"`) and **review-commitments**.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the `project` type (pack `projects`). If it is missing, preview `pack_install` with `pack_id: "projects"` and `dry_run: true`, and install once the person agrees (owners, admins and schema editors only). `schema_describe` shows the fields.
- `object_search` type `project` by name, so it is not set up twice.

## 2. Set it up

1. Agree: name, lead (`identity_resolve`), customer if any (`object_search` type `company`), start and end dates, cost budget and currency, hours budget.
2. Accounts (finance, owners and admins; `account_list` first):
   - a cost account in the currency (`kind: "budget"` so purchase orders can reserve against it, or `expense`), code such as `PRJ-ATLAS`;
   - a time account, `kind: "capacity"`, `unit: "hours"`, `limit` the hours budget, code such as `CAP-ATLAS`, and one `memo` account in hours to balance bookings (for example `HRS-IN`), once per organisation.
3. `object_create` the `project` with `name`, `status` (`planned` or `active`), `lead_id`, `customer_id`, `start_date`, `end_date`, the cost budget as budget_amount, `currency`, the hours budget as budget_hours, `cost_account` and `time_account`. `idempotency_key` `create:project:<name>`.

## 3. Milestones

Each milestone is a commitment about the project: `commitment_create` with `title` ("Design signed off"), `kind: "deliver"`, `owner_id`, `due`, `subject_id` the project, `depends_on` where order matters, and `evidence_required: true` where sign-off matters.

- Internal milestones: `direction: "internal"`.
- Milestones promised to the customer: `direction: "we_owe"` with `counterparty_id` the customer. Confirm with the person first. If the customer is also on Crail, offer **share-a-commitment** so both sides see the same date.
- Owners who are not the person start as proposed and are asked to accept; say so.

## 4. Book time and cost

- **Hours:** `transaction_post` with the time account `+hours` and the hours memo account `-hours`, `description` ("Timesheets w/c 4 Jan: design"), `occurred_on`, `subject_id` the project. A capacity account cannot go over its limit: Crail refuses, and the person decides whether to raise the hours budget (finance, `account_update`).
- **Cost committed:** purchases for the project go through **procure-to-pay** with the project's cost account as the budget, so the order holds the cost.
- **Cost incurred:** an approved invoice is posted against the cost account by **procure-to-pay**. For a cost recorded elsewhere, post it with the person's agreement, naming the source.
- A wrong booking: `transaction_reverse` with a reason.

## 5. Change and close

- Dates, lead, status: `object_get`, then `object_update` with `expected_version`. Milestone dates: `commitment_update`.
- Done: fulfil open milestones with evidence, set `status: "done"`, and `resource_release` any holds left on the cost account.
