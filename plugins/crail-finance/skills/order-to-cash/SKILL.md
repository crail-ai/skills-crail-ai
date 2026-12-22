---
name: order-to-cash
description: Quote customers, get discounts approved, record sales orders, invoice from promises or orders, apply payments. Use when the user says "send a quote", "book the order" or "invoice the customer".
---

# Order to cash

Quotes, sales orders, invoices and payments are shared records, so sales, delivery and finance see the same customer. The statutory ledger and tax stay in the accounting system. Follow **crail-foundation** (`skill: "crail-finance/order-to-cash"`) and **request-approval**.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the `quote`, `sales_order` and `payment` types (pack `order-to-cash`). If they are missing, preview `pack_install` with `pack_id: "order-to-cash"` and `dry_run: true`, and install once the person agrees; `pack_list` shows what is already installed. An organisation on an earlier version of the pack (no `sales_order`) gets it the same way; installing again only adds what is new. Only owners, admins and schema editors can install.
- Ask once how the business bills, if it is not already clear from the records: from agreements and promises (services, subscriptions, milestones), from confirmed sales orders (goods, or anything ordered line by line, often in an ERP), or both. If an ERP or order system is a connected source (`source_status`), its orders come in from there and it owns them.
- Find the customer with `object_search` (type `company`, by `domain`, then name).

## 2. Quote

1. `object_search` type `quote` for an open quote to the same customer.
2. Price from `product` records where they exist. Never invent a price; ask.
3. `object_create` the `quote` (`number`, `status: "draft"`, `amount`, `currency`, `discount_percent`, `valid_until`, `terms`), link it `quote_for` the customer.
4. A discount or non-standard terms: `policy_evaluate` with `action: "discount.approve"` and `percent`, or `action: "terms.nonstandard"`. If approval is needed, `decision_request` with the quote as `subject_id` and tell the person who has been asked.
5. Mark it `sent` only when the person sends it. When accepted, set `accepted`; what was promised to the customer becomes an `agreement` (see **kick-off-deal** in crail-crm) and commitments, or, where the business works with orders, a sales order (below).

## 3. Sales orders

Where orders are taken in an ERP that is connected, they arrive as `sales_order` records from that source: read them, do not re-key them. Otherwise:

1. `object_search` type `sales_order` linked to the customer (and by the customer's PO number), so an order is not recorded twice.
2. `object_create` the `sales_order` with `number` (the next number in the organisation's sequence, as the person or the order system gives it; never guess), `status: "confirmed"` once the customer has committed (`draft` before), `order_date`, `requested_delivery`, `currency`, `amount` (before tax, from the accepted quote or the order lines the person gives; never invent a price: `product` records hold prices per price list and currency in `prices`, with `unit_price` as the default), and `customer_po` if the customer sent one. `idempotency_key` `order:<customer id>:<customer PO or number>`.
3. Link it `order_for` the customer, `from_quote` the accepted quote, and `under` the agreement if one covers it.
4. What we promised: `commitment_create` with `kind: "deliver"`, `direction: "we_owe"`, `counterparty_id` the customer, `subject_id` the order, `due` the requested delivery date, owned by whoever fulfils it. Stock to hold is reserved in **inventory** (crail-ops) where that pack is used.
5. Move the status as work happens (`in_fulfilment`, `fulfilled`, `cancelled`) with `object_update` and `expected_version`. If an ERP owns the order, the change is listed in `external_action_pending`: make it there only with the person's agreement, then `external_action_confirm`; otherwise let the next sync bring it in.

## 4. Invoice from what was promised or ordered

1. `commitment_outstanding` with `scope: "all"`, `direction: "owed_to_us"`, `kind: "collect"` and `due_within_days`, and delivered work (fulfilled `deliver` commitments on the agreement).
2. Where the business invoices from orders: `object_search` type `sales_order` with `status` `fulfilled` (or `confirmed`, for orders billed in advance or on order, as the person says), in the period.
3. For each invoice to raise, check `object_search` type `invoice` by number and by agreement, and for an order the invoices already linked to it (`relationship_traverse` from the order over `bills_order`), so nothing is billed twice. For a part-delivered or part-billed order, bill only what is delivered and not yet invoiced, and say what remains.
4. `object_create` the `invoice` with `direction: "receivable"`, `status: "draft"`, `number`, `issue_date`, `due_date` (from the customer's `payment_terms_days`), amounts and `currency` (an order's `amount` and `currency`; tax is worked out in the accounting system). Link it `billed_to` the customer, `under` the agreement where there is one, and `bills_order` the sales order it bills. Give the customer's PO number (`customer_po`) to whoever issues it in the accounting system, as customers often refuse invoices without it.
5. Show the drafts and totals and ask before issuing. `object_update` to `issued`; if it returns `requires_decision`, use `decision_request` with `action: "invoice.issue"`.
6. Create the invoice in the accounting system (that is where tax is calculated and the statutory entry lives): if it is a connected source, `external_action_pending` lists it; make it through your connector with the person's agreement and `external_action_confirm` with the system's id.
7. `commitment_create` a collect commitment (`direction: "owed_to_us"`, `kind: "collect"`, the customer as `counterparty_id`, the invoice as `subject_id`, `amount`, `currency`, `due` the due date), unless one already exists.
8. Once an order is billed in full, `object_update` it to `invoiced` (unless an ERP owns it; then it changes there).

## 5. Apply cash received

1. From the bank statement or the accounting system, find the invoice by reference, then amount and customer. If it is ambiguous, ask.
2. `object_create` a `payment` (`reference`, `direction: "received"`, `amount`, `currency`, `on`, `method`) with `idempotency_key` `payment:<bank reference>`, provenance `kind: "import"` if it came from a system. Link it `pays` each invoice it settles.
3. `object_update` each invoice: `amount_paid`, and `status` `paid` or `part_paid`.
4. `commitment_fulfil` the collect commitment with the payment as evidence when fully paid.
5. Unmatched money stays unmatched: list it for the person rather than guessing.

Late invoices are chased in **collections**.
