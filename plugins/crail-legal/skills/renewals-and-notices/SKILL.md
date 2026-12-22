---
name: renewals-and-notices
description: Track contract renewals and notice deadlines so nothing auto-renews by accident. Use when the user asks "when does this renew", "what's up for renewal" or "we need to give notice".
---

# Renewals and notices

The date that matters is not the renewal date but the last day to give notice. Each becomes a commitment with an owner, due early enough to decide. Follow **crail-foundation** (`skill: "crail-legal/renewals-and-notices"`) and **review-commitments**.

## 1. Before you start

- `organisation_describe`. The `legal` pack adds matters: if its types are missing, offer to install it with `pack_install` (`pack_id: "legal"`, `dry_run: true` first); `pack_list` shows what is already installed. Only owners, admins and schema editors can install; otherwise name who to ask. Software subscriptions are reviewed in **software-spend-review** (crail-savings).
- `object_search` type `agreement` with `attrs: {"status": "active"}` (and `signed`), and `commitment_outstanding` with `scope: "all"`, `kind: "renew"` and `kind: "notice"`, to see what is already tracked.

## 2. Work out the dates

For each agreement, from its `end_date`, `renewal` (none, auto, manual) and `notice_period_days`, checked against the contract text (`document_list` with `object_id` the agreement):

- **Notice deadline** = end date minus the notice period. Check how the contract counts it (calendar or business days, received or sent) and say which reading you used.
- **Decide by** = the notice deadline minus enough time to decide and send notice (default 30 days; ask the owner).
- If the fields are empty, read the contract. If it is still unclear, record a question for legal rather than a date.

## 3. Record

Confirm the list with the person, then for each agreement:

- `commitment_create` with `kind: "notice"`, `direction: "internal"`, `title` ("Decide whether to renew the Hooli hosting contract; notice due 2027-01-31"), `owner_id` the contract owner, `subject_id` the agreement, `counterparty_id` the other party, `due` the decide-by date, `escalate_after_hours: 72`, and `details: {"notice_deadline": "<date>", "end_date": "<date>", "clause": "<ref>"}`;
- for an agreement we intend to renew, a second `commitment_create` with `kind: "renew"`, due before the end date, depending on the first via `depends_on`;
- `idempotency_key` `notice:<agreement id>:<end date>` and `renew:<agreement id>:<end date>`.

Update the agreement's `end_date`, `renewal` or `notice_period_days` if they were missing, with provenance `kind: "model_judgement"` and the document as input.

## 4. When the owner decides

- **Renew:** fulfil the notice commitment with the decision as evidence; renewal terms that change price or terms go through **review-against-playbook** and signature through **contract-intake**.
- **Give notice:** the person sends notice in the way the contract requires (assistants draft, people send). Store the sent notice with `document_store` (`kind: "contract"`, `object_id` the agreement) and fulfil the commitment with it as evidence. Set the agreement to `terminated` from its end date.
- **Not sure:** move the decide-by date with `commitment_update`, never past the notice deadline.

## Report

Upcoming notice deadlines in the next 90 days, by owner, with any contracts whose dates could not be worked out.
