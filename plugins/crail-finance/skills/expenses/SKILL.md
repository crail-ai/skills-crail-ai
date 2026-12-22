---
name: expenses
description: Submit, check and approve expense claims with receipts, against policy, approved by someone else. Use when the user says "submit my expenses", "claim this receipt" or "approve Sam's expenses".
---

# Expenses

A claim is an `expense_claim` record with its receipt kept as a document, approved by someone other than the person who spent the money. Reimbursement is paid through the payroll or accounting system. Follow **crail-foundation** (`skill: "crail-finance/expenses"`).

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the `expense_claim` type (pack `expenses`). If it is missing, preview `pack_install` with `pack_id: "expenses"` and `dry_run: true`, and install once the person agrees; `pack_list` shows what is already installed. Only owners, admins and schema editors can install: otherwise name who to ask.
- `policy_list` for the organisation's rules. If there is a written expenses policy, `document_list` with `kind: "policy"` finds it.

## 2. Submit a claim

1. Read each receipt: merchant, date, amount, currency, tax. If something is unreadable, ask; never guess an amount.
2. `object_search` type `expense_claim` for the same amount and date, so a receipt is not claimed twice.
3. `object_create` the `expense_claim` with `description`, `amount`, `currency`, `category` (travel, meals, accommodation, software, equipment, training, other), `incurred_on`, `cost_centre` and `status: "submitted"`. Use `idempotency_key` `expense:<claimant>:<date>:<amount>:<merchant>`. Provenance `kind: "model_judgement"` when read from a receipt, with the receipt in `inputs`.
4. `document_store` the receipt (`kind: "receipt"`, `object_id` the claim).
5. Link the claim `claimed_by` the claimant's `person` record.
6. Check it against the policy (limits per category, receipts required, who attended). Tell the person about anything outside policy before they submit, and put the reason in the description.
7. Ask who approves: their manager by default. `message_send` the approver with `about_id` the claim, or `commitment_create` (`kind: "respond"`, owner the approver, `subject_id` the claim, `due` in a few days).

## 3. Approve a claim

- Only the person reviewing may approve, and never their own claim. If the reviewer is the claimant, stop and say someone else must approve.
- Show the claim, the receipt and any policy points. Update `status` to `approved` or `rejected` only after the reviewer clearly says so, with their reason in provenance `note` and `kind: "human_decision"`.
- Spend charged to a budget: `transaction_post` the approved claim against the cost centre's budget (debit) and a liability account for money owed to staff (credit), `subject_id` the claim, `idempotency_key` `post:expense:<id>`.

## 4. Reimburse

Reimbursement is made in payroll or the accounting system. If that system is a connected source, `external_action_pending` lists the entry; make it with the person's agreement through your connector and `external_action_confirm`. Then set the claim to `paid`.

Mistakes after posting: `transaction_reverse` with a reason, never edit.
