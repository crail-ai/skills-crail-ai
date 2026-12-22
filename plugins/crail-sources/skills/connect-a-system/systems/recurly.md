# Recurly

Category: Billing, payments and subscriptions · Comes in as: company, invoice, payment, agreement, product · Field map: [recurly.json](recurly.json) · [All systems](INDEX.md)

## What matters here

Recurly holds subscriber Accounts, the Plans and Add-ons they buy, their Subscriptions, the Invoices raised and the Transactions collected or refunded. In Crail these become the customer, products, a recurring agreement, receivable invoices and payments.

## Read

If your assistant has a Recurly connector, read with the access the person's Recurly user has; a read-only user role is enough. Each Recurly site is separate; confirm which one.

| Recurly object | Crail type | Key fields |
|---|---|---|
| Account | company | id, code, company, email (domain), address, vat_number, state |
| Plan, Add-on | product | id, code, name, currencies (unit_amount), state |
| Subscription | agreement (`customer_contract`, renewal `auto`) | id, account, plan, state, activated_at, current_period_ends_at, expires_at |
| Invoice | invoice (`receivable`) | id, number, account, state, created_at, due_at, subtotal, tax, total, paid |
| Transaction | payment | id, type (purchase, refund), status, amount, currency, collected_at, invoice |

Recurly amounts are decimals in the currency, not cents.

## Changes since last time

Cursor: `updated_at`. Lists accept a begin time and a sort on updated_at; ask for records updated since the cursor `source_status` shows. Only bring in transactions with status success.

## Without a connector

Recurly's Exports area offers daily CSV exports of accounts, subscriptions, invoices and transactions (typically Analytics or Exports in the app; names vary by plan and version). Run `import_analyse` on each file and send them in the order companies, products, agreements, invoices, payments.

## Matching

- company: email domain, then VAT number, then name to review. The account code is often the organisation's own customer id; keep it as `external_id` if so.
- invoice: `number`.
- payment: transaction id; link to the invoice it paid (`pays`).

## Field authority (coexist)

Recurly should own subscription state and periods, plan prices, invoice state and amounts. Crail can own renewal decisions, commitments and notes.

## Reconcile

- Counts: accounts, active subscriptions, invoices for the period.
- Totals: open receivables (total minus paid on open invoices) and successful transactions in the period, per currency.

## Edge cases

- Recurly may issue separate charge and credit invoices; credit invoices reduce the balance and should not be counted as revenue.
- Accounts can belong to a parent account (hierarchical billing); link children to the parent company only if the person wants one record.
- Gift cards and account credits are not payments from the customer's bank; leave them out of payment totals.
