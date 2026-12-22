# Procurify

Category: Expenses, spend and procurement · Comes in as: company, purchase_order, invoice · Field map: [procurify.json](procurify.json) · [All systems](INDEX.md)

## What matters here

Procurify holds purchase requests and approvals, purchase orders, vendors, receiving and (with its accounts payable features) bills. In Crail these become supplier companies, purchase orders tied to cost centres, and payable invoices matched to their orders.

## Read

If your assistant has a Procurify connector, read with the person's own access; approvers and buyers see different scopes by location and department.

| Procurify object | Crail type | Key fields |
|---|---|---|
| Vendor | company (`supplier`) | id, name, email domain, country, active |
| Purchase order | purchase_order | id, PO number, status, total, currency, vendor, department and location, expected date |
| Bill | invoice (`payable`) | invoice number, vendor, invoice date, due date, total, currency, status, linked PO |

Status maps: PO open → sent, partially received → part_received, received → received, closed → closed, cancelled → cancelled.

## Changes since last time

Cursor: the record's last-modified date where the connector exposes it; otherwise re-read open POs and bills each run, and closed ones from the last 30 days.

## Without a connector

Admins can export vendors, purchase orders and bills to CSV from the lists or reports (names vary by plan and version). Send vendors, then POs, then bills. Run `import_analyse` on each file.

## Matching

- company: domain, then tax id if held, then name to review.
- purchase_order: PO number; link the vendor with `ordered_from` and the department with `charged_to` where a matching cost centre exists.
- invoice: supplier invoice number with the vendor; link the PO with `invoiced_against`.

## Field authority (coexist)

Procurify should own requests, approvals and PO status. The accounting system usually owns posted bills. Crail can own supplier contracts, budget decisions and commitments.

## Reconcile

- Counts: active vendors, open POs, open bills.
- Totals: open PO `amount`; open payable `total_amount` per currency.

## Edge cases

- Purchase requests that never became POs are not commitments yet; leave them out unless asked.
- The same bills may sync to the accounting system; match on invoice number and vendor.
