# Katana

Category: Commerce and operations · Comes in as: product, purchase_order, company · Field map: [katana.json](katana.json) · [All systems](INDEX.md)

## What matters here

Katana is a manufacturing and inventory system: products and materials (with SKUs), suppliers, purchase orders for materials, and manufacturing and sales orders. Crail needs the products it sells, the suppliers, and purchase orders, so purchasing, budgets and the match against supplier invoices work across teams. Sales orders usually reach finance as invoices in the accounting system Katana feeds; take invoices from there.

## Read

If your assistant has a Katana connector, read with the person's own user access. Never ask for API keys.

| Katana object | Crail type | Key fields |
|---|---|---|
| Product (sellable items; materials only if asked) | product (`good`) | id, name, variants (sku, sales_price), is_sellable, archived_at |
| Supplier | company (`supplier`) | id, name, email (domain), currency |
| Purchase order | purchase_order | id, order_no, status, supplier_id, currency, total, expected_arrival_date, location |

Status maps to the procure-to-pay pack's purchase order status; agree the table once (for example not received → ordered, partially received, received).

## Changes since last time

Cursor: `updated_at`. Katana's API lists support updated-at filters (for example updated_at_min), which connectors may expose.

## Without a connector

Products, materials, suppliers and purchase orders can be exported to CSV from their list screens (names vary by plan and version). Export suppliers before purchase orders, then `import_analyse` each file.

## Matching

- product: variant SKU.
- company: email domain, then name to review; usually the same suppliers as in the accounting system.
- purchase_order: order number; linked with `ordered_from` to the supplier.

## Field authority (coexist)

Katana owns products, stock, bills of materials and purchase order status. Crail owns approvals, budget checks and commitments with suppliers (for example a promised delivery date).

## Reconcile

- Counts: sellable products; open purchase orders.
- Totals: open purchase order value per currency.

## Edge cases

- Materials and products are separate lists; bring in materials only if purchasing needs them as products.
- Outsourced manufacturing purchase orders are purchase orders too.
- Goods received are recorded in Katana by receiving the purchase order; if receipts matter for the three-way match, describe them on the purchase order or bring them in as goods receipts through the procure-to-pay Skill.
