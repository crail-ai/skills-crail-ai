# Workday HCM

Category: HR, payroll and recruiting · Comes in as: person, cost_centre · Field map: [workday.json](workday.json) · [All systems](INDEX.md)

## What matters here

Workday is the record of workers (employees and contingent workers), their supervisory organisations and their cost centres. In Crail these become the employee records used for ownership, approvals and access reviews, and the cost centres used by budgets and purchasing.

**Never bring in** compensation, bank or payment elections, national identifiers, date of birth, home address, personal contact details, leave or absence reasons, health, performance, talent or diversity data. Map those fields to `null`.

## Read

If your assistant has a Workday connector, read with the person's own security groups; Workday shows only what their domain security allows. In practice Workday data is usually read from a custom report (Report-as-a-Service) that an HR or integration admin builds with only the fields below; ask for that report rather than a broad extract.

| Workday data | Crail type | Key fields |
|---|---|---|
| Workers report | person | Employee or Contingent Worker ID, legal or preferred name, primary work email, business title, supervisory organisation, manager |
| Cost centres report | cost_centre | Cost Center Reference ID, name, inactive flag |

Only when the task needs them: worker status (active, terminated), hire date, termination date, cost centre assignment.

## Changes since last time

Custom reports can take a "last updated" or effective-date prompt if the admin adds one; pass the cursor `source_status` shows. Otherwise run the full report each time; unchanged records are skipped.

## Without a connector

An admin runs the same custom report and exports it to Excel or CSV (the report's related actions; names vary by tenant and release). Run `import_analyse` on the file and confirm its mapping.

## Matching

- person: primary work email; Workday ID as `external_id`. Contingent workers get relationship `contractor`.
- cost_centre: reference id (code), then name.

## Field authority (coexist)

Workday should own worker identity, title, organisation, manager, status and cost centre structure. Crail never writes them back.

## Reconcile

- Counts: active employees, active contingent workers, active cost centres.
- Compare active workers with the identity directory for leavers who still have access.

## Edge cases

- Several positions per worker: use the primary position.
- Preferred names differ from legal names; use the preferred name if the organisation does.
- Set a retention period for leavers with `retention_set`; erase on request with `subject_erase`.
