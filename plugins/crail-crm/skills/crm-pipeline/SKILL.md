---
name: crm-pipeline
description: Keep deals and the pipeline current in shared records - add deals, move stages, record losses, report. Use when the user says "add a deal", "update the pipeline" or "what's in the pipeline".
---

# Deals and pipeline

Deals are shared with operations and finance, so what sales expects is visible to the people who deliver and invoice it. Follow **crail-foundation** (`skill: "crail-crm/crm-pipeline"`).

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the `deal` type (pack `crm`). If it is missing, preview `pack_install` with `pack_id: "crm"` and `dry_run: true`, and install once the person agrees; `pack_list` shows what is already installed. Only owners, admins and schema editors can install.
- If the organisation runs sales in another CRM, `source_status` shows whether it is connected and which fields it owns. Where the CRM owns a field (for example `stage`), a change made here becomes an external action to make in the CRM; use **connect-a-system** (crail-sources) to bring the CRM in first.

## 2. A new deal

1. Find the customer: `object_search` type `company` by `domain`, then name. Create it only after showing the person, with `roles: ["prospect"]`.
2. `object_search` type `deal` for an open deal with the same company, so it is not logged twice.
3. `object_create` the `deal` with `name`, `stage` (lead, qualified, proposal, negotiation, won, lost), `amount`, `currency`, `probability`, `expected_close`, `source`. `idempotency_key` `create:deal:<company domain>:<name>`.
4. Link it `deal_with` the company and `owned_by` the deal owner's `person` record. Link contacts `works_at` the company.

## 3. Keep it current

- Stage changes: `object_get`, then `object_update` with `expected_version`. Ask for the new `expected_close` and `probability` when the stage moves.
- Lost: set `lost`, with `lost_reason` in the person's words.
- Won: hand over with **kick-off-deal**.
- Calls and meetings: a `note` (`title`, `body`, `occurred_on`) linked to the deal. Record only what the deal needs; leave out personal detail.
- Promises made to the prospect (a proposal by Friday, a demo) become commitments (`direction: "we_owe"`, `kind: "deliver"` or `"respond"`, `counterparty_id` the company, `subject_id` the deal), after the person confirms.
- If a CRM owns the field, make the change there too: `external_action_pending`, make it through your connector with the person's agreement, then `external_action_confirm`.

## 4. Pipeline report

1. `object_search` type `deal` for open stages (one search per stage, or by owner).
2. Show by stage: count, total `amount`, weighted total (amount times probability), by currency. Deals past their `expected_close` and deals with no activity in 30 days (`object_timeline`) are flagged.
3. Name the deals behind each total. Weighted figures are the probabilities people entered, not a prediction; say so.
4. If a CRM is connected, `reconcile_run` with `totals: ["amount"]` shows whether Crail and the CRM agree.

Store a pipeline report that will be shared (with the board or finance) with `document_store` (`kind: "report"`).
