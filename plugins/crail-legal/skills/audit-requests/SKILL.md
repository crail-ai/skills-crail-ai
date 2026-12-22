---
name: audit-requests
description: Work through an auditor's request list, answering each from recorded evidence with proof. Use when the user says "the auditors sent their PBC list" or "we have an audit request".
---

# Audit requests

Every answer comes from what Crail has recorded, with proof that the history is untouched. If the evidence is not there, say so; never create it after the fact. Follow **crail-foundation** (`skill: "crail-legal/audit-requests"`) and **compliance-evidence**.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the `audit_request` type (pack `audit-requests`). If it is missing, preview `pack_install` with `pack_id: "audit-requests"` and `dry_run: true`, and install once the person agrees; `pack_list` shows what is already installed. Only owners, admins and schema editors can install.

## 2. Log the requests

1. Read the auditor's list as given. For each item, `object_search` type `audit_request` by `reference` and create missing ones with `reference`, `request` (their words), `auditor`, `due`, `status: "open"`, `idempotency_key` `audit:<auditor>:<reference>`, provenance `kind: "import"` with the list's file as input. Store the list itself with `document_store`.
2. Agree an owner for each and record a commitment (`kind: "respond"`, `direction: "we_owe"`, `subject_id` the request, `due` the auditor's date).

## 3. Answer each request

Pick the evidence that fits:

| Request about | Where the evidence is |
|---|---|
| Approvals of payments, invoices, purchases, signatures | `compliance_pack` (`framework: "sox_lite"`), `event_history` with `type_prefix: "decision."` |
| Access, joiners and leavers, reviews | `compliance_pack` (`soc2` or `iso27001_access`), `access_review_status` |
| Segregation of duties | `sod_check` |
| A specific record or transaction | `object_timeline`, `event_history` with `subject_id` |
| Contracts, invoices, policies | `document_list` and `document_get` |
| Integrity of the records | `history_verify` |

Give `compliance_pack` the audit period (`from`, `to`). For samples the auditor selects, answer each sample item separately.

For each request:

1. Write a short answer: what the control is, what the evidence shows, and its references (record ids, event sequence numbers, document ids).
2. Attach the evidence: store new material with `document_store` (`kind: "report"` for generated packs), and record a `note` summarising the answer, linked `evidenced_by` from the request.
3. Run `history_verify` and include its result.
4. `object_update` the request to `answered`. The auditor accepting it is `accepted`; further questions are `follow_up`.

If the evidence does not exist or shows the control did not operate, say so to the person plainly and record it. Do not create, back-date or edit records to fill the gap.

## 4. Track

Show open requests by owner and due date. Answers go to the auditor only after the person reviews them.
