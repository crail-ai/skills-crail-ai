---
name: support-cases
description: Log and triage customer support cases, set response and resolution times from the customer's terms, escalate, close with evidence, review weekly. Use when a customer reports a problem.
---

# Support cases

A case is a customer's problem, shared so sales, delivery and finance see it before they chase an invoice or a renewal. What the organisation owes on a case (a first response, a resolution) is a commitment with an owner and a due time, so Crail reminds, marks it missed and escalates even when nobody has a conversation open. Follow **crail-foundation** (`skill: "crail-crm/support-cases"`) and **review-commitments**.

If cases are worked in a helpdesk (Zendesk, Freshdesk, Intercom, Jira Service Management, ServiceNow, Salesforce, HubSpot), the helpdesk stays the truth for the case and its conversation: bring cases in with **connect-a-system** (crail-sources) or the system's own Skill, and use this Skill for the service levels, escalation and review. Conversations and message bodies stay in the helpdesk.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the `case` type (pack `support`). If it is missing, preview `pack_install` with `pack_id: "support"` and `dry_run: true`, and install once the person agrees; `pack_list` shows what is already installed. Only owners, admins and schema editors can install; otherwise name who to ask.
- If a helpdesk is connected, `source_status` shows how fresh it is and which fields it owns. A case status or priority changed here becomes an external action to make in the helpdesk (step 5).

## 2. Log a case

1. Find the customer: `object_search` type `company` by `domain` (from the reporter's email), then name. Find the contact with `object_search` type `person` by `email`. Create neither without showing the person.
2. `object_search` type `case` linked to that customer for an open case about the same thing, so it is not logged twice; add to the existing one instead.
3. `object_create` the `case`: `subject` (one line, in the customer's terms), `status: "new"`, `priority`, `channel` (email, phone, chat, portal, web form), `opened_at` (when the customer raised it, not when you logged it), `category` if the organisation uses categories, `number` (the helpdesk's number, or the next number in the organisation's own sequence as the person gives it; never guess), and a short `description` with no personal detail beyond what the case needs. `idempotency_key` `case:<company id>:<number or subject>`.
4. Link it `case_for` the company, `raised_by` the contact, and `about_product` the product where one is named.

## 3. Triage and set the service levels

**Priority.** Propose one from the impact and urgency the customer describes, using the organisation's definitions if it has them (ask once and keep them in a `note`, below). Typical: `urgent` for a service down or a business stopped, `high` for a major function impaired with no workaround, `normal` for a problem with a workaround or a question, `low` for cosmetic issues and requests. The person confirms.

**Which service levels apply.** In this order, and say which you used:

1. **The customer's agreement.** `relationship_traverse` from the company to its active agreements (`party_to`, `status` `active` or `signed`). Look for response and resolution terms in the obligations already recorded on it (`commitment_outstanding` with `subject_id` the agreement, `include_closed: true`), in a `note` about the agreement titled "Service levels", or in the signed contract (`document_list` with `object_id` the agreement, then `document_get`). Quote the clause.
2. **The organisation's standard service levels**, if recorded as a `note` titled "Service levels" about no particular customer, or as the person gives them.
3. **None found:** ask the person. Never invent a service level. If there is none, set only the dates the person commits to.

When you read service levels from a contract or the person states them, offer to record them once as a `note` (`title` "Service levels", `body` the table per priority with the clause reference) linked `about` the agreement (or about nothing, for the organisation's standard), so later cases reuse them. Check how the clock runs: calendar hours or business hours, which time zone, and whether it pauses while waiting on the customer. If business hours apply, work out the due time on business hours and say so.

**Record the commitments.** Show them, then:

- **First response:** `commitment_create` with `kind: "respond"`, `direction: "we_owe"`, `title` ("First response to Globex on CS-1042"), `counterparty_id` the company, `subject_id` the case, `owner_id` the person or team lead who will respond, `due` `opened_at` plus the response time, `escalate_after_hours` (for example 1 for `urgent`, 4 for `high`, 24 otherwise, or as the agreement says), `details` `{"service_level": "first_response", "priority": "<priority>", "source": "<agreement id and clause, or standard>"}`, `idempotency_key` `case-sla:<case id>:first_response`.
- **Resolution:** the same with `kind: "deliver"`, `title` ("Resolve CS-1042 for Globex"), `due` `opened_at` plus the resolution time, `evidence_required: true`, `details` `{"service_level": "resolution", ...}`, `idempotency_key` `case-sla:<case id>:resolution`.

A commitment owned by someone else starts as proposed until they accept; say so. If the priority changes later, move each open commitment's `due` with `commitment_update` (with the reason in `details`), never by creating a second one.

## 4. Work and escalate

- **First response made:** `object_update` the case with `first_response_at` and `status: "open"` (with `expected_version`), then `commitment_fulfil` the response commitment with `evidence` (when and how the customer was answered: a link to the reply in the helpdesk, or a note).
- **Waiting on the customer or a third party:** `status: "waiting"`. If the agreement pauses the clock while waiting, `commitment_update` the resolution `due` by the time spent waiting when the customer replies, and say why in `details`.
- **Escalation** is Crail's own: a commitment not met by its due time is marked missed, and with `escalate_after_hours` it goes to the organisation's owners and admins after that many hours. Do not build a second escalation path. When a case is at risk before then (due within a few hours and no progress), tell the owner and their lead with `message_send` (`about_id` the case), and for a customer escalation tell the account owner (`owned_by` the company) too.
- **Promises made to the customer** while working the case (a call-back, a fix in the next release) become further `we_owe` commitments with `subject_id` the case, after the person confirms.
- A case that turns out to be a defect or a change request for delivery can depend on a delivery commitment: `commitment_update` with `add_depends_on`.

## 5. Resolve and close with evidence

1. **Resolved:** confirm what fixed it and that the customer was told. `object_update` the case with `status: "resolved"` and `resolved_at`, then `commitment_fulfil` the resolution commitment with `evidence`: what was done (the release, the credit note, the answer), where the customer was told (a link or note), and the record ids involved. Never fulfil without evidence.
2. **Closed:** after the customer confirms, or after the organisation's waiting period with no reply, set `status: "closed"`. Close any other open commitments on the case: fulfil them with evidence, or `commitment_cancel` (`confirm: false` first, then `true` once the person agrees) if no longer owed.
3. **Reopened:** set `status: "open"` again; if the resolution commitment was fulfilled, create a new one (`idempotency_key` `case-sla:<case id>:resolution:reopened:<date>`) with the due time the agreement gives for reopened cases, or as the person sets it.

**Helpdesk-owned fields.** If a helpdesk owns case status, priority or the timestamps, a change made here is listed in `external_action_pending`. Make it through the person's own helpdesk connector only with their agreement, read the ticket back, then `external_action_confirm` (outcome `done` with the ticket id, or `failed` with the helpdesk's message). Otherwise make the change in the helpdesk and let the next sync bring it in. Commitments, notes and links always live in Crail and are never written to the helpdesk.

## 6. Weekly review

1. `commitment_outstanding` with `scope: "all"`, `direction: "we_owe"`, `kind: "respond"` and then `kind: "deliver"`, `due_within_days: 7`: keep those whose subject is a case. Lead with missed ones, then those due within a day (at risk).
2. `object_search` type `case` with `status` `new`, `open` and `waiting`: per priority, how many, the oldest, and cases with no service-level commitment (triage them, step 3).
3. Per customer: open cases and missed service levels, next to what finance and sales are doing (overdue invoices, renewals within 90 days: `commitment_outstanding` with `counterparty_id` the company). A customer with an urgent case and a renewal or a collection due is worth a word with the account owner.
4. Closed in the week: how many, and how many met both service levels. Where you give a percentage or an average time, `evidence_record` the figure with the cases and commitments as `inputs`.

Report missed and at-risk commitments with owners first, then the counts, then customers to watch. Offer `schedule_create` (`every: "week"`) with a commitment for the support lead to run this review.

## Report

Summarise: the cases logged or updated, the priority and which service levels applied (agreement clause, standard, or set by the person), each commitment with owner and due time, anything escalated, cases closed with their evidence, and any change waiting to be made in the helpdesk.
