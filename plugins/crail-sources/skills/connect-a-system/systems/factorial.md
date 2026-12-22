# Factorial

Category: HR, payroll and recruiting · Comes in as: person · Field map: [factorial.json](factorial.json) · [All systems](INDEX.md)

## What matters here

Factorial holds the employee directory, teams and line managers for many small and mid-sized organisations. In Crail that becomes the employee list used for owners, approvals, access reviews and leavers.

**Never bring in** salary or pay, bank details, national insurance, social security or tax numbers, date of birth, home address, personal email or phone, emergency contacts, benefits, health or absence reasons, performance or diversity data. Map those fields to `null` in the `field_map` so they can never come in by accident.

## Read

If your assistant has a Factorial connector, read with the person's own sign-in and permissions. Factorial applies role permissions; an admin sees the whole company. If they can see only part of the directory, say so in the report.

| Factorial object | Crail type | Key fields |
|---|---|---|
| Employees | person (`employee`) | id, full name, work email, job title (role or contract), team, manager |

Only when the task needs them (an access review, a leavers check, onboarding): active flag, contract start date, terminated on. Keep the manager as a reference to the manager's own person record, not a copied name.

## Changes since last time

If your connector exposes an updated-at filter, use the cursor `source_status` shows; otherwise re-read the directory each run and let unchanged records be skipped.

## Without a connector

An admin can export employees from the employee list or build a custom report (names vary by plan and version) and download it as CSV or Excel. Choose only the columns above rather than exporting everything. Run `import_analyse` on the file and confirm the mapping it proposes.

## Matching

- person: work email; the Factorial id as `external_id`, so a renamed or re-emailed person stays one record.
- Never match on personal email addresses.

## Field authority (coexist)

Factorial should own name, work email, job title, department, manager and employment status. Crail never writes these back; changes go through HR in Factorial.

## Reconcile

- Counts: active people, and leavers in the period.
- Check that everyone active here has an active account in the identity directory, and that leavers do not.

## Edge cases

- Several legal entities can sit in one Factorial account; keep the entity as a scoping field if useful.
- Contractors may be held as employees with a different contract type; set relationship `contractor` where so.
- Set a retention period for leavers with `retention_set`; erase on request with `subject_erase`.
