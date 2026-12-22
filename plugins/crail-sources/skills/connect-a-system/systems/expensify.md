# Expensify

Category: Expenses, spend and procurement · Comes in as: expense_claim · Field map: [expensify.json](expensify.json) · [All systems](INDEX.md)

## What matters here

Expensify holds what people spent on the organisation's behalf: individual expenses grouped into reports, each with a submitter, an approver, a category and a policy. In Crail these become expense claims linked to the employee who made them, so finance and budget owners see spend against cost centres and approvals in one place.

## Read

If your assistant has an Expensify connector, read with the person's own sign-in; what they see depends on their role in each workspace (policy). A workspace admin sees every member's reports; an employee sees only their own. Say in the report which workspaces were covered.

| Expensify object | Crail type | Key fields |
|---|---|---|
| Expense (within a report) | expense_claim | transactionID, merchant, amount, currency, category, created (date), comment, tag (often the department or cost centre) |
| Report | context for the claims | reportID, status (Open, Processing, Approved, Reimbursed, Closed), submitter email, policy |

Bring in one claim per expense, with the report's status. Use the report status to set `status`: Processing → submitted, Approved or Closed → approved, Reimbursed → paid, rejected or deleted reports → rejected.

## Changes since last time

Cursor: the report's last-modified or submitted date, depending on what the connector offers; read reports changed since the cursor and re-send their expenses. Reports move through states over weeks, so re-read anything not yet Reimbursed each run.

## Without a connector

A workspace admin can export reports to CSV from the Reports page (select reports, then export to CSV or a custom export template; names vary by plan and version). Include report status, submitter email, category, tag, merchant, amount, currency and date. Run `import_analyse` on the file and confirm its mapping.

## Matching

- expense_claim: the tool's own id as `external_id`; never match claims by amount and date alone.
- claimant: the submitter's email, matched to a person already in Crail (usually from the HR system). Do not create people from Expensify; if no match, leave the claim unlinked and list it.
- Map Expensify categories to Crail's travel, meals, accommodation, software, equipment, training or other once with the person, and keep the original category in the description.

## Field authority (coexist)

Expensify should own amounts, receipts, categories and approval status. Crail can own budget and cost-centre decisions and any commitments arising (for example a reimbursement promised by a date).

## Reconcile

- Counts: expenses per report status for the period.
- Totals: `amount` per currency for approved and reimbursed claims; compare with the reimbursements in the accounting system or bank.

## Edge cases

- Company-card expenses are not reimbursable to the employee; keep them (they are still spend) but note "company card" in the description.
- Receipt images are personal and often hold card details; bring one in only when asked, through `document_store`, never as a field.
- Mileage and per-diem expenses have no merchant; use the expense type as the description.
- Recurring software charges on cards are a useful signal for the **software-spend-review** Skill (crail-savings).
