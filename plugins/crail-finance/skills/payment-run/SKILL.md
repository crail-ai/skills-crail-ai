---
name: payment-run
description: Prepare a supplier payment run - due approved invoices, bank checks, release by the right people. Use when the user says "do the payment run" or "what do we need to pay this week".
---

# Payment run

The payment itself is made in the bank or the accounting system. Crail holds the list, the approvals and the record of what was paid. Follow **crail-foundation** (`skill: "crail-finance/payment-run"`) and **request-approval**.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. Supplier invoices are the starter `invoice` type (`direction: "payable"`). Recording payments as their own records needs the `payment` type from the `order-to-cash` pack: if it is missing, offer to install it with `pack_install` (`pack_id: "order-to-cash"`, `dry_run: true` first); `pack_list` shows what is already installed. Only owners, admins and schema editors can install.
- `policy_list` shows the payment rules, including the amount above which a payment needs two approvers.

## 2. Build the list

1. `object_search` type `invoice` with `attrs: {"direction": "payable", "status": "approved"}`, and `commitment_outstanding` with `scope: "all"`, `direction: "we_owe"`, `kind: "pay"` and `due_within_days` (default 7).
2. For each invoice show supplier, number, due date, amount and currency, and anything that blocks it:
   - not approved (it needs **procure-to-pay** first);
   - a bank-detail change on the supplier in the last 30 days or still waiting for a decision (`object_timeline` on the company, `decision_pending`);
   - disputed, a credit note expected, or already part paid (`amount_paid`).
3. Give totals by currency and the cash it needs. If a cash forecast exists, say whether the run fits it.

Ask the person which invoices to include. Never add one they did not choose.

## 3. Get the payment released

1. For each chosen invoice, `policy_evaluate` with `action: "payment.release"`, `amount` and `currency`.
2. Where approval is needed, `decision_request` with `action: "payment.release"`, `subject_id` the invoice, `amount`, `currency`, a `title` like "Pay Hooli Cloud invoice INV-2201, GBP 3,166.67", and `due` the payment date. Above the threshold two approvers are needed; Crail asks them. Tell the person who has been asked.
3. Never approve on someone's behalf, and never split a payment to get under the threshold.

## 4. Pay and record

1. The person (or their assistant, through its own banking or accounting connector and only with their agreement) makes the payment. Assistants do not move money without that explicit go-ahead.
2. When the bank confirms, `object_update` the invoice to `paid` (or `part_paid` with `amount_paid`) with the `decision_id` where one was needed and `expected_version` from `object_get`.
3. If the `payment` type exists, `object_create` a `payment` (`reference`, `direction: "paid"`, `amount`, `currency`, `on`, `method`) and link it `pays` the invoice. Use `idempotency_key` `payment:<bank reference>`.
4. `commitment_fulfil` the matching pay commitment with the bank reference as evidence.
5. If the accounting system is a connected source, `external_action_pending` lists the entries to make there; make them with your connector and `external_action_confirm` each.

## 5. Report

Summarise: paid, waiting for approval (and who), held back and why, totals by currency.
