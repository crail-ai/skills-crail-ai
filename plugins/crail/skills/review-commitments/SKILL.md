---
name: review-commitments
description: Record, track and close the organisation's promises to customers, from suppliers and between colleagues. Use when the user promises a date or asks "what did we promise?".
---

# Commitments

A commitment is a promise with an owner and a date: something we owe (`we_owe`), something owed to us (`owed_to_us`), or internal work (`internal`, kind `task` for ordinary to-dos). Crail reminds the owner the day before, marks it missed when the date passes, and escalates to owners and admins if asked to. This works even when nobody has a conversation open.

## Record

1. Find the people and records involved first: `identity_resolve` for the owner, `object_search` for the customer or supplier (`counterparty_id`) and the agreement, invoice or project (`subject_id`).
2. Confirm with the person before recording a promise to anyone outside the organisation.
3. `commitment_create` with `title`, `kind` (deliver, pay, collect, respond, renew, notice, report, task), `direction`, `owner_id` (defaults to the person), `due`, `amount`/`currency` if money is involved, `depends_on` for work that must finish first, `evidence_required: true` when proof will matter, and `escalate_after_hours` for anything that must not slip.
4. If the owner is someone else, it starts as `proposed` and they are asked to accept. Say so.

## Review

- "What do I/we owe?": `commitment_outstanding` (`scope: "all"` for the whole organisation; filter by `direction`, `counterparty_id`, `due_within_days`).
- One commitment and what hangs off it: `commitment_get` (`depends_on`, `needed_by`).
- Lead with what is missed (`breached`), then due soon. Never add amounts in different currencies.

## Change and close

- New date, new owner, progress: `commitment_update` (pass `expected_version` from what you read). A missed commitment given a future date is back on track.
- Done: `commitment_fulfil` with `evidence` (record ids, document names, links, short notes). Some commitments refuse to close without it, and none close while something they depend on is open.
- Cancel: call `commitment_cancel` with `confirm: false` first and show the person what depends on it. Only call again with `confirm: true` after they agree. Owners of dependent work are told.

## Recurring work

For something that repeats (the monthly close checklist, a quarterly report, a weekly supplier call), offer `schedule_create` with an action like `{"type": "commitment", "title": "...", "owner_id": "...", "due_in_days": 5}`.
