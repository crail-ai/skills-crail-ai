---
name: verify-against-history
description: Check Crail matches a tool's past answers before it is cancelled, and that savings are evidenced. Use when the user asks "is it safe to cancel this" or "are these savings real".
---

# Verify against history

Two questions, both answered from records: does Crail reproduce what the old tool reported, and is each saving evidenced? Follow **crail-foundation** (`skill: "crail-savings/verify-against-history"`) and, for the move itself, **move-off-a-system** in crail-sources.

## 1. Before you start

- `organisation_describe`. Subscriptions are `software_subscription` records (pack `software-review`). If the type is missing, offer to install it with `pack_install` (`pack_id: "software-review"`, `dry_run: true` first); `pack_list` shows what is already installed. Only owners, admins and schema editors can install; otherwise name who to ask.
- `source_status` for the system in question: it must be connected and in sync. If not, connect it first with **connect-a-system**.

## 2. Same answers, past periods

1. Agree with the person which reports the organisation actually relies on from this tool (for example open pipeline, money owed by age, spend by supplier, open tickets) and two or three past periods to test.
2. Get the tool's own report for each period, as an export or through the person's connector. Store each with `document_store` (`kind: "export"`).
3. Rebuild the same report from Crail: `object_search` for the records, `event_history` for how they stood at the time, `budget_status` or `resource_balance` (with `as_of`) for ledger figures.
4. `reconcile_run` with a fresh complete snapshot and `totals` for the money fields, for current state.
5. Compare line by line. For each difference, find the cause (a record missing, a field mapped differently, a timing difference) and fix it at the source or in Crail, then compare again. Do not explain a difference away without finding its cause.
6. Store the comparison with `document_store` (`kind: "report"`) and provenance `kind: "deterministic"` listing both reports as inputs. If a migration plan exists, fulfil its verify step with `commitment_fulfil` and the report as evidence.

Say clearly whether it matched. A partial match is not a match.

## 3. Are the savings real?

1. `object_search` type `software_subscription` with `attrs: {"status": "cancelled"}`, and `source_status` for retired systems.
2. For each claimed saving, check:
   - the cancellation evidence is recorded (`document_list` with `object_id` the subscription, or the evidence on the retired source);
   - no new invoice or card charge from the vendor after the cancellation date (ask the person for the latest supplier statement);
   - the cost used is the recorded cost, not an estimate.
3. `history_verify` to show the records behind the savings have not been altered.
4. Report verified savings (all checks pass), unverified ones (and what is missing), and any that turned out not to be savings. Never round up or count a proposed cancellation as saved.
