# Zoho Books

Category: Accounting and ERP · Comes in as: company, invoice, payment, product, purchase_order · Field map: [zoho-books.json](zoho-books.json) · [All systems](INDEX.md)

## What matters here

Zoho Books holds customers and vendors (contacts), invoices, bills, payments received and made, items, and purchase orders. In Crail these become companies with roles, receivable and payable invoices, payments applied to them, products and purchase orders. It often sits next to Zoho CRM; the same customer then matches across both (see [zoho-crm.md](zoho-crm.md)).

## Read

If your assistant has a Zoho Books connector, read with the person's own Zoho login for the right organisation; their role decides what is visible.

| Zoho Books module | Crail type | Key fields |
|---|---|---|
| Contacts (customer or vendor) | company | contact_id, contact_name, company_name, contact_type, email (domain), website, tax_reg_no or vat_reg_no, country, payment_terms |
| Invoices | invoice (`receivable`) | invoice_id, invoice_number, customer_id, date, due_date, currency_code, sub_total, tax_total, total, balance, status |
| Bills | invoice (`payable`) | bill_id, bill_number, vendor_id, date, due_date, currency_code, total, balance, status, purchaseorder_ids |
| Customer payments, Vendor payments | payment | payment_id, payment_number, date, amount, currency_code, payment_mode, invoices or bills applied |
| Items | product | item_id, name, sku, rate, product_type, status |
| Purchase orders | purchase_order | purchaseorder_id, purchaseorder_number, vendor_id, status, total, currency_code, delivery_date |

## Changes since last time

Cursor: last_modified_time. Zoho Books list endpoints generally allow sorting by and filtering on last modified time; ask for records modified after the cursor `source_status` shows. Deleted records do not appear as changes; a periodic full `reconcile_run` catches them.

## Without a connector

Each module's list view has an export to CSV or XLSX (Contacts, Invoices, Bills, Customer Payments, Vendor Payments, Items, Purchase Orders), and Reports include AR Aging and AP Aging (names vary by edition and region). Run `import_analyse` on each file; send companies and products first.

## Matching

- company: tax registration number (VAT or GST), then email or website domain, then name to review. If Zoho CRM is also connected, the same domain links both.
- invoice: invoice_number; bills by bill_number with vendor.
- payment: payment_id as `external_id`, linked with `pays` to each invoice or bill applied.
- purchase_order: purchaseorder_number; bills raised from a PO link back with `invoiced_against`.

## Field authority (coexist)

Zoho Books should own invoices, bills, balances, payments, tax and purchase order status. Crail can own approvals before a PO or bill is raised, commitments and notes.

## Reconcile

- Counts: customers, vendors, open invoices, open bills, open purchase orders.
- Totals per currency: receivables (balance of open invoices) against AR Aging, payables against AP Aging.

## Edge cases

- amount_paid is total minus balance.
- Zoho data centres differ by region (.com, .eu, .in, .com.au); the instance is the organisation id with its region.
- Several organisations under one login: register each as its own instance.
- Credit notes and vendor credits reduce balances; reflect them as `import_analyse` proposes.
