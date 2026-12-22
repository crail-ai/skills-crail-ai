# Revolut Business

Category: Banking · Comes in as: bank_account, payment · Field map: [revolut-business.json](revolut-business.json) · [All systems](INDEX.md)

## What matters here

A Revolut Business account holds one account per currency, with transfers, card spending by team members, exchanges and payouts. What Crail needs: each account (or currency balance) with its balance, and each completed transaction as a payment, so cash can be matched to invoices, forecast and reconciled at month end.

## Read

If your assistant has a Revolut Business connector, read with the person's own access; a read-only role or read-only access set up by the account's admin is enough. Crail never holds banking credentials or tokens.

| Revolut Business data | Crail type | Key fields (typical) |
|---|---|---|
| Accounts | bank_account | id, name, currency, balance, state, updated_at |
| Transactions | payment | id, type, state, created_at, completed_at, reference, legs (account, amount, currency, description, counterparty), card (holder, never the number) |

Keep only the last four digits of any account number or IBAN, in the account name. Never bring in card numbers.

## Changes since last time

Cursor: created_at. Transaction lists take from and to dates; read from the cursor `source_status` shows. Use state completed only. Overlap each read by a day or two; ids make re-sending harmless. Leave pending and declined transactions out. If no new data arrives when expected, Crail flags the source as stale (set `sync_expected_hours` when registering).

## Without a connector

Statements and transaction exports are available as CSV, Excel or PDF per account (typically from the account's statement or transactions view; names vary by plan and version). Run `import_analyse` on the file. Bank statement files in standard formats (OFX, CSV, CAMT.053, MT940) can also go through **source-bank-feed**; use one route per account, not both.

## Matching

- bank_account: Revolut Business's account id as `external_id`, then name.
- payment: the transaction id as `external_id`. Matching payments to invoices happens afterwards with `match_lines` (the **collections** and **order-to-cash** Skills do this), not at import.
- If the accounting system also holds this bank account's transactions, decide with the person which one Crail treats as the truth, so cash is not counted twice.

## Field authority (coexist)

Revolut Business owns balances, amounts and dates. Crail owns which invoice a payment settles and the commitments around it.

## Reconcile

- Counts: accounts; completed transactions per account per period.
- Totals: closing balance per account and currency against the `bank_account` balance; payments in and out per currency for the period. Opening balance plus movements should equal the closing balance on Revolut Business's statement.

## Edge cases

- Direction comes from the sign of the amount (money in is `received`, money out is `paid`); store the absolute amount.
- A transaction can have several legs (for example an exchange between two currency accounts); bring in the leg for the account being read.
- Card spending by team members can also come in as expense claims from the spend side; mark which route is the truth for card spend.
- Revolut Business also offers expense features; if they are used, the receipts and categories belong to expenses, not to bank payments.
