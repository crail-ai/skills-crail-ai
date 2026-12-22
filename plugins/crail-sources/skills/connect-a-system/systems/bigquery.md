# Google BigQuery

Category: Files, documents and data · Comes in as: company, person, invoice, product · Field map: [bigquery.json](bigquery.json) · [All systems](INDEX.md)

## What matters here

A data warehouse holds copies of many systems plus the tables a data team has cleaned up: one customer table, one invoice table, one product table. Those curated tables (often named like dim_customer, dim_product, fct_invoice, or in a "marts" or "analytics" schema) are a good source when the original systems are many or hard to reach. Raw replicated copies of another system (a Salesforce or Stripe schema loaded by a pipeline tool) are second-hand: connect the original system where possible, and if the warehouse copy is used, say that it is a secondary source and register it as such.

## Read

If your assistant has a BigQuery connector, it runs read-only SQL with the person's own Google Cloud permissions (IAM roles on the dataset), so it sees only what they can see. Never ask for a service account key. Ask the data team (or the person) which tables are the agreed ones before querying.

| Warehouse table (typical) | Crail type | Key columns |
|---|---|---|
| Customer or account dimension | company | customer id, name, domain or website, country, VAT or company number, customer flag |
| Contact or user table (B2B contacts only) | person | id, name, email, job title, customer id |
| Invoice or billing fact table | invoice | invoice number, customer id, issue and due dates, currency, net, tax, total, amount paid, status |
| Product dimension | product | product id, name, SKU, price, currency, active |

Select only the columns the mapping needs; `import_analyse` on a sample of rows proposes the mapping. Keep queries to SELECT; never run anything that changes data.

## Changes since last time

Cursor: an updated_at column on the table, or the pipeline's load column (for example _loaded_at or a similar audit column). Query rows where that column is after the cursor `source_status` shows. Without one, re-read the full table; unchanged rows are skipped.

## Without a connector

The person (or the data team) runs the agreed query in the BigQuery console and saves the results as CSV (the "Save results" option; names vary by version), or exports the table to a file in Cloud Storage. Then follow the [csv](csv.md) profile. Large results go through `source_upload_url` (purpose `records`).

## Matching

- company: domain, then registration number or VAT number, then name to review.
- person: email. invoice: invoice number. product: SKU, then name.
- Keep the warehouse's id as `external_id`, and if the table carries the original system's id (for example a CRM account id) say so: it lets Crail link to the same record brought in from that system.

## Field authority (coexist)

The warehouse is derived, so it should not own fields over the systems it copies. Use `mirror` mode; if the original system is also connected, let the original own its fields.

## Reconcile

- Counts: rows per table versus records sent.
- Totals: invoice `total_amount` and `amount_paid`, per currency, compared with the same totals from the accounting system if that is connected.

## Edge cases

- Date-sharded or partitioned tables (events_20261201 style) and snapshot tables (one row per customer per day) duplicate records; use the current-state table or filter to the latest row per id.
- Soft-deleted rows often carry a deleted flag; leave them out and let `reconcile_run` show what disappeared.
- Personal data in warehouses is frequently broader than needed (consumer users, events); bring in B2B contacts only, and only the columns the task needs.
- Query cost: BigQuery charges by data scanned on many plans; select only needed columns, filter on the partition column, and avoid large event tables.
