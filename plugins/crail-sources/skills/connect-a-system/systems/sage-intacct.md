# Sage Intacct

Category: Accounting and ERP · Comes in as: company, invoice, payment, purchase_order, cost_centre, bank_account · Field map: [sage-intacct.json](sage-intacct.json) · [All systems](INDEX.md)

## What matters here

Sage Intacct is the books: customers and vendors, sales invoices (Accounts Receivable), bills (Accounts Payable), payments both ways, purchase orders, departments used as cost centres, and bank or checking accounts. In Crail these become one company record per counterparty, receivable and payable invoices, payments applied to them, purchase orders tied to cost centres, and bank balances for the cash forecast.

## Read

If your assistant has a Sage Intacct connector, read with the person's own Intacct user; their role and entity permissions decide what they can see. In a multi-entity company, say which entities were read.

| Intacct object | Crail type | Key fields |
|---|---|---|
| CUSTOMER | company (`customer`) | CUSTOMERID, NAME, DISPLAYCONTACT.EMAIL1 (domain), TAXID, country, TERMNAME, STATUS |
| VENDOR | company (`supplier`) | VENDORID, NAME, TAXID, country, TERMNAME, STATUS |
| ARINVOICE | invoice (`receivable`) | RECORDNO, RECORDID (number), CUSTOMERID, WHENCREATED, WHENDUE, CURRENCY, TOTALENTERED, TOTALPAID, STATE |
| APBILL | invoice (`payable`) | RECORDNO, RECORDID, VENDORID, WHENCREATED, WHENDUE, CURRENCY, TOTALENTERED, TOTALPAID, STATE |
| ARPYMT, APPYMT | payment (`received`, `paid`) | RECORDNO, DOCNUMBER, PAYMENTDATE, CURRENCY, TOTALENTERED, PAYMENTMETHOD, applied invoices |
| PODOCUMENT (Purchase Order) | purchase_order | DOCNO, STATE, VENDORID, TOTAL, CURRENCY, DEPARTMENTID, WHENDUE |
| DEPARTMENT | cost_centre | DEPARTMENTID, TITLE, STATUS |
| CHECKINGACCOUNT, SAVINGSACCOUNT | bank_account | BANKACCOUNTID, BANKNAME, CURRENCY, last 4 digits of BANKACCOUNTNO |

## Changes since last time

Cursor: WHENMODIFIED on each object. Ask for records modified after the cursor `source_status` shows; Intacct's query interface generally allows a filter on WHENMODIFIED. Deleted or voided records may not show up as changes, so a periodic full `reconcile_run` catches them. Bank balances are point-in-time: read them fresh each run and set `balance_as_of`.

## Without a connector

Most lists and reports export to CSV or Excel (list views such as Customers, Vendors, Invoices, Bills; reports such as AR Aging and AP Aging; names vary by subscription and role). Export customers and vendors first, then invoices, bills, payments and purchase orders. Run `import_analyse` on each file and confirm its mapping.

## Matching

- company: TAXID (VAT or company tax number), then email or website domain, then name to review. A business that is both customer and vendor has two Intacct ids; both link to one Crail company with roles customer and supplier.
- invoice: document number (RECORDID) together with direction and counterparty; bill numbers are the supplier's and can repeat across suppliers.
- payment: RECORDNO as `external_id`; link to each invoice it pays with `pays`.
- purchase_order: DOCNO; bills raised from a PO link back with `invoiced_against`.

## Field authority (coexist)

Intacct should own invoice and bill amounts, status and amount paid, payments, the chart of accounts, departments and bank balances. Crail can own approvals and decisions before posting, commitments to customers and suppliers, and notes.

## Reconcile

- Counts: customers, vendors, open invoices, open bills, open purchase orders.
- Totals per currency: AR balance (open receivables) against the AR Aging report, AP balance against the AP Aging report, and bank balances against the bank register. At period end, AR and AP control accounts in the trial balance should agree with these totals.

## Edge cases

- Multi-entity: the same customer may exist in several entities; register each entity as its own instance or read at top level and keep the entity on each record.
- Dimensions (location, project, class) are often richer than departments; propose them through `import_analyse` rather than assuming them.
- Credit memos and adjustments reduce balances; bring them as negative invoices or reflect them in amount paid, as `import_analyse` proposes.
- Bank account numbers: keep only the last four digits.
