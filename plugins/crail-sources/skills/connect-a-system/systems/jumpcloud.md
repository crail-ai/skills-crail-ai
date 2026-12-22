# JumpCloud

Category: Directories, identity and compliance · Comes in as: person · Field map: [jumpcloud.json](jumpcloud.json) · [All systems](INDEX.md)

## What matters here

JumpCloud is a directory for user accounts, devices and single sign-on, common in smaller organisations. Users become employee records; its state (activated, suspended) is the best signal for leavers. The directory is the best authority for **who is an active employee right now and who has left**, so it is what access reviews (`access_review_start`) and software seat counts should rely on. The HR system remains the authority for job titles and organisation structure where both exist.

**Leave out** personal phone numbers, addresses, recovery details, custom attributes copied from HR (pay, identifiers, dates of birth) and sign-in history beyond what a seat or access review needs. Map those fields to `null`.

## Read

If your assistant has a JumpCloud connector, read with the person's own sign-in. Listing users needs a JumpCloud administrator; ordinary users cannot list the directory.

| JumpCloud object | Crail type | Key fields |
|---|---|---|
| System users | person (`employee`) | id, firstname, lastname, email, jobTitle, department, manager, state, account_locked |

## Changes since last time

JumpCloud has no dependable changed-since filter for users; re-read the directory each run and let unchanged records be skipped. The full read also catches suspended accounts.

## Without a connector

An administrator can export users as CSV from the Admin Portal's Users list or reports (names vary by plan and version). Choose only the columns above. Run `import_analyse` on the file and confirm the mapping it proposes.

## Matching

- person: primary work email, with relationship `employee` (or `contractor` where the directory marks guests or contractors). Aliases and secondary addresses help matching but are not imported as people.
- Service accounts, shared mailboxes and rooms are not people: leave them out.

## Field authority (coexist)

JumpCloud should own account status (active, suspended, deleted) and the work email. Job title and department belong to HR if an HR system is connected; otherwise to JumpCloud. Crail never writes back: suspending or removing access happens in JumpCloud, by an admin, as an external action confirmed with `external_action_confirm`.

## Reconcile

- Counts: active users, suspended or disabled users.
- Compare with HR: active accounts for people HR lists as leavers are access findings; raise them with the person running the review.

## Edge cases

- Staged users (created but not yet active) are future joiners; leave them out unless the task is onboarding.
- Application seat counts from JumpCloud single sign-on can feed the software review; record them with the person rather than as a separate import.
