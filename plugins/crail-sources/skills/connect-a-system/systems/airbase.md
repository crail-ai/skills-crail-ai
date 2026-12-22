# Airbase

Category: Expenses, spend and procurement · Comes in as: expense_claim, company, purchase_order, invoice · Field map: [airbase.json](airbase.json) · [All systems](INDEX.md)

## What matters here

Airbase (acquired by Paylocity; it may now appear under a Paylocity name) combines corporate cards, reimbursements, purchase requests and orders, vendors and bill payment. In Crail these become expense claims, supplier companies, purchase orders and payable invoices, so all spend lines up with budgets and contracts.

## Read

If your assistant has an Airbase connector, read with the person's own access; admins and accountants see the whole company. Say which scope was covered.

| Airbase object | Crail type | Key fields |
|---|---|---|
| Card transaction, reimbursement | expense_claim | id, merchant, amount, currency, date, category or GL account, department, memo, status, employee email |
| Vendor | company (`supplier`) | id, name, tax id where held, domain |
| Purchase request or order | purchase_order | PO number, status, amount, currency, vendor, department, expected date |
| Bill | invoice (`payable`) | invoice number, vendor, invoice date, due date, amount, currency, payment status, linked PO |

## Changes since last time

Cursor: the record's last-updated time where the connector offers it; otherwise re-read anything open plus a look-back window.

## Without a connector

An admin can export transactions, vendors, purchase orders and bills to CSV from the reporting or list views (names vary by plan, version and branding). Send vendors, then POs, then bills, then card spend. Run `import_analyse` on each file.

## Matching

- expense_claim: the tool's own id as `external_id`; never match claims by amount and date alone.
- company: tax id, then domain, then name to review.
- purchase_order: PO number, linked to the vendor with `ordered_from`.
- invoice: supplier invoice number with the vendor, linked to its PO with `invoiced_against`.
- claimant: employee email to a person already in Crail; never create people from Airbase.

## Field authority (coexist)

Airbase should own approvals, amounts and payment status. The accounting system owns posted entries. Crail can own contracts, renewal decisions and budget commitments.

## Reconcile

- Counts: transactions, vendors, open POs, open bills.
- Totals: card spend `amount`; open PO `amount`; open payable `total_amount`, per currency.

## Edge cases

- Card numbers and bank details are never brought in; receipts only as documents when asked.
- Recurring card payments to software vendors are a strong signal for the **software-spend-review** Skill (crail-savings).
