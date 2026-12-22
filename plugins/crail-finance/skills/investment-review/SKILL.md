---
name: investment-review
description: Compare an approved investment's expected benefits with actuals, record each variance as evidence and complete the 90 and 180 day reviews. Use when the user asks "did it pay off".
---

# Investment review

An approved investment case (see **investment-case**) has benefits owned as commitments and review commitments at 90 and 180 days. A review compares each expected benefit with the actual result and records both, so the next decision can be checked against what really happened. Follow **crail-foundation** (`skill: "crail-finance/investment-review"`, `skill_version: "0.2.0"`).

## 1. Find the case

- `object_search` with `type: "investment_case"` (approved or in review), or `commitment_outstanding` for review commitments due soon. Only approved cases can be reviewed.
- `object_get` the case to see its benefits in order (the first is index 0), their metrics, expected values and due dates.

## 2. Gather the actuals

For each benefit, get the actual figure and where it comes from:

- from Crail where possible (revenue from invoices, headcount from `headcount_plan`, savings from `savings_verified`), naming the records;
- otherwise from the person or another system (a CRM report, an analytics export), with the source named in their words.

Never fill in an actual you do not have. A benefit with no actual yet is left out and listed as not measured.

## 3. Record the review

Show the person the table first: benefit, expected, actual, variance, and whether lower is better. Then `investment_review` with `case_id`, `actuals` (each with `benefit_index` or `metric`, the `actual` and its `source`) and:

- `review: 90` or `review: 180` when this is the booked review; it completes that review commitment. At 180 days, benefits that were delivered are marked fulfilled.
- no `review` for an interim look; nothing is completed.

Each actual and each variance is recorded as evidence, so you do not record them again. Give the person the evidence ids and tell them `evidence_explain` shows the source of each figure and `evidence_replay` checks the arithmetic.

## 4. Report

Lead with the overall picture (how many benefits met, missed, not yet measured), then the table. For each miss, say how far short it is and which assumption from the case it most likely rests on, labelled as your reading rather than a finding. Offer to:

- `document_store` the review as a `report` linked to the case (`object_id` the case), with the evidence ids in the text;
- record a follow-up action as a commitment (`commitment_create`, `kind: "task"`) with an owner and date, once the person agrees.

Missed benefits are not breaches of anyone's promise unless the person says so; never mark a benefit commitment breached on your own judgement.
