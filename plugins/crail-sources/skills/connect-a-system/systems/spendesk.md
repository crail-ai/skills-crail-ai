# Spendesk

Category: Expenses, spend and procurement · Comes in as: expense_claim, invoice, company · Field map: [spendesk.json](spendesk.json) · [All systems](INDEX.md)

## What matters here

Spendesk holds card payments, out-of-pocket expense claims, supplier invoices paid through it (with their approval workflow) and the supplier list. In Crail these become expense claims, payable invoices and supplier companies, so spend, approvals and suppliers line up with contracts and budgets.

## Read

If your assistant has a Spendesk connector, read with the person's own access; controllers and admins see the whole company, approvers see their teams.

| Spendesk object | Crail type | Key fields |
|---|---|---|
| Payment or expense claim | expense_claim | id, description, amount, currency, expense category, cost centre, date, status, requester email |
| Supplier | company (`supplier`) | id, name, VAT number, country, bank details (never brought in) |
| Invoice request | invoice (`payable`) | invoice number, supplier, amount, currency, invoice date, due date, status |

## Changes since last time

Cursor: the record's updated or settlement date, depending on what the connector offers; re-read anything not yet settled or paid each run.

## Without a connector

An admin or controller can export payments from the payments or bookkeeping area to CSV or Excel, and suppliers from the supplier list (names vary by plan and version). Send suppliers first, then invoices, then expense claims. Run `import_analyse` on each file.

## Matching

- expense_claim: the tool's own id as `external_id`; never match claims by amount and date alone.
- company: VAT number, then domain, then name to review.
- invoice: the supplier's invoice number, scoped to that supplier.
- claimant: requester email to a person already in Crail; never create people from Spendesk.

## Field authority (coexist)

Spendesk should own payment amounts, approval state and receipts. The accounting system usually owns the supplier invoice once posted; Crail can own the supplier relationship context, contracts and renewal decisions.

## Reconcile

- Counts: payments by status, suppliers, invoice requests.
- Totals: expense `amount` per currency; open payable `total_amount` minus `amount_paid`.

## Edge cases

- Supplier invoices may also arrive from the accounting system; match on invoice number and supplier so they are one record.
- Bank details and card numbers are never brought in.
- Recurring subscription cards are a strong signal for the **software-spend-review** Skill (crail-savings).
