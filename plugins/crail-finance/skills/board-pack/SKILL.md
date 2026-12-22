---
name: board-pack
description: Prepare a board pack, investor update or management accounts with every figure traceable, frozen when issued. Use when the user says "prepare the board pack" or "KPIs for the board".
---

# Board pack

Every figure in the pack cites where it came from, and the issued version is frozen so it can be shown later exactly as it was. Follow **crail-foundation** (`skill: "crail-finance/board-pack"`).

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the `report` type (pack `board-pack`). If it is missing, preview `pack_install` with `pack_id: "board-pack"` and `dry_run: true`, and install once the person agrees; `pack_list` shows what is already installed. Only owners, admins and schema editors can install.
- Agree the period, audience (`board_pack`, `investor_update`, `lender_report`, `management_accounts`), currency and the sections wanted. Reuse last period's structure: `object_search` type `report` and `document_list` with `kind: "report"`.

## 2. Gather the figures

Use only recorded sources, for example:

| Section | Source |
|---|---|
| Spend against budget | `budget_status` |
| Cash and runway | the latest stored **cash-forecast** report, `bank_account` records |
| Receivables and collections | receivable `invoice` records, `commitment_outstanding` (`owed_to_us`) |
| Pipeline | `deal` records (crm pack), if installed |
| Delivery and risks | `project` records, missed commitments |
| Close status | `close_period` records |

Statutory profit and loss and balance sheet come from the accounting system: take them from its report (through the person's connector or an export they provide), store that report with `document_store` and cite it.

For each figure keep a reference: record ids, transaction ids, document ids or the report it came from. If a figure cannot be traced, leave it out or mark it clearly as the person's own estimate. Never fill a gap with a plausible number.

## 3. Draft

1. Write the pack section by section: figure, comparison (prior period, budget), one or two plain sentences on what changed and why.
2. Add a sources appendix listing every figure with its references.
3. `object_create` a `report` (`title`, `kind`, `period`, `status: "draft"`), `idempotency_key` `report:<kind>:<period>`.
4. Show the draft. Changes the person makes to the narrative are theirs; changes to figures need a source.

## 4. Freeze and issue

1. When the person says it is final, `document_store` it with `kind: "report"`, `object_id` the report record, the full text including the sources appendix, and provenance `kind: "deterministic"` for calculated figures with the inputs listed.
2. `object_update` the report to `status: "issued"` with `issued_on`.
3. Corrections after issue are a new version (a new document and a note on the report saying what changed), never an edit to the issued one.

## Answering "where did this number come from?"

Find the figure in the sources appendix, then `object_get` or `object_timeline` for each record, and `history_verify` to show the history has not been altered since.
