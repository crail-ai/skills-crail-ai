---
name: budgets
description: Set up budgets by cost centre and track budget, actual, committed and remaining spend. Use when the user says "set up the budget", "how much is left" or "are we over budget".
---

# Budgets

A budget in Crail is a ledger account of `kind: "budget"`. Purchase orders reserve it (committed), approved invoices post to it (actual), and what is left is available. The statutory ledger stays in the accounting system: budgets here are for spend control. Follow **crail-foundation** (`skill: "crail-finance/budgets"`).

## 1. Before you start

- `organisation_describe` and `whoami`. Creating or changing budgets needs the finance, admin or owner role; if the person lacks it, say who can help.
- Cost centres are `cost_centre` records (pack `budgets`). If the type is missing, preview `pack_install` with `pack_id: "budgets"` and `dry_run: true`, show what it adds and install once the person agrees. `pack_list` shows what is already installed. Only owners, admins and schema editors can install.

## 2. Set up a budget

1. `object_search` type `cost_centre` by `code`; create it if missing (`code`, `name`, `active: true`, `idempotency_key` `create:cost_centre:<code>`).
2. `account_list` with `kind: "budget"` and the `cost_centre`, so the same budget is not created twice.
3. Agree with the person: code (for example `BUD-MKT-2027`), name, currency, period, amount, owner.
4. `account_create` with `code`, `name`, `kind: "budget"`, `unit` (the currency, e.g. `"GBP"`), `cost_centre`, `period_start`, `period_end`, `limit` and `owner_id` (resolve the owner with `identity_resolve`).
5. Bringing budgets in from a spreadsheet: show the full list and totals first, get one confirmation, then create each. Read the sheet as it is; never fill gaps with guesses.

Supplier invoices need a balancing account: one `liability` account per currency (for example `AP-GBP`, "Owed to suppliers"). Create it once if `account_list` shows none.

## 3. Budget versus actual

- `budget_status` (optionally for one `cost_centre`) gives budget, actual, committed and remaining per line and in total per currency, and lists lines over budget.
- `resource_balance` on one account (with `as_of` for a past date) shows the holds and recent movements behind the figure.
- Present a table: line, budget, actual, committed, remaining, % used. Say which records the figures come from, and flag lines over or near their limit.

## 4. Change a budget

- `account_update` with the account code, the new `limit` (or `name`, `owner_id`, `active: false` to close it) and a `reason`. Confirm with the person first; the change and reason are kept in the history.
- Moving budget between lines is two updates with the same reason, both confirmed.

## 5. Spending against a budget

- Committing spend: `resource_reserve` (see **procure-to-pay**). Over the remaining budget it returns `requires_decision`: ask with `decision_request`, `action: "purchase.commit"`, `details: {"over_budget": true, "account": "<code>"}`, and tell the person who has been asked.
- A hold that is no longer needed: `resource_release` with a reason.
- A wrong posting: `transaction_reverse` with a reason. Postings are never edited.
