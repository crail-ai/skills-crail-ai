# Tink

Category: Banking · Comes in as: bank_account, payment · Field map: [tink.json](tink.json) · [All systems](INDEX.md)

## What matters here

Tink is open-banking infrastructure: it gives an app access to bank accounts with the account holder's consent. People do not sign in to Tink itself; the organisation reaches its bank data through an app that uses it (an accounting, treasury or spend tool, or an internal app its developers built). What Crail needs from that data: each bank account with its balance, and each booked transaction as a payment, so cash can be matched to invoices and forecast.

## Read

If your assistant has a connector for the app that uses Tink, or a Tink connector set up by the organisation, read with the person's own access. Crail never holds Tink access tokens or bank consents; whoever owns the app keeps them. Otherwise use an export (below).

| Tink data | Crail type | Key fields (typical) |
|---|---|---|
| Accounts | bank_account | id, name, type, identifiers (iban, keep last four), balances (booked, available), dates.lastRefreshed, financialInstitutionId |
| Transactions | payment | id, accountId, amount (value as unscaledValue and scale, currencyCode), dates (booked, value), descriptions (original, display), status, types |

Keep only the last four digits of any account number or IBAN, in the account name. Never bring in card numbers.

## Changes since last time

Cursor: the booked date, or the page token Tink returns. Transaction lists can be filtered by booked date; read from the cursor `source_status` shows. Use status BOOKED only. Booked transactions can still be corrected by the bank for a few days, so overlap each read by a few days; ids make re-sending harmless. Leave pending transactions out.

Bank consents expire (often after 90 or 180 days, depending on the region, regulation and bank). When a consent lapses no new data arrives, Crail flags the source as stale (set `sync_expected_hours` when registering), and the account holder must renew consent in the app that uses Tink.

## Without a connector

The app that uses Tink may export transactions to CSV; a developer can save the accounts and transactions responses as JSON (names and options vary by app and version). Run `import_analyse` on the file. For statement files downloaded straight from the bank (OFX, CSV, CAMT.053, MT940), follow **source-bank-feed** instead.

## Matching

- bank_account: the provider's account id as `external_id`, then name (with the last four digits).
- payment: the transaction id as `external_id`. Matching payments to invoices happens afterwards with `match_lines` (the **collections** and **order-to-cash** Skills do this), not at import.
- If the same account also comes in from **source-bank-feed** or an accounting system, register only one of them as the truth for its transactions to avoid counting twice.

## Field authority (coexist)

The bank, through Tink, owns balances, amounts and booking dates. Crail owns which invoice a payment settles and the commitments around it.

## Reconcile

- Counts: accounts; booked transactions per account per period.
- Totals: closing balance per account and currency against the `bank_account` balance; payments in and out per currency for the period. Opening balance plus the period's movements should equal the closing balance.

## Edge cases

- Direction comes from the sign of the amount (money in is `received`, money out is `paid`); store the absolute amount.
- Tink amounts come as an unscaled integer and a scale (for example 12345 and 2 mean 123.45); convert before sending.
- Card accounts and savings accounts may be included in the consent; bring in only those the person names.
- Some banks return only 90 days or so of history on first connection; older history needs a statement export.
