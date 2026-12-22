# Soldo

Category: Expenses, spend and procurement · Comes in as: expense_claim · Field map: [soldo.json](soldo.json) · [All systems](INDEX.md)

## What matters here

Soldo holds prepaid company-card spend by person, team or project wallet, with categories, notes and receipts. Crail brings each transaction in as an expense claim linked to the cardholder where there is one, so spend shows against budgets and cost centres.

## Read

If your assistant has a Soldo connector, read with the person's own access; Soldo admins see all wallets and cards, others less.

| Soldo object | Crail type | Key fields |
|---|---|---|
| Transaction | expense_claim | transaction id, merchant, amount, currency, date, expense category, tags or lists (often cost centre or project), notes, status, cardholder email, wallet |

Status: settled awaiting review → submitted; reviewed or exported → approved; declined → leave out.

## Changes since last time

Cursor: the transaction's date with a look-back window (for example 45 days) unless the connector gives an updated time, since notes, categories and receipts are added later.

## Without a connector

An admin can export transactions as CSV or Excel from the transactions or reports area of the web console (names vary by plan and version). Run `import_analyse` on the file and confirm the mapping.

## Matching

- expense_claim: the tool's own id as `external_id`; never match claims by amount and date alone.
- claimant: cardholder email to a person already in Crail; company cards (not assigned to a person) stay unlinked and keep the card's label in the description.
- Wallets and tags often mirror teams or cost centres; map them once with the person.

## Field authority (coexist)

Soldo should own amounts, categories and receipts. Crail can own budgets and follow-ups such as missing receipts.

## Reconcile

- Counts: transactions in the period.
- Totals: `amount` per currency; compare wallet top-ups and spend with the accounting entries.

## Edge cases

- Wallet top-ups and transfers between wallets are not spend; leave them out.
- Card numbers are never brought in; receipts only as documents when asked.
- Recurring payments to software vendors are a useful signal for the **software-spend-review** Skill (crail-savings).
