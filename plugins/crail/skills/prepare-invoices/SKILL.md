---
name: prepare-invoices
description: Draft the customer invoices due from what was promised, delivered or ordered, with every figure traced, and get them approved where policy requires. Use when the user asks "what should we invoice".
---

# Prepare invoices

Invoices come from what the organisation agreed and delivered, so nothing is billed twice and nothing is forgotten. You draft; a person issues. Tax and the statutory entry stay in the accounting system. Follow **crail-foundation** (`skill: "crail/prepare-invoices"`) and **request-approval**. For quotes and applying cash received, see **order-to-cash** in crail-finance.

## 1. Before you start

- `organisation_describe`. Invoices are the starter `invoice` type; `schema_describe` it before drafting.
- If the accounting system is a connected source, `source_status`: if its last sync is old, say so, because an invoice may already exist there. Bring it up to date first if the person can (for example **source-xero** or **source-quickbooks**).
- Ask the period: invoices due up to which date (default: the end of this month).

## 2. Find what is due

1. **Promised collections:** `commitment_outstanding` with `scope: "all"`, `direction: "owed_to_us"`, `kind: "collect"` and `due_within_days` up to the period end.
2. **Work delivered:** fulfilled `deliver` commitments (`commitment_outstanding` with `include_closed: true`, `direction: "we_owe"`, `kind: "deliver"`), on agreements billed on delivery.
3. **Billing schedules:** `schedule_list` for recurring invoicing, and active agreements (`object_search` type `agreement`, `status` `active` or `signed`) whose terms bill monthly, quarterly or on milestones. Read the terms from the agreement's document (`document_list` with `object_id` the agreement, then `document_get`) where the record does not say.
4. **Sales orders**, where the business invoices from orders (pack `order-to-cash`; skip if `schema_discover` has no `sales_order`): `object_search` type `sales_order` with `status` `fulfilled`, or `confirmed` for orders billed on order or in advance, as the person says. If an ERP that owns the orders is connected, `source_status` first: the order may already be invoiced there.
5. **Already billed?** For each candidate, `object_search` type `invoice` with `direction: "receivable"` linked `under` the agreement (`relationship_traverse` from the agreement), linked to the order over `bills_order` (`relationship_traverse` from the order), and by number. Skip anything already invoiced for the same period, milestone or order, and say so; for a part-billed order, only the remainder is due.

List what you found: customer, agreement or order, what is being billed, period, milestone or order, and where it came from (commitment id, agreement clause, schedule, order number and customer PO).

## 3. Work out the amounts

- Price from the agreement (value, rate, milestone amount), the sales order (`amount`, before tax), or `product` records: the entry in `prices` for the customer's price list and the invoice currency, else `unit_price` where its `currency` matches. Never invent a price or a quantity, and never convert a price into another currency unless the person gives the rate; if it is not recorded, ask.
- Due date from the customer's `payment_terms_days` (company record), else the agreement's, else ask.
- Net amount per invoice. Leave tax to the accounting system unless the person gives the rate; if they do, show it as their figure.
- Record each computed total with `evidence_record`: `title` "Invoice <customer> <period> net", `calculation` `{"op": "sum"}` or `{"op": "product"}` (rate × quantity), `inputs` the agreement, order, product and commitment fields used, `subject_id` the agreement (or the order), `method: "deterministic"`. Show the inputs beside each figure.

## 4. Draft

Show all drafts with totals per currency (never add currencies together) and ask once. Then, per invoice:

1. `object_create` type `invoice` with `direction: "receivable"`, `status: "draft"`, `number` (the next number in the organisation's sequence, as the person or the accounting system gives it; never guess), `issue_date`, `due_date`, `currency`, `net_amount`, `total_amount`, `idempotency_key` `invoice:<agreement id>:<period or milestone>` (for an order, `invoice:order:<order id>:<part>`), and provenance `kind: "deterministic"` with the evidence id and inputs.
2. `relationship_link` it `billed_to` the customer, `under` the agreement where there is one, and `bills_order` the sales order it bills. Note the customer's PO (`customer_po`) for whoever enters it in the accounting system.

## 5. Approve and issue

1. `policy_evaluate` with `action: "invoice.issue"`, `amount` and `currency`.
2. If allowed, and the person says to issue: `object_update` to `status: "issued"` (with `expected_version`).
3. If not allowed, or the update returns `requires_decision`: follow **request-approval** (`decision_request` with the invoice as `subject_id`). Tell the person who was asked. Finish with the `decision_id` once approved.
4. Issued invoices are created in the accounting system, where tax is calculated: if it is a connected source, `external_action_pending` lists them; make each through your connector only with the person's agreement, then `external_action_confirm` with the system's invoice number. Otherwise give the person the list to enter.

## 6. Follow through

- `commitment_create` a collect commitment per issued invoice (`direction: "owed_to_us"`, `kind: "collect"`, `counterparty_id` the customer, `subject_id` the invoice, `amount`, `currency`, `due` the due date) unless one already exists; `commitment_fulfil` the original collect commitment with the invoice as evidence if it was a promise to invoice.
- An order billed in full: `object_update` it to `status: "invoiced"` (unless an ERP owns the order; then it changes there and comes back with the next sync).
- Report: invoices drafted, issued and awaiting approval, totals per currency, anything skipped as already billed, and anything waiting for a price or date.
- For a regular run, offer `schedule_create` (`every: "month"`) with a commitment for the person to run this Skill a few days before month end.

Late invoices are chased in **collections** (crail-finance).
