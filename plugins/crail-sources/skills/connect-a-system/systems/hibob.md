# HiBob

Category: HR, payroll and recruiting · Comes in as: person · Field map: [hibob.json](hibob.json) · [All systems](INDEX.md)

## What matters here

HiBob (Bob) is usually the record of who works for the organisation: names, work emails, job titles, departments and reporting lines. In Crail that becomes the employee list every assistant uses to assign owners, route approvals and check who has left. Nothing else from HiBob is needed for that.

**Never bring in** salary or pay, bank details, national insurance or tax numbers, date of birth, home address, personal email or phone, emergency contacts, health or absence reasons, performance reviews or diversity data. Map those fields to `null` in the `field_map` so they can never come in by accident.

## Read

If your assistant has a HiBob connector, read with the person's own sign-in. HiBob shows each user only what their permission group allows, so a non-HR user may see a partial directory; say so in the report.

| HiBob object | Crail type | Key fields |
|---|---|---|
| People (employees) | person (`employee`) | id, displayName, email (work), work.title, work.department, work.reportsTo |

Only when the task needs them (for example an access review or a leavers check): internal.status, work.startDate, internal.terminationDate. The manager (work.reportsTo) is useful for routing approvals; keep it as a reference to the manager's own person record, not as a copied name.

## Changes since last time

HiBob's people search can be filtered and returns a last-changed timestamp on many plans; if your connector offers a "changed since" option, use the cursor `source_status` shows. Otherwise re-read the whole directory (it is small) and let `source_ingest` skip unchanged records. Leavers matter most: a full read each run catches them.

## Without a connector

An HR admin can export a people report to CSV or Excel (typically People → Reports, choosing only the columns above; names vary by plan and version). Build the report with only the allowed columns rather than exporting everything and deleting columns later. Run `import_analyse` on the file and confirm its mapping.

## Matching

- person: work email. If HiBob holds personal emails for some people, do not use them for matching.
- Employee ids can be kept as `external_id` so a renamed or re-emailed person stays one record.

## Field authority (coexist)

HiBob should own name, work email, job title, department, manager and employment status. Crail never writes these back; changes go through HR in HiBob.

## Reconcile

- Counts: active employees, and leavers in the period.
- Check that everyone active in HiBob has an active account in the identity directory, and the reverse.

## Edge cases

- Contractors and interns may sit in separate lifecycle states; set relationship `contractor` where HiBob marks them so.
- Future joiners appear before their start date; leave them out until they start unless the task is onboarding.
- Set a retention period for leavers with `retention_set`; erase on request with `subject_erase`.
