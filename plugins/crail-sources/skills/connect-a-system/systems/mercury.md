# Mercury

Category: Banking · Comes in as: bank_account, payment · Field map: [mercury.json](mercury.json) · [All systems](INDEX.md)

## What matters here

Mercury is a business banking platform (accounts held with partner banks) with checking and savings accounts, cards and payments, used mainly by US companies. What Crail needs: each account (or currency balance) with its balance, and each completed transaction as a payment, so cash can be matched to invoices, forecast and reconciled at month end.

## Read

If your assistant has a Mercury connector, read with the person's own access; a read-only role or read-only access set up by the account's admin is enough. Crail never holds banking credentials or tokens.

| Mercury data | Crail type | Key fields (typical) |
|---|---|---|
| Accounts | bank_account | id, name, nickname, accountNumber (keep last four), type, currentBalance, availableBalance, status |
| Transactions | payment | id, amount, status, createdAt, postedAt, counterpartyName, bankDescription, note, kind |

Keep only the last four digits of any account number or IBAN, in the account name. Never bring in card numbers.

## Changes since last time

Cursor: postedAt (or createdAt). Transaction lists take start and end dates; read from the cursor `source_status` shows. Use posted (sent) transactions only, not pending or failed. Overlap each read by a day or two; ids make re-sending harmless. Leave pending and declined transactions out. If no new data arrives when expected, Crail flags the source as stale (set `sync_expected_hours` when registering).

## Without a connector

Transactions can be exported as CSV, and statements downloaded, per account (typically from the transactions view's export action or the statements area; names vary by version). Run `import_analyse` on the file. Bank statement files in standard formats (OFX, CSV, CAMT.053, MT940) can also go through **source-bank-feed**; use one route per account, not both.

## Matching

- bank_account: Mercury's account id as `external_id`, then name.
- payment: the transaction id as `external_id`. Matching payments to invoices happens afterwards with `match_lines` (the **collections** and **order-to-cash** Skills do this), not at import.
- If the accounting system also holds this bank account's transactions, decide with the person which one Crail treats as the truth, so cash is not counted twice.

## Field authority (coexist)

Mercury owns balances, amounts and dates. Crail owns which invoice a payment settles and the commitments around it.

## Reconcile

- Counts: accounts; completed transactions per account per period.
- Totals: closing balance per account and currency against the `bank_account` balance; payments in and out per currency for the period. Opening balance plus movements should equal the closing balance on Mercury's statement.

## Edge cases

- Direction comes from the sign of the amount (money in is `received`, money out is `paid`); store the absolute amount.
- Amounts are in US dollars unless the account says otherwise.
- Mercury's treasury or savings accounts move money between Mercury accounts; those transfers net to zero across accounts.
- Cheque deposits can be reversed after posting; the next `reconcile_run` catches the reversal.
