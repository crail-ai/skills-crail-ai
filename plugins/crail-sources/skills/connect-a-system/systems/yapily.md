# Yapily

Category: Banking · Comes in as: bank_account, payment · Field map: [yapily.json](yapily.json) · [All systems](INDEX.md)

## What matters here

Yapily is open-banking infrastructure: it gives an app access to bank accounts with the account holder's consent. People do not sign in to Yapily itself; the organisation reaches its bank data through an app that uses it (an accounting, treasury or spend tool, or an internal app its developers built). What Crail needs from that data: each bank account with its balance, and each booked transaction as a payment, so cash can be matched to invoices and forecast.

## Read

If your assistant has a connector for the app that uses Yapily, or a Yapily connector set up by the organisation, read with the person's own access. Crail never holds Yapily access tokens or bank consents; whoever owns the app keeps them. Otherwise use an export (below).

| Yapily data | Crail type | Key fields (typical) |
|---|---|---|
| Accounts | bank_account | id, nickname, accountNames, accountIdentifications (keep last four), currency, balance, accountBalances (type, balanceAmount, dateTime) |
| Transactions | payment | id, bookingDateTime, valueDateTime, status, transactionAmount (amount, currency), reference, description, isoBankTransactionCode, proprietaryBankTransactionCode |

Keep only the last four digits of any account number or IBAN, in the account name. Never bring in card numbers.

## Changes since last time

Cursor: bookingDateTime. Transaction reads take from and before dates; read from the cursor `source_status` shows. Use status BOOKED only. Booked transactions can still be corrected by the bank for a few days, so overlap each read by a few days; ids make re-sending harmless. Leave pending transactions out.

Bank consents expire (often after 90 or 180 days, depending on the region, regulation and bank). When a consent lapses no new data arrives, Crail flags the source as stale (set `sync_expected_hours` when registering), and the account holder must renew consent in the app that uses Yapily.

## Without a connector

The app that uses Yapily may export transactions to CSV; a developer can save the accounts and transactions responses as JSON (names and options vary by app and version). Run `import_analyse` on the file. For statement files downloaded straight from the bank (OFX, CSV, CAMT.053, MT940), follow **source-bank-feed** instead.

## Matching

- bank_account: the provider's account id as `external_id`, then name (with the last four digits).
- payment: the transaction id as `external_id`. Matching payments to invoices happens afterwards with `match_lines` (the **collections** and **order-to-cash** Skills do this), not at import.
- If the same account also comes in from **source-bank-feed** or an accounting system, register only one of them as the truth for its transactions to avoid counting twice.

## Field authority (coexist)

The bank, through Yapily, owns balances, amounts and booking dates. Crail owns which invoice a payment settles and the commitments around it.

## Reconcile

- Counts: accounts; booked transactions per account per period.
- Totals: closing balance per account and currency against the `bank_account` balance; payments in and out per currency for the period. Opening balance plus the period's movements should equal the closing balance.

## Edge cases

- Direction comes from the sign of the amount (money in is `received`, money out is `paid`); store the absolute amount.
- Fields vary by bank because Yapily passes through what each bank provides; check the real data per institution.
- Card accounts and savings accounts may be included in the consent; bring in only those the person names.
- Some banks return only 90 days or so of history on first connection; older history needs a statement export.
