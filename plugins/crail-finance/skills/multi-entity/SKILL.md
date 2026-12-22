---
name: multi-entity
description: Set up the group's legal entities with their own currencies and books, and say which accounts belong to which company. Use when the user says "we have a German subsidiary" or "set up the group".
---

# Group entities

A group is one or more legal entities, each with its own functional currency and its own ledger accounts in Crail. With entities set up, intercompany balances can be tracked (**intercompany**), rates recorded (**fx-rates**) and the group consolidated (**consolidation**). The statutory books of each company stay in its accounting system. Follow **crail-foundation** (`skill: "crail-finance/multi-entity"`, `skill_version: "0.2.0"`).

## 1. Before you start

- `organisation_describe` and `whoami`. Adding entities and accounts is for finance, owners and admins.
- `pack_list`: if the `multi-entity` pack is not installed, an owner, admin or schema editor can install it (`pack_install` with `pack_id: "multi-entity"`, `dry_run: true` first). It adds no record types; it names the Skills plugin to use.
- `entity_list` shows the entities already set up, their currencies and the accounts kept for each. Start from it.

## 2. Add an entity

Agree with the person, for each company: a short `code` ("ACME-UK", "ACME-DE"), the registered `name`, the functional `currency` (the currency its books are kept in), the `country` (ISO code) and its `parent` (the entity that owns it, by code), if any. The top entity has no parent; its currency is the default for group reports.

`entity_create` with those and an `idempotency_key` such as `entity:<code>`. Confirm the list before creating more than one.

## 3. Put accounts in each company's books

Ledger accounts (`account_list`) belong to one entity each. For each account the person names:

1. If it does not exist, `account_create` it in the entity's currency (`kind` asset, liability, income, expense, budget and so on, with `unit` the currency).
2. `entity_account_assign` with `account` (code) and `entity` (code).
3. An account that holds a balance with another company of the group (a receivable from or payable to a sister company) also gets `intercompany_with` the other entity. Its balance is then eliminated on consolidation. Ask the person which accounts are intercompany; do not guess from names.

Show the resulting `entity_list` and point out accounts left without an entity: they are not in any company's figures.

## 4. Records and commitments

Customer contracts, supplier commitments and revenue schedules can say which entity they belong to (for example the `entity` argument of `revenue_schedule_create`). When the person records something for a subsidiary, check which entity it belongs to rather than assuming the top one.

## Rules

- Entities and their currencies are structural. Confirm before creating one, and treat a wrong currency as something to raise with finance, not to work around.
- Crail is not the statutory ledger. Each company's legal books, tax and filings stay in its accounting system.
