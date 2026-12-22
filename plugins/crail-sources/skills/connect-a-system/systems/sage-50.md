# Sage 50

Category: Accounting and ERP · Comes in as: company, invoice, payment, product · Field map: [sage-50.json](sage-50.json) · [All systems](INDEX.md)

## What matters here

Sage 50 (Sage 50 Accounts in the UK and Ireland, Sage 50 in North America, and earlier Sage 50cloud) is desktop accounting software, usually on a PC or a local server. It holds customer and supplier records, sales and purchase invoices, receipts and payments, and stock or service items. In Crail these become companies with roles, receivable and payable invoices, payments and products.

## Read

Sage 50 runs on premises, so most assistants will not reach it directly. If your assistant has a Sage 50 connector (or the organisation uses a synced cloud companion), read with the person's own Sage 50 user. Otherwise work from exports; this is the usual route.

| Sage 50 record | Crail type | Key fields (UK names; North American editions differ) |
|---|---|---|
| Customer records | company (`customer`) | Account Reference, Company Name, Email, VAT Number, Country, Payment terms (days) |
| Supplier records | company (`supplier`) | Account Reference, Company Name, Email, VAT Number, Country, Payment terms |
| Sales invoices (audit trail type SI, SC) | invoice (`receivable`) | Transaction number, Invoice reference, Account Reference, Date, Due date, Net, Tax, Gross, Amount paid |
| Purchase invoices (PI, PC) | invoice (`payable`) | Transaction number, Invoice reference, Account Reference, Date, Due date, Net, Tax, Gross, Amount paid |
| Receipts and payments (SR, SA, PP, PA) | payment | Transaction number, Reference, Date, Amount, Bank account |
| Products | product | Product Code, Description, Sales Price, Inactive flag |

## Changes since last time

There is no reliable change feed. Use the audit trail's transaction number (it only increases) as the cursor for new transactions, and re-export customer, supplier and product lists, and all outstanding invoices, each time; unchanged records are skipped on ingest. Tell the person how often to re-export and set `sync_expected_hours` so Crail flags a stale source.

## Without a connector

From the desktop application, export each list to CSV (customer, supplier and product lists usually via a File → Import/Export or report export option; the Audit Trail, Aged Debtors and Aged Creditors reports can be exported to CSV or Excel; names vary by edition and version). Upload large files with `source_upload_url`, run `import_analyse`, then send companies, products, invoices and payments in that order.

## Matching

- company: VAT Number, then email domain, then name to review. Account References are internal codes; keep them as `external_id`.
- invoice: Invoice reference with direction and counterparty; fall back to transaction number.
- payment: transaction number as `external_id`; link with `pays` to the invoices it was allocated to where the audit trail shows the allocation.

## Field authority (coexist)

Sage 50 should own everything it posts: invoices, payments, balances and VAT. Crail can own approvals, commitments and notes. Coexist write-backs will be manual in Sage 50; list them with the person.

## Reconcile

- Counts: customers, suppliers, outstanding sales and purchase invoices.
- Totals per currency: debtors control against Aged Debtors, creditors control against Aged Creditors; at period end both should agree to the Trial Balance.

## Edge cases

- Several company data sets on one install: register each as its own instance.
- Foreign currency is an option some sites never switch on; amounts may then all be in base currency.
- North American editions use different names (Customer ID, Vendor ID, Item ID); let `import_analyse` propose the mapping from real headings.
