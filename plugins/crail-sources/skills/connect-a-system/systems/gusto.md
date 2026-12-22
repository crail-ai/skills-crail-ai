# Gusto

Category: HR, payroll and recruiting · Comes in as: person · Field map: [gusto.json](gusto.json) · [All systems](INDEX.md)

## What matters here

Gusto is primarily payroll, but it also holds the list of employees and contractors the organisation pays. For Crail only the work identity matters: who works here, in which role, and whether they have left. None of the payroll data is needed.

**Never bring in** salary or pay, bank details, national insurance, social security or tax numbers, date of birth, home address, personal email or phone, emergency contacts, benefits, health or absence reasons, performance or diversity data. Map those fields to `null` in the `field_map` so they can never come in by accident.

## Read

If your assistant has a Gusto connector, read with the person's own sign-in and permissions. Gusto shows admins the full roster; managers may see less. If they can see only part of the directory, say so in the report.

| Gusto object | Crail type | Key fields |
|---|---|---|
| Employees, Contractors | person (`employee` or `contractor`) | id (uuid), first and last name, work email, job title, manager |

Only when the task needs them (an access review, a leavers check, onboarding): terminated flag, hire date, termination date. Keep the manager as a reference to the manager's own person record, not a copied name.

## Changes since last time

Gusto's API does not reliably offer a changed-since filter for people; re-read the roster each run and let unchanged records be skipped. Leavers show as terminated.

## Without a connector

An admin can download an employee or contractor roster from the reports area (names vary by plan and version) as CSV. Choose only the columns above rather than exporting everything. Run `import_analyse` on the file and confirm the mapping it proposes.

## Matching

- person: work email; the Gusto id as `external_id`, so a renamed or re-emailed person stays one record.
- Never match on personal email addresses.

## Field authority (coexist)

Gusto should own name, work email, job title, department, manager and employment status. Crail never writes these back; changes go through HR in Gusto.

## Reconcile

- Counts: active people, and leavers in the period.
- Check that everyone active here has an active account in the identity directory, and that leavers do not.

## Edge cases

- Gusto may hold a personal email for people without a work email; leave those people for review rather than matching on a personal address.
- Contractor businesses (not individuals) are suppliers: bring them in as companies only if the task needs it.
- Set a retention period for leavers with `retention_set`; erase on request with `subject_erase`.
