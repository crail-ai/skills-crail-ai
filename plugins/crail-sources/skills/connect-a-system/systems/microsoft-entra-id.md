# Microsoft Entra ID

Category: Directories, identity and compliance · Comes in as: person · Field map: [microsoft-entra-id.json](microsoft-entra-id.json) · [All systems](INDEX.md)

## What matters here

Microsoft Entra ID (formerly Azure Active Directory) holds the organisation's user accounts for Microsoft 365 and most single sign-on apps: name, user principal name, mail, title, department, manager, account enabled and user type (member or guest). The directory is the best authority for **who is an active employee right now and who has left**, so it is what access reviews (`access_review_start`) and software seat counts should rely on. The HR system remains the authority for job titles and organisation structure where both exist.

**Leave out** personal phone numbers, addresses, recovery details, custom attributes copied from HR (pay, identifiers, dates of birth) and sign-in history beyond what a seat or access review needs. Map those fields to `null`.

## Read

If your assistant has a Microsoft Entra ID connector, read with the person's own sign-in. Reading all users needs the directory read permission most users have by default, but some organisations restrict it; manager and sign-in activity may need more. Licence assignment counts need an admin.

| Microsoft Entra ID object | Crail type | Key fields |
|---|---|---|
| Users (members) | person (`employee`) | id, displayName, mail, userPrincipalName, jobTitle, department, manager, accountEnabled, userType |

## Changes since last time

Microsoft Graph offers a delta query for users: keep the delta token as the `source_ingest` cursor and ask only for changes since. If your connector does not expose it, re-read the directory each run and let unchanged records be skipped.

## Without a connector

An admin can download users as CSV from the Microsoft Entra admin center or the Microsoft 365 admin center (Users, then download or bulk operations; names vary by version). Choose only the columns above. Run `import_analyse` on the file and confirm the mapping it proposes.

## Matching

- person: primary work email, with relationship `employee` (or `contractor` where the directory marks guests or contractors). Aliases and secondary addresses help matching but are not imported as people.
- Service accounts, shared mailboxes and rooms are not people: leave them out.

## Field authority (coexist)

Microsoft Entra ID should own account status (active, suspended, deleted) and the work email. Job title and department belong to HR if an HR system is connected; otherwise to Microsoft Entra ID. Crail never writes back: suspending or removing access happens in Microsoft Entra ID, by an admin, as an external action confirmed with `external_action_confirm`.

## Reconcile

- Counts: active users, suspended or disabled users.
- Compare with HR: active accounts for people HR lists as leavers are access findings; raise them with the person running the review.

## Edge cases

- Guests (userType Guest) are external people: bring them in only for an access review, with relationship `other`.
- Accounts synced from on-premises Active Directory may have mail empty; fall back to userPrincipalName only if it is the real work address.
- Licensed seats per product (Microsoft 365, Copilot and others) come from licence reports; see **source-ai-usage** for Copilot.
