# FreeAgent

Category: Accounting and ERP · Comes in as: company, invoice, payment, project, bank_account · Field map: [freeagent.json](freeagent.json) · [All systems](INDEX.md)

## What matters here

FreeAgent is used by small businesses, freelancers and their accountants, mostly in the UK. It holds contacts (customers and suppliers), sales invoices, bills, projects with budgets, bank accounts and the bank transactions explained against invoices and bills. In Crail these become companies, receivable and payable invoices, projects for customers, payments and bank balances.

## Read

If your assistant has a FreeAgent connector, read with the person's own FreeAgent login; their permission level decides what they can see (lower levels may not see banking or bills).

| FreeAgent resource | Crail type | Key fields |
|---|---|---|
| Contacts | company | url (id), organisation_name (or first and last name for sole traders), email (domain), sales_tax_registration_number, country, default_payment_terms_in_days |
| Invoices | invoice (`receivable`) | url, reference, contact, dated_on, due_on, currency, net_value, sales_tax_value, total_value, paid_value, status |
| Bills | invoice (`payable`) | url, reference, contact, dated_on, due_on, currency, total_value, paid_value, status |
| Bank transaction explanations (paid invoices and bills) | payment | url, dated_on, gross_value, paid_invoice or paid_bill, bank account |
| Projects | project | url, name, contact, status, starts_on, ends_on, budget, currency |
| Bank accounts | bank_account | url, name, bank_name, currency, current_balance, last 4 digits of account_number |

## Changes since last time

Cursor: updated_at. FreeAgent's list endpoints generally accept an updated-since filter; ask for records changed after the cursor `source_status` shows. Read bank balances fresh each run.

## Without a connector

Most lists export to CSV (Contacts, Invoices, Bills, Projects; the Aged Debtors and Aged Creditors reports and the Trial Balance export from the reports area; names vary by plan). Run `import_analyse` on each file and confirm the mapping.

## Matching

- company: VAT registration number, then email domain, then organisation name to review. A contact without an organisation is a sole trader: bring it in as a company named after them only if they are a real customer or supplier; their name is personal.
- invoice: reference with direction and counterparty.
- payment: explanation url as `external_id`, linked with `pays` to the invoice or bill it explains.
- project: FreeAgent url, linked to its customer with `for_customer`.

## Field authority (coexist)

FreeAgent should own invoices, bills, payments, VAT and bank balances. Crail can own commitments, decisions and project notes; project status may be owned by whichever system the team updates.

## Reconcile

- Counts: contacts, open invoices, open bills, active projects.
- Totals per currency: debtors against Aged Debtors, creditors against Aged Creditors, bank balances against the bank accounts list.

## Edge cases

- Ids are URLs; use the full URL or its last segment consistently as `external_id`.
- Invoice status names include Draft, Scheduled, Sent, Overdue, Paid and Cancelled: map Sent and Overdue to issued, Cancelled to void.
- Accountants often have several client businesses: register each as its own instance.
- Bank account numbers: keep only the last four digits.
