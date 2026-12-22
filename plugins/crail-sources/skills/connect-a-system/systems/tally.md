# TallyPrime

Category: Legacy systems worked on screen · Comes in as: company, invoice, payment, product · Field map: [tally.json](tally.json) · [All systems](INDEX.md)

## What matters here

TallyPrime (and its predecessor Tally.ERP 9) is desktop accounting software very widely used in India, the Middle East and parts of Africa and South-East Asia. Everything is a ledger: customers sit under Sundry Debtors and suppliers under Sundry Creditors, and transactions are vouchers (Sales, Purchase, Receipt, Payment, Journal). Stock items hold products. In Crail these become companies with roles, invoices both ways, payments and products.

## Read

There is rarely a connector, though Tally can serve data to integrations an IT team has set up; use one if your assistant has it. Otherwise read through the person's own Tally session with the company they normally load.

| Tally report (typical) | Crail type | Key fields |
|---|---|---|
| List of Accounts, or ledgers under Sundry Debtors | company (`customer`) | ledger name, GSTIN or VAT number, state, country, credit period |
| Ledgers under Sundry Creditors | company (`supplier`) | ledger name, GSTIN or VAT number, state, country, credit period |
| Outstandings, Receivables (bill-wise) | invoice (`receivable`) | bill reference, party, date, due date, pending amount |
| Outstandings, Payables (bill-wise) | invoice (`payable`) | bill reference, party, date, due date, pending amount |
| Day Book, or a ledger's vouchers (Receipt and Payment) | payment | voucher number, date, party, amount, bills adjusted |
| Stock Summary, or List of Stock Items | product | stock item name, part number, rate |

Report names differ slightly between Tally.ERP 9 and TallyPrime, and by release; confirm with the person.

## Changes since last time

Cursor: voucher date. Set the report period (Alt+F2 or the Period button) from the cursor `source_status` shows; ledgers have no modified date, so re-read the debtor and creditor lists weekly.

## Without a connector

Every Tally report can be exported (Export, often Alt+E in TallyPrime) to Excel, PDF, XML or other formats, and printed (Alt+P) to PDF. That is an export: store the file and run `import_analyse`. Use computer use only when exporting is restricted for the person's user.

## Working it by computer use

Follow **work-a-legacy-system**. Names vary by version and configuration.

- **Gateway of Tally** is the main menu; reports sit under Display More Reports (or Display in older versions). Navigate with the keyboard: the highlighted letter or the Go To command (Alt+G in TallyPrime).
- **Reports** list lines with Dr and Cr columns or suffixes; drill down with Enter, back with Escape. Escape at the top level asks whether to quit: answer No.
- **Totals to reconcile against**: Grand Total of Bills Receivable and Bills Payable, and the closing balances of the Sundry Debtors and Sundry Creditors groups in the Trial Balance.
- **Write-back**: ledger alterations only as approved external actions. Bank details on ledgers, Payment and Purchase vouchers, and Journal vouchers need an approved decision first. Accept the voucher once (Ctrl+A or the accept prompt), then display it again to read back.
- **Quirks**: dates like 1-Apr-26; amounts in Indian digit grouping (1,23,456.00) in Indian companies; Dr and Cr instead of signs; the financial year usually starts on 1 April.

## Matching

- company: GSTIN (in India) or VAT number, then name to review. Ledger names are the only id; keep the company name in `external_id` too.
- invoice: bill reference with party.
- payment: voucher type and number with date; link with `pays` to bills adjusted.
- product: stock item name or part number.

## Field authority (coexist)

Tally should own vouchers, balances, ledgers and stock items. Crail can own approvals before entry, commitments and notes.

## Reconcile

- Counts: debtor and creditor ledgers, pending bills each way.
- Totals, weekly: Bills Receivable and Bills Payable totals against Crail. Capture as evidence.

## Edge cases

- Bill-wise details may be off for some ledgers; then only the ledger balance is known, not individual bills. Compare that balance in the reconciliation rather than inventing invoices.
- Several companies loaded at once: check which one each report is for.
- Ledger names can be renamed; renaming changes the only id, so re-match by GSTIN.
