---
name: intercompany
description: Record what one company of the group owes another, mirrored in both, and see balances between entities. Use when the user says "the subsidiary owes us" or asks for intercompany balances.
---

# Intercompany

When one company of the group owes another (a management fee, a recharge, a loan), Crail records it once and mirrors it: a payable in the company that owes and a receivable in the company that is owed. Balances between entities are worked out from those, and eliminated on consolidation. Follow **crail-foundation** (`skill: "crail-finance/intercompany"`, `skill_version: "0.2.0"`) and **review-commitments**.

## 1. Before you start

- `entity_list`. Both companies must be entities of the group (see **multi-entity**). Recording intercompany amounts is for finance, owners and admins.

## 2. Record an amount owed

Agree with the person: which entity owes (`debtor_entity`) and which is owed (`creditor_entity`), by code; a `title` ("Management fee Q1 2027"); `amount` and `currency`; the `due` date; `kind` (`pay` by default, or `deliver` or `other`); and who makes it happen (`owner_id`, default the person).

This is a commitment between two companies, so confirm before recording. Then `intercompany_commitment_create` with those and an `idempotency_key` such as `ic:<debtor>:<creditor>:<title>`. One call creates both sides; never create the mirror yourself. Show the person both commitments that were made.

## 3. See the balances

`intercompany_balance` (optionally `currency` and `as_of` for the rates) gives what each entity owes each other one, from open intercompany commitments, converted to one currency at recorded rates. Each pair is recorded as evidence, so you do not record it again: give the evidence ids, and tell the person `evidence_explain` lists the commitments and the rates used.

Lead with pairs that do not net off or are overdue. If a rate is missing, say which (see **fx-rates**).

## 4. Settle

When the amount is paid, fulfil the commitments with the payment as evidence (`commitment_fulfil` with the bank transaction or remittance reference), on both sides if both are open. Partial settlement: agree with the person whether to update the amount (`commitment_update`) or record the remainder as a new amount owed.

## 5. Accounts

For consolidation to eliminate the balances in the ledger as well, the intercompany receivable and payable accounts need `intercompany_with` set (`entity_account_assign`, see **multi-entity**). Check that when the person asks about consolidation.

The legal books of each company, and any intercompany invoice that must be issued, stay in each company's accounting system.
