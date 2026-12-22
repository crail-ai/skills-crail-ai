---
name: portfolio-rollup
description: Ask portfolio companies on Crail for their headline figures, consent or withdraw as a company owner, and read the evidenced roll-up. Use when the user asks for "the portfolio roll-up".
---

# Portfolio roll-up

A portfolio owner (an investor's operating partner, a holding company) can ask companies on Crail for their headline figures: cash, runway, ARR, MRR, burn, receivables, payables, headcount and verified savings. Each company's owners decide. The figures are worked out and recorded as evidence inside the company; no records ever cross. Follow **crail-foundation** (`skill: "crail-finance/portfolio-rollup"`, `skill_version: "0.2.0"`).

`portfolio_links` shows links from either side: which companies share (or were asked for) their figures, who consented and when. Start with it.

## As the portfolio owner

1. **Ask.** Owners and admins only. Confirm with the person, then `portfolio_invite` with the company's `domain` (or `org_id`) and a `note` saying why (the company's owner reads it). Tell the person the company's owners decide, and nothing is shared until they do.
2. **Read.** `portfolio_rollup` (optionally `currency` for money figures) gives, per company, the headline figures worked out now, each with its evidence id, and the consent state. Companies that have not consented, declined or withdrawn show their state only.
3. **Present** a table: company, then each figure with its currency. Do not convert currencies yourself unless the person gives the rates. Lead with companies whose state is not active.

The evidence ids are recorded in each company. The portfolio owner cannot open them or any record there; if a figure needs explaining, ask the company, whose owners can run `evidence_explain` and `evidence_replay` on it.

## As the company asked

1. `portfolio_links` shows the request and its note.
2. Only an owner of the company can answer. Explain exactly what would be shared (the headline figures above, worked out inside the company, never records), then, on their clear instruction, `portfolio_consent` with `link_id`, `approve` true or false, and a `rationale`.
3. To see what the investor sees, the company's owners can `evidence_explain` any of the figures.
4. **Withdraw:** `portfolio_consent_revoke` with `link_id` and a `reason`. Access stops at once; the next roll-up shows the link as revoked with no figures. The portfolio owner (or an admin there) can also end a link the same way.

## Rules

- Never consent for an owner, and never consent from a role that is not owner.
- The roll-up is management information, not audited or statutory figures. Say so when sharing it on.
