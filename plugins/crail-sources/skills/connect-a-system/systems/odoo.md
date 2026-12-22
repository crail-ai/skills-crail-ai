# Odoo

Category: Accounting and ERP · Comes in as: company, invoice, payment, product, sales_order, purchase_order, deal · Field map: [odoo.json](odoo.json) · [All systems](INDEX.md)

## What matters here

Odoo is a modular suite; organisations switch on the apps they need. For Crail what matters is contacts (companies that are customers or vendors), customer invoices and vendor bills, payments, products, sales orders (Sales app), purchase orders and, if the CRM app is used, opportunities. These become companies with roles, invoices both ways, payments, products, sales orders, purchase orders and deals.

## Read

If your assistant has an Odoo connector, read with the person's own Odoo user; access rights and multi-company rules decide what is visible. Odoo can be Odoo Online, Odoo.sh or self-hosted; the instance is the database's address and name.

| Odoo model | Crail type | Key fields |
|---|---|---|
| res.partner (is_company true) | company | id, name, email (domain), website, vat, company_registry, country_id, customer_rank, supplier_rank, property_payment_term_id |
| account.move (move_type out_invoice, out_refund) | invoice (`receivable`) | id, name (number), partner_id, invoice_date, invoice_date_due, currency_id, amount_untaxed, amount_tax, amount_total, amount_residual, state, payment_state |
| account.move (in_invoice, in_refund) | invoice (`payable`) | id, ref (supplier's number), partner_id, invoice_date, invoice_date_due, amount_total, amount_residual, invoice_origin |
| account.payment | payment | id, name, payment_type (inbound, outbound), date, amount, currency_id, journal_id, reconciled_invoice_ids |
| product.template or product.product | product | id, name, default_code, type, list_price, active |
| sale.order (state sale or done) | sales_order | id, name, partner_id, date_order, commitment_date, client_order_ref (customer PO), currency_id, amount_untaxed, state, invoice_status, delivery_status where installed |
| purchase.order | purchase_order | id, name, partner_id, state, amount_total, currency_id, date_planned |
| crm.lead (type opportunity) | deal | id, name, partner_id, stage_id, expected_revenue, probability, date_deadline, active, lost_reason_id |

## Changes since last time

Cursor: write_date (every Odoo record has one). Ask for records with write_date after the cursor `source_status` shows. Archived records (active false) are hidden by default; include them when reconciling.

## Without a connector

Any list view can be exported: select the records, then Action → Export, choose fields, and download as XLSX or CSV (names vary by version). Include the External ID or ID column so re-imports update instead of duplicating. Reports such as Aged Receivable and Aged Payable export to Excel. Run `import_analyse` on each file.

## Matching

- company: vat, then company_registry, then email or website domain, then name to review. Individual contacts (is_company false) are people; bring them in only if needed, as person with relationship customer_contact, and keep their names, emails and phones personal.
- invoice: name for customer invoices; ref with partner for vendor bills.
- payment: Odoo id as `external_id`, linked with `pays` to reconciled invoices.
- sales_order: name. Sales orders need `sales_order` (pack `order-to-cash`); without it, leave them out. Quotations (state draft or sent) are quotes, not orders: leave them out or bring them in as `quote` if the person uses that pack. Status: `sale` to `confirmed` (or `in_fulfilment` once partly delivered), fully delivered to `fulfilled`, `invoice_status` invoiced to `invoiced`, `cancel` to `cancelled`; `done` (locked) by its invoice status. Customer invoices carry the order in `invoice_origin`: link them `bills_order`.
- deal: Odoo id; stages are custom, so map each stage name to lead, qualified, proposal, negotiation, won or lost with the person once.

## Field authority (coexist)

Odoo should own posted invoices, payments, balances, products, and sales and purchase order state; if Odoo CRM is used, also opportunity stage and value. Crail can own approvals, commitments, decisions and notes.

## Reconcile

- Counts: customer and vendor companies, open invoices and bills, open sales orders, open purchase orders, open opportunities.
- Totals per currency: receivables (amount_residual of posted customer invoices) against Aged Receivable, payables against Aged Payable, open pipeline (expected_revenue of open opportunities), open sales orders (amount_untaxed of orders not fully invoiced) against the Sales app's orders to invoice.

## Edge cases

- Many2one fields come back as [id, display name]; link by the id.
- Refunds (out_refund, in_refund) are credit notes; bring them as negative invoices or as `import_analyse` proposes.
- Multi-company databases: keep company_id and register each company as its own instance if they are run separately.
- Field names change between major versions (for example account.invoice before version 13); check what is returned.
