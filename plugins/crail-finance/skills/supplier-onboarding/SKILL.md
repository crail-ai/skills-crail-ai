---
name: supplier-onboarding
description: Add a supplier or change its bank details with the checks that stop payment fraud. Use when the user says "set up a new supplier", "they've changed their bank account" or "update the IBAN".
---

# Supplier onboarding and bank-detail changes

Changing where money goes is the most common route to payment fraud. Crail always has a bank-detail change verified by someone other than the person who entered it. Follow **crail-foundation** (`skill: "crail-finance/supplier-onboarding"`) and **request-approval**.

## 1. Before you start

- `organisation_describe` and `schema_describe` for `company` (bank fields such as `iban`, `sort_code`, `account_number`, `swift` may have been added by the organisation).
- Purchase orders and supplier invoices need the `procure-to-pay` pack. If its types are missing, offer to install it with `pack_install` (`pack_id: "procure-to-pay"`, `dry_run: true` first); `pack_list` shows what is already installed. Only owners, admins and schema editors can install.

## 2. A new supplier

1. `object_search` type `company` by `domain`, `registration_number` or `tax_id`, then by name. If the company exists (perhaps as a customer), add the `supplier` role to its `roles` with `object_update` instead of creating a second record.
2. Gather: legal name, registration number, tax id, country, address, payment terms, a named contact, and the bank details from a document the supplier sent (a letter or form on their letterhead), not from an email body alone.
3. `object_create` the company with `roles: ["supplier"]`, the details above, `idempotency_key` `create:company:<domain or registration number>`, and provenance `inputs` naming the document. Store the supporting document with `document_store` (`kind: "other"` or `"contract"`, `object_id` the company).
4. Create the contact as a `person` linked `works_at` the company.
5. Bank details on a new supplier are verified like a change (step 3 below) before the first payment.

## 3. Changing bank details

1. Treat every request to change bank details as possible fraud until verified, and say so plainly to the person. Urgency, a new email address or a lookalike domain are warning signs.
2. Verify independently: someone calls the supplier on a phone number already on file or from their public website, never one given in the request. Record who called, when and what was confirmed as a `note` linked to the company.
3. `object_update` the company with the new details, `expected_version` from `object_get`. It returns `requires_decision`.
4. `decision_request` with `action: "supplier.bank_details.change"`, `subject_id` the company, a plain `title` ("Change Hooli Cloud's bank account (verified by call on 2026-12-16)"), and `details` with the verification note id and what changed (show only the last four digits). The approver is always someone other than the person who entered the change. Tell the person who has been asked.
5. When `decision_get` shows `approved`, repeat the `object_update` with the `decision_id`. If rejected, quote the approver's note and leave the details unchanged.
6. Hold any payment to this supplier until the change is approved. If the bank details live in the accounting system and it is a connected source, `external_action_pending` lists the change to make there; make it with the person's agreement and confirm with `external_action_confirm`.

## 4. New bank details arriving by sync

When a sync from a connected system brings in different bank details for a company, Crail keeps the existing details, records the rest of the change, and raises a `supplier.bank_details.change` decision itself, with the proposed details in the decision's `details.pending_bank_details`. Approving it applies them; rejecting it discards them. If the person asks why a supplier's bank details have not changed, find the decision with `decision_pending` or `object_timeline` and explain it. Verify it as in section 3 (call on a number already on file) before anyone approves it, and never approve it for anyone.

## Rules

- Never approve a bank-detail change for anyone, and never mark one verified because the request "looks fine".
- Do not copy full account numbers into notes, messages or titles.
- If the person is told to rush or keep the change quiet, stop and suggest they speak to finance leadership.
