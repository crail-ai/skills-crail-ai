# Drata

Category: Directories, identity and compliance · Comes in as: company · Field map: [drata.json](drata.json) · [All systems](INDEX.md)

## What matters here

Drata keeps the organisation's vendor inventory for security and compliance frameworks: which suppliers the organisation uses, their risk level and review status. In Crail vendors become supplier companies, so the people buying from and paying suppliers see the same list as the people reviewing them. People (personnel) also appear in Drata, but they come from the HR system and identity directory; do not import them from here.

Compliance evidence (control tests, policies, access reviews) stays in Drata for the auditor. When the organisation also needs that evidence alongside its own records, record it with `evidence_record` and follow the **compliance-evidence** Skill rather than importing it as records.

## Read

If your assistant has a Drata connector, read with the person's own sign-in and permissions. Drata's API access is created by an admin; a key limited to reading vendors is enough.

| Drata object | Crail type | Key fields |
|---|---|---|
| Vendors | company (`supplier`) | id, name, url, category, risk level, status, renewal date (if recorded) |

Only when the task needs them: risk level, review status, last review date. Keep them as notes or fields the organisation has agreed, not as company roles.

## Changes since last time

The vendor list is small and changes rarely. If your connector offers an updated-since filter, use the cursor `source_status` shows; otherwise re-read the list each run and let unchanged records be skipped.

## Without a connector

An admin can export the vendor list as CSV from the vendors page (names vary by plan and version). Run `import_analyse` on the file and confirm the mapping it proposes.

## Matching

- company: website domain, then name (name-only matches go to review). Suppliers are usually already in Crail from the accounting or spend system; matching adds the `supplier` role, not a duplicate.
- A renewal date recorded in Drata is a hint; the contract's own dates (from the contract system) win.

## Field authority (coexist)

Drata should own security review status, risk rating and review dates. The accounting system owns supplier payment details; contracts own renewal and notice dates.

## Reconcile

- Counts: vendors (active).
- Suppliers paid in the last 12 months (from accounting or spend systems) that are missing from Drata are unreviewed vendors: list them for the person.

## Edge cases

- Drata vendors can include internal tools with no supplier relationship; leave those out.
- Vendor names may be product names; confirm the company with the person before merging.
