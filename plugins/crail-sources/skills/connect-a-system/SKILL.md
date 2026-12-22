---
name: connect-a-system
description: Bring records from a system already in use (CRM, accounting, tracker, sheet) into Crail alongside it. Use when the user says "we run sales in HubSpot" or asks to import or sync data.
---

# Connect a system the organisation already uses

The system stays the source of truth. Crail keeps a shared, linked copy that every colleague's assistant can use. **Never write to the source system** while connecting it. Follow **crail-foundation** throughout.

**Crail never asks anyone to sign in to their other systems and never holds those credentials.** You read the system through your own connector, with the person's own permissions (they sign in there, in their assistant), or from an export they download. Never ask for passwords, API keys or tokens, and never put one in a Crail record.

## 0. Identify the system

1. Find the system in [systems/INDEX.md](systems/INDEX.md), by name or by any of the other names people use for it.
2. If its row names a dedicated Skill (for example **source-hubspot** or **source-google-sheets**), follow that Skill; it builds on this procedure.
3. If its row links a profile, open the profile (`systems/<id>.md`) and its field map (`systems/<id>.json`). The profile says what to read, which field tells you what changed, the export to use without a connector, how records match, which fields the system should own, and which totals to check. Use the id as `system` below.
4. If the system is not listed, use the generic path: everything below still applies; work out the mapping from a sample (step 2) with `import_analyse`.

Field names in profiles are typical. Always check them against what your connector actually returns, or the real export's headings.

## 1. Check access

- Confirm which system and which account (the instance: a domain, organisation or file name). Check whether you can read it here through a connector the person already has. If you cannot, ask for the export the profile describes (or any CSV or Excel export).
- **No connector and no export: use work-a-legacy-system (computer use).** If the system has no connector your assistant can use and no export that holds what is needed (a green-screen or desktop system, an in-house database, an application on a remote desktop), follow **work-a-legacy-system**: your assistant reads the system's own screens and reports as the person, with evidence for every batch, and registers the source with `access_method` set to computer use.
- Say what the import will cover: a connector sees only what the person is allowed to see. If they cannot see everything, say so in the report, or ask whoever can see it all to run the import.
- `source_register` the system with mode `mirror` (re-registering is safe and updates settings). Give `object_types`, the `field_map` from step 2 (their field → Crail attribute; map a field to `null` to never bring it in), `sync_expected_hours` if they want it kept in step (step 6), and `monthly_cost` with `currency` if they know what it costs (it feeds the software review). If the server has no `source_register`, use the fallback in step 4.
- Some record types (deal, purchase_order, expense_claim, payment and others) come from packs. If `schema_discover` does not show one the profile needs, an owner or admin can add it with `pack_install`; otherwise bring in the core types now and the rest later.

## 2. Look before importing

- Read a sample of about 20 records of each kind the user cares about.
- With a connector: `schema_discover` and `schema_describe` the Crail types in the profile, and compare the profile's field map with the real fields.
- With an export: `import_analyse` the file (`document_store` it first, or use `source_upload_url` for a large one) or the sample rows. It proposes the type, the column mapping, the id column, which columns are personal, and dates worth tracking as commitments.
- Propose a mapping table: source field → Crail attribute, plus how records will be matched (company domain, VAT or company number, email, invoice number, external id). Leave out fields the task does not need, especially personal ones; the field map lists them under `personal`.
- Note anything that does not fit a type. Suggest a new type only if it is clearly needed; an admin must approve it.

## 3. Confirm once

Show: how many records of each kind, the mapping, the match rule, and three example records as they will appear. Ask for one confirmation.

## 4. Import

`source_ingest` one Crail type at a time, up to 1,000 records per call:

- `external_id`: the record's id in the system (never the name);
- `attrs`: the fields as the system has them (the registered field map is applied);
- `links`: relationships by the other record's id in the same system, e.g. a contact `{"rel_type": "works_at", "external_id": "<company id>"}`. Send companies before the people, deals and invoices that link to them;
- `cursor`: what you will resume from next time (the profile's change field, e.g. the largest last-modified time you read, or a page token); `query`: which report, filter or export you used.

Unchanged records are skipped, so re-sending is safe. Records are matched to those already in Crail from other systems (same domain, VAT or company number, email, invoice number) so a customer has one record. Name-only matches are created separately and queued for review.

For a large export file, `source_upload_url` with purpose `records`, the `source_id` and the Crail type, then upload and follow `upload_status`. For a spreadsheet the person wants to keep as its own record type, `import_apply` with the agreed mapping instead.

**Fallback (older servers without `source_ingest`):** `object_search` by the match rule, then `object_update` or `object_create` with `idempotency_key` `import:<system>:<kind>:<external id>:<modified time>`, provenance `kind: "import"`, and `relationship_link` for links.

## 5. Report

Summarise from the results: created, linked to records from other systems, updated, unchanged, failed (with reasons), and `conflicts` where systems disagree (Crail keeps the first value; ask which is right). If `to_review` is above zero, go through `object_match_review` with the user: merge with `object_merge` (preview first) or dismiss.

## 6. Keep it in step

- **Where the assistant can run scheduled tasks**, offer a recurring task in the person's assistant (for example daily) that reads only records changed since the cursor `source_status` shows, using the profile's change field, and sends them with `source_ingest`. It runs with the person's own connector; Crail stores no credentials.
- **Otherwise**, the person re-runs the import (or re-downloads the export) when they want fresh data. Unchanged records are skipped.
- Either way, set `sync_expected_hours` when registering: Crail flags the source as stale in `source_status` when a sync is missed, so colleagues know how fresh the copy is.
- Reads of changes usually miss deletions. Run a full `reconcile_run` from time to time to catch records removed in the system.

## 7. Reconcile

`reconcile_run` with a complete snapshot of what you read, plus `totals` for the money fields the profile names (open pipeline, receivables and payables, balances), per currency. A clean run is the first step toward ever moving off the system (**move-off-a-system**). Then offer **attention-today** to show what the new records reveal.

## Changing records a system owns

The system stays the truth for the fields it supplies (`source_status` shows who owns what). In coexist mode, `source_field_authority` sets field by field who owns what; each profile suggests which fields the system should keep. When a person changes such a field through Crail, the result lists `pending_external_actions`: make that change in the system with your connector, only with the person's agreement, then `external_action_confirm` with outcome `done` (or `failed`). Until then Crail keeps the system's value.
