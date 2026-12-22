---
name: inventory
description: Keep stock by location with on hand and promised quantities in the ledger, record goods in and out, correct counts. Use when the user asks "how many do we have" or says "we received stock".
---

# Inventory

Each stock item has a stock account in the ledger: goods in and out are balanced postings, stock promised to an order is a hold, and what is available is on hand less promised. Movements are never edited; mistakes are reversed. The stock valuation in the accounts stays in the accounting system. Follow **crail-foundation** (`skill: "crail-ops/inventory"`, `skill_version: "0.1.0"`).

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the `stock_item` and `stock_location` types (pack `inventory`). If they are missing, preview `pack_install` with `pack_id: "inventory"` and `dry_run: true`, and install once the person agrees (owners, admins and schema editors only). `schema_describe` shows the fields.
- Setting up ledger accounts (`account_create`) is for finance, owners and admins. If the person is none of those, they can still record movements on accounts that exist.

## 2. Set up an item

1. Location: `object_search` type `stock_location` by name; create it if missing (`name`, `address`, `active: true`).
2. Item: `object_search` type `stock_item` by `sku` first, then name. Agree the details: `sku`, `name`, `unit` (units, kg, boxes), `reorder_point`, `reorder_quantity`, `unit_cost` and `currency`, the usual supplier (`object_search` type `company`).
3. Accounts, once per organisation and unit: a stock account per item (`account_create`, `kind: "stock"`, `unit` the item's unit, code such as `STK-LAPTOP`) and one balancing `memo` account per unit for goods arriving and leaving (for example `STK-IN` and `STK-OUT`, in `units`). `account_list` first so none is made twice.
4. `object_create` the `stock_item` with those fields, `stock_account` the item's account code, `location_id` and `supplier_id`; link it `stored_at` the location and `supplied_by_company` the supplier. `idempotency_key` `create:stock_item:<sku>`.

Bringing a stock list in from a spreadsheet or system: show the list and quantities first, get one confirmation, then create items and post opening quantities.

## 3. Movements

Postings in each unit must balance (positive is a debit).

- **Goods in:** `transaction_post` with `description` ("GRN-221: 20 laptops from Hooli"), postings the stock account `+20` and `STK-IN` `-20`, `subject_id` the goods receipt or order if there is one, `idempotency_key` `stock-in:<receipt>`.
- **Goods out (used, sold, shipped):** the stock account `-N` and `STK-OUT` `+N`. If it fulfils a hold, pass `consume_reservation_id`.
- **Count correction:** post the difference between the count and the ledger with a description naming the count ("Stock count 31 Dec: 2 missing"). Confirm with the person first; a large difference is worth a second look.
- **A wrong movement:** `transaction_reverse` with a reason, then post the right one.

Purchasing the stock itself (the order, the supplier's invoice, the budget) is **procure-to-pay** in crail-finance.

## 4. Promised stock

- Promise stock to an order or project: `resource_reserve` on the stock account with `amount`, a `reason`, `subject_id` the order, and an `idempotency_key`. Stock cannot be promised beyond what is on hand; Crail refuses rather than going negative, and you say so.
- No longer needed: `resource_release` with a reason.

## 5. How many do we have?

`resource_balance` on the stock account (optionally `as_of` a past date) gives on hand, held and available, with the holds and recent movements. Present per item and location: on hand, promised, available, reorder point. For low stock across items, use **reorder-stock**.
