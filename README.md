# Crail plugins and Skills

Crail turns every employee's assistant into one coordinated organisation: shared customers, shared commitments, shared decisions, and every number you can trust.

This repository holds the plugins that connect an assistant to an organisation on Crail.

| Plugin | What it gives you |
|---|---|
| [`crail`](plugins/crail) | The Crail connector, plus the Skills every assistant needs: working safely with shared records, a briefing on what needs your attention today, approvals and holiday cover, invoices due, onboarding a colleague, a business review, commitments shared with customers and suppliers, and directory sync. |
| [`crail-sources`](plugins/crail-sources) | Bring in the systems you already use (CRM, accounting, bank feeds, work trackers, HR, spreadsheets and contract folders, or anything your assistant can read, export or work on screen, including legacy systems with no connector: 167 systems profiled), alongside them, without switching anything off. People sign in to those systems in their own assistant; Crail never asks for their logins. |
| [`crail-finance`](plugins/crail-finance) | Purchasing, budgets and annual plans, expenses, invoicing and collections, cash and rolling forecasts, headcount and investment cases, group entities and consolidation, revenue recognition, month-end close, board and portfolio reporting, with every figure traceable. |
| [`crail-legal`](plugins/crail-legal) | Contract intake, obligations, playbook review, renewals and notices, legal holds, and audit requests answered from recorded evidence. |
| [`crail-crm`](plugins/crail-crm) | Deals and pipeline shared by sales, operations and finance, a clean hand-over when a deal is won, and support cases with response and resolution times that escalate. |
| [`crail-ops`](plugins/crail-ops) | Stock held and promised with reorders raised in time, and projects with owned milestones and cost and hours against budget. |
| [`crail-people`](plugins/crail-people) | Hires opened against the plan, candidates kept to the minimum, offers approved before they are made, and new starters onboarded. |
| [`crail-savings`](plugins/crail-savings) | Software and AI assistant spend reviewed against real usage, with savings counted only once evidenced. |

## Install in Claude Code

```
/plugin marketplace add crail-ai/skills-crail-ai
/plugin install crail@crail
/plugin install crail-sources@crail
```

Then add the plugins for the work you do, for example `/plugin install crail-finance@crail`, `/plugin install crail-ops@crail` or `/plugin install crail-people@crail`. The finance, legal, CRM, operations, people and savings plugins each need the `crail` plugin. Their Skills use Crail packs (ready-made record types such as purchase orders, positions or stock items); a Skill offers to install its pack when the organisation does not have it yet, which needs an owner or admin.

The first time a Crail tool is used, you sign in with your work account. Your organisation is set up from your email domain.

The plugin connects to `https://mcp.crail.ai/mcp`, which has every tool. A team that wants a shorter list can set `CRAIL_MCP_URL` to its connector: `https://mcp.crail.ai/mcp/finance`, `/mcp/legal`, `/mcp/systems`, `/mcp/core`, or one group's connector, `/mcp/g/{group}`, such as `/mcp/g/finance-ledger`. The groups are `organisation`, `people`, `records`, `work`, `commitments`, `decisions`, `evidence`, `documents`, `packs`, `finance-ledger`, `finance-planning`, `finance-entities`, `systems`, `developers`, `compliance`, `network`, `ai-usage`, `billing`. The `capability_list` tool lists every connector and the tools it has.

## Contributing

- `node tools/build.ts` validates the marketplace, every plugin and Skill, and each source field map. It also runs `claude plugin validate --strict` when the Claude CLI is installed. Skill descriptions are limited to 200 characters, the most claude.ai accepts for an organisation upload.
- To point the connector at a local or test server, set `CRAIL_MCP_URL` (for example `http://127.0.0.1:8787/mcp`) before starting your assistant.

## Licence

Apache-2.0. Skills are tooling, not professional, legal or financial advice.
