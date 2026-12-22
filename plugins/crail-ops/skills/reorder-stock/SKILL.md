---
name: reorder-stock
description: Find stock items at or below their reorder point and raise purchase requests for the buyer, without duplicates. Use when the user asks "what do we need to reorder" or "are we running low".
---

# Reorder stock

Crail checks every active stock item against its reorder point using the ledger (on hand less promised), records each figure as evidence and, when asked, raises a purchase request for the buyer. Buying is then done properly through **procure-to-pay** (crail-finance). Follow **crail-foundation** (`skill: "crail-ops/reorder-stock"`, `skill_version: "0.1.0"`).

## 1. Check

`inventory_reorder_check` without `apply`. For each item it returns available stock, the reorder point and quantity, the evidence id and a status:

| Status | Meaning |
|---|---|
| `ok` | above the reorder point |
| `reorder` | at or below it, no purchase request yet |
| `already_requested` | at or below it, and an open purchase request exists |
| `no_stock_account` | the item has no stock account, so it cannot be checked |

Present the items to reorder first, with available, reorder point and suggested quantity, then those already requested. List items without a stock account as something to fix in **inventory**.

Each available figure is recorded as evidence, so you do not record it again. `evidence_explain` on the evidence id shows the account balance and holds behind it.

## 2. Raise purchase requests

Confirm with the person which items to request and who buys (`identity_resolve`; default the person). Then `inventory_reorder_check` with `apply: true` and `buyer_id`. For each item at or below its reorder point without an open request, Crail raises a purchase request: a task commitment for the buyer, due in three days, for the reorder quantity (or enough to get back well above the reorder point), with the cost where the item has a unit cost. Items already requested are not requested again.

`apply` acts on every item at or below its reorder point. If the person wants only some, raise those individually with `commitment_create` (`kind: "task"`, `subject_id` the item, owner the buyer) instead, and say why the others were left.

## 3. Follow through

- The buyer raises the purchase order against budget with **procure-to-pay**, then fulfils the purchase request with the order as evidence (`commitment_fulfil`).
- When the goods arrive, post them in (**inventory**). The next check shows the item as `ok`.
- To check regularly, offer `schedule_create` (`every: "week"`) with a message to the buyer to run the check, or a recurring task.
