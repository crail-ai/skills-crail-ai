# Xero: what to read

Read through your own Xero connector or from the person's exports. Names below are Xero's accounting API names; exports use similar column headings. Ask for only the fields listed.

| Object | Filter | Fields | Incremental field |
|---|---|---|---|
| Contacts | `ContactStatus == "ACTIVE"` (archived contacts only if they have open invoices) | ContactID, Name, EmailAddress (organisation's general address only), TaxNumber, CompanyNumber, Website, Addresses (country), IsCustomer, IsSupplier, PaymentTerms | UpdatedDateUTC |
| Invoices | Type ACCREC and ACCPAY; status not DELETED; first run: open items plus the last 24 months | InvoiceID, InvoiceNumber, Type, Status, Contact.ContactID, Date, DueDate, CurrencyCode, SubTotal, TotalTax, Total, AmountPaid, AmountDue | UpdatedDateUTC |
| Payments | status AUTHORISED; same period | PaymentID, Date, Amount, Reference, PaymentType, Invoice.InvoiceID, CurrencyRate | UpdatedDateUTC |
| Bank accounts | Accounts with Type BANK | AccountID, Name, BankAccountNumber (last 4 digits only), CurrencyCode | none: read in full |
| Bank summary report | as at today | closing balance per bank account | none: read in full |

Use the modified-since filter (or `If-Modified-Since`) with the cursor on re-runs.

## Invoice status

| Xero | Crail `status` |
|---|---|
| DRAFT | `draft` |
| SUBMITTED | `awaiting_approval` |
| AUTHORISED, nothing paid | `issued` (receivable) or `approved` (payable) |
| AUTHORISED, AmountPaid above 0 | `part_paid` |
| PAID | `paid` |
| VOIDED | `void` |

Leave contact persons out unless the task needs them; if it does, they are `person` records (`relationship` `customer_contact` or `supplier_contact`) linked `works_at` the company.

## Reconcile

- Count of contacts, invoices, payments, bank accounts.
- Sum of `total_amount` less `amount_paid` for open receivables: must equal Aged Receivables total.
- The same for payables: must equal Aged Payables total.
- Each bank account's `balance`: must equal the bank summary closing balance on the same date.

Compare like with like: the same date and the same currency. Never add amounts in different currencies.
