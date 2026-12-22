---
name: attention-today
description: Brief the user on what needs attention - overdue invoices, renewals, late work, decisions. Use when the user asks "what needs my attention", "what's due" or wants a morning briefing.
---

# What needs my attention today

Read-only. Never change records while briefing; offer actions at the end instead.

## Gather

Follow **crail-foundation** (start with `organisation_describe`). Then call `attention_today` (pass `horizon_days` if the user asks about a different window than the next week). It returns:

- `decisions_for_you`: approvals waiting for this person;
- `your_overdue`, `your_due_soon`, `asked_of_you`: their commitments;
- `records`: overdue customer invoices, supplier bills due, agreement end and notice dates (`reason` says which);
- `unread_messages` and a `headline`.

Then add **projects at risk**: `object_search` with `type: "project"`, keeping status `active` with `end_date` before today, or status `on_hold`. Skip it if the organisation has no projects.

If `attention_today` is not available (an older server), build the record part yourself: receivable invoices with status `issued` or `part_paid` past `due_date`; payable invoices due within 7 days; agreements whose `end_date - notice_period_days` falls in the next 30 days. Page while `has_more` is true.

## Present

- Lead with the `headline` (or a one-line summary of your own): for example "3 overdue invoices (£18,400), 1 renewal decision this week, 1 late project."
- Then the items, most urgent first, at most 10, grouped by: Decisions for you, Your commitments, Overdue to us, Due from us, Renewal and notice dates, Projects.
- For each: the record's name, the amount or date, how many days late or left, and one suggested next step (chase, approve, decide on renewal, update the plan).
- Use the organisation's currency formatting; never add amounts in different currencies together.
- If nothing needs attention, say so in one line.

## Offer

End by offering the next actions (answer a decision, draft a chase email, record a renewal decision, update a commitment's date). Make any change only after the user chooses it, following crail-foundation.

A decision is answered with `decision_resolve` only after the person has clearly said "approve" or "reject" for that specific decision in this conversation. Never answer one on their behalf, and never batch-approve.
