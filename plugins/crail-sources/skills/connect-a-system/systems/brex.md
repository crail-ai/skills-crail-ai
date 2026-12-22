# Brex

Category: Expenses, spend and procurement · Comes in as: expense_claim, company · Field map: [brex.json](brex.json) · [All systems](INDEX.md)

## What matters here

Brex holds corporate-card transactions, reimbursements and, depending on the products in use, vendors paid through Brex. In Crail card spend becomes expense claims linked to employees, and recurring vendors become supplier companies, so spend sits with budgets, contracts and the software review.

## Read

If your assistant has a Brex connector, read with the person's own access; card admins and accountants see the whole account, others only their own spend.

| Brex object | Crail type | Key fields |
|---|---|---|
| Card expense, reimbursement | expense_claim | id, merchant (raw and cleaned name), amount, currency, purchased_at, category, memo, budget or spend limit, status, user email |
| Vendor (payments) | company (`supplier`) | id, company name, email domain |

Status: awaiting receipt or review → submitted; approved or settled → approved; reimbursed → paid; denied → rejected.

## Changes since last time

Cursor: the expense's updated time where the connector exposes it; otherwise purchase date with a look-back window, because memos, receipts and categories are added after the purchase.

## Without a connector

An admin or accountant can export card transactions and reimbursements to CSV from the expenses or accounting area (names vary by plan and version). Run `import_analyse` on the file and confirm the mapping.

## Matching

- expense_claim: the tool's own id as `external_id`; never match claims by amount and date alone.
- company: domain, then name to review; only vendors with repeated spend, or those paid by transfer, need to become companies.
- claimant: user email to a person already in Crail; never create people from Brex.
- Brex budgets or spend limits often mirror cost centres; map them once with the person.

## Field authority (coexist)

Brex should own amounts, receipts, coding and approval status. Crail can own supplier relationships, budget decisions and commitments such as receipts owed.

## Reconcile

- Counts: expenses in the period by status; vendors.
- Totals: `amount` per currency, compared with the card statement posted in accounting.

## Edge cases

- Card numbers are never brought in; receipts only as documents when asked.
- Foreign-currency spend has an original amount and a billed amount; use the billed amount and note the original.
- Recurring card payments to software and AI vendors are a strong signal for the **software-spend-review** Skill (crail-savings).
