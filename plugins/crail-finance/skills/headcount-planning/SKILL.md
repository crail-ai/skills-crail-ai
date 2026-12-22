---
name: headcount-planning
description: Plan roles by cost centre, cost them against budget, see planned versus open versus filled, close roles. Use when the user asks "what is our headcount plan" or "can we afford this role".
---

# Headcount planning

Every budgeted role is a `position` record: planned, open (approved to hire), filled or closed. Planned roles are costed against the cost centre's budget; opening one is a decision; filling one starts onboarding. Hiring itself is in the **crail-people** plugin (**open-a-hire**, **recruitment**, **make-an-offer**, **onboard-new-hire**). Follow **crail-foundation** (`skill: "crail-finance/headcount-planning"`, `skill_version: "0.2.0"`).

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the `position` type (pack `headcount`). If it is missing, preview `pack_install` with `pack_id: "headcount"` and `dry_run: true`, and install once the person agrees (owners, admins and schema editors only). `schema_describe` on `position` shows the fields; never assume them.
- Each cost centre needs a budget account (see **budgets** or **budget-planning**), or the role cannot be costed.

## 2. Plan roles

1. `object_search` type `position` for the cost centre, so the same role is not planned twice.
2. Agree each role with the person: title, cost centre, fully loaded yearly cost (salary, taxes and benefits), currency, plan year, expected start date, hiring manager (`identity_resolve`) and, if it differs from the cost centre's usual budget, the budget account code.
3. `object_create` type `position` with `status: "planned"` and those fields; `idempotency_key` such as `position:<cost centre>:<plan year>:<title>`. Link it `in_cost_centre` the cost centre record if there is one.
4. Bringing roles in from a spreadsheet or the HR system: show the whole list and totals first, get one confirmation, then create each. More than 20 at once needs that confirmation explicitly.

Keep positions free of personal data: a role, not a person. The holder is linked when the role is filled.

## 3. The plan against budget

`headcount_plan` (optionally `cost_centre`, `plan_year`) gives, for each cost centre: planned, open and filled roles and their yearly cost, the budget (limit, actual, committed, remaining), and warnings where planned roles exceed what is left.

Present a table per cost centre and lead with the warnings. Each cost centre's planned cost is recorded as evidence, so you do not record it again: give the evidence ids, and tell the person `evidence_explain` shows the positions behind the figure and `evidence_replay` checks it.

## 4. Opening a role

Opening a planned role is always a `hire.open` decision, whoever asks. Use **open-a-hire** (crail-people) if it is installed; otherwise the flow is the same: `position_open` with `position_id` asks for the decision and names the approvers; once approved, call `position_open` again with the `decision_id` and the in-year cost is held on the budget as committed spend.

## 5. Changing or closing a role

- A change to a planned role (cost, start date, cost centre): `object_get`, then `object_update` with `expected_version`, after the person confirms. An open role's cost is already held on the budget; changing it needs finance to adjust the hold, so say so rather than editing silently.
- A role that will not be hired: `position_close` with `position_id` and a `reason`. Any budget it held is released. Finance, owners and admins only; confirm first.
