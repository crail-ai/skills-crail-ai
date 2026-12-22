---
name: month-end-close
description: Run the month-end or quarter-end close - checklist, owners, accruals, reconciliations and journals. Use when the user says "start the close", "where are we with month end" or "close December".
---

# Month-end close

Crail runs the checklist and keeps the evidence. Journals, tax and the statutory ledger stay in the accounting system: the assistant enters them there through its own connector, with the person's agreement. Follow **crail-foundation** (`skill: "crail-finance/month-end-close"`) and **review-commitments**.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need `close_period` and `accrual` (pack `close`). If they are missing, preview `pack_install` with `pack_id: "close"` and `dry_run: true`, and install once the person agrees; `pack_list` shows what is already installed. Only owners, admins and schema editors can install.
- `source_status` for the accounting system, bank feeds and other connected systems: the close needs fresh data.

## 2. Open the period

1. `object_search` type `close_period` by `name` (e.g. "December 2026"). Create it if missing with `period_start`, `period_end`, `status: "closing"`, `idempotency_key` `close:<period name>`.
2. Build the checklist as commitments (`kind: "task"`, `direction: "internal"`, `subject_id` the period), each with an owner and due date, and `depends_on` where order matters. Typical steps: bank reconciled, supplier invoices in, sales invoiced, accruals proposed and approved, prepayments, payroll journal, budget versus actual reviewed, journals entered, management accounts issued. Agree the list with the person first; reuse last period's list if one exists (`commitment_outstanding` with `include_closed: true` and the previous period as `subject_id`).
3. To repeat it every month, offer `schedule_create` (`every: "month"`) that creates the opening task.

## 3. Propose accruals

1. Look for spend received but not invoiced: purchase orders `received` or `part_received` with no matching invoice, held reservations (`account_list` kind `budget`, `resource_balance`), and recurring costs from `schedule_list`. Income earned but not invoiced: fulfilled `deliver` commitments with no invoice.
2. For each, `object_create` an `accrual` with `description`, `amount`, `currency`, `account`, `reverse_on` (usually the first day of next period), `status: "proposed"`, link it `in_period` the period. Provenance `kind: "model_judgement"` with the records it came from in `inputs`.
3. Show the list with its reasons. Only the person (or the approver they name) moves an accrual to `approved`; record their decision with provenance `kind: "human_decision"`.

## 4. Reconcile

- Connected systems: `reconcile_run` each type with a fresh snapshot and `totals` for money fields. Differences become tasks for the connection's owner.
- Budgets: `budget_status` and explain lines over budget.
- Bank: compare `bank_account` balances with the statements the person provides.

Attach each result to its checklist step with `commitment_fulfil` and evidence.

## 5. Journals

Approved accruals and other journals are entered in the accounting system. If it is a connected source, `external_action_pending` lists what to enter; enter each through your connector only with the person's agreement, `external_action_confirm` with the system's journal id, then set the accrual to `posted`. Otherwise give the person a journal list to enter and record their confirmation.

## 6. Close

When every step is fulfilled, `object_update` the period to `closed`. Reopening is `reopened` with a reason. Store the close summary with `document_store` (`kind: "report"`, `object_id` the period).
