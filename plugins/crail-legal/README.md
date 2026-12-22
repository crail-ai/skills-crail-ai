# crail-legal

Install:

```
/plugin install crail-legal --marketplace crail-ai/skills-crail-ai
```

Connector: these Skills use the `crail` plugin's connector. For a shorter tool list, a team can set `CRAIL_MCP_URL` to `https://mcp.crail.ai/mcp/legal`, or to one group's connector such as `/mcp/g/compliance`.

Legal work on shared records: contracts and their obligations are visible to the people who must meet them, deadlines are owned, and evidence comes from the recorded history. Assistants never sign. These Skills are tooling, not legal advice.

- `contract-intake`: store a contract, record the agreement and its parties, check signing authority and route it for signature.
- `extract-obligations`: turn what each side must do into commitments with owners and dates, citing the clause.
- `review-against-playbook`: compare a contract with the organisation's playbook and route non-standard terms for approval.
- `renewals-and-notices`: notice deadlines tracked as commitments, due before the notice window closes.
- `legal-hold`: open a matter and preserve the records and documents it needs.
- `audit-requests`: answer an auditor's request list from recorded evidence.
- `compliance-evidence`: control evidence for a period, segregation-of-duties checks, access reviews and proof the history is untampered.

Each Skill uses a Crail pack (legal, audit-requests). The Skill checks whether the pack is installed and, with an admin's agreement, installs it.

Try: *"Here's the signed Acme MSA. What are we committed to, and when does it renew?"*

Requires the `crail` plugin.

Privacy: https://www.crail.ai/privacy/
