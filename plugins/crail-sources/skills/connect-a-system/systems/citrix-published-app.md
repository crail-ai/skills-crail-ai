# Applications on Citrix or a remote desktop

Category: Legacy systems worked on screen · Comes in as: company, invoice, payment · Field map: [citrix-published-app.json](citrix-published-app.json) · [All systems](INDEX.md)

## What matters here

Many legacy applications reach the person through a remote session: an application published through Citrix (Citrix Workspace or Virtual Apps), Microsoft Remote Desktop or RemoteApp, or a hosted desktop from a software provider. The application inside could be any of the systems in this index (an accounts package, an ERP, an in-house database). This profile covers what is different about working it remotely. Use it together with the application's own profile, if it has one; otherwise this profile's field map is a starting point for the usual accounts records.

## Read

There is no connector to the remote session. Read through the person's own session, signed in by them. Everything you see is a picture sent from the server.

| What to look for | Crail type | Key fields |
|---|---|---|
| Customer and supplier lists in the application | company | account code, name, VAT or tax number, country |
| Open items, aged debtors and creditors reports | invoice | invoice number, account, date, due date, amount, outstanding |
| Receipts and payments enquiries | payment | reference, date, amount, account |

## Changes since last time

As in the application's own profile. If it has none, use the transaction date on ledger enquiries and re-read master lists weekly.

## Without a connector

Check first whether the remote application can save a report to a drive the person can reach (a mapped drive, or the person's own documents redirected into the session). If saving or the clipboard is blocked by policy, do not try to get round it: that is when computer use is the route.

## Working it by computer use

Follow **work-a-legacy-system**, and its patterns page for remote desktops.

- **No text to copy**: read from screenshots; zoom on small fonts; double-check numbers with many digits.
- **Window size**: ask the person to set a readable size once; the session may change resolution on reconnect, so re-check before clicking.
- **Keyboard**: some keys (Ctrl+Alt+Del, Windows key combinations, function keys) may go to the local machine rather than the session; use the session's own menu or toolbar for those.
- **Timeouts and disconnects**: remote sessions disconnect when idle; if the session reconnects at a different screen, stop, find your place, and resume from the last batch sent.
- **Totals to reconcile against**: as in the application's own profile (usually aged debtors and creditors).
- **Write-back**: as in the application's profile; latency means a click may not register at once, so wait for the screen to settle and never double-submit.

## Matching

- company: VAT or tax number, then name to review.
- invoice: invoice number with account.
- payment: reference with date and account; link with `pays`.

## Field authority (coexist)

The application should own everything it posts. Crail can own approvals before entry, commitments and notes.

## Reconcile

- As in the application's profile; weekly, with the totals screen captured as evidence.

## Edge cases

- Hosted desktops run by a software provider may log sessions; that is normal, but tell the person their provider can see activity.
- Two applications in one remote desktop: register each as its own source.
