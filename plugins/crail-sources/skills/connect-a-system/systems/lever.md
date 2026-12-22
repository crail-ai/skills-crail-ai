# Lever

Category: HR, payroll and recruiting · Comes in as: person · Field map: [lever.json](lever.json) · [All systems](INDEX.md)

## What matters here

Lever holds opportunities (a candidate's journey for a role), postings, and offers. Candidates are personal data with legal retention limits, so Crail takes very little: by default only **hired candidates** (so the new joiner exists before the HR system has them, for onboarding commitments), or a specific candidate the task needs, such as one with an offer awaiting approval.

**Never bring in** CVs or attachments, interview feedback, scorecards, notes or evaluations, salary expectations or offer amounts, phone numbers, addresses, social profiles, or diversity and equal-opportunity answers. Map those fields to `null`.

## Read

If your assistant has a Lever connector, read with the person's own sign-in and permissions. Lever's access is role-based (Super admin, Admin, Team member, Interviewer, Limited); a limited role may not see all opportunities.

| Lever object | Crail type | Key fields |
|---|---|---|
| Opportunities (hired) | person (`candidate`) | opportunity id, contact id, name, emails, stage or archive reason, posting title |

Filter to hired candidates (or the named ones the task needs) when reading, not after: do not read whole candidate pools into the conversation.

## Changes since last time

If your connector supports an updated-at start filter, use the cursor `source_status` shows; otherwise read opportunities hired since the last run date.

## Without a connector

A user with reporting access can export opportunities from the reports area or the candidate list (names vary by plan and version) as CSV. Filter the export to hired candidates and choose only name, email and job before downloading. Run `import_analyse` on the file and confirm its mapping.

## Matching

- person: email, with relationship `candidate`. When the HR system later sends the same person with a work email, they become one record: merge with `object_merge` after `object_match_review` and set relationship `employee`.
- Never match on name alone.

## Field authority (coexist)

Lever owns the candidate and application record. Once hired, the HR system becomes the authority for the person; Crail keeps the link only.

## Reconcile

- Counts: hired candidates in the period.
- Check every hire has an onboarding commitment and, after the start date, an HR record.

## Edge cases

- One person (contact) can have several opportunities; use the contact id as `external_id` so they stay one record.
- Hired is usually an archive reason, not a stage; check how the organisation records it.
- Set a retention period for candidate records with `retention_set` that matches the organisation's recruitment privacy notice; candidates who were not hired should not stay in Crail. Erase on request with `subject_erase`.
