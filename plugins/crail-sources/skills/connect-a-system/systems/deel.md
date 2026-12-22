# Deel

Category: HR, payroll and recruiting · Comes in as: person, agreement · Field map: [deel.json](deel.json) · [All systems](INDEX.md)

## What matters here

Deel employs people on the organisation's behalf (employer of record), pays contractors and sometimes runs payroll for the organisation's own entities. It holds the list of people working through Deel and their contracts. In Crail these become person records (employee or contractor) and agreements, so end dates, notice periods and renewals are visible to everyone who depends on them.

**Never bring in** salary, rates or other pay, bank or payment details, tax and identity documents, national identifiers, date of birth, home address, personal contact details, benefits, health or absence data. A contract's value is sensitive too: leave it out unless the task needs it and the person agrees. Map those fields to `null` in the `field_map`.

## Read

If your assistant has a Deel connector, read with the person's own sign-in and permissions. Deel limits what each role sees; an organisation admin or a read-only role scoped to people and contracts is usually needed for a full list.

| Deel object | Crail type | Key fields |
|---|---|---|
| People | person (`employee` or `contractor`) | id, full name, work email, job title, department, manager |
| Contracts | agreement (`employment` for employer-of-record, `statement_of_work` for contractors) | id, title, type, status, start date, end or termination date, notice period |

Only when the task needs them: hiring status, start date, end date. Send people before contracts, and link each contract to its worker with `party_to`.

## Changes since last time

If your connector offers an updated-at filter, use the cursor `source_status` shows. Otherwise re-read people and contracts each run; unchanged records are skipped.

## Without a connector

An admin can export people and contracts from the people list and reports area (names vary by plan and version) as CSV. Choose only the columns above. Run `import_analyse` on each file and confirm the mapping it proposes.

## Matching

- person: work email (never a personal one); the Deel id as `external_id`.
- agreement: the Deel contract id as `external_id`. Contracts are not matched by title.

## Field authority (coexist)

Deel should own the worker's identity, status and dates and the contract's status, dates and terms. Crail can own commitments arising from a contract (notice dates, renewals, deliverables for contractors), tracked with the **extract-obligations** and **renewals-and-notices** Skills.

## Reconcile

- Counts: active workers by type (employee of record, contractor), active contracts.
- Contracts ending in the next 60 days: check each has a commitment or decision in Crail.

## Edge cases

- One person can have several contracts over time (an extension, or a switch from contractor to employee); keep each as its own agreement linked to the same person.
- Contractor invoices paid through Deel are payables; bring them in from the accounting system rather than from here.
- Set a retention period for leavers and ended contracts with `retention_set`; erase on request with `subject_erase`.
