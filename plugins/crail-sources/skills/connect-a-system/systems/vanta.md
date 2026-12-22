# Vanta

Category: Directories, identity and compliance · Comes in as: company, software_subscription · Field map: [vanta.json](vanta.json) · [All systems](INDEX.md)

## What matters here

Vanta keeps the organisation's vendor inventory for security and compliance (SOC 2, ISO 27001 and others): which suppliers the organisation uses, how risky they are and when they were last reviewed. In Crail vendors become supplier companies, and those that are software become software subscriptions for the software review. People (personnel) also appear in Vanta, but they come from the HR system and identity directory; do not import them from here.

Compliance evidence (control tests, policies, access reviews) stays in Vanta for the auditor. When the organisation also needs that evidence alongside its own records, record it with `evidence_record` and follow the **compliance-evidence** Skill rather than importing it as records.

## Read

If your assistant has a Vanta connector, read with the person's own sign-in and permissions. Vanta's API and integrations need an admin to create access; a read-only scope covering vendors is enough.

| Vanta object | Crail type | Key fields |
|---|---|---|
| Vendors | company (`supplier`) | id, name, website, category, status, risk level |
| Vendors that are software (and, where Vanta shows them, discovered applications) | software_subscription | vendor name, product or category, status |

Only when the task needs them: risk level, review status, last review date. Keep them as notes or fields the organisation has agreed, not as company roles.

## Changes since last time

The vendor list is small and changes rarely. If your connector offers an updated-since filter, use the cursor `source_status` shows; otherwise re-read the list each run and let unchanged records be skipped.

## Without a connector

An admin can export the vendor list as CSV from the vendors page (names vary by plan and version). Run `import_analyse` on the file and confirm the mapping it proposes.

## Matching

- company: website domain, then name (name-only matches go to review). Suppliers are usually already in Crail from the accounting or spend system; matching adds the `supplier` role, not a duplicate.
- software_subscription: vendor and product; link it to the vendor's company with `subscribed_from`. Cost, seats and renewal dates come from contracts and spend systems, not from Vanta.

## Field authority (coexist)

Vanta should own security review status, risk rating and review dates. The accounting system owns supplier payment details; contracts own renewal and notice dates.

## Reconcile

- Counts: vendors (active).
- Suppliers paid in the last 12 months (from accounting or spend systems) that are missing from Vanta are unreviewed vendors: list them for the person.

## Edge cases

- Vanta can discover applications from single sign-on and expense integrations; treat discovered items as candidates to confirm, not as subscriptions.
- Vendor names in Vanta may be product names (for example a product rather than the legal company); confirm the company with the person before merging.
