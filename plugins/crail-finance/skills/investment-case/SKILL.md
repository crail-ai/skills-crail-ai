---
name: investment-case
description: Put a growth investment up for approval with its assumptions on record and its benefits owned and dated. Use when the user says "write up the business case" or "we want to invest in".
---

# Investment case

An investment case records what is to be spent, the assumptions it rests on and the benefits it should bring. It is approved as a decision; once approved, each benefit becomes a commitment with an owner and a date, and reviews are booked at 90 and 180 days (see **investment-review**). Follow **crail-foundation** (`skill: "crail-finance/investment-case"`, `skill_version: "0.2.0"`) and **request-approval**.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the investment case record type (`type: "investment_case"`, pack `investment-case`). If it is missing, preview `pack_install` with `pack_id: "investment-case"` and `dry_run: true`, and install once the person agrees (owners, admins and schema editors only).
- `object_search` with `type: "investment_case"` for the same idea, so it is not proposed twice.

## 2. Build the case with the person

Ask for, and write down in their words:

- **Title and amount:** what is to be spent, in which currency, and a short summary.
- **Sponsor:** who is accountable (default the person; `identity_resolve` for someone else).
- **Assumptions:** each with a `label` ("Conversion rate from paid search"), `value`, `unit` and `source` (a study, last year's actuals, a quote). An assumption without a source is still allowed, but say it is unsupported.
- **Benefits:** each with a `title`, the `metric` it is measured by (`arr`, `leads`, `hours_saved`...), the `expected` value, `unit` (a currency code for money), `due` (default 180 days after approval), `owner_id` (default the sponsor) and `lower_is_better: true` for costs or churn.

Benefits must be measurable: "better brand awareness" is not a benefit until it has a metric and a number. Where you can check an assumption against Crail's own records (last year's revenue, current headcount), do so and show the figure with its source.

## 3. Propose it

Show the person the whole case and confirm. Then `investment_case_propose` with `title`, `amount`, `currency`, `summary`, `sponsor_id`, `assumptions`, `benefits` and an `idempotency_key` such as `investment:<short title>`.

- The case is recorded, each assumption is recorded as evidence, and an `investment.approve` decision is asked for. The result names the approvers; tell the person who has been asked. Larger amounts may need more senior approvers.
- Approvers answer in their own assistant (**request-approval**), by email or in the console. `decision_get` shows where it stands.

## 4. After the decision

When the decision is answered, `investment_case_approve` with `case_id` (the decision asked for at proposal is used by default; pass `decision_id` if needed).

- **Approved:** each benefit becomes a commitment owned by its owner and due on its date, and 90-day and 180-day review commitments are created for the sponsor. Tell the person who now owns what, and by when.
- **Rejected:** the case is marked rejected. Quote the approver's note.
- **Still pending:** Crail says so. Nothing changes; try again later.

Spending the money is separate: purchases go through **procure-to-pay**, hires through **headcount-planning**.

## Rules

- Never approve a case for anyone, including the sponsor.
- Assumptions are recorded as given. Do not improve them; if one looks optimistic against the records, say so beside it.
