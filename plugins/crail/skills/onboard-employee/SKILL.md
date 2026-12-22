---
name: onboard-employee
description: Onboard a new colleague - add them, invite them to Crail with the right teams and roles, and track equipment, access and first-week tasks as commitments. Use when the user says someone is starting.
---

# Onboard a new colleague

A new starter's first week depends on several people doing small things on time. Each becomes a commitment with an owner and a date, so nothing waits on someone remembering. Follow **crail-foundation** (`skill: "crail/onboard-employee"`) and **review-commitments**.

## Keep personal data minimal

Record only: name, work email, job title, team, start date (for the plan), manager. Never record home address, personal email or phone, date of birth, salary, bank, identity or right-to-work details, health or emergency contacts. They belong in the HR system. If the person offers them, say they are not needed here.

## 1. Before you start

- `organisation_describe` and `whoami`. Inviting someone can be done by colleagues; giving roles needs an owner or admin. If the person cannot, say who can (owners and admins from `organisation_describe`).
- If an HR system is connected (`source_status`, for example **source-bamboohr**), take the details from there rather than retyping them.
- Ask for: full name, work email (confirm the spelling), job title, team, manager, start date, and whether they are an employee or contractor.

## 2. Add them

1. `object_search` with `{"type": "person", "personal": {"email": "<work email>"}}`. If a record exists (for example a former contractor), show it and ask before reusing it.
2. Otherwise `object_create` type `person` with `full_name`, `email`, `job_title`, `relationship` `employee` or `contractor`, `idempotency_key` `onboard:person:<work email>`, provenance `kind: "human_decision"`.
3. Manager: if the organisation has a reporting-line relationship (`schema_discover`), `relationship_link` it to the manager's person record (`identity_resolve` the manager).

## 3. Invite them to Crail

- Confirm the work email and the teams first. Use the teams that already exist (`identity_memberships` for colleagues in the same role is a guide); new names create new teams, so check spelling.
- Roles only where the job needs them: `finance`, `legal`, `people`, `signatory`, `privacy_officer`, `auditor`, `admin`. Most people need none. `admin` and `signatory` are worth a second confirmation.
- `identity_invite` with `email`, `display_name`, `groups`, `roles` and a short `note` from the person ("Welcome to the team; your first day is Monday 4 January"). If the start date is weeks away, ask whether to invite now or nearer the date; offer `schedule_create` (`every: "once"`) to remind the manager to send it.
- They get a message and email explaining how to connect their own assistant. Crail never needs their passwords for other systems.

## 4. The starter plan

Agree the list with the person, then record each item once they confirm. Typical items (with default owner and due date):

| Item | Owner | Due |
|---|---|---|
| Laptop and equipment ordered and delivered | office or IT lead | 3 working days before start |
| Work accounts created (email, chat, the systems their role uses) | each system's admin | 1 working day before start |
| Access to the shared records their team uses | manager | start date |
| First-week plan and buddy | manager | start date |
| Policies read (security, data protection) | the new starter | 5 working days after start |
| 30-day check-in | manager | 30 days after start |

For each, `commitment_create` with `kind: "task"`, `direction: "internal"`, `owner_id` the owner (`identity_resolve`), `due`, `subject_id` the new person's record, `idempotency_key` `onboard:<person id>:<item>`, and `depends_on` where order matters (accounts depend on the laptop, for example). Use `evidence_required: true` for access granted, so it closes with a note of what was given. Owners who are not the person start as proposed and are asked to accept; say so.

Equipment that costs money is a purchase: use **procure-to-pay** (crail-finance) if it is installed, rather than recording a spend here.

## 5. Reminders

- Crail reminds each owner the day before an item is due and marks missed items. Add `escalate_after_hours: 24` for items that block the first day.
- Offer `schedule_create` (`every: "once"`, `first_run` the day before the start date) with a message to the manager: "<name> starts tomorrow: open items", and one at day 30 for the check-in if it is not already a commitment.

## 6. Report

Who was added and invited, with which teams and roles; the plan by owner with dates; anything waiting for someone to accept. On the start date, **attention-today** shows the manager what is still open.

## When someone leaves

Not covered here. Access removal is for an admin; open commitments the leaver owns need new owners (`commitment_outstanding` with their identity, then `commitment_update`).
