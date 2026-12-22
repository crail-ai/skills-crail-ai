# Remote

Category: HR, payroll and recruiting · Comes in as: person, agreement · Field map: [remote.json](remote.json) · [All systems](INDEX.md)

## What matters here

Remote employs people on the organisation's behalf (employer of record) and pays contractors. It holds the employments and their contracts. In Crail these become person records (employee or contractor) and agreements, so end dates, notice periods and probation dates are visible to everyone who depends on them.

**Never bring in** salary, rates or other pay, bank or payment details, tax and identity documents, national identifiers, date of birth, home address, personal contact details, benefits, health or absence data. A contract's value is sensitive too: leave it out unless the task needs it and the person agrees. Map those fields to `null` in the `field_map`.

## Read

If your assistant has a Remote connector, read with the person's own sign-in and permissions. Remote limits what each role sees; an organisation admin is usually needed for the full list.

| Remote object | Crail type | Key fields |
|---|---|---|
| Employments | person (`employee` or `contractor`) | id, full name, work email, job title, department, manager |
| Employment contracts | agreement (`employment`, or `statement_of_work` for contractors) | employment id, type, status, start date, end date |

Only when the task needs them: employment status, provisional start date, end date. Send people before contracts, and link each contract to its worker with `party_to`.

## Changes since last time

If your connector offers an updated-at filter, use the cursor `source_status` shows. Otherwise re-read employments each run; unchanged records are skipped.

## Without a connector

An admin can export the people list from the dashboard (names vary by plan and version) as CSV. Choose only the columns above. Run `import_analyse` on each file and confirm the mapping it proposes.

## Matching

- person: work email (never a personal one); the Remote id as `external_id`.
- agreement: the Remote contract id as `external_id`. Contracts are not matched by title.

## Field authority (coexist)

Remote should own the worker's identity, status and dates and the contract's status, dates and terms. Crail can own commitments arising from a contract (notice dates, renewals, deliverables for contractors), tracked with the **extract-obligations** and **renewals-and-notices** Skills.

## Reconcile

- Counts: active workers by type (employee of record, contractor), active contracts.
- Contracts ending in the next 60 days: check each has a commitment or decision in Crail.

## Edge cases

- Employments in onboarding appear before their start date; bring them in only for onboarding tasks.
- Contract terms are set by country law; do not infer notice periods, read them from the contract or ask.
- Set a retention period for leavers and ended contracts with `retention_set`; erase on request with `subject_erase`.
