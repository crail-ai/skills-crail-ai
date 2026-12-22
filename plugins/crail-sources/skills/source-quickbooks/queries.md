# QuickBooks: what to read

Names are QuickBooks Online API names; Desktop and export column headings are similar. Request only these fields.

| Object | Filter | Fields | Incremental field |
|---|---|---|---|
| Customer | `Active = true`, plus inactive ones with open invoices | Id, DisplayName, CompanyName, PrimaryEmailAddr (general address only), WebAddr, BillAddr.Country, SalesTermRef, ResaleNum or tax id where held | MetaData.LastUpdatedTime |
| Vendor | `Active = true` | Id, DisplayName, CompanyName, WebAddr, BillAddr.Country, TaxIdentifier (if shown), TermRef | MetaData.LastUpdatedTime |
| Invoice | first run: open, plus the last 24 months | Id, DocNumber, CustomerRef, TxnDate, DueDate, CurrencyRef, TotalAmt, TxnTaxDetail.TotalTax, Balance | MetaData.LastUpdatedTime |
| Bill | same | Id, DocNumber, VendorRef, TxnDate, DueDate, CurrencyRef, TotalAmt, Balance | MetaData.LastUpdatedTime |
| Payment | same period | Id, PaymentRefNum, TxnDate, TotalAmt, CurrencyRef, Line[].LinkedTxn (invoice ids) | MetaData.LastUpdatedTime |
| BillPayment | same period | Id, DocNumber, TxnDate, TotalAmt, CurrencyRef, Line[].LinkedTxn (bill ids) | MetaData.LastUpdatedTime |
| Account | `AccountType = 'Bank'` | Id, Name, CurrencyRef, CurrentBalance | none: read in full |

## Invoice status

| QuickBooks | Crail `status` |
|---|---|
| Balance equals TotalAmt | `issued` (invoice) or `approved` (bill) |
| Balance above 0 and below TotalAmt | `part_paid` |
| Balance 0 | `paid` |
| voided (TotalAmt 0 with a void note) | `void` |

Bills without a `DocNumber`: use `bill:<Id>` as the `number` so matching still works, and say so in the report.

## Reconcile

- Counts per object.
- Open receivables (`total_amount` less `amount_paid`): equal to the A/R Aging Summary total on the same date.
- Open payables: equal to the A/P Aging Summary total.
- Each bank account's `balance`: equal to the balance sheet figure on the same date.
