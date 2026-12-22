# Wise Business

Category: Banking · Comes in as: bank_account, payment · Field map: [wise-business.json](wise-business.json) · [All systems](INDEX.md)

## What matters here

A Wise Business account holds balances in several currencies under one profile, with transfers, card spending, direct debits and currency conversions. What Crail needs: each account (or currency balance) with its balance, and each completed transaction as a payment, so cash can be matched to invoices, forecast and reconciled at month end.

## Read

If your assistant has a Wise Business connector, read with the person's own access; a read-only role or read-only access set up by the account's admin is enough. Crail never holds banking credentials or tokens.

| Wise Business data | Crail type | Key fields (typical) |
|---|---|---|
| Balances (one per currency) | bank_account | balance id, currency, amount, type |
| Balance statement entries | payment | referenceNumber, date, amount (value, currency), totalFees, type, details (description, sender or recipient) |

Keep only the last four digits of any account number or IBAN, in the account name. Never bring in card numbers.

## Changes since last time

Cursor: the entry date. Statements are read per balance and currency for a date interval; read from the cursor `source_status` shows. Overlap each read by a day or two; ids make re-sending harmless. Leave pending and declined transactions out. If no new data arrives when expected, Crail flags the source as stale (set `sync_expected_hours` when registering).

## Without a connector

Statements can be downloaded per balance as CSV, PDF, or in some regions CAMT.053 or MT940 (typically from the balance's Statements and reports area; names vary by region and version). Run `import_analyse` on the file. Bank statement files in standard formats (OFX, CSV, CAMT.053, MT940) can also go through **source-bank-feed**; use one route per account, not both.

## Matching

- bank_account: Wise Business's account id as `external_id`, then name.
- payment: the transaction id as `external_id`. Matching payments to invoices happens afterwards with `match_lines` (the **collections** and **order-to-cash** Skills do this), not at import.
- If the accounting system also holds this bank account's transactions, decide with the person which one Crail treats as the truth, so cash is not counted twice.

## Field authority (coexist)

Wise Business owns balances, amounts and dates. Crail owns which invoice a payment settles and the commitments around it.

## Reconcile

- Counts: accounts; completed transactions per account per period.
- Totals: closing balance per account and currency against the `bank_account` balance; payments in and out per currency for the period. Opening balance plus movements should equal the closing balance on Wise Business's statement.

## Edge cases

- Direction comes from the sign of the amount (money in is `received`, money out is `paid`); store the absolute amount.
- A currency conversion produces a paid entry in one balance and a received entry in another; they are not income or spending.
- Fees can be separate entries or included in the amount (totalFees); check against the statement so totals agree.
- Several business profiles (entities) are separate instances; register each.
