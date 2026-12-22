---
name: move-off-a-system
description: Move off an existing system safely - plan, run in parallel, reconcile, cut over, roll back, retire. Use when the user wants to replace or stop using a tool, or asks if it is safe to switch off.
---

# Move off a system, safely

Never switch anything off on a hunch. A move is a plan with evidence at every step, and it can be undone for 30 days after cut-over. Follow **crail-foundation** and, for the connection itself, **connect-a-system**.

## 1. Plan

1. `source_status` for the system. It must already be connected and in sync (mirror or coexist). If not, connect it first.
2. Ask who relies on it, and for what: reports, exports, integrations. Record anything that only the old system does as a commitment, so nothing is lost at cut-over.
3. `migration_plan_create` with `weeks` (default 4). Seven phases become commitments with owners and dates: assess, mirror, map, parallel run, verify, cut over, retire. They appear in everyone's briefing. Close each with `commitment_fulfil` and evidence.

## 2. Run in parallel

- Keep syncing on schedule. Each week (and before cut-over), `reconcile_run` each type with a complete fresh snapshot and `totals` for money fields (open pipeline, amounts owed, amounts paid).
- Differences become a task for the connection's owner. Fix them at the source or in Crail, then reconcile again.
- **Verify history:** rebuild last period's key report from Crail (pipeline, money owed by age, spend by supplier) and compare it with the old system's own report. Attach both as evidence to the verify phase.

## 3. Cut over

- `migration_cutover` needs the plan's clean reconciliations in a row (default 3) and authority. If the person cannot approve it, `decision_request` with `action: "migration.cutover"` and `details: {"source_id": "<id>"}`, then retry with the `decision_id`.
- After cut-over Crail is the truth: imports stop and edits apply directly. Tell the team where to work now.

## 4. Roll back if needed

Within 30 days, `migration_rollback` with a reason. The system becomes the truth again. Records changed in Crail since cut-over become external actions: make each change in the system, confirm it, reconcile again, then cut over when ready.

## 5. Retire and record the saving

1. Ask the person to cancel the subscription and send proof (confirmation number, email or invoice).
2. `source_retire`, previewing first with `confirm: false`. Then confirm with `evidence` and the `monthly_cost` if it was not recorded. The history stays in Crail. The saving is recorded only with that evidence.
3. Tell the person the annual saving and that it is now part of the verified savings record.
