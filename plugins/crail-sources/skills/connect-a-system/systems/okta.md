# Okta

Category: Directories, identity and compliance · Comes in as: person, software_subscription · Field map: [okta.json](okta.json) · [All systems](INDEX.md)

## What matters here

Okta Workforce Identity holds user accounts and which applications each user is assigned to through single sign-on. Users become employee records; application assignments become the seat counts behind software subscriptions in the software review. The directory is the best authority for **who is an active employee right now and who has left**, so it is what access reviews (`access_review_start`) and software seat counts should rely on. The HR system remains the authority for job titles and organisation structure where both exist.

**Leave out** personal phone numbers, addresses, recovery details, custom attributes copied from HR (pay, identifiers, dates of birth) and sign-in history beyond what a seat or access review needs. Map those fields to `null`.

## Read

If your assistant has an Okta connector, read with the person's own sign-in. Listing all users and applications needs an Okta admin role (a read-only admin role is enough); an ordinary user sees only their own apps.

| Okta object | Crail type | Key fields |
|---|---|---|
| Users | person (`employee`) | id, profile.firstName, profile.lastName, profile.email, profile.title, profile.department, profile.manager, status |
| Applications with assigned users | software_subscription | app id, label, status, count of assigned users |

## Changes since last time

Users carry lastUpdated: ask for users updated after the cursor `source_status` shows (Okta's user search supports this). Application assignments have no simple changed-since filter; recount them each run. Deactivated users are returned only when asked for explicitly, so include them in the read.

## Without a connector

A read-only admin can export users as CSV from the Admin Console's directory or reports pages, and the application assignment report (names vary by plan and version). Choose only the columns above. Run `import_analyse` on the file and confirm the mapping it proposes.

## Matching

- person: primary work email, with relationship `employee` (or `contractor` where the directory marks guests or contractors). Aliases and secondary addresses help matching but are not imported as people.
- Service accounts, shared mailboxes and rooms are not people: leave them out.

## Field authority (coexist)

Okta should own account status (active, suspended, deleted) and the work email. Job title and department belong to HR if an HR system is connected; otherwise to Okta. Crail never writes back: suspending or removing access happens in Okta, by an admin, as an external action confirmed with `external_action_confirm`.

## Reconcile

- Counts: active users, suspended or disabled users.
- Compare with HR: active accounts for people HR lists as leavers are access findings; raise them with the person running the review.

## Edge cases

- Okta's app label is not a vendor name; confirm the vendor with the person, then link the subscription to the vendor's company record with `subscribed_from` if it exists.
- Costs, renewal dates and notice periods are not in Okta: the software review gets them from contracts or spend systems.
- Apps not behind Okta single sign-on are invisible here; seat counts cover only what Okta manages.
