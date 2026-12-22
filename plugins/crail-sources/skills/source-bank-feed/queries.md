# Bank feed: what to read

Feeds and exports name these differently. Map them once with the person, then keep the mapping in the `field_map`.

## Accounts

| Needed | Typical names |
|---|---|
| account id in the feed | AccountID, account_id, id |
| name | Name, account name, nickname |
| currency | CurrencyCode, currency |
| last four digits | from the account number or IBAN; never store the full number |
| closing balance | ClosingBalance, balance.current, ledger balance (not "available", which includes overdraft) |
| balance date | the statement or report date, or the time read |

## Lines

| Needed | Typical names | Notes |
|---|---|---|
| line id | BankTransactionID, transaction_id, FITID (OFX) | stable across reads; used in idempotency keys |
| date | Date, booking date, posted date | use the booking date, not the value date |
| amount | Amount, Total | money in positive, money out negative; some exports split into Paid in and Paid out columns |
| reference | Reference, description, memo, payment reference | the invoice number is often inside it |
| counterparty | Contact, payee, merchant name, counterparty name | a business name; for individuals keep only what matching needs |

Leave out: card numbers, full account numbers of counterparties, running balances per line (they are recalculated), categories set by the bank.

Exclude pending (not yet booked) lines; they can change or disappear.

## Incremental cursor

The latest booking date read plus the last line id on that date. On re-runs read from that date and drop lines already seen by id.

## Reconcile

- Per account: opening balance + sum of lines = closing balance, for the same period.
- Per account: Crail `balance` = the feed's closing balance on the same date.
- Lines matched: money in applied to invoices equals the sum of matched receipts.
