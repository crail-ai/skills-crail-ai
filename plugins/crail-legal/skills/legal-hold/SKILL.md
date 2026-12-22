---
name: legal-hold
description: Open a legal matter and hold its records and documents from erasure, then release it. Use when the user says "put a legal hold on", "preserve everything about" or "release the hold".
---

# Matters and legal holds

A hold stops anything in its scope from being erased, by a person or by retention rules, until legal releases it. Follow **crail-foundation** (`skill: "crail-legal/legal-hold"`).

## 1. Before you start

- `organisation_describe` and `whoami`. Placing or releasing a hold needs the legal, owner or admin role; if the person has none, tell them who can and stop.
- You need the `matter` type (pack `legal`). If it is missing, preview `pack_install` with `pack_id: "legal"` and `dry_run: true`, and install once the person agrees; `pack_list` shows what is already installed. Only owners, admins and schema editors can install.
- `legal_hold_list` to see holds already in place.

## 2. Open the matter

1. `object_search` type `matter` by name. Otherwise `object_create` a `matter` with `name`, `kind` (dispute, transaction, investigation, advice, regulatory, other), `status: "open"`, `opened_on`, and outside counsel's name if instructed. `idempotency_key` `create:matter:<name>`.
2. Link it `concerns` each company involved. Link related agreements `matter_for` it.
3. Privileged material (counsel's advice, internal legal assessments) is stored with `document_store`, `privileged: true`, `object_id` the matter. Only legal and people legal names (`document_share`) can see it. Do not quote privileged content in messages or notes outside the matter.

## 3. Scope the hold

Work out with the person what must be preserved:

- specific records (the companies, agreements, invoices, people involved), and how many links away from them (`related_depth`, 0-3, default 1). `relationship_traverse` from each record shows what that reaches;
- whole record types, if needed;
- specific documents;
- everything (`all_records: true`) only when legal says so.

Show the scope and what it reaches, and get explicit confirmation.

## 4. Place the hold

`legal_hold_create` with `name`, `reason`, `matter_id`, and the scope (`object_ids`, `object_types`, `document_ids`, `related_depth` or `all_records`). Then:

- tell the person that erasure and retention now skip everything in scope;
- offer to notify custodians (the people whose records are held) with `message_send` (`about_id` the matter), in neutral wording legal approves;
- record what is outside Crail (email, files in other systems) as commitments for their owners to preserve (`kind: "task"`, `subject_id` the matter).

## 5. Release

Only when legal says the matter allows it. `legal_hold_release` with the hold id and the reason (it is recorded as a decision). Set the matter to `closed` if it has ended. Retention resumes for released items.
