---
name: consolidation
description: Group figures across entities in one currency with intercompany balances eliminated, each traceable to accounts and rates. Use when the user asks for "the group consolidation".
---

# Group consolidation

The consolidation report adds up every entity's ledger balances in one presentation currency, at recorded rates, with intercompany balances eliminated, and gives net assets and profit. Every figure is recorded as evidence. It is a management view: statutory consolidation, and any consolidation journals, belong to the group's accounting or consolidation system. Follow **crail-foundation** (`skill: "crail-finance/consolidation"`, `skill_version: "0.2.0"`).

## 1. Check the ground first

- `entity_list`: every entity, its currency and its accounts. Accounts with no entity are left out; list them.
- Intercompany accounts must have `intercompany_with` set (see **multi-entity**), or their balances are counted twice.
- `fx_rate_list` for each entity currency against the presentation currency. A missing or old rate is the most common reason a report is wrong; ask for one (see **fx-rates**) rather than guess.
- Agree the presentation currency (default the top entity's) and the rate date.

## 2. Run it

`consolidation_report` with `currency` and `as_of`. It returns, per entity and for the group, the balances by kind converted at the latest rate on or before `as_of`, the intercompany balances eliminated, net assets and profit, the rates used, and warnings.

Important: `as_of` chooses the rates; the balances are today's. If the person wants a past period end, say the balances are as they are now and offer to note it on the report.

## 3. Present it

- Lead with the warnings (missing rates, accounts without an entity).
- Then a table: entity, currency, balances by kind in their own currency, rate, converted, eliminations, group total.
- Give the evidence ids. `evidence_explain` names every account and every rate with its source; `evidence_replay` works each figure out again and says `verified` if nothing has moved.

## 4. Journals belong in the accounting system

Crail never posts consolidation or elimination journals, and does not record them as posted. If the person needs them in the group's accounting or consolidation system:

- draft them from the report (entity, accounts, debit and credit, currency, memo naming the evidence ids) and show them;
- the person enters them there, or, with their agreement and permissions, you do it through your own connector to that system;
- record what was done by keeping the report and the journal list with `document_store` (`kind: "report"`, provenance `kind: "deterministic"` with the evidence ids as inputs).

If the accounting system is a connected source, `external_action_pending` shows anything Crail has asked to be entered there; confirm each with `external_action_confirm` once made.

Do not present the report as audited or statutory figures.
