---
name: source-google-sheets
description: Bring rows from a Google Sheet, Excel or CSV file into Crail as shared records. Use when the user points at a spreadsheet where records live, or asks to import a sheet.
---

# Spreadsheet → Crail

Follow **connect-a-system** with these specifics. The sheet stays as it is; never edit it here.

## Read

Read the sheet through the connector available to you, or ask for the file. Find the header row (it may not be row 1) and ignore totals, blank and note rows.

## Work out what the rows are

Use the headers and a sample of rows to decide the Crail type, guided by [field-map.json](field-map.json):

| Headers like | Type |
|---|---|
| company, account, customer, supplier, domain, website | `company` |
| name + email, contact, employee | `person` |
| contract, agreement, renewal, notice, start/end date | `agreement` |
| invoice number, due date, amount, paid | `invoice` |
| project, status, start/end, budget | `project` |

Mixed rows (for example a contract tracker with the customer's name in a column) become two types linked together: create or match the `company`, then link it `party_to` the `agreement`.

## Clean as you go

- Dates to `YYYY-MM-DD`; amounts to numbers; currencies to 3-letter codes (ask if a column has none).
- Map free-text statuses to the type's allowed values and show the mapping in the confirmation step.

## Keys

The sheet's own ID column if it has one, otherwise the row's key column (for example company name or invoice number), never the row number:

- idempotency_key: `import:sheet:<sheet id>:<tab>:<key>:<content fingerprint>`
- provenance inputs: `sheet:<sheet id>:<tab>:<key>`
