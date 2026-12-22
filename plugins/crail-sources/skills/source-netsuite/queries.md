# NetSuite: what to read

Field ids below are standard NetSuite ids. Your account may use different or custom fields: confirm with a sample.

| Record | Filter | Fields | Incremental field |
|---|---|---|---|
| customer | `isinactive = F`, `isperson = F` | id, entityid, companyname, url, email (general address only), defaultbillingaddress country, vatregnumber or taxidnum, terms, subsidiary | lastmodifieddate |
| vendor | `isinactive = F` | id, entityid, companyname, url, vatregnumber or taxidnum, terms, subsidiary | lastmodifieddate |
| transaction, type SalesOrd | first run: open plus closed or billed in the last 12 months; mainline only | id, tranid, entity, trandate, shipdate, otherrefnum (customer PO), currency, foreigntotal, taxtotal where returned, status, createdfrom (estimate), subsidiary | lastmodifieddate |
| transaction, type CustInvc | first run: open plus the last 24 months; mainline only | id, tranid, entity, trandate, duedate, currency, foreigntotal, foreignamountremaining, status, createdfrom (sales order), subsidiary | lastmodifieddate |
| transaction, type VendBill | same | id, tranid (vendor's invoice number), entity, trandate, duedate, currency, foreigntotal, foreignamountremaining, status, approvalstatus | lastmodifieddate |
| transaction, type CustPymt and VendPymt | same period | id, tranid, entity, trandate, currency, foreigntotal, applied transactions | lastmodifieddate |
| account, type Bank | `isinactive = F` | id, acctname, currency, balance | none: read in full |

## Sales order status

| NetSuite (status) | Crail `sales_order` `status` |
|---|---|
| Pending Approval | `draft` |
| Pending Fulfillment | `confirmed` |
| Partially Fulfilled, Pending Billing/Partially Fulfilled | `in_fulfilment` |
| Pending Billing | `fulfilled` |
| Billed | `invoiced` |
| Cancelled | `cancelled` |
| Closed | ask: `invoiced` if it was billed in full, otherwise `cancelled` |

`amount` is the order total before tax: `foreigntotal` less the tax total where the connector returns it; otherwise sum the item lines (`foreignamount`), and say which. Confirm custom statuses and approval routing with the person. Estimates (`createdfrom` on the order) are not brought in by this Skill; leave `from_quote` empty unless the quote is already in Crail from the CRM.

## Invoice status

| NetSuite | Crail `status` |
|---|---|
| Open, nothing paid (invoice) | `issued` |
| Pending Approval (bill) | `awaiting_approval` |
| Open, approved (bill) | `approved` |
| amount remaining below total | `part_paid` |
| Paid In Full | `paid` |
| Voided, Rejected | `void` |

`amount_paid` = `foreigntotal` less `foreignamountremaining`.

## Reconcile

- Counts per record type and subsidiary.
- Open sales orders: sum of `amount` for orders not `invoiced` or `cancelled`, per currency, equal to NetSuite's open sales orders (a saved search of sales orders not billed or closed) on the same date.
- Open receivables total: equal to the A/R Aging report on the same date, same subsidiary and currency.
- Open payables total: equal to the A/P Aging report.
- Bank balances: equal to the balance sheet.
