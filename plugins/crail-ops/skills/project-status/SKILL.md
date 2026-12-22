---
name: project-status
description: Report a project's milestones done, overdue and next, and its cost and hours against budget, with every figure traceable. Use when the user asks "how is the project going" or "is it over budget".
---

# Project status

Project status is worked out from the records, not from anyone's estimate: milestones are the commitments about the project, and cost and hours come from its ledger accounts. Follow **crail-foundation** (`skill: "crail-ops/project-status"`, `skill_version: "0.1.0"`).

## 1. Find the project

`object_search` type `project` by name (or `status: "active"` in `attrs` for all live ones). If there are several matches, ask which.

## 2. Work it out

`project_status` with `project_id`. It returns:

- milestones: total, done, overdue, breached, and the next one due;
- cost: budget, actual (booked), committed (held by orders) and remaining;
- hours: budget, booked and remaining;
- warnings: over budget, over hours, overdue milestones, or no cost account to compare against;
- evidence ids for the remaining cost and hours.

## 3. Present it

Lead with the warnings, then:

- **Milestones:** what is overdue or breached (title, owner, due date), then the next one due. For one milestone and what it waits on, `commitment_get`.
- **Cost:** budget, actual, committed, remaining, % used.
- **Hours:** budget, booked, remaining, % used.

Remaining cost and hours are recorded as evidence, so you do not record them again. Give the evidence ids and tell the person `evidence_explain` shows the budget and the account balances behind each, and `evidence_replay` checks them.

Judge progress only from what is recorded. If milestones look on track but most of the budget is used, say both facts and let the person draw the conclusion.

## 4. Several projects

For a portfolio view, run `project_status` for each active project and give one line each: milestones overdue, cost % used, hours % used, next milestone. Lead with the worst.

## 5. Next steps

Offer, with the person's agreement: moving a milestone date (`commitment_update`, telling its owner), asking a milestone owner for an update (`message_send`), or keeping the status as a report (`document_store`, `kind: "report"`, `object_id` the project, with the evidence ids). Overdue milestones also appear in each owner's **attention-today** briefing.
