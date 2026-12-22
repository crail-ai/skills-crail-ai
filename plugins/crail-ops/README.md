# crail-ops

Install:

```
/plugin install crail-ops --marketplace crail-ai/skills-crail-ai
```

Operations on shared records: stock is held and promised in one ledger so you reorder in time, and projects have owned milestones with cost and hours tracked against budget. If you already track stock or projects in another system, bring it in with `crail-sources` first; nothing there is switched off.

- `inventory`: stock items by location, goods in and out, stock promised to orders, and count corrections.
- `reorder-stock`: items at or below their reorder point, with purchase requests raised for the buyer and no duplicates.
- `projects`: projects with milestones as owned commitments, and cost and hours booked against budget.
- `project-status`: milestones done, overdue and next, and cost and hours against budget, every figure traceable.

The Skills use the Crail `inventory` and `projects` packs. The Skill checks whether the pack is installed and, with an admin's agreement, installs it. Buying stock uses `procure-to-pay` from `crail-finance`.

Try: *"What do we need to reorder this week?"*

Requires the `crail` plugin.

Privacy: https://www.crail.ai/privacy/
