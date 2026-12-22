---
name: extract-obligations
description: Turn what each side of a signed contract must do into tracked commitments citing their clause. Use when the user says "extract the obligations" or "what are we committed to".
---

# Extract obligations

An obligation nobody owns is an obligation that gets missed. Each one becomes a commitment with an owner, a date and the clause it comes from, so it shows up in the owner's briefing. Follow **crail-foundation** (`skill: "crail-legal/extract-obligations"`) and **review-commitments**.

## 1. Before you start

- `organisation_describe`. Find the agreement (`object_search` type `agreement`) and its document (`document_list` with `object_id` the agreement, then `document_get`). If there is no agreement record yet, use **contract-intake** first.
- Matters need the `legal` pack: if its types are missing, offer to install it with `pack_install` (`pack_id: "legal"`, `dry_run: true` first); `pack_list` shows what is already installed. Only owners, admins and schema editors can install; otherwise name who to ask.
- `commitment_outstanding` with `subject_id` the agreement and `include_closed: true`, so obligations already recorded are not duplicated.

## 2. Read the contract

Go clause by clause and list every obligation:

| Field | What to capture |
|---|---|
| Clause | the number and a short quote |
| Who | us (`we_owe`), them (`owed_to_us`), or internal |
| What | one plain sentence |
| Kind | deliver, pay, collect, respond, renew, notice, report, task, other |
| When | a date, or the rule ("within 30 days of each quarter end") |
| Amount | where there is one, with currency |

Include conditional duties (service credits, breach notification time limits) and note the trigger. If a clause is ambiguous, say so and ask legal rather than choosing a reading.

## 3. Confirm with the person

Show the table. Ask who owns each of ours (resolve names with `identity_resolve`). Promises to someone outside the organisation are only recorded after the person confirms.

## 4. Record

For each confirmed obligation, `commitment_create` with:

- `title`, `kind`, `direction`, `owner_id`, `counterparty_id` (the other party's company), `subject_id` the agreement;
- `due` (for a repeating duty, the next date; offer `schedule_create` for the rest);
- `amount` and `currency` where relevant; `evidence_required: true` for duties a counterparty or auditor may ask to see proven;
- `details: {"clause": "12.3", "quote": "<short quote>", "document_id": "<id>"}`;
- `idempotency_key` `obligation:<agreement id>:<clause>:<due>`;
- provenance `kind: "model_judgement"`, `inputs` the document id.

Use `depends_on` where one duty waits for another. Renewal and notice dates are handled in **renewals-and-notices**.

## 5. Report

List what was recorded by owner, the next five due dates, and anything left open for legal to interpret.
