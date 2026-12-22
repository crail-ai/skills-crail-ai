# crail-savings

Install:

```
/plugin install crail-savings --marketplace crail-ai/skills-crail-ai
```

Reviews of what the organisation pays for, based on recorded costs and real usage. A saving is counted only once the cancellation is recorded with evidence.

- `software-spend-review`: list every subscription, ask owners how it is used, decide keep, replace, consolidate or cancel, and record the saving once cancelled.
- `verify-against-history`: check Crail gives the same answers an old tool gave before it is cancelled, and check each claimed saving is evidenced.
- `ai-adoption`: AI assistant seats, usage and cost from the vendors' admin exports, alongside the outcomes Crail can evidence.

The Skills use the Crail `software-review` and `ai-adoption` packs. The Skill checks whether the pack is installed and, with an admin's agreement, installs it.

Try: *"What software do we pay for, and what could we cancel?"*

Requires the `crail` plugin. To move off a tool safely, also install `crail-sources`.

Privacy: https://www.crail.ai/privacy/
