---
name: contract-intake
description: Take in a contract - store it, record parties, check who may sign, route for review and signature. Use when the user says "log this NDA", "we need this signed" or uploads an agreement.
---

# Contract intake

Every contract gets one `agreement` record, its document, its parties and an owner. Assistants never sign. Follow **crail-foundation** (`skill: "crail-legal/contract-intake"`) and **request-approval**.

## 1. Before you start

- `organisation_describe`, then `schema_describe` for `agreement`. Matters need the `matter` type (pack `legal`). If it is missing, preview `pack_install` with `pack_id: "legal"` and `dry_run: true`, and install once the person agrees; `pack_list` shows what is already installed. Only owners, admins and schema editors can install.

## 2. Find or create the agreement

1. Identify the parties and find each with `object_search` (type `company` by `domain` or `registration_number`, then name). Create missing ones only after showing the person.
2. `object_search` type `agreement` by title and party, so a new version of an existing contract updates that record instead of creating a second.
3. `object_create` the `agreement` with `title`, `kind` (customer_contract, supplier_contract, order, statement_of_work, nda, employment, lease, other), `status` (`draft` or `negotiating` for one being agreed; `signed` or `active` only for an already executed contract brought in from elsewhere, with provenance `kind: "import"`), `value`, `currency`, `start_date`, `end_date`, `renewal`, `notice_period_days`, `payment_terms_days`. Use `idempotency_key` `create:agreement:<counterparty>:<title>`.
4. Link each party `party_to` the agreement and the internal owner with `owned_by`. If it belongs to a matter, link the agreement `matter_for` the matter.
5. `document_store` the file with `kind: "contract"` and `object_id` the agreement. Legal advice about it (counsel's notes, privileged memos) goes in a separate document with `privileged: true`.

Read values from the contract itself. Anything you could not find, say so; do not fill it in.

## 3. Review

- Offer **review-against-playbook** for a contract still being agreed.
- Offer **extract-obligations** for a signed one, and **renewals-and-notices** if it renews or has a notice period.

## 4. Signature

1. `signing_authority_check` with `amount`, `currency` and `subject_id` the agreement: it says whether the intended signatory may sign and lists who can.
2. Tell the person who can sign. Marking the agreement `signed` returns `requires_decision`: `decision_request` with `action: "contract.sign"`, the agreement as `subject_id`, `amount`, `currency`. The signatory approves in the console or by email, never through an assistant.
3. When the executed copy comes back, store it (`kind: "contract"`) and repeat the update to `signed` with the `decision_id`.

## Rules

- Assistants never sign, and never resolve a `contract.sign` decision.
- Never send a contract to the other side, or tell them it is agreed, without the person's go-ahead.
