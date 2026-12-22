# crail-sources

Install:

```
/plugin install crail-sources --marketplace crail-ai/skills-crail-ai
```

Connector: these Skills use the `crail` plugin's connector. For a shorter tool list, a team can set `CRAIL_MCP_URL` to `https://mcp.crail.ai/mcp/systems`, or to one group's connector such as `/mcp/g/systems`.

Brings the systems your organisation already uses into Crail, alongside them. Nothing is switched off, and nothing changes in the source system unless you ask for it.

- `connect-a-system`: any system your assistant can read, or a CSV or Excel export.
- `source-hubspot`: HubSpot companies and contacts.
- `source-google-sheets`: customer lists, contract trackers, invoice logs and project lists kept in a spreadsheet.
- `source-excel` and `source-airtable`: Excel workbooks, CSV files and Airtable bases, kept in step as they change.
- `source-salesforce`: accounts, contacts, opportunities, quotes, products with their standard prices, and contracts (with renewal dates handed to the legal Skills), and stage changes made in Crail written back once agreed, if your assistant has a Salesforce connector that can update records.
- `source-pipedrive`: organisations, contacts and deals.
- `source-xero`, `source-quickbooks` and `source-netsuite`: customers, suppliers, invoices, bills, payments and bank balances.
- `source-infor-m3`: Infor M3 (Movex) customers, suppliers, open invoices both ways, purchase orders and items, per company and division, read through M3's API programs if your assistant has a connector that can call them, otherwise from exports or the M3 screens.
- `source-bank-feed`: bank balances and transactions from your accounting system's bank feed or your open-banking provider's export, matched to invoices and used in the cash forecast.
- `source-jira` and `source-asana`: projects, and the dated items that are real promises tracked as commitments.
- `source-bamboohr`: who works here, their team, start date and manager, and nothing more.
- `source-drive` and `source-sharepoint`: contract folders, with each document stored and its agreement recorded, ready for obligations to be extracted.
- `source-ai-usage`: seat and usage exports from AI assistant admin consoles, as counts, for the AI adoption review.
- `work-a-legacy-system`: systems with no connector and no usable export (green-screen ERPs, desktop accounts packages, in-house Access, FileMaker or Notes databases, applications on Citrix or a remote desktop), worked by your assistant through computer use: reading screens and reports as you, with a screenshot or report file kept as evidence for every batch, weekly reconciliation against the system's own totals, and changes made only as approved external actions that are read back and checked.
- `move-off-a-system`: plan, run in parallel, reconcile, cut over (with approval and a 30-day rollback) and retire a system, recording the verified saving.

Your assistant reads each system through its own connectors, with your own sign-in and permissions, or from an export you share, or, as a last resort, by working the system's screens on your own machine while you are signed in. Crail never asks for your passwords for other systems and never holds them.

Try: *"We run sales in HubSpot and keep contracts in a sheet. Bring them into Crail."*

Requires the `crail` plugin.

Privacy: https://www.crail.ai/privacy/
