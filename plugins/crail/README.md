# crail

Install:

```
/plugin install crail --marketplace crail-ai/skills-crail-ai
```

Connects your assistant to your organisation on Crail.

- **Connector:** `https://mcp.crail.ai/mcp` (every tool). Sign in with your work account the first time a Crail tool is used.
- **Focused connectors:** assistants choose better from fewer tools. Teams can use `https://mcp.crail.ai/mcp/core`, `/mcp/finance`, `/mcp/legal` or `/mcp/systems`, or one tool group's connector, `https://mcp.crail.ai/mcp/g/{group}` (for example `/mcp/g/finance-ledger` or `/mcp/g/compliance`). [`tools/api-surface.json`](../../tools/api-surface.json) lists the groups; in a conversation, `capability_list` says which one to add.
- **Skills:**
  - `crail-foundation`: how to read and change shared records safely, so colleagues' work is never overwritten and every change explains itself.
  - `attention-today`: what needs your attention: decisions waiting for you, your commitments, late invoices, payments due, renewal and notice deadlines, and projects at risk.
  - `request-approval`: get payments, invoices, signatures and bank-detail changes approved by the right people, then finish the change.
  - `review-commitments`: record, track and close what the organisation has promised, with reminders and escalation.
  - `prepare-invoices`: draft the invoices that are due from what was agreed, delivered or ordered, with every figure traced, approved where your rules require.
  - `onboard-employee`: add a new colleague, invite them with the right teams and roles, and track equipment, access and first-week tasks.
  - `business-review`: a weekly or monthly review of commitments, pipeline, cash and decisions, with every figure traced to its records.
  - `share-a-commitment`: share a commitment with a customer or supplier also on Crail, so both sides see one set of terms, agree changes and see the evidence.
  - `holiday-cover`: lend your approvals to a colleague while you are away, within limits and dates, and end cover early.
  - `work-with-tokenshore`: use Crail and tokenshore side by side, and mark a promise kept when the engineering work linked to it ships.
  - `set-up-directory-sync`: for owners, connect Okta, Microsoft Entra ID or another directory so people and teams stay in sync and leavers lose access at once.

Try: *"What needs my attention today?"*

Privacy: https://www.crail.ai/privacy/
