---
name: budget-planning
description: Build the annual budget plan by cost centre and month, in versions and scenarios, approved by someone else and made live. Use when the user says "start next year's budget" or "re-forecast".
---

# Budget planning

A budget plan is a versioned set of monthly lines (revenue, cost and headcount) by cost centre for one year and one scenario. A draft is edited freely; once submitted it is approved by someone other than whoever prepared it; once active it sets the live budgets that purchase orders and invoices are checked against (see **budgets**). Approved and active plans are never edited: a change is a new version. Follow **crail-foundation** (`skill: "crail-finance/budget-planning"`, `skill_version: "0.2.0"`).

## 1. Before you start

- `organisation_describe` and `whoami`. Creating, editing and submitting plans is for finance, owners and admins; if the person is none of those, say who can help.
- Cost centres are `cost_centre` records (pack `budgets`). If the type is missing, preview `pack_install` with `pack_id: "budgets"` and `dry_run: true` and install once the person agrees (owners, admins and schema editors only).
- `budget_plan_list` (optionally `fiscal_year`, `scenario`) shows every version and scenario with its status and totals. Start from what exists rather than a blank sheet.

## 2. Start a version

Agree with the person: the name ("FY2027 budget", "FY2027 re-forecast Q2"), `fiscal_year`, `currency` and `scenario` (`base` unless they name another, such as `downside` or `hiring-freeze`). Plans run January to December of the fiscal year; if the organisation's year runs differently, say so and agree how to label months before entering anything.

- **Copy forward:** `budget_plan_create` with `copy_from` an earlier plan and, if wanted, `uplift_percent` (negative to shrink). Lines move into the new year.
- **From a spreadsheet:** read it as it is, show the lines and totals by cost centre, get one confirmation, then create. Never fill a gap with a guess; list what is missing.
- **From scratch:** `lines`, each with `cost_centre` (the code), `category` (`revenue`, `cost` or `headcount`, which is people cost and counts as cost), an optional `line` ("Salaries", "Cloud hosting"), `month` (`YYYY-MM`) and `amount`.

Use an `idempotency_key` such as `plan:FY2027:base:v3`.

## 3. Edit the draft

- `budget_plan_get` shows the lines and totals. Read it first and pass its `version` as `expected_version` to `budget_plan_update`, so a colleague's edit is not overwritten.
- `budget_plan_update` with `lines`: a line with the same cost centre, category, line and month replaces the old one; `amount: 0` removes it. `replace_all: true` replaces every line; confirm before using it.
- `budget_plan_compare` with `plan_id` and `other_plan_id` shows two versions or scenarios side by side by cost centre and category, with the difference. Use it to show what changed before submitting.

## 4. Submit and get it approved

1. Show the person the totals and the comparison with the current active plan, and confirm they want to submit.
2. `budget_plan_submit` with `plan_id`. Crail asks for a `budget_plan.approve` decision and names the approvers. The person who prepared the plan is never one of them. Tell the person who has been asked.
3. Approvers answer in their own assistant (**request-approval**), by email or in the console. `decision_get` shows where it stands.

## 5. Make it the plan

When the decision is approved, `budget_plan_activate` with `plan_id` (the decision asked for at submission is used by default; pass `decision_id` if there were several).

- It becomes the active plan for its year and scenario, and the previous active version is marked superseded.
- For the `base` scenario it also sets each cost centre's budget account limit to the plan's yearly cost for that cost centre, creating the budget account where there is none. Show the person the list of budgets set. `set_budgets: false` leaves the budgets alone; `activate: false` leaves the plan approved but not active (useful for a scenario kept for reference).
- If the decision is still pending, Crail says so: tell the person and try again later. If it was rejected, the plan is marked rejected; quote the approver's note.

After activation, `budget_status` shows the new limits against actual and committed spend.

## Rules

- Never approve a plan for someone, and never submit on someone's behalf without their clear instruction.
- A change to an approved or active plan is a new version: `budget_plan_create` with `copy_from`, edit, submit.
- Plan figures are targets, not records of what happened. Say so when presenting them next to actuals.
