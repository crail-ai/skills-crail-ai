# Justworks

Category: HR, payroll and recruiting · Comes in as: person · Field map: [justworks.json](justworks.json) · [All systems](INDEX.md)

## What matters here

Justworks is a PEO: it runs payroll, benefits and compliance and holds the roster of members (employees and contractors). For Crail only the work identity matters: name, work email, title, department, manager and whether the person has left.

**Never bring in** salary or pay, bank details, national insurance, social security or tax numbers, date of birth, home address, personal email or phone, emergency contacts, benefits, health or absence reasons, performance or diversity data. Map those fields to `null` in the `field_map` so they can never come in by accident.

## Read

If your assistant has a Justworks connector, read with the person's own sign-in and permissions. Admins see the full roster; Justworks' API access may be limited by plan, so a roster export is often simpler. If they can see only part of the directory, say so in the report.

| Justworks object | Crail type | Key fields |
|---|---|---|
| Members | person (`employee` or `contractor`) | id, name, work email, title, department, manager |

Only when the task needs them (an access review, a leavers check, onboarding): status, start date, end date. Keep the manager as a reference to the manager's own person record, not a copied name.

## Changes since last time

There is no dependable changed-since filter for the roster; re-read it each run and let unchanged records be skipped. A full read also catches leavers.

## Without a connector

An admin can download the member directory or a census-style report from the reports area (names vary by plan and version) as CSV, choosing only the columns above. Choose only the columns above rather than exporting everything. Run `import_analyse` on the file and confirm the mapping it proposes.

## Matching

- person: work email; the Justworks id as `external_id`, so a renamed or re-emailed person stays one record.
- Never match on personal email addresses.

## Field authority (coexist)

Justworks should own name, work email, job title, department, manager and employment status. Crail never writes these back; changes go through HR in Justworks.

## Reconcile

- Counts: active people, and leavers in the period.
- Check that everyone active here has an active account in the identity directory, and that leavers do not.

## Edge cases

- Because Justworks is the employer of record for payroll, the legal employer shown may be Justworks; that is not a reason to create a company record.
- Contractors paid through Justworks get relationship `contractor`.
- Set a retention period for leavers with `retention_set`; erase on request with `subject_erase`.
