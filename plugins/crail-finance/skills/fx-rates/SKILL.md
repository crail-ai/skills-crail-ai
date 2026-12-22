---
name: fx-rates
description: Record exchange rates with their source, import a rates file and convert at a recorded rate anyone can trace. Use when the user gives a rate, pastes an ECB file or asks "what is that in pounds".
---

# Exchange rates

Every conversion in Crail uses a rate someone recorded, with its source and date, and names the rate it used. Crail fetches no rates itself and nor should you without being asked. Follow **crail-foundation** (`skill: "crail-finance/fx-rates"`, `skill_version: "0.2.0"`).

## 1. See what is recorded

`fx_rate_list` (optionally one `currency`, and a `limit`) gives recorded rates, newest first. Before converting, check there is a rate recent enough for the purpose and say which one will be used.

## 2. Record one rate

Ask the person for the rate, the date it applies to and where it comes from ("ECB reference rate", "Barclays statement 16 Dec"). Then `fx_rate_set` with `base`, `quote`, `rate`, `as_of` and `source`.

Direction matters: one `base` equals `rate` of the `quote`. EUR/GBP 0.85 is `base: "EUR"`, `quote: "GBP"`, `rate: 0.85`. Read the rate back to the person in words ("1 EUR = 0.85 GBP on 16 December") before recording it.

Each rate is kept as evidence. A wrong rate is corrected by recording the right one for the same date with its source; tell the person that figures already worked out with the old rate will show as changed when replayed.

## 3. Import a file

`fx_rate_import` takes rates as text you pass in:

- a CSV with columns base, quote, rate and as_of;
- an ECB-style daily XML file, or the ECB wide CSV ("Date, USD, JPY, ..." then a row per day), where every rate is against `base` (default EUR).

Pass the text, the `source` (for example "ECB euro reference rates, downloaded 16 Dec 2026"), and `format` (`csv`, `ecb_csv` or `ecb_xml`) if it is ambiguous. At most 5,000 rates at a time. Get the file from the person, or, with their agreement, read a published file through your own tools and pass its text; never invent or round rates. Report how many rates were imported and the dates covered.

## 4. Convert

`fx_convert` with `amount`, `from`, `to`, an optional `as_of` (the latest rate on or before that date is used) and a `label` saying what the amount is ("Acme GmbH December payroll"). The conversion is recorded as evidence that names the rate used, so you do not record it again. Give the person the converted amount, the rate and its date and source, and the evidence id; `evidence_explain` traces it.

If no rate is recorded on or before the date, say so and ask for one. Never convert with a rate from memory.
