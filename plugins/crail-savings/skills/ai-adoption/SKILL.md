---
name: ai-adoption
description: Show AI assistant spend, seat use and evidenced outcomes from vendor admin exports. Use when the user asks "what do we spend on AI", "who uses their AI seat" or "is our AI spend worth it".
---

# AI adoption

Spend and usage come from the vendors' admin exports; outcomes come from what Crail has recorded. Nothing is estimated where a record could answer, and no usage number is made up. Follow **crail-foundation** (`skill: "crail-savings/ai-adoption"`).

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the `ai_subscription` type (pack `ai-adoption`). If it is missing, preview `pack_install` with `pack_id: "ai-adoption"` and `dry_run: true`, and install once the person agrees; `pack_list` shows what is already installed. Only owners, admins and schema editors can install.
- Ask the person for the admin exports (seats, active users, cost) from each assistant or model provider, for a stated period. Usage exports often name people: keep only the counts the review needs.

## 2. Record subscriptions

For each vendor and plan:

1. `object_search` type `ai_subscription` by `vendor` and `plan` (and `team`, if seats are bought per team).
2. `object_create` or `object_update` with `vendor`, `plan`, `seats`, `active_users`, `monthly_cost`, `currency`, `team`, `renews_on`. Provenance `kind: "import"`, `inputs` the export file (store it with `document_store`, `kind: "export"`). `idempotency_key` `ai:<vendor>:<plan>:<team>:<period>`.
3. If a figure is not in the export, leave it empty and say so. Do not derive active users from anything other than the vendor's report.

## 3. Usage

Show, per subscription: seats, active users, unused seats, cost per active user, renewal date. Name the export behind each number and its period.

## 4. Outcomes Crail can evidence

From Crail's own records for the same period, and only these:

- work done through assistants: `event_history` and `object_timeline` show which changes came through which assistant and Skill (provenance);
- commitments fulfilled, decisions made and reconciliations run in the period;
- verified savings from retired systems (`source_status`) and cancelled subscriptions.

Present outcomes as counts with their source, alongside spend. Do not convert them into time or money saved unless the person supplies the rate and agrees the method; then label it as their assumption.

## 5. Recommendations

Suggest, with reasons, where seats are unused (reduce at renewal), where teams have no seat but do the work, and duplicate subscriptions to the same vendor. Describe vendors neutrally. Reductions at renewal become notice commitments (`kind: "notice"`, due before the renewal) for the subscription's owner, after the person agrees. Count a saving only once the reduced invoice or cancellation is recorded as evidence (see **software-spend-review**).

## 6. Keep it

Store the report with `document_store` (`kind: "report"`), provenance `kind: "deterministic"` for calculated figures, inputs the exports and records used.
