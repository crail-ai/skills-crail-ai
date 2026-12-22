---
name: rolling-forecast
description: A rolling twelve-month revenue and cost forecast from commitments, recurring items and the approved plan, with scenarios. Use when the user asks "how will the year land".
---

# Rolling forecast

The rolling forecast is a profit-and-loss view of the months ahead, worked out the same way every time: revenue and cost from open commitments and recurring schedules, topped up to the active budget plan where the plan expects more. It is a calculation, not a guess, and it records itself as evidence. For cash in the bank week by week, use **cash-forecast** instead. Follow **crail-foundation** (`skill: "crail-finance/rolling-forecast"`, `skill_version: "0.2.0"`).

## 1. Before you start

- `organisation_describe`. Check there is an active plan for the months asked about: `budget_plan_list` (status `active`). Without one, only what is committed and scheduled is counted, and Crail warns about it. Offer **budget-planning** if the person expects a plan to fill the gaps.
- Agree the start month (default this month), how many months (default 12, at most 24), the currency (default the active plan's) and the scenario (default `base`).

## 2. Work it out

`forecast_operating` with `from` (`YYYY-MM`), `months`, `currency` and `scenario`. For each month it returns:

- revenue and cost already committed (open commitments with amounts and due dates);
- revenue and cost from recurring schedules;
- the plan's figure, and the gap where the plan expects more than is committed and scheduled (the top-up);
- the net result.

Present a table by month: committed, scheduled, plan top-up and total, for revenue and for cost, then the net. Show the totals for the period. Say plainly how much of each month rests on the plan rather than on commitments, since the plan top-up is a target and not a promise anyone has made.

## 3. Where the figures come from

The net result is recorded as evidence with every input, so you do not record it again. Give the person the evidence id and tell them:

- `evidence_explain` with that `evidence_id` lists every commitment, schedule and plan line behind it, and who recorded each;
- `evidence_replay` works it out again: `verified` means nothing has changed, `changed` gives today's figure.

Read any warnings aloud (no active plan, currencies left out). Never add amounts in different currencies; anything not in the forecast currency is left out and listed.

## 4. Scenarios

Run `forecast_operating` again with another `scenario` (one that has an active plan, for example `downside`) and show base and scenario side by side with the difference by month. For a one-off "what if" the plans do not cover (a contract slipping a quarter, a new hire), describe the change, adjust the figures in your answer and label them clearly as the person's assumption; do not record an assumption as a commitment.

## 5. Keep it

When the person is happy, `document_store` the forecast with `kind: "report"`, a name such as "Rolling forecast from 2027-01 (base)", the tables, any assumptions, and the evidence ids in the text; `idempotency_key` `rolling-forecast:<from>:<scenario>`; provenance `kind: "deterministic"` with the evidence ids as inputs.

Do not present the forecast as advice. If the net turns negative or misses the plan, say which months and which lines drive it.
