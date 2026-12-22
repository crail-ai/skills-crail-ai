# Personio

Category: HR, payroll and recruiting · Comes in as: person, cost_centre · Field map: [personio.json](personio.json) · [All systems](INDEX.md)

## What matters here

Personio holds the employee list and, for many organisations, the cost centres people are charged to. In Crail these become the shared employee records (owners, approvers, leavers) and the cost centres budgets and purchase orders are charged to.

**Never bring in** salary or pay, bank details, social security or tax numbers, date of birth, home address, personal contact details, absence reasons, health data, performance data or diversity data. Map those attributes to `null` in the `field_map`.

## Read

If your assistant has a Personio connector, read with the person's own access; Personio limits which employee attributes each role can see, and API access usually needs an admin to whitelist attributes. Ask for only the attributes below to be readable.

| Personio object | Crail type | Key fields |
|---|---|---|
| Employees | person (`employee`) | id, first_name, last_name, email, position, department, supervisor |
| Cost centers | cost_centre | id, name |

Only when the task needs them: status, hire_date, termination_date, cost_centers (assignment, held as a field).

## Changes since last time

Personio's employee list can usually be filtered by an updated-since date; if your connector supports it, pass the cursor `source_status` shows. Otherwise re-read the directory and let unchanged records be skipped. Cost centres change rarely: re-read them in full.

## Without a connector

An HR admin can export employees via a custom report or the employee list export (names vary by plan and version), choosing only the columns above. Cost centres are listed in the company settings. Run `import_analyse` on each file.

## Matching

- person: work email; Personio id as `external_id`.
- cost_centre: code (or id), then name. The finance system's cost centre codes should win if both exist; agree that with finance.

## Field authority (coexist)

Personio should own name, work email, position, department, supervisor and status. Cost centre codes usually belong to the accounting system; Personio holds the assignment of people to them.

## Reconcile

- Counts: active employees, cost centres.
- Check that the cost centres in Personio match the ones in the accounting system or **budgets**.

## Edge cases

- People can be split across several cost centres by percentage; keep the main one unless the task needs the split.
- Multiple legal entities (offices, subcompanies) appear as attributes; useful for scoping, not for identity.
- Set a retention period for leavers with `retention_set`; erase on request with `subject_erase`.
