# Sage HR

Category: HR, payroll and recruiting · Comes in as: person · Field map: [sage-hr.json](sage-hr.json) · [All systems](INDEX.md)

## What matters here

Sage HR (formerly CakeHR) holds the employee directory for many smaller organisations: names, work emails, positions, teams and line managers. In Crail that becomes the employee list every assistant uses for owners, approvals and leavers.

**Never bring in** salary or pay, bank details, national insurance, social security or tax numbers, date of birth, home address, personal email or phone, emergency contacts, benefits, health or absence reasons, performance or diversity data. Map those fields to `null` in the `field_map` so they can never come in by accident.

## Read

If your assistant has a Sage HR connector, read with the person's own sign-in and permissions. Sage HR shows each user what their role allows; an admin sees the whole directory. If they can see only part of the directory, say so in the report.

| Sage HR object | Crail type | Key fields |
|---|---|---|
| Employees | person (`employee`) | id, first and last name, email, position, team, line manager |

Only when the task needs them (an access review, a leavers check, onboarding): employment status, employment start date, termination date. Keep the manager as a reference to the manager's own person record, not a copied name.

## Changes since last time

There is no dependable changed-since filter; re-read the directory each run and let unchanged records be skipped. A full read is also what catches leavers.

## Without a connector

An admin can export the employee list or a custom report from the reports area (names vary by plan and version) as CSV or Excel. Choose only the columns above rather than exporting everything. Run `import_analyse` on the file and confirm the mapping it proposes.

## Matching

- person: work email; the Sage HR id as `external_id`, so a renamed or re-emailed person stays one record.
- Never match on personal email addresses.

## Field authority (coexist)

Sage HR should own name, work email, job title, department, manager and employment status. Crail never writes these back; changes go through HR in Sage HR.

## Reconcile

- Counts: active people, and leavers in the period.
- Check that everyone active here has an active account in the identity directory, and that leavers do not.

## Edge cases

- Sage HR is separate from Sage accounting products; register them as different systems.
- Teams are not cost centres; do not map one to the other without finance agreeing.
- Set a retention period for leavers with `retention_set`; erase on request with `subject_erase`.
