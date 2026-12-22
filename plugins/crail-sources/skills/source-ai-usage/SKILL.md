---
name: source-ai-usage
description: Bring seat and usage exports from AI assistant vendors' admin consoles into Crail as AI subscriptions, keeping counts not people. Use when the user shares an AI admin export or asks to track AI seats.
---

# AI assistant usage exports → Crail

This feeds **ai-adoption** (crail-savings). Follow **connect-a-system**; it also covers systems without a dedicated Skill. Follow **crail-foundation** (`skill: "crail-sources/source-ai-usage"`). Nothing changes in any vendor's console from here.

Crail never asks the person to sign in to a vendor's admin console and never holds its credentials. An admin of the assistant downloads the export from the console (or, if your assistant has a connector to that vendor's admin or analytics API, reads it through that with their own admin rights) and shares it. Never ask for admin passwords or API keys.

What each vendor exports, and the columns, vary by vendor, plan and date. Check what yours provides; do not assume a column exists. [columns.md](columns.md) lists what to look for.

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need `ai_subscription` (pack `ai-adoption`). If it is missing, preview `pack_install` with `pack_id: "ai-adoption"` and `dry_run: true`, and install once the person agrees; only owners, admins and schema editors can.
- Ask for each vendor and plan in use, the period the export covers (a full month is best), and whether seats are bought per team.
- `source_status`: reuse an existing connection per vendor.

## 2. Read, keeping counts only

Usage exports usually list people. Crail needs counts:

- seats purchased (or licences assigned), active users in the period, and cost (from the invoice or billing page if the export has none);
- per team only when seats are bought or charged per team.

Count active users as the vendor defines them, and say what that definition is. Do not store names, emails, prompts, conversation titles or per-person activity. Work out the counts, then discard the personal columns. If the person wants per-person follow-up (for example unused seats), that stays in the vendor's console.

Mapping: [field-map.json](field-map.json).

## 3. Register

`source_register` per vendor with `system`: the vendor's name in lower case, `instance`: the organisation or workspace in that console, `object_types: ["ai_subscription"]`, `sync_expected_hours: 744` (monthly), and `monthly_cost` with `currency` if known.

## 4. Send

1. Show one row per vendor, plan and team: seats, active users, monthly cost, renewal date, and the period. Mark anything not in the export as missing. Ask once.
2. `source_ingest` `type: "ai_subscription"`, `external_id` `<vendor>:<plan>:<team or all>`, with `vendor`, `plan`, `seats`, `active_users`, `monthly_cost`, `currency`, `team`, `renews_on`. Provenance `kind: "import"`; `query` the export name and period; `cursor` the period end date.
3. Store the export itself as evidence only after removing personal columns: `document_store` with `kind: "export"` and the counts table as `text`, or keep only the counts. Never store a raw per-person export.

## 5. Keep it in step

- Exports are monthly. If your assistant can run scheduled or recurring tasks and can reach the export, offer a monthly one; otherwise the admin re-shares the export each month and runs this Skill. Crail flags the vendor as stale when a month is missed.
- Each month updates the same record (the same `external_id`), so the history shows seats and active users over time.

## 6. Check

`reconcile_run` for `ai_subscription` per vendor with `totals: ["seats", "monthly_cost"]`. Compare seats with the vendor's invoice for the same month. Then offer **ai-adoption** for the review.
