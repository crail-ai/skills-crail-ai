---
name: source-bank-feed
description: Bring bank balances and transactions into Crail from the accounting bank feed or an aggregator export, to match payments and forecast cash. Use when the user asks to bring in the bank.
---

# Bank feed → Crail

Bank lines are used to match money in and out against invoices (`match_lines`) and balances feed the cash forecast (`forecast_cash`). Follow **connect-a-system**; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-bank-feed"`). Nothing is ever paid or moved from here.

Crail never connects to a bank and never holds banking credentials. The lines come from somewhere the organisation already receives them:

- the accounting system's bank feed (bank transactions or the bank reconciliation screen), read through your assistant's connector for that system if it has one (see **source-xero**, **source-quickbooks**, **source-netsuite**);
- the organisation's existing open-banking aggregator or treasury tool, through a connector if your assistant has one, or its export;
- a statement export from online banking (CSV, OFX or Excel), which the person downloads and attaches.

Never ask for bank logins, card numbers or one-time codes. If someone offers them, say they are not needed.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. Balances need `bank_account` (pack `cash-forecast`); payments recorded from matches need `payment` (pack `order-to-cash`). If either is missing, preview `pack_install` with `dry_run: true` and install once the person agrees; only owners, admins and schema editors can.
- Bank data is for finance, owners and admins. Check `whoami`; otherwise stop and name who to ask.
- `source_status`: reuse an existing connection for this feed and its cursor.

## 2. Read

Per bank account: name, bank, currency, last four digits only, closing balance and its date. Per line: date, amount (money in positive, money out negative), reference, counterparty name, and the feed's own transaction id. Details and the cursor are in [queries.md](queries.md); mapping in [field-map.json](field-map.json).

## 3. Register

`source_register` with `system`: where the lines come from (for example `"xero-bank-feed"` or the aggregator's name), `instance`: the account's name and last four digits, `object_types: ["bank_account"]`, `sync_expected_hours: 24`, and the `field_map`.

## 4. Balances

`source_ingest` `type: "bank_account"`, `external_id` the feed's account id (or name and last four digits), with `balance` and `balance_as_of` from the feed. When the balance comes from a statement, store the statement with `document_store` (`kind: "statement"`) and cite it in provenance `inputs`.

## 5. Match lines

1. `match_lines` with `mode: "bank"` and the lines since the cursor (without `apply`). It matches lines against unpaid invoices by reference and amount.
2. Show the result: certain matches, possible matches, and lines with no match. Money out is only ever proposed.
3. Ask once before recording. With the person's agreement, run `match_lines` again with `apply: true`: certain matches of money received mark customer invoices paid and record the payment.
4. Possible matches and money out: the person decides each. Apply received money as in **order-to-cash** step 4 and supplier payments as in **payment-run** (crail-finance), with `idempotency_key` `payment:<feed transaction id>`.
5. Unmatched lines stay unmatched: list them; never guess.

## 6. Cash forecast

`forecast_cash` uses the `bank_account` balances by default. If a balance is older than a day or two, say so, or pass `opening_balance` with `opening_source` (for example "Feed balance 16 Dec 09:00").

## 7. Keep it in step

- Next time read only lines after the cursor `source_status` shows (the last transaction date and id), and pass the new `cursor` to `source_ingest` with the balance.
- If your assistant can run scheduled or recurring tasks, offer one that runs steps 4 and 5 (without `apply`) each morning and reports what needs a decision. Otherwise the person re-runs it; Crail flags the feed as stale when a day is missed.

## 8. Check

- Opening balance plus the sum of the lines you read must equal the closing balance. Record that check with `evidence_record` (a `sum` of the opening balance and line totals as external inputs, with the feed or statement as `source`), and show any difference.
- `reconcile_run` for `bank_account` with every account in the feed and `totals: ["balance"]`.
