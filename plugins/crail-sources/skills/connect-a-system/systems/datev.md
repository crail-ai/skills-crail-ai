# DATEV

Category: Accounting and ERP · Comes in as: company, invoice · Field map: [datev.json](datev.json) · [All systems](INDEX.md)

## What matters here

DATEV is the accounting system most German tax advisers (Steuerberater) use for their clients. The books are usually kept by the adviser, not inside the organisation, so DATEV is a source of debtor and creditor master data (Debitoren, Kreditoren) and of open items (Offene Posten) for receivables and payables. In Crail these become companies with roles and receivable and payable invoices. Payments and bank balances are better taken from the bank feed.

## Read

Direct access is uncommon. If your assistant has a DATEV connector (for example through DATEV Unternehmen online), read with the person's own DATEV access; what is visible depends on what the tax adviser has shared. In most cases the route is an export provided by the adviser or downloaded from DATEV Unternehmen online.

| DATEV data | Crail type | Key fields (German headings, typical) |
|---|---|---|
| Debitoren master data (Stammdaten) | company (`customer`) | Konto (account number), Name (Adressatentyp Unternehmen), EU-USt-IdNr., Land, E-Mail, Zahlungsbedingung |
| Kreditoren master data | company (`supplier`) | Konto, Name, EU-USt-IdNr., Land, E-Mail, IBAN (keep the last 4 digits only, if at all) |
| Offene Posten Debitoren | invoice (`receivable`) | Rechnungsnummer (Belegfeld 1), Konto, Belegdatum, Fälligkeit, Währung, Betrag, offener Betrag |
| Offene Posten Kreditoren | invoice (`payable`) | Belegfeld 1, Konto, Belegdatum, Fälligkeit, Währung, Betrag, offener Betrag |

## Changes since last time

There is no change feed in exports. Each export covers a period or a point in time (Stichtag): ask for a fresh open items list each month, and re-send it; unchanged invoices are skipped and invoices no longer listed have been settled (confirm with `reconcile_run`). Set `sync_expected_hours` to match the agreed rhythm (for example 744 for monthly) so Crail flags a late export.

## Without a connector

Ask the tax adviser (or the person with DATEV Unternehmen online access) for: debtor and creditor master data, and open items lists for debtors and creditors, as CSV or Excel (DATEV-Format exports or an Offene-Posten-Liste; names vary by product and version). A posting batch (Buchungsstapel) in DATEV-Format CSV contains journal lines, not invoices; use it only if no open items list is available, and let `import_analyse` propose how to group lines by Belegfeld 1. DATEV-Format files start with a header line describing the format before the column headings; skip it. Files are often Windows-1252 encoded with semicolons and decimal commas.

## Matching

- company: EU-USt-IdNr. (VAT id), then email domain, then name to review. The DATEV account number (Konto) is the `external_id`, together with the client number (Mandantennummer).
- invoice: Belegfeld 1 (document number) with direction and account.

## Field authority (coexist)

DATEV, and the adviser who keeps it, should own every booked figure: balances, open items and tax. Crail owns nothing here that DATEV holds; use Crail for commitments, approvals and notes around them. There are no write-backs: changes go to the adviser as a request.

## Reconcile

- Counts: debtors, creditors, open items each way.
- Totals per currency: open receivables and open payables against the totals at the foot of the open items lists, as at the export date (Stichtag).

## Edge cases

- Account number ranges distinguish debtors (often 10000-69999) from creditors (often 70000-99999), depending on the chart (SKR03, SKR04); confirm with the adviser.
- Personal accounts for individuals (sole traders, private customers) carry names that are personal data; bring them in only if needed.
- Several clients (Mandanten) per adviser: register each as its own instance.
