---
name: open-a-hire
description: Open a planned role for hiring, approved against the headcount plan and the remaining budget, with the cost held and a requisition opened. Use when the user says "I need to hire" or "open the role".
---

# Open a hire

A hire starts from a planned role (a `position` in the headcount plan). Opening it is always a `hire.open` decision, whoever asks: the approvers see the in-year cost against what is left in the cost centre's budget. Once approved, the cost is held on the budget as committed spend and a requisition is opened for recruiting. Follow **crail-foundation** (`skill: "crail-people/open-a-hire"`, `skill_version: "0.1.0"`) and **request-approval**.

## 1. Find the role

- `schema_discover`: you need the `position` type (pack `headcount`) and, for recruiting, the `requisition` type (pack `recruitment`). If either is missing, preview `pack_install` with `dry_run: true` and install once the person agrees (owners, admins and schema editors only).
- `object_search` type `position` with `attrs: {"status": "planned"}` and the cost centre. Show the person the matches and confirm which role.
- No planned role? It has to be planned first: that is finance's call (**headcount-planning** in crail-finance). Say so and offer to message finance (`message_send`) with the role, cost centre, cost and start date. Do not create a planned position to get round the plan.

## 2. Ask for the decision

1. Show the person the role: title, cost centre, yearly cost, start date. `headcount_plan` for the cost centre shows the budget left.
2. With their agreement, `position_open` with `position_id`. The first call never opens the role. It returns `status: "awaiting_decision"`, the `hire.open` decision (with the in-year cost, the budget left and whether it is over budget), the approvers and a summary.
3. Tell the person who has been asked, the in-year cost, and if it is over budget. Approvers answer in their own assistant, by email or in the console. `decision_get` with the `decision_id` shows where it stands.

## 3. Open it

When the decision is approved, call `position_open` again with `position_id` and the `decision_id`.

- `status: "done"`: the role is open, the in-year cost is held on the budget (it shows as committed in `budget_status`), and, if recruitment is installed, a requisition is opened and linked `recruits_for` the role. Give the person the requisition and hand over to **recruitment**.
- `status: "rejected"`: the role stays planned. Quote the approver's note.
- Still pending: Crail says so. Nothing changes; try later.

Calling again for a role already open says so and changes nothing.

## Rules

- Never answer the `hire.open` decision for anyone, including the hiring manager.
- If the role will not be hired after all, finance closes it (`position_close`), which releases the budget held. Requisitions on hold or cancelled: `object_update` the requisition's status.
