# crail-finance

Install:

```
/plugin install crail-finance --marketplace crail-ai/skills-crail-ai
```

Connector: these Skills use the `crail` plugin's connector. For a shorter tool list, a team can set `CRAIL_MCP_URL` to `https://mcp.crail.ai/mcp/finance`, or to one group's connector such as `/mcp/g/finance-ledger`, `/mcp/g/finance-planning` or `/mcp/g/finance-entities`.

Finance work on shared records: spend is controlled against budgets as it is committed, plans and investments are approved by the right people, and every figure can be traced. The statutory ledger, tax and payroll stay in your accounting and payroll systems; journals (including revenue recognition and consolidation) and payments are made there, with your agreement.

- `procure-to-pay`: purchase orders against a budget, goods received, invoice matching and posting.
- `supplier-onboarding`: new suppliers and bank-detail changes, always independently verified.
- `payment-run`: the approved invoices that are due, released by the right approvers, and recorded once paid.
- `budgets`: budgets by cost centre, with actual, committed and remaining spend.
- `expenses`: expense claims with receipts, approved by someone other than the claimant.
- `order-to-cash`: quotes, discounts, sales orders, invoices raised from what was promised or ordered, and cash applied.
- `collections`: overdue invoices chased in order, with promises to pay tracked.
- `cash-forecast`: thirteen weeks of cash worked out from what is owed in both directions, with scenarios.
- `month-end-close`: the close checklist, proposed accruals, reconciliations and journals.
- `board-pack`: board and investor reporting where every figure cites its source, frozen when issued.
- `budget-planning`: the annual plan by cost centre and month, in versions and scenarios, approved by someone else and turned into live budgets.
- `rolling-forecast`: twelve months of revenue and cost from what is committed, what recurs and the approved plan.
- `headcount-planning`: roles planned by cost centre and costed against budget, planned versus open versus filled.
- `investment-case`: growth investments approved with their assumptions on record and benefits owned and dated.
- `investment-review`: expected benefits compared with actuals at 90 and 180 days, every variance traceable.
- `multi-entity`: the group's companies, each with its own currency and accounts.
- `fx-rates`: exchange rates recorded with their source, imported from a file, and conversions that name the rate used.
- `intercompany`: amounts one company of the group owes another, mirrored in both, with balances by pair.
- `consolidation`: group figures in one currency with intercompany balances eliminated.
- `revenue-recognition`: revenue spread over the service period or milestones, monthly journals proposed to your accounting system, and deferred revenue.
- `portfolio-rollup`: headline figures from portfolio companies that consent, each evidenced inside the company.

Most Skills use a Crail pack (procure-to-pay, budgets, expenses, order-to-cash, cash-forecast, close, board-pack, headcount, investment-case, multi-entity, revenue-recognition). The Skill checks whether the pack is installed and, with an admin's agreement, installs it.

Try: *"Raise a PO for GBP 4,000 of hosting against the engineering budget."*

Requires the `crail` plugin.

Privacy: https://www.crail.ai/privacy/
