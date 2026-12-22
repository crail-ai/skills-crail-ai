# Wave

Category: Accounting and ERP · Comes in as: company, invoice, payment, product · Field map: [wave.json](wave.json) · [All systems](INDEX.md)

## What matters here

Wave is accounting and invoicing for very small businesses, mostly in North America. It holds customers and vendors, invoices, payments received, products and services, and bills on some setups. In Crail these become companies with roles, receivable invoices, received payments and products.

## Read

If your assistant has a Wave connector, read with the person's own Wave login for the business in question. Wave's public API is GraphQL and covers customers, invoices and products well; coverage of bills and payments may be thinner, so check what your connector returns and use exports for the rest.

| Wave object | Crail type | Key fields |
|---|---|---|
| Customer | company (`customer`) | id, name, email (domain), address.country, currency |
| Vendor (bills, where available) | company (`supplier`) | id, name, email |
| Invoice | invoice (`receivable`) | id, invoiceNumber, customer, invoiceDate, dueDate, currency, subtotal, taxTotal, total, amountPaid, amountDue, status |
| Invoice payments | payment (`received`) | id, invoice, paymentDate, amount, paymentMethod |
| Product (products and services) | product | id, name, unitPrice, isSold, isBought, isArchived |

## Changes since last time

Cursor: modifiedAt. Where the connector allows sorting or filtering by modification time, read only records changed after the cursor `source_status` shows. Otherwise re-read unpaid invoices each run and new invoices by invoiceDate.

## Without a connector

Customers and products export to CSV from their lists; invoices and payments come from reports such as Aged Receivables, Customer Statements or the general ledger export, and the account transactions export (names vary by region and over time). Run `import_analyse` on each file and confirm the mapping.

## Matching

- company: email domain, then name to review. Wave rarely stores tax numbers for customers.
- invoice: invoiceNumber.
- payment: Wave id as `external_id`, linked with `pays` to its invoice.
- product: name (Wave has no SKU field on most plans).

## Field authority (coexist)

Wave should own invoice amounts, status, amounts paid and payments. Crail can own commitments, decisions and notes.

## Reconcile

- Counts: customers, unpaid invoices, products.
- Totals per currency: receivables (amountDue of unpaid invoices) against the Aged Receivables report.

## Edge cases

- Money values come as objects with a value and currency; take both.
- Invoice statuses include DRAFT, SAVED, SENT, VIEWED, PARTIAL, PAID, OVERDUE and UNPAID: map SAVED to draft, SENT, VIEWED, OVERDUE and UNPAID to issued, PARTIAL to part_paid.
- One login can hold several businesses; register each as its own instance.
