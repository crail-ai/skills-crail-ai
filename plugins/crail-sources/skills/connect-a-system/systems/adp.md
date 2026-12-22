# ADP

Category: HR, payroll and recruiting · Comes in as: person · Field map: [adp.json](adp.json) · [All systems](INDEX.md)

## What matters here

ADP products (Workforce Now, RUN, iHCM and others, which differ a lot by country) hold the worker record behind payroll. For Crail only the work identity matters: name, work email, job title, department, manager and whether the person has left.

**Never bring in** salary or pay, bank details, national insurance, social security or tax numbers, date of birth, home address, personal email or phone, emergency contacts, benefits, health or absence reasons, performance or diversity data. Map those fields to `null` in the `field_map` so they can never come in by accident.

## Read

If your assistant has an ADP connector, read with the person's own sign-in and permissions. ADP access is role-based and usually limited to HR and payroll administrators; ADP's APIs typically need an organisation-level registration, so many organisations will use a report export instead. If they can see only part of the directory, say so in the report.

| ADP object | Crail type | Key fields |
|---|---|---|
| Workers | person (`employee`) | associate id, legal or preferred name, business email, job title, home department, reports-to |

Only when the task needs them (an access review, a leavers check, onboarding): worker status, original hire date, termination date. Keep the manager as a reference to the manager's own person record, not a copied name.

## Changes since last time

If your connector offers a changed-since option, use the cursor `source_status` shows. Otherwise re-run the full report; unchanged records are skipped.

## Without a connector

An HR admin can build a custom report with the columns above in ADP's reporting (often called Custom Reports or Report Center; names vary by product, country and version) and download it as CSV or Excel. Choose only the columns above rather than exporting everything. Run `import_analyse` on the file and confirm the mapping it proposes.

## Matching

- person: work email; the ADP id as `external_id`, so a renamed or re-emailed person stays one record.
- Never match on personal email addresses.

## Field authority (coexist)

ADP should own name, work email, job title, department, manager and employment status. Crail never writes these back; changes go through HR in ADP.

## Reconcile

- Counts: active people, and leavers in the period.
- Check that everyone active here has an active account in the identity directory, and that leavers do not.

## Edge cases

- Several ADP companies or payroll groups may exist; register each as its own instance if they are separate legal entities.
- Workers without a business email cannot be matched safely; leave them for review.
- Set a retention period for leavers with `retention_set`; erase on request with `subject_erase`.
