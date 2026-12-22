# SAP Concur

Category: Expenses, spend and procurement · Comes in as: expense_claim, invoice · Field map: [sap-concur.json](sap-concur.json) · [All systems](INDEX.md)

## What matters here

Concur Expense holds expense reports with their entries and approval status; Concur Invoice (where licensed) holds supplier invoices awaiting approval and payment. In Crail entries become expense claims linked to the employee, and supplier invoices become payable invoices, so spend and approvals line up with budgets and the accounting system.

## Read

If your assistant has a Concur connector, read with the person's own access; Concur roles decide whether they see only their own reports, their approvals or the whole company. Say which scope the import covered.

| Concur object | Crail type | Key fields |
|---|---|---|
| Expense report entry | expense_claim | entry id, report id, expense type, vendor description, transaction amount and currency, posted amount, transaction date, cost object (cost centre), approval status, payment status, employee email or login |
| Payment request (Concur Invoice) | invoice (`payable`) | request id, invoice number, vendor name and code, invoice date, due date, total, currency, approval and payment status |

Status for claims: submitted or pending approval → submitted; approved or sent for payment → approved; paid → paid; sent back or rejected → rejected.

## Changes since last time

Cursor: the report's last-modified date (Concur exposes modified-date filters on reports in many configurations; connectors vary). Re-read reports not yet paid each run.

## Without a connector

An administrator can run standard or Intelligence (Cognos-based) reports of expense entries and payment requests and download them as CSV or Excel; extract files are also common (names vary by edition and configuration). Run `import_analyse` on each file.

## Matching

- expense_claim: the tool's own id as `external_id`; never match claims by amount and date alone.
- invoice: the supplier's invoice number with the vendor; the vendor itself should come from the accounting or ERP system, matched by vendor code or tax id.
- claimant: employee email to a person already in Crail; never create people from Concur.
- Map Concur expense types to Crail's categories once with the person.

## Field authority (coexist)

Concur should own entries, receipts, approvals and payment status. The ERP usually owns the posted invoice. Crail can own budget decisions and follow-up commitments.

## Reconcile

- Counts: reports and entries by status for the period; open payment requests.
- Totals: posted `amount` per currency; open payable `total_amount`.

## Edge cases

- Personal (non-reimbursable) items on a corporate card appear in reports; leave them out.
- Itemised hotel bills split into several entries; keep entries, not the parent, to avoid double counting.
- Attendee lists on meal entries are personal; never bring them in.
