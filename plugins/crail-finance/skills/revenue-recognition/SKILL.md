---
name: revenue-recognition
description: Spread contract revenue over the service period or milestones, propose monthly journals to the accounting system, report deferred revenue. Use when the user says "recognise revenue for March".
---

# Revenue recognition

A recognition schedule comes from a customer contract commitment: straight line over the service period, at a point in time when the commitment is fulfilled, or by milestones. Each month, the revenue earned is proposed as a journal (deferred revenue to revenue) for the accounting system to post. Crail never posts journals. Follow **crail-foundation** (`skill: "crail-finance/revenue-recognition"`, `skill_version: "0.2.0"`).

## 1. Before you start

- `organisation_describe` and `whoami`. Recognition is for finance, owners and admins.
- The accounting system must be a registered source (`source_status`; if not, the person registers it with **crail-sources**, for example **source-xero**). Journals are proposed to it.
- `pack_list`: if the `revenue-recognition` pack is missing, an owner, admin or schema editor can install it (`pack_install`, `dry_run: true` first). It adds no record types.

## 2. Make a schedule

1. Find the contract commitment: `commitment_outstanding` with `direction: "owed_to_us"`, or from the agreement. It must be owed to us, open and have an amount and currency.
2. `revenue_schedule_list` with `commitment_id`, so a schedule is not made twice.
3. Agree the method with the person, from the contract's terms:
   - `straight_line` with `service_start` and `service_end` (default the commitment's service dates);
   - `point_in_time`: earned when the commitment is fulfilled;
   - `milestone`: `milestones`, each a milestone commitment and its `amount`, adding up to the contract amount.
4. `revenue_schedule_create` with `commitment_id`, `method`, the dates or milestones, `entity` if it belongs to a particular company of the group, and `revenue_account` and `deferred_account` if the accounting system uses names other than "Revenue" and "Deferred revenue". `idempotency_key` `revsched:<commitment id>`.

Choosing a method is an accounting judgement. Record the person's choice; if the contract is unclear, say so and suggest they check with whoever owns the revenue policy.

## 3. Recognise a month

1. `revenue_recognise` with `period` (`YYYY-MM`) and `dry_run: true`. Everything earned up to the month's end and not yet proposed is included, grouped into one journal per currency and entity. Show the entries.
2. With the person's agreement, call again without `dry_run` and with `idempotency_key` `revrec:<period>`. Each journal becomes a pending external action for the accounting system, with the figure recorded as evidence.
3. `external_action_pending` lists them. The journal is posted in the accounting system, by the person or, with their agreement and permissions, by you through your own connector. Then `external_action_confirm` with `outcome: "done"`, the journal's `external_id` and the system's response; or `outcome: "failed"` with why.

Never tell the person revenue has been posted until the accounting system confirms it.

## 4. Deferred revenue

`deferred_revenue` with `as_of` (months up to and including that month count as earned) and optionally `currency` gives contracted revenue not yet earned, per currency. It is recorded as evidence: give the evidence id; `evidence_explain` lists the contracts and `evidence_replay` checks it.

`revenue_schedule_list` (optionally `status`) shows every schedule with what is recognised so far. Report a schedule that has fallen behind, or a point-in-time commitment still open past its date.
