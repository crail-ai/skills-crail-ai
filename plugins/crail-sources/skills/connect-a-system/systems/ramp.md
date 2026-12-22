# Ramp

Category: Expenses, spend and procurement · Comes in as: expense_claim, company, invoice · Field map: [ramp.json](ramp.json) · [All systems](INDEX.md)

## What matters here

Ramp holds corporate-card transactions, reimbursements, the vendor list and, where Bill Pay is used, supplier bills. In Crail these become expense claims linked to employees, supplier companies and payable invoices, so card and bill spend sits alongside contracts, budgets and the software review.

## Read

If your assistant has a Ramp connector, read with the person's own access; admins and bookkeepers see the whole business, managers see their teams.

| Ramp object | Crail type | Key fields |
|---|---|---|
| Card transaction, reimbursement | expense_claim | id, merchant name, amount, currency, user_transaction_time, accounting category, department or location, memo, state, card holder email |
| Vendor | company (`supplier`) | id, name, website or domain, tax id where held |
| Bill | invoice (`payable`) | invoice number, vendor, amount, currency, issue date, due date, payment status |

State: pending or cleared and awaiting review → submitted; reviewed or synced to accounting → approved; reimbursed → paid; declined → rejected (declined card attempts are usually left out).

## Changes since last time

Cursor: the transaction or bill's last-updated time if the connector offers it, otherwise the transaction date with a look-back window (for example 45 days), because receipts, memos and coding are added later.

## Without a connector

An admin can export transactions, reimbursements, vendors and bills to CSV from the respective lists (names vary by plan and version). Send vendors first, then bills, then card spend. Run `import_analyse` on each file.

## Matching

- expense_claim: the tool's own id as `external_id`; never match claims by amount and date alone.
- company: tax id, then domain, then name to review. Ramp's vendor names are cleaned merchant names; card merchants without a vendor record need not become companies.
- invoice: the supplier's invoice number with the vendor.
- claimant: card holder email to a person already in Crail; never create people from Ramp.

## Field authority (coexist)

Ramp should own transaction amounts, receipts, coding and bill payment status. Crail can own vendor relationship context, contracts, renewal decisions and budget commitments.

## Reconcile

- Counts: transactions, vendors, open bills.
- Totals: card spend `amount` per currency for the period; open payable `total_amount` minus `amount_paid`.

## Edge cases

- Card numbers are never brought in; receipts only as documents when asked.
- Bills may also be in the accounting system; match on invoice number and vendor so they become one record.
- Recurring card payments to software vendors are a strong signal for the **software-spend-review** Skill (crail-savings).
