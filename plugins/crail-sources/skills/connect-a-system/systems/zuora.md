# Zuora

Category: Billing, payments and subscriptions · Comes in as: company, invoice, payment, agreement, product · Field map: [zuora.json](zuora.json) · [All systems](INDEX.md)

## What matters here

Zuora holds customer Accounts with bill-to and sold-to contacts, a Product Catalog (products, rate plans, charges), versioned Subscriptions, Invoices, Payments and Refunds. In Crail these become the customer, products, the recurring agreement, receivable invoices and payments.

## Read

If your assistant has a Zuora connector, read with the access the person's Zuora user has. Zuora is often read through queries (ZOQL, or Data Query in SQL); a connector may expose either. Confirm the tenant (production, not sandbox).

| Zuora object | Crail type | Key fields |
|---|---|---|
| Account | company | Id, AccountNumber, Name, Currency, BillToContact, SoldToContact (Country, TaxNumber where captured) |
| Product, ProductRatePlan | product | Id, Name, SKU, EffectiveStartDate, EffectiveEndDate |
| Subscription | agreement (`customer_contract`) | Id, Name, AccountId, Status, ContractEffectiveDate, TermStartDate, TermEndDate, AutoRenew, Version |
| Invoice | invoice (`receivable`) | Id, InvoiceNumber, AccountId, Status, InvoiceDate, DueDate, AmountWithoutTax, TaxAmount, Amount, Balance |
| Payment, Refund, InvoicePayment | payment | Id, PaymentNumber, Amount, EffectiveDate, Status, Type, linked InvoiceId |

## Changes since last time

Cursor: `UpdatedDate` on each object. Query records with UpdatedDate after the cursor `source_status` shows. Subscriptions are versioned: each amendment creates a new version with a new Id but the same Name, so keep only the latest version (the one with Status not Expired and the highest Version) and use Name as the stable `external_id`.

## Without a connector

An admin can run Data Source exports or Data Query from the Reporting area (names vary by tenant and version), exporting Account, Subscription, Invoice, Payment and Refund to CSV. Run `import_analyse` on each and send companies, products, agreements, invoices, payments in that order.

## Matching

- company: AccountNumber is often the organisation's customer number elsewhere; also match by bill-to email domain, then tax number, then name to review.
- agreement: subscription Name (stable across versions), not Id.
- invoice: InvoiceNumber.
- payment: PaymentNumber; link to invoices through InvoicePayment (`pays`).

## Field authority (coexist)

Zuora should own subscription terms and status, catalogue prices, invoice status, amounts and balances. Crail can own renewal decisions, commitments and notes.

## Reconcile

- Counts: accounts, latest subscription versions with Status Active, posted invoices for the period.
- Totals: open receivables (sum of Balance on posted invoices) and processed payments in the period, per currency.

## Edge cases

- Set renewal to `auto` when AutoRenew is true, otherwise `manual`; Evergreen subscriptions have no end date.
- Invoice items carry the detail; bring in invoice headers only unless the task needs lines.
- Credit balances and credit memos (Invoice Settlement) reduce what is owed; follow what `import_analyse` proposes.
- Multi-entity tenants: register each entity as its own instance.
