---
name: procure-to-pay
description: Buy properly - raise a PO against budget, record receipt, match the supplier invoice, approve and post. Use when the user says "raise a PO", "we need to buy" or "match this invoice".
---

# Procure to pay

Every purchase reserves budget when it is ordered, is checked against what arrived, and is posted against the budget when the invoice is approved. The statutory ledger and the payment itself stay in the accounting system and the bank. Follow **crail-foundation** for searching, idempotency keys and provenance (`skill: "crail-finance/procure-to-pay"`), and **request-approval** for decisions.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the `purchase_order` and `goods_receipt` types (pack `procure-to-pay`).
- If they are missing, preview `pack_install` with `pack_id: "procure-to-pay"` and `dry_run: true`, show the person what it adds, and install once they agree. `pack_list` shows what is already installed. Installing needs an owner, admin or schema editor; if the person is not one, name who to ask and stop.
- Find the budget: `account_list` with `kind: "budget"` (and the `cost_centre`), then `resource_balance` for what is available. No budget yet? Use **budgets** first.

## 2. Raise the purchase order

1. Find the supplier with `object_search` (type `company`, by `domain` or `registration_number`, then name). A new supplier goes through **supplier-onboarding** before any order.
2. `object_search` for an open `purchase_order` for the same thing, so it is not ordered twice.
3. `object_create` the `purchase_order` with `status: "draft"`, `number`, `amount`, `currency`, `cost_centre`, `budget_account` (the budget's code), `expected_date` and `description`. Link it `ordered_from` the supplier and `charged_to` the cost centre record, if there is one.
4. Show the person the order and the budget left, and ask before committing the spend.
5. `resource_reserve` on the budget with `amount`, a `reason` ("PO-1042 Hooli hosting"), `subject_id` the order, and `idempotency_key` `reserve:po:<number>`.
   - If it returns `requires_decision`, call `decision_request` with `action: "purchase.commit"`, the order as `subject_id`, `amount` and `currency`. When the spend is over the remaining budget, add `details: {"over_budget": true, "account": "<budget code>"}`. Tell the person who has been asked. When it is approved, reserve again with the `decision_id`.
6. `object_update` the order to `approved`. Only send it to the supplier (`status: "sent"`) when the person says so. Record what the supplier now owes us with `commitment_create` (`kind: "deliver"`, `direction: "owed_to_us"`, supplier as `counterparty_id`, order as `subject_id`, `due` the expected date).

If an order will be invoiced in several parts, hold one reservation per expected invoice so committed spend is never counted twice.

## 3. Goods or services received

`object_create` a `goods_receipt` (`number`, `received_on`, `amount`, `currency`, `notes`), link it `received_against` the order, and set the order to `part_received` or `received`. Fulfil the delivery commitment with the receipt as evidence.

## 4. The supplier's invoice

1. `object_search` type `invoice` by `number` first. The same number from the same supplier is a duplicate: stop and say so.
2. `object_create` the `invoice` with `direction: "payable"`, `status: "awaiting_approval"`, `number`, dates, `currency`, `net_amount`, `tax_amount`, `total_amount`. Link it `billed_to` the supplier and `invoiced_against` the order. Keep the file with `document_store` (`kind: "invoice"`, `object_id` the invoice).
3. Match order, receipts and invoice: quantities and amounts, currency, supplier. List every difference. Never approve a mismatch silently; ask the person what to do.
4. If the invoice shows bank details different from the supplier's record, stop: that is a bank-detail change and goes through **supplier-onboarding**.

## 5. Approve and post

1. `object_update` the invoice to `approved`. If it returns `requires_decision`, use `decision_request` with `action: "invoice.approve"` and tell the person who will be asked. Never approve on someone's behalf.
2. Once approved, `transaction_post` with a `description`, `subject_id` the invoice, `consume_reservation_id` the order's hold, `idempotency_key` `post:invoice:<id>`, and postings that balance: the budget account debited (`amount` positive) and the supplier-owed account (a `liability` account, for example `AP-GBP`) credited (negative).
3. A wrong posting is never edited: `transaction_reverse` it with a reason and post again.
4. When nothing more is expected on the order, close it and `resource_release` any hold left.

Payment happens in **payment-run**. The journal belongs in the accounting system: if it is a connected source, `external_action_pending` lists what to enter there; enter it with the person's agreement through your connector, then `external_action_confirm`.
