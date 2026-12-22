---
name: compliance-evidence
description: Evidence controls (SOC 2, SOX-style, ISO 27001 access) from recorded history and run access reviews. Use when the user asks "can we evidence our controls" or "run an access review".
---

# Compliance evidence

Evidence is the recorded history itself, gathered for a period and checked for tampering. Crail does not certify anything; it shows what happened. Follow **crail-foundation** (`skill: "crail-legal/compliance-evidence"`).

## 1. Before you start

- `organisation_describe` and `whoami`. Access reviews need owner or admin; some evidence needs finance or legal roles. Say who can help if the person lacks them.
- Audit request tracking needs the `audit-requests` pack: if its types are missing, offer to install it with `pack_install` (`pack_id: "audit-requests"`, `dry_run: true` first); `pack_list` shows what is already installed. Only owners, admins and schema editors can install; otherwise name who to ask.
- Agree the framework and period with the person.

## 2. Evidence pack

`compliance_pack` with `framework` (`soc2`, `sox_lite` or `iso27001_access`), `from` and `to`. It lists each control with the history that shows it operating and checks the history is untampered, and keeps the result as a document with a download link.

Go through the result with the person:

- controls with evidence: say what the evidence shows;
- controls with gaps: say exactly what is missing, and suggest how to make it operate from now on (a policy rule, a schedule, an access review). Never present a gap as covered.

## 3. Segregation of duties

`sod_check` (optionally for one `identity_id`, and an `amount` and `currency` to test with). It shows whether anyone can both request and approve a payment, invoice, purchase, bank-detail change, signature or cut-over alone. The result is kept as evidence. For each conflict, suggest a change to roles or rules; only owners and admins can make it (`policy_set` after showing the full change).

## 4. Access reviews

1. `access_review_start` with a `name` ("Q1 2027 access review") and `due_days`. Each person's access goes to a reviewer as a task.
2. Reviewers see theirs with `access_review_pending` and record `access_review_decide` (`outcome` keep, change or remove, with a note) only for their own decisions.
3. `access_review_status` shows progress; chase overdue reviewers with `message_send`.

## 5. History integrity

`history_verify` recomputes the tamper-evident chain from the beginning. Include its result with any evidence given to an auditor. If it reports a problem, stop and tell an owner immediately; do not attempt to repair anything.

## 6. Keep it

Store any summary written for an auditor with `document_store` (`kind: "report"`), and link it to the matching `audit_request` if one exists (see **audit-requests**).
