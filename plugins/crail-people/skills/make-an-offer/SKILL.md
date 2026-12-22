---
name: make-an-offer
description: Draft a job offer for a candidate, get it approved before it is made, flagging salary above the role's budget, then record the answer. Use when the user says "make them an offer" or "they accepted".
---

# Make an offer

An offer is approved before it is made, every time. Crail asks for an `offer.make` decision and flags a salary above the position's budgeted cost. Once approved it is marked made; when the candidate accepts, the role is filled and onboarding starts (**onboard-new-hire**). Follow **crail-foundation** (`skill: "crail-people/make-an-offer"`, `skill_version: "0.1.0"`) and **request-approval**.

## 1. Before you start

- `schema_discover`: you need the `offer` type (pack `recruitment`). The position must be open (see **open-a-hire**).
- Find the candidate (`object_search` with `{"type": "candidate", "personal": {"email": "<email>"}}`) and the position. `object_search` type `offer` for the candidate, so the same offer is not drafted twice.
- Offer terms are sensitive. Record only the title, salary, currency and start date. Benefits, bonus and contract detail belong in the offer letter and the HR system.

## 2. Ask for approval

1. Agree the terms with the person: annual salary, currency, start date. Compare the salary with the position's yearly cost and say if it is above.
2. With their agreement, `offer_make` with `candidate_id`, `position_id`, `annual_salary`, `currency` and `start_date` (or `offer_id` for an offer already drafted). The first call drafts the offer if needed and returns `status: "awaiting_decision"` with the `offer.make` decision, the approvers and whether the salary is above the budgeted cost. It is not made yet.
3. Tell the person who has been asked. Do not tell the candidate anything about the offer until it is approved.

## 3. Make it

When the decision is approved (`decision_get`), call `offer_make` again with `offer_id` and the `decision_id`.

- `status: "done"`: the offer is marked made and the candidate's stage moves to offer. The person sends the offer letter from the HR system or their email; Crail does not send it.
- `status: "rejected"`: the offer is withdrawn. Quote the approver's note and discuss new terms; new terms are a new approval.
- Still pending: Crail says so; try later.

Changing the salary after approval needs a new approval. Never adjust an approved offer's terms.

## 4. The answer

- **Accepted:** go to **onboard-new-hire**, which fills the position with the candidate and offer (that marks the offer accepted).
- **Declined:** `object_update` the offer to `status: "declined"` and the candidate's stage to `withdrawn`, each with `expected_version`.
- **Withdrawn by us:** `object_update` the offer to `withdrawn`, after the person confirms.
