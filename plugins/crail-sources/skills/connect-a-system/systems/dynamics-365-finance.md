# Microsoft Dynamics 365 Finance

Category: Accounting and ERP · Comes in as: company, invoice, purchase_order, cost_centre · Field map: [dynamics-365-finance.json](dynamics-365-finance.json) · [All systems](INDEX.md)

## What matters here

Dynamics 365 Finance (with Supply Chain Management, often called Finance and Operations; the successor to Dynamics AX) is enterprise ERP. For Crail what matters is the customer and vendor masters, open customer invoices and vendor invoices, purchase orders and the cost centre dimension. These become companies with roles, receivable and payable invoices, purchase orders and cost centres. Payments are left to the bank feed and the ledger here because settlement data is spread across many tables; add them later if the person needs them.

## Read

If your assistant has a Dynamics 365 Finance connector, read with the person's own Entra sign-in; security roles and legal entities (dataAreaId) decide what is visible. Say which legal entities were read.

| Data entity (typical) | Crail type | Key fields |
|---|---|---|
| CustomersV3 | company (`customer`) | CustomerAccount, OrganizationName, PrimaryContactEmail (domain), SalesTaxGroup or tax exempt number, AddressCountryRegionId, PaymentTerms, dataAreaId |
| VendorsV2 | company (`supplier`) | VendorAccountNumber, VendorOrganizationName, PrimaryEmailAddress, TaxExemptNumber, AddressCountryRegionId, PaymentTermsName |
| Customer invoice journal or open customer transactions | invoice (`receivable`) | InvoiceNumber, InvoiceAccount, InvoiceDate, DueDate, CurrencyCode, InvoiceAmount, open amount |
| Vendor invoice header or open vendor transactions | invoice (`payable`) | InvoiceNumber, InvoiceAccount, InvoiceDate, DueDate, CurrencyCode, InvoiceAmount, PurchaseOrderNumber, approval status |
| PurchaseOrderHeadersV2 | purchase_order | PurchaseOrderNumber, OrderVendorAccountNumber, PurchaseOrderStatus, CurrencyCode, RequestedDeliveryDate, DefaultLedgerDimensionDisplayValue |
| Financial dimension values (CostCenter) | cost_centre | DimensionValue, Description, IsSuspended |

Entity names differ between versions and customisations; check what your connector lists.

## Changes since last time

Cursor: ModifiedDateTime where the entity exposes it; otherwise use change tracking if the administrator has enabled it, or re-read open documents each run. Ask for records changed after the cursor `source_status` shows.

## Without a connector

Use the Data management workspace to export the entities above to CSV or Excel (an export project per entity), or open list pages in Excel (names vary by version and security role). Upload large files with `source_upload_url` and run `import_analyse` on each.

## Matching

- company: tax registration or VAT number, then email domain, then name to review. Each legal entity has its own customer and vendor accounts; all link to one Crail company.
- invoice: InvoiceNumber with direction, counterparty and legal entity.
- purchase_order: PurchaseOrderNumber with legal entity; vendor invoices link with `invoiced_against`.
- cost_centre: dimension value code.

## Field authority (coexist)

Dynamics 365 Finance should own invoices, balances, purchase order status and financial dimensions. Crail can own approvals and decisions before documents are raised, commitments and notes.

## Reconcile

- Counts per legal entity: customers, vendors, open invoices each way, open purchase orders, cost centres.
- Totals per currency: receivables against the customer aging report, payables against vendor aging; at period end these should agree to the trial balance control accounts.

## Edge cases

- Global address book parties are shared across legal entities; prefer the party to avoid duplicates.
- Financial dimensions are configurable; confirm which dimension is the cost centre before importing.
- Intercompany customers and vendors are other legal entities of the same group; mark them partners, not customers.
