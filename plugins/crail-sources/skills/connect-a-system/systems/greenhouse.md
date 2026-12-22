# Greenhouse

Category: HR, payroll and recruiting · Comes in as: person · Field map: [greenhouse.json](greenhouse.json) · [All systems](INDEX.md)

## What matters here

Greenhouse Recruiting holds jobs, candidates, applications and offers. Candidates are personal data with legal retention limits, so Crail takes very little: by default only **hired candidates** (so the new joiner exists before the HR system has them, for onboarding commitments), or a specific candidate the task needs, such as one with an offer awaiting approval.

**Never bring in** CVs or attachments, interview feedback, scorecards, notes or evaluations, salary expectations or offer amounts, phone numbers, addresses, social profiles, or diversity and equal-opportunity answers. Map those fields to `null`.

## Read

If your assistant has a Greenhouse connector, read with the person's own sign-in and permissions. Greenhouse permissions are per job and per role; a recruiter may see only their jobs. Harvest-style API access is usually set up by a Greenhouse admin.

| Greenhouse object | Crail type | Key fields |
|---|---|---|
| Candidates (hired) | person (`candidate`) | id, first and last name, email addresses, application status, job name |

Filter to hired candidates (or the named ones the task needs) when reading, not after: do not read whole candidate pools into the conversation.

## Changes since last time

If your connector supports an updated-after filter, use the cursor `source_status` shows; otherwise read applications hired since the last run date.

## Without a connector

A user with reporting access can export a candidate or offer report (names vary by plan and version) as CSV or Excel. Filter the export to hired candidates and choose only name, email and job before downloading. Run `import_analyse` on the file and confirm its mapping.

## Matching

- person: email, with relationship `candidate`. When the HR system later sends the same person with a work email, they become one record: merge with `object_merge` after `object_match_review` and set relationship `employee`.
- Never match on name alone.

## Field authority (coexist)

Greenhouse owns the candidate and application record. Once hired, the HR system becomes the authority for the person; Crail keeps the link only.

## Reconcile

- Counts: hired candidates in the period.
- Check every hire has an onboarding commitment and, after the start date, an HR record.

## Edge cases

- Candidates can have several email addresses; prefer the one marked as work only after they join, otherwise the primary.
- Prospects (not yet applied) are never needed here.
- Set a retention period for candidate records with `retention_set` that matches the organisation's recruitment privacy notice; candidates who were not hired should not stay in Crail. Erase on request with `subject_erase`.
