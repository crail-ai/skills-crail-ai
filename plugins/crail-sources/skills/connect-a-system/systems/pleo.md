# Pleo

Category: Expenses, spend and procurement · Comes in as: expense_claim · Field map: [pleo.json](pleo.json) · [All systems](INDEX.md)

## What matters here

Pleo holds company-card spend and out-of-pocket expenses: who spent what, where, in which category, with which receipt, and whether it has been reviewed and exported to accounting. In Crail each expense becomes an expense claim linked to the employee, so spend shows up against budgets and cost centres alongside the rest of the organisation's records.

## Read

If your assistant has a Pleo connector, read with the person's own access; Pleo shows admins and bookkeepers the whole company and team reviewers their teams. Say which parts were covered.

| Pleo object | Crail type | Key fields |
|---|---|---|
| Expense | expense_claim | id, merchant name, amount, currency (and the billed amount in company currency), date, category or account, tags (often cost centre or project), note, review status, export status, employee email |

Status: pending review → submitted; approved or exported → approved; reimbursed out-of-pocket → paid; rejected → rejected.

## Changes since last time

Cursor: the expense's updated time where the connector exposes it, otherwise the expense date with a look-back window (for example 45 days) because reviews and categorisation happen after the purchase.

## Without a connector

An admin can export expenses to CSV or Excel from the export or accounting area (names vary by plan and version). Choose the date range and include employee, category, tags, review and export status. Run `import_analyse` on the file and confirm its mapping.

## Matching

- expense_claim: the tool's own id as `external_id`; never match claims by amount and date alone.
- claimant: the employee's email, matched to a person already in Crail. Do not create people from Pleo.
- Use the company-currency amount for budgets; keep the original currency amount in the description when it differs.

## Field authority (coexist)

Pleo should own amounts, receipts, categories and review status. Crail can own budget decisions and follow-ups (for example a missing receipt as a commitment on the spender).

## Reconcile

- Counts: expenses in the period by status.
- Totals: `amount` per currency; compare card spend with the Pleo wallet or card statement in the accounting system.

## Edge cases

- Card numbers are never brought in. Receipts only as documents, when asked.
- Refunds appear as negative expenses; keep the sign.
- Subscriptions paid by card (software, AI tools) are a strong signal for the **software-spend-review** Skill (crail-savings).
- Pleo can hold supplier invoices and pocket reimbursements on some plans; bring those in only as the person asks.
