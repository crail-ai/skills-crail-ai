---
name: recruitment
description: Track candidates for an open requisition through screening and interviews, keeping only what hiring needs as personal data. Use when the user says "add a candidate" or asks "where are we with hiring".
---

# Recruitment

Candidates are tracked against a requisition (opened by **open-a-hire**) through stages: applied, screening, interview, offer, hired, rejected or withdrawn. A candidate's name and email are personal data, encrypted and kept to the minimum. If recruiting is run in an applicant tracking system or the HR system, take details from there rather than retyping them, and keep CVs and interview notes there. Follow **crail-foundation** (`skill: "crail-people/recruitment"`, `skill_version: "0.1.0"`).

## Keep candidate data minimal

Record only: full name, email, the requisition, the stage and where they came from (`source`: "referral", "LinkedIn", an agency). Never record date of birth, home address, phone, nationality, right-to-work, health, family, photos, salary history or anything about protected characteristics. Do not store CVs or interview notes in Crail. If the person offers them, say they belong in the recruiting system.

## 1. Before you start

- `schema_discover`: you need the `requisition` and `candidate` types (pack `recruitment`). If missing, preview `pack_install` with `pack_id: "recruitment"` and `dry_run: true` and install once the person agrees (owners, admins and schema editors only). `schema_describe` on `candidate` shows which fields are personal.
- `object_search` type `requisition` with `attrs: {"status": "open"}` to find the requisition.

## 2. Add a candidate

1. Search first by exact email: `object_search` with `{"type": "candidate", "personal": {"email": "<email>"}}`. Names and emails are encrypted, so text search cannot find them. If the candidate exists (for example for an earlier role), show it and ask before adding again.
2. `object_create` type `candidate` with `full_name`, `email`, `requisition_id`, `stage: "applied"` (or where they are) and `source`; `idempotency_key` `candidate:<requisition id>:<email>`; provenance `kind: "human_decision"`, or `import` when copied from another system. Link it `applies_to` the requisition.
3. More than 20 candidates at once (an export from a job board): show the count and get one confirmation first.

## 3. Move them along

`object_get` the candidate, then `object_update` with `expected_version` and the new `stage`. Reasons for rejection are not recorded here; if the person gives one, say it belongs in the recruiting system.

- To interview: offer to record interviews as commitments for the interviewers (`commitment_create`, `kind: "task"`, `direction: "internal"`, `subject_id` the candidate), so feedback is chased.
- To offer: use **make-an-offer**. Offers are approved before they are made.
- Rejected or withdrawn: update the stage. Crail's retention rules (`retention_list`) say how long their data is kept; a request to erase it goes to a privacy officer, admin or owner (`subject_erase`).

## 4. Where are we?

For a requisition: `object_search` type `candidate` with `attrs: {"requisition_id": "<id>"}`, or `relationship_traverse` from the requisition with `rel_types: ["applies_to"]`. Report counts by stage, and the names only of those at interview or offer. For all hiring: open requisitions with their candidates by stage, oldest requisition first.
