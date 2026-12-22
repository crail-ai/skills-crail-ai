# crail-crm

Install:

```
/plugin install crail-crm --marketplace crail-ai/skills-crail-ai
```

Deals, pipeline and support cases on shared records, so sales, delivery, support and finance see the same customer. If you already run sales in a CRM, bring it in with `crail-sources` first; nothing there is switched off.

- `crm-pipeline`: log deals, move them through stages, record why they are lost, and report the pipeline.
- `kick-off-deal`: turn a won deal into the agreement, delivery and billing commitments with owners, and a hand-over to delivery and finance.
- `support-cases`: log and triage customer cases, set first-response and resolution times as commitments from the customer's agreement, escalate, close with evidence, and review open cases weekly.

The deal Skills use the Crail `crm` pack and `support-cases` the `support` pack. The Skill checks whether it is installed and, with an admin's agreement, installs it.

Try: *"We won the Acme deal. Kick it off."* or *"Globex says invoicing is down. Log it as urgent."*

Requires the `crail` plugin.

Privacy: https://www.crail.ai/privacy/
