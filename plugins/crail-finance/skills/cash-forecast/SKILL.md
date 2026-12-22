---
name: cash-forecast
description: Work out a 13-week cash forecast from balances and what is owed both ways, with scenarios and evidence. Use when the user asks "what does cash look like" or "can we afford this".
---

# Cash forecast

The forecast is calculated, not estimated: every number comes from a record and the same inputs give the same answer. Follow **crail-foundation** (`skill: "crail-finance/cash-forecast"`).

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the `bank_account` type (pack `cash-forecast`). If it is missing, preview `pack_install` with `pack_id: "cash-forecast"` and `dry_run: true`, and install once the person agrees; `pack_list` shows what is already installed. Only owners, admins and schema editors can install.
- Ask for the forecast start date (default: next Monday) and the currency to report in. If there are several currencies, ask for the rates to use; never look one up silently.

## 2. Gather the inputs

1. **Opening cash:** `object_search` type `bank_account`. Each needs a `balance` and a recent `balance_as_of`. If a balance is old, ask the person for today's figure from the bank and `object_update` it (provenance `kind: "import"` or `human_decision`).
2. **Money in:** `commitment_outstanding` with `scope: "all"`, `direction: "owed_to_us"`, `kind: "collect"`; open receivable invoices (`object_search` type `invoice`, `attrs: {"direction": "receivable"}`, status `issued` or `part_paid`) not already covered by a commitment, using `due_date` and `total_amount` less `amount_paid`.
3. **Money out:** `commitment_outstanding` with `direction: "we_owe"`, `kind: "pay"`; approved and awaiting-approval payable invoices; held purchase orders (`account_list` kind `budget`, `resource_balance` for holds) at their expected dates.
4. **Regular items:** `schedule_list` for recurring payments and collections. Ask the person for payroll, tax and rent dates and amounts if they are not recorded, and label them as their figures.
5. Anything without an amount or a date: list it, do not guess.

Count each item once. An invoice that has a commitment uses the commitment's date.

## 3. Calculate

For each of 13 weeks: opening balance, money in, money out, closing balance. Put each item in the week of its due date; anything already overdue goes in week 1 and is flagged. Show the lowest closing balance and its week.

Show the working: a table per week, and for each figure the records it came from (invoice numbers, commitment ids). Provenance for anything stored is `kind: "deterministic"` with the inputs listed.

## 4. Scenarios

Offer toggles and recalculate on request, always showing base and scenario side by side:

- a named customer pays N days late (move their collections by N days);
- a deal closes or slips (from `deal` records if the crm pack is installed, only if the person asks);
- a payment is delayed or brought forward;
- a one-off cost or receipt the person describes.

State each assumption in words above the table.

## 5. Keep it

When the person is happy, `document_store` the forecast with `kind: "report"`, a name such as "Cash forecast w/c 2026-12-21", the tables, assumptions and inputs in the text, `idempotency_key` `cash-forecast:<start date>:<scenario>`, and provenance `kind: "deterministic"` with the inputs. Tell the person it is kept as evidence and can be found with `document_list` (`kind: "report"`).

Do not present the forecast as advice. If cash drops below a level the person names, say which week and which items drive it.
