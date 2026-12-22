---
name: kick-off-deal
description: Turn a won deal into shared work - agreement, delivery and payment promises, owners, hand-over. Use when the user says "we won the deal", "kick off Acme" or marks a deal won.
---

# Kick off a won deal

When a deal is won, what sales promised becomes commitments that delivery and finance own, with dates in their briefings. Nothing is promised to the customer that the person has not confirmed. Follow **crail-foundation** (`skill: "crail-crm/kick-off-deal"`), **review-commitments** and **request-approval**.

## 1. Before you start

- `organisation_describe`. You need the `deal` type (pack `crm`). If it is missing, preview `pack_install` with `pack_id: "crm"` and `dry_run: true`, and install once the person agrees; `pack_list` shows what is already installed. Only owners, admins and schema editors can install; otherwise name who to ask. Invoicing works best with the `order-to-cash` pack (crail-finance) installed as well.
- `object_get` the deal with related records: the company, contacts, any quote and notes. `commitment_outstanding` with `subject_id` the deal for promises already made during the sale.

## 2. Mark it won

`object_update` the deal to `stage: "won"` with `expected_version`. Add `customer` to the company's `roles`. If a CRM owns the stage, make the change there too (`external_action_pending`, then `external_action_confirm`).

## 3. The agreement

1. `object_search` type `agreement` with the customer as party. If the contract exists, use it; otherwise `object_create` one (`kind: "customer_contract"` or `"order"`, `status` as it really is, `value`, `currency`, dates, `payment_terms_days`). Link the company `party_to` it and the deal `under` it.
2. Store the signed contract or order with `document_store` (`kind: "contract"`). If it still needs signing, that goes through **contract-intake** in crail-legal; assistants never sign.
3. Discounts or non-standard terms not yet approved: `decision_request` with `action: "discount.approve"` or `"terms.nonstandard"`, and tell the person who has been asked.

## 4. What we promised and what they will pay

Draft a list from the contract, the quote and the deal notes, then confirm it with the person:

- **Delivery:** each deliverable or milestone as `commitment_create` with `kind: "deliver"`, `direction: "we_owe"`, `counterparty_id` the customer, `subject_id` the agreement, `owner_id` the delivery lead, `due`, and `depends_on` where one step waits for another.
- **Billing:** each invoice point as `kind: "collect"`, `direction: "owed_to_us"`, with `amount`, `currency` and `due`, owned by finance. Invoices are raised from these in **order-to-cash**.
- **Our own tasks:** onboarding, access, kick-off meeting as `kind: "task"`.

Use `idempotency_key` `kickoff:<deal id>:<milestone>` and provenance `inputs` naming the contract and quote.

If delivery uses people's time, offer to hold capacity: `account_list` with `kind: "capacity"` and `resource_reserve` the hours against the agreement.

## 5. Hand over

1. Create or update a `project` (`kind: "customer_delivery"`, `status: "planned"`) linked `under` the agreement, owned by the delivery lead.
2. `message_send` the delivery lead and finance (`to_group: "Finance"`), with `about_id` the agreement: what was sold, what was promised, the first dates, and anything unusual agreed.
3. `event_publish` `sales.deal_won` about the agreement with `idempotency_key` `event:deal_won:<deal id>`.

## Report

Summarise the agreement, each commitment with owner and date, the expected invoices, and anything still waiting for a decision or signature.
