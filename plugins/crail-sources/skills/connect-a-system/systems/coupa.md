# Coupa

Category: Expenses, spend and procurement · Comes in as: company, purchase_order, invoice, agreement, goods_receipt · Field map: [coupa.json](coupa.json) · [All systems](INDEX.md)

## What matters here

Coupa runs procure-to-pay: suppliers, requisitions and purchase orders, receipts, supplier invoices and, where licensed, contracts. In Crail these become supplier companies, purchase orders, goods receipts, payable invoices matched to their orders, and supplier agreements, so purchasing, finance and legal share one view of what was ordered, received, billed and agreed.

## Read

If your assistant has a Coupa connector, read with the person's own access; Coupa roles and content groups limit which suppliers, orders and invoices they see. Say which scope was covered.

| Coupa object | Crail type | Key fields |
|---|---|---|
| Supplier | company (`supplier`) | id, name, number, tax id, website, country, status |
| Purchase order | purchase_order | id, po-number, status, total, currency, supplier, order lines (account / cost centre), need-by date |
| Receipt (inventory or receiving transaction) | goods_receipt | id, receipt number or transaction id, received date, quantity and amount, PO and line |
| Invoice | invoice (`payable`) | id, invoice-number, supplier, invoice-date, payment term, gross total, currency, status, order lines referenced |
| Contract | agreement (`supplier_contract`) | id, name, number, status, supplier, start and end dates, maximum value, currency, renewal settings |

Status maps: PO issued → sent, partially received → part_received, received → received, closed → closed, cancelled → cancelled, pending approval → draft. Invoice pending approval → awaiting_approval, approved → approved, paid → paid, voided → void, disputed → disputed.

## Changes since last time

Cursor: updated-at on each object; Coupa's API typically supports filtering on it (for example updated-at greater than a timestamp), though connectors may expose this differently.

## Without a connector

Coupa lists (suppliers, purchase orders, invoices, receipts, contracts) can be exported to CSV or Excel from each table's export option, and reports can be scheduled (names vary by configuration). Send suppliers, then contracts and purchase orders, then receipts, then invoices. Run `import_analyse` on each file.

## Matching

- company: tax id, then supplier number shared with the ERP, then domain, then name to review.
- purchase_order: PO number. goods_receipt: receipt id, linked with `received_against` to its PO.
- invoice: supplier invoice number with the supplier, linked with `invoiced_against` to its PO.
- agreement: Coupa contract number; link the supplier with `party_to`.

## Field authority (coexist)

Coupa should own PO, receipt and invoice approval status and amounts, and supplier master data if it is the supplier master. Crail can own the commitments in contracts (notice dates, obligations), renewal decisions and evidence for audits.

## Reconcile

- Counts: active suppliers, open POs, receipts and invoices in the period, active contracts.
- Totals: open PO `amount` not yet received; open payable `total_amount` minus `amount_paid`, per currency.

## Edge cases

- The ERP often holds the same invoices and suppliers; match by supplier number and invoice number so each is one record.
- Blanket POs are drawn down over time; keep them open until closed.
- Bank details and supplier contact people are left out unless the task needs a contact.
