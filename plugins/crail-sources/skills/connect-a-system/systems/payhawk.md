# Payhawk

Category: Expenses, spend and procurement · Comes in as: expense_claim, company, invoice · Field map: [payhawk.json](payhawk.json) · [All systems](INDEX.md)

## What matters here

Payhawk holds company-card expenses, reimbursable claims, supplier invoices and the suppliers they come from. In Crail these become expense claims linked to employees, supplier companies and payable invoices.

## Read

If your assistant has a Payhawk connector, read with the person's own access; admins and accountants see the whole company, approvers their teams.

| Payhawk object | Crail type | Key fields |
|---|---|---|
| Expense (card or reimbursable) | expense_claim | id, supplier or merchant, amount, currency, date, category, team or cost centre, note, review and payment status, employee email |
| Supplier | company (`supplier`) | id, name, tax or VAT number, country |
| Supplier invoice (bill) | invoice (`payable`) | invoice number, supplier, issue date, due date, total, tax, currency, payment status |

## Changes since last time

Cursor: the record's last-updated time if available; otherwise the document date with a look-back window, since review and coding happen later.

## Without a connector

An admin or accountant can export expenses and bills to CSV or Excel from the expenses or accounting export area (names vary by plan and version). Send suppliers, then bills, then expenses. Run `import_analyse` on each file.

## Matching

- expense_claim: the tool's own id as `external_id`; never match claims by amount and date alone.
- company: VAT or tax number, then name to review.
- invoice: supplier invoice number with the supplier.
- claimant: employee email to a person already in Crail; never create people from Payhawk.

## Field authority (coexist)

Payhawk should own amounts, receipts, coding and approval and payment status. The accounting system owns posted entries. Crail can own supplier contracts, renewals and budget commitments.

## Reconcile

- Counts: expenses by status, suppliers, open bills.
- Totals: expense `amount` per currency; open payable `total_amount` minus `amount_paid`.

## Edge cases

- Card numbers and supplier bank details are never brought in; receipts only as documents when asked.
- Recurring card payments to software vendors are a strong signal for the **software-spend-review** Skill (crail-savings).
