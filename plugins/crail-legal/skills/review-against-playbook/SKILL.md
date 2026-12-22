---
name: review-against-playbook
description: Review a contract against the legal playbook, flag non-standard clauses and route them for approval. Use when the user says "review this contract", "is this MSA OK" or "redline this".
---

# Review against the playbook

The playbook is the organisation's own standard positions and fallbacks. The review compares the contract with it and is honest about what it cannot judge. It is not legal advice; legal decides. Follow **crail-foundation** (`skill: "crail-legal/review-against-playbook"`) and **request-approval**.

## 1. Before you start

- `organisation_describe`. The `legal` pack adds matters: if its types are missing, offer to install it with `pack_install` (`pack_id: "legal"`, `dry_run: true` first); `pack_list` shows what is already installed. Only owners, admins and schema editors can install; otherwise name who to ask.
- Find the playbook: `document_list` with `kind: "policy"`, and ask the person if it is elsewhere. With no playbook, say so: you can point out unusual or one-sided terms, but cannot say what the organisation accepts.
- Find the agreement record and its document (**contract-intake** if it is new).

## 2. Review

For each playbook topic (for example liability cap, indemnities, termination, payment terms, governing law, data protection, IP, auto-renewal, assignment), find the clause and classify it:

- **Standard**: matches the playbook.
- **Acceptable fallback**: matches a fallback the playbook allows.
- **Non-standard**: outside the playbook; needs legal or an approver.
- **Missing**: the playbook expects it and the contract has none.

Quote the clause, give the playbook position, and propose wording from the playbook's fallbacks. Never invent a position the playbook does not state; mark it as a question for legal.

## 3. Record the review

1. Write the review as a table plus a short summary of the main risks.
2. If it contains legal advice (counsel's views, risk assessments for a dispute), `document_store` it with `privileged: true`, `kind: "other"`, `object_id` the agreement. Otherwise store it as `kind: "report"`. Use `idempotency_key` `review:<agreement id>:<document version>`.
3. `object_update` the agreement `status` to `negotiating` if it is not already.

## 4. Non-standard terms

1. `policy_evaluate` with `action: "terms.nonstandard"` (and `discount.approve` with `percent` for commercial discounts).
2. If approval is needed, `decision_request` with the agreement as `subject_id`, a plain `title` ("Accept a liability cap of 2x fees in the Acme MSA"), and `details` listing each non-standard clause and the review document id. Tell the person who has been asked.
3. Never tell the other side a term is accepted before the decision is approved.

## 5. Next

When agreed, signature goes through **contract-intake** step 4, and obligations through **extract-obligations**.
