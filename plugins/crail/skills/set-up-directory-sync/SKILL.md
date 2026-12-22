---
name: set-up-directory-sync
description: Connect Okta, Microsoft Entra ID or another directory so people and teams are added, updated and removed in Crail. Use when an owner asks to "sync our directory" or "set up SCIM".
---

# Set up directory sync

Crail supports SCIM 2.0, the standard way a company directory provisions people and teams into an application. Once connected, the directory adds people and teams, keeps names and memberships up to date, and removes access the moment someone is deactivated. Follow **crail-foundation** (`skill: "crail/set-up-directory-sync"`, `skill_version: "0.3.0"`).

## 1. Before you start

- `whoami`. Only an owner can connect a directory; owners and admins can see the connections. If the person is not an owner, name the owners from `organisation_describe` and stop.
- `scim_token_list` shows existing connections, when each was created and last used, and whether revoked. If a directory is already connected, ask whether this is a replacement before creating another.
- Ask which directory they use, and whether they have rights there to add an application (in Okta an administrator, in Microsoft Entra ID an application administrator or similar).

## 2. Create the token

Explain first: the token lets the directory add, change and deactivate people in Crail. It is shown once, works until revoked, and must be pasted straight into the directory, not into email, chat or a ticket.

Then `scim_token_create` with a `note` naming the directory ("Okta"). The result has the token and the SCIM base URL (it ends in `/scim/v2`). Show both once, in a single message, and tell the person to copy them into the directory now. Do not repeat the token later in the conversation, do not store it with `document_store` or anywhere else, and do not put it in a summary. If it is lost, revoke it and create a new one.

## 3. In the directory

Menus change between versions; these are the usual steps. Check the directory's own documentation if a step does not match.

- **Okta:** add an application with SCIM provisioning (an app integration using SCIM 2.0 with header authentication, or a custom one), set the SCIM connector base URL to the Crail base URL, the unique identifier field to `userName` (the email), authentication to HTTP header with the token as the bearer token, and enable creating users, updating attributes and deactivating users. Assign the people and push the groups to sync.
- **Microsoft Entra ID:** in Enterprise applications, create a non-gallery application, open Provisioning, set the mode to Automatic, the Tenant URL to the Crail base URL and the Secret Token to the token, then Test Connection. Map `userPrincipalName` or `mail` to `userName`, assign users and groups, and start provisioning.
- **Google Workspace:** Google provisions automatically only to applications it supports for auto-provisioning. If Crail is not offered there, use another directory that supports custom SCIM, or invite people with **onboard-employee**. Do not promise it will work.

Use the work email people sign in with as `userName`.

## 4. Check it worked

After the first sync, `group_list` shows the teams and members the directory sent, and `scim_token_list` shows the token as recently used. `event_history` lists each change, made by "Directory sync (SCIM)".

## What the directory does

- **Adds** people (invited, then they sign in with their work account) and teams with their members.
- **Updates** names and team memberships. Roles (finance, admin, signatory) are still given in Crail by an owner or admin; the directory does not grant them.
- **Deactivates:** a person the directory deactivates or deletes loses access at once. Their tokens and sessions are revoked, and any holiday cover they gave or received ends. Their history stays. Commitments they owned need new owners (`commitment_outstanding`, then `commitment_update`); offer to find them.
- **Reactivates:** restores their status only; they sign in again.

## Disconnect

`scim_token_revoke` with the token's `id`. The directory stops syncing at once; people already in Crail stay. Confirm first.
