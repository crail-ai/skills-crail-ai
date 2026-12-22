# Amazon Seller Central

Category: Commerce and operations · Comes in as: product, payment · Field map: [amazon-seller-central.json](amazon-seller-central.json) · [All systems](INDEX.md)

## What matters here

For a business selling on Amazon, what finance needs is the listings (SKUs and prices) and the settlements: Amazon pays out periodically, net of its fees, refunds and reserves, and each settlement report explains the payout. Individual Amazon orders rarely belong in Crail: the buyers are Amazon's customers, and their details are personal and restricted by Amazon's own data rules. Bring in products and settlements; summarise sales from the settlement lines if the person needs them.

## Read

Seller Central is mostly read through reports. If your assistant has an Amazon Seller connector, it may be able to request reports with the person's own seller permissions (Amazon's Selling Partner API offers reports, but which ones a connector exposes varies; check). Otherwise use downloaded reports.

| Amazon report (typical) | Crail type | Key columns |
|---|---|---|
| Active listings or All listings report | product (`good`) | seller-sku, asin1, item-name, price, quantity, status |
| Settlement report (flat file, per settlement period) | payment (`received`) | settlement-id, settlement-start-date, settlement-end-date, deposit-date, total-amount, currency |

The settlement lines (order, refund, fee and other amounts) explain how the total was reached; keep them as the import's evidence and use them to summarise sales and fees for the period if asked.

## Changes since last time

Cursor: settlement end date (or deposit date) of the newest settlement read. Settlements are closed periods, so each new one comes in once. Listings: re-read the full listings report and let unchanged products be skipped.

## Without a connector

Download from Seller Central: listings from Inventory → Inventory Reports, settlements from Reports → Payments (Date Range or All Statements, with a flat-file download); names vary by marketplace and over time. Run `import_analyse` on each file.

## Matching

- product: seller SKU, then ASIN, then name. The same SKU sold through another channel (Shopify, an inventory tool) should match to one product.
- payment: settlement id as `external_id`; matched to the bank deposit of the same amount and date.

## Field authority (coexist)

Amazon owns listings, prices on Amazon and settlements. Crail owns notes and any commitments (for example to fix a listing or resolve a reimbursement claim).

## Reconcile

- Counts: active listings; settlements in the period.
- Totals: settlement totals per currency against bank deposits. Sales in the settlement will exceed the deposit by fees, refunds and any reserve; explain the difference rather than forcing it.

## Edge cases

- Each marketplace (UK, DE, US and so on) settles separately and in its own currency; register one instance per seller account and region, and reconcile per currency.
- A settlement can be negative (fees exceed sales); record it as a payment with direction `paid`.
- Fulfilled-by-Amazon stock levels change constantly; Crail is not the place for live stock counts.
- Buyer names and addresses stay out.
