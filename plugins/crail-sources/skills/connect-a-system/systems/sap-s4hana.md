# SAP S/4HANA

Category: Accounting and ERP · Comes in as: company, invoice, purchase_order, goods_receipt, cost_centre, product · Field map: [sap-s4hana.json](sap-s4hana.json) · [All systems](INDEX.md)

## What matters here

SAP S/4HANA (and the older SAP ERP, or ECC) runs finance and supply chain for large organisations. For Crail what matters is business partners (customers and suppliers), open receivable and payable items, purchase orders, goods receipts against them, cost centres and the material master. These become companies with roles, invoices both ways, purchase orders with goods receipts (so three-way matching is visible to everyone), cost centres and products. Payments are left to the bank feed here; settlement data in SAP is spread across clearing documents.

## Read

S/4HANA is usually reached by exports or by the organisation's own integration layer. If your assistant has an SAP connector (for example one over the organisation's OData services), read with the person's own SAP user; authorisations and company codes decide what is visible. Say which company codes were read.

| SAP object (typical OData service or table) | Crail type | Key fields |
|---|---|---|
| Business partner, customer (API_BUSINESS_PARTNER; KNA1) | company (`customer`) | BusinessPartner or KUNNR, OrganizationBPName1, TaxNumber or VAT (STCEG), Country, email domain |
| Business partner, supplier (LFA1) | company (`supplier`) | Supplier or LIFNR, name, VAT (STCEG), Country, payment terms |
| Open customer items (BSID or ACDOCA); billing documents (VBRK) | invoice (`receivable`) | billing document or accounting document number, customer, document date, net due date, currency, amount |
| Supplier invoices (API_SUPPLIERINVOICE_PROCESS_SRV; RBKP) | invoice (`payable`) | SupplierInvoice, SupplierInvoiceIDByInvcgParty (supplier's number), InvoicingParty, DocumentDate, DueCalculationBaseDate, DocumentCurrency, InvoiceGrossAmount, PurchaseOrder |
| Purchase orders (API_PURCHASEORDER_PROCESS_SRV; EKKO) | purchase_order | PurchaseOrder, Supplier, PurchasingProcessingStatus, DocumentCurrency, net amount, cost centre on account assignment |
| Goods receipts (API_MATERIAL_DOCUMENT_SRV; MKPF/MSEG, movement type 101) | goods_receipt | MaterialDocument, MaterialDocumentYear, PostingDate, PurchaseOrder, amount |
| Cost centres (API_COSTCENTER_SRV; CSKS) | cost_centre | CostCenter, CostCenterName, ValidityEndDate |
| Material master (API_PRODUCT_SRV; MARA) | product | Product, ProductDescription, ProductType, IsMarkedForDeletion |

Service and field names vary by release and by what the organisation has activated.

## Changes since last time

Cursor: LastChangeDateTime (or the change date fields AEDAT or CreationDate on older objects). Ask for records changed after the cursor `source_status` shows. Goods receipts and invoices are append-only once posted, so read new ones by posting date; reversals arrive as new documents.

## Without a connector

Finance and procurement teams usually export from standard reports to Excel (customer and vendor line item displays such as FBL5N and FBL1N, purchase order lists such as ME2N, cost centre lists, or the Fiori equivalents; names vary by release and role). Upload large files with `source_upload_url` and run `import_analyse` on each.

## Matching

- company: VAT number (STCEG), then tax number, then email domain, then name to review. One business partner can hold both customer and supplier roles; it becomes one Crail company.
- invoice: receivables by billing or accounting document number with company code; payables by the supplier's invoice number with supplier.
- purchase_order: PO number. Goods receipts link with `received_against`, supplier invoices with `invoiced_against`, and POs to cost centres with `charged_to`.

## Field authority (coexist)

SAP should own every posted document, balance, purchase order status, master data and cost centre. Crail can own approvals and decisions before documents are raised, commitments to customers and suppliers, and notes.

## Reconcile

- Counts per company code: customers, suppliers, open items each way, open purchase orders, cost centres.
- Totals per currency: open receivables against the customer open items report, open payables against the vendor open items report; at period end these should agree to the reconciliation accounts in the trial balance.

## Edge cases

- Document numbers repeat across company codes and fiscal years; keep company code and year in `external_id`.
- Reversed documents stay in the system with a reversal document; treat the original as void.
- Goods receipt and invoice quantities can differ (partial deliveries); keep each receipt as its own record.
