---
name: collections
description: Chase overdue customer invoices in order, recording and escalating promises to pay. Use when the user says "who owes us money", "chase late invoices" or "what's overdue".
---

# Collections

Overdue invoices are chased from shared records, so sales and delivery can see a customer is late before they promise more work. Follow **crail-foundation** (`skill: "crail-finance/collections"`).

## 1. Before you start

- `organisation_describe`. Invoices are the starter `invoice` type; payments need the `payment` type (pack `order-to-cash`). If it is missing, offer to install it with `pack_install` (`pack_id: "order-to-cash"`, `dry_run: true` first); `pack_list` shows what is already installed. Only owners, admins and schema editors can install.
- If the accounting system is a connected source, `source_status` shows how fresh its data is. Say so if the last sync is old: a customer may already have paid.

## 2. See who owes what

1. `object_search` type `invoice` with `attrs: {"direction": "receivable", "status": "issued"}` (and `part_paid`), plus `commitment_outstanding` with `scope: "all"`, `direction: "owed_to_us"`, `kind: "collect"`.
2. Group by customer and age: not yet due, 1-30, 31-60, 61-90, over 90 days. Totals by currency. Name the invoices behind every figure.
3. For each customer, check context before chasing: `relationship_traverse` from the company (open agreements, disputes, deals in progress) and `object_timeline` on the invoice (recent contact, promises made).

## 3. Chase

1. Propose who to contact and how, oldest and largest first. Disputed invoices go to the account owner, not a reminder.
2. Draft reminders in a plain, courteous tone: invoice number, amount, due date, how to pay. Never threaten; escalation wording is the person's call.
3. Send only what the person approves, through their own email connector. Record each contact as a `note` linked to the invoice (provenance `kind: "human_decision"`).

## 4. Record promises to pay

When a customer says when they will pay:

- `commitment_update` the collect commitment with the new `due` and put the customer's words and who said it in `details`, or `commitment_create` one (`direction: "owed_to_us"`, `kind: "collect"`, `counterparty_id` the customer, `subject_id` the invoice, `amount`, `currency`, `due`, `escalate_after_hours: 48`).
- A broken promise shows up in **attention-today** and escalates.

## 5. When money arrives

Apply it as in **order-to-cash** step 4. If an invoice will not be paid (credit note, write-off), that is a decision for finance: the write-off is entered in the accounting system, and the invoice set to `void` only with the person's agreement and a reason.

## Report

Total overdue by age and currency, top customers, promises due this week, and disputes needing someone's attention.
