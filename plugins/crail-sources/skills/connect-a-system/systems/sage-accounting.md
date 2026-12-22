# Sage Accounting

Category: Accounting and ERP · Comes in as: company, invoice, payment, product, bank_account · Field map: [sage-accounting.json](sage-accounting.json) · [All systems](INDEX.md)

## What matters here

Sage Accounting (the cloud product, formerly Sage Business Cloud Accounting or Sage One) holds a small business's customers and suppliers (contacts), sales invoices, purchase invoices, payments and receipts, products and services, and bank accounts. In Crail these become companies with roles, receivable and payable invoices, payments applied to them, products and bank balances.

## Read

If your assistant has a Sage Accounting connector, read with the person's own Sage user; their access rights decide what is visible (some users cannot see bank or purchase data).

| Sage object | Crail type | Key fields |
|---|---|---|
| Contacts (customer or supplier) | company | id, name, reference, contact_types, email (domain), tax_number, main_address.country, credit_days |
| Sales invoices | invoice (`receivable`) | id, invoice_number, contact, date, due_date, currency, net_amount, tax_amount, total_amount, outstanding_amount, status |
| Purchase invoices | invoice (`payable`) | id, vendor_reference, contact, date, due_date, currency, net_amount, tax_amount, total_amount, outstanding_amount, status |
| Contact payments (receipts and payments) | payment | id, transaction_type, date, total_amount, currency, payment_method, allocated artefacts |
| Products, Services | product | id, item_code, description, sales_prices, active |
| Bank accounts | bank_account | id, bank_account_details.account_name, currency, balance, last 4 digits of account_number |

## Changes since last time

Cursor: updated_at. Sage's API generally accepts an updated-or-created-since filter on list endpoints; if your connector offers it, ask for records changed since the cursor `source_status` shows. Otherwise re-read open invoices each run and new items by date. Read bank balances fresh each run.

## Without a connector

Contacts, invoices and products export to CSV from their list views, and reports such as Aged Debtors, Aged Creditors and the Trial Balance export to CSV or Excel (names vary by region and plan). Run `import_analyse` on each file; send companies first, then products, invoices and payments.

## Matching

- company: tax_number (VAT number), then email domain, then name to review. A contact that is both customer and supplier becomes one company with both roles.
- invoice: invoice_number for sales; vendor_reference plus supplier for purchases.
- payment: Sage id as `external_id`, linked with `pays` to each invoice it is allocated to.
- product: item_code, then name.

## Field authority (coexist)

Sage should own invoice amounts, status and outstanding amounts, payments, VAT and bank balances. Crail can own approvals before posting, commitments to customers and suppliers, and notes.

## Reconcile

- Counts: customers, suppliers, open sales invoices, open purchase invoices.
- Totals per currency: debtors balance against Aged Debtors, creditors balance against Aged Creditors, bank balances against the bank accounts list.

## Edge cases

- amount_paid is total_amount minus outstanding_amount.
- Credit notes are separate objects; bring them as negative invoices or reduce the balance, as `import_analyse` proposes.
- Several businesses under one sign-in: register each business as its own instance.
- Bank account numbers: keep only the last four digits.
