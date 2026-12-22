# Google Workspace

Category: Directories, identity and compliance · Comes in as: person · Field map: [google-workspace.json](google-workspace.json) · [All systems](INDEX.md)

## What matters here

The Google Workspace directory holds every user account in the organisation's domains: name, primary email, title, department, manager, organisational unit and whether the account is suspended. The directory is the best authority for **who is an active employee right now and who has left**, so it is what access reviews (`access_review_start`) and software seat counts should rely on. The HR system remains the authority for job titles and organisation structure where both exist.

**Leave out** personal phone numbers, addresses, recovery details, custom attributes copied from HR (pay, identifiers, dates of birth) and sign-in history beyond what a seat or access review needs. Map those fields to `null`.

## Read

If your assistant has a Google Workspace connector, read with the person's own sign-in. Reading the full directory needs a Workspace admin role or the directory-sharing setting that lets users see others; an ordinary user may see only names and emails.

| Google Workspace object | Crail type | Key fields |
|---|---|---|
| Users | person (`employee`) | id, name.fullName, primaryEmail, organizations (title, department), relations (manager), suspended, archived, orgUnitPath |

## Changes since last time

Google's Directory API has no general changed-since filter for users; re-read the directory each run (it is usually small enough) and let unchanged records be skipped. A full read is also what catches suspended and deleted accounts. Where your connector offers the admin audit log, user changes since the cursor can narrow the read.

## Without a connector

A Workspace admin can download the user list as CSV from the Admin console's Users page (names vary by edition and version). Choose only the columns above. Run `import_analyse` on the file and confirm the mapping it proposes.

## Matching

- person: primary work email, with relationship `employee` (or `contractor` where the directory marks guests or contractors). Aliases and secondary addresses help matching but are not imported as people.
- Service accounts, shared mailboxes and rooms are not people: leave them out.

## Field authority (coexist)

Google Workspace should own account status (active, suspended, deleted) and the work email. Job title and department belong to HR if an HR system is connected; otherwise to Google Workspace. Crail never writes back: suspending or removing access happens in Google Workspace, by an admin, as an external action confirmed with `external_action_confirm`.

## Reconcile

- Counts: active users, suspended or disabled users.
- Compare with HR: active accounts for people HR lists as leavers are access findings; raise them with the person running the review.

## Edge cases

- Several domains or secondary domains: match on all of them, but treat each person's primary email as their identity.
- Archived users (on editions that offer it) still use a licence but cannot sign in; count them separately in seat reviews.
- Groups are useful for access reviews but are not imported as records here.
