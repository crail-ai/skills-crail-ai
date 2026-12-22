# Rippling

Category: HR, payroll and recruiting · Comes in as: person · Field map: [rippling.json](rippling.json) · [All systems](INDEX.md)

## What matters here

Rippling holds the employee record and, often, the devices and app accounts linked to it. For Crail only the work identity matters: who works here, in which role and department, who their manager is, and whether they have left.

**Never bring in** salary or pay, bank details, national insurance, social security or tax numbers, date of birth, home address, personal email or phone, emergency contacts, benefits, health or absence reasons, performance or diversity data. Map those fields to `null` in the `field_map` so they can never come in by accident.

## Read

If your assistant has a Rippling connector, read with the person's own sign-in and permissions. Rippling's role-based permissions decide which fields are visible; ask an admin for a read-only role limited to the fields below. If they can see only part of the directory, say so in the report.

| Rippling object | Crail type | Key fields |
|---|---|---|
| Employees | person (`employee` or `contractor`) | id, name, work email, title, department, manager |

Only when the task needs them (an access review, a leavers check, onboarding): employment status, start date, end date. Keep the manager as a reference to the manager's own person record, not a copied name.

## Changes since last time

If your connector offers an updated-since filter, use the cursor `source_status` shows. Otherwise re-read the directory each run (it is small) and let unchanged records be skipped; a full read is also what catches leavers.

## Without a connector

An admin can build a custom report in Rippling's reporting (names vary by plan and version) with only the columns above and download it as CSV. Choose only the columns above rather than exporting everything. Run `import_analyse` on the file and confirm the mapping it proposes.

## Matching

- person: work email; the Rippling id as `external_id`, so a renamed or re-emailed person stays one record.
- Never match on personal email addresses.

## Field authority (coexist)

Rippling should own name, work email, job title, department, manager and employment status. Crail never writes these back; changes go through HR in Rippling.

## Reconcile

- Counts: active people, and leavers in the period.
- Check that everyone active here has an active account in the identity directory, and that leavers do not.

## Edge cases

- Rippling also manages app accounts and devices. App seat counts can feed the software review, but read them from the identity directory or the apps' own admin exports.
- Contractors are flagged by employment type; set relationship `contractor` for them.
- Set a retention period for leavers with `retention_set`; erase on request with `subject_erase`.
