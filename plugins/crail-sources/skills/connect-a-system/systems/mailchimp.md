# Mailchimp

Category: Marketing · Comes in as: person · Field map: [mailchimp.json](mailchimp.json) · [All systems](INDEX.md)

## What matters here

Mailchimp holds audiences (lists) of contacts with their subscription status, tags and merge fields. For Crail only two things matter: which existing customer contacts are on an audience, and their consent status, so nobody contacts a person who has unsubscribed. Campaigns, opens and clicks stay in Mailchimp.

## Read

If your assistant has a Mailchimp connector, read with the person's own sign-in. Ask which audience to use; many accounts have one main audience.

| Mailchimp object | Crail type | Key fields |
|---|---|---|
| Audience member | person | email_address, merge_fields.FNAME / LNAME, status (subscribed, unsubscribed, cleaned, pending, transactional), last_changed, tags, merge_fields.COMPANY if present |

Mailchimp identifies a member by the MD5 hash of the lower-case email (the member id); use it as `external_id`.

## Changes since last time

Cursor: `last_changed`. Mailchimp's member list supports a "since last changed" filter; use the cursor `source_status` shows. Archived or deleted members drop out of reads; the periodic `reconcile_run` reports them.

## Without a connector

Export the audience to CSV (typically Audience → All contacts → Export audience; names vary by plan and version). The download has separate files for subscribed, unsubscribed and cleaned contacts: use all three so consent is complete. Then `import_analyse`.

## Matching

- person: email only. By default, bring in only members whose email matches a person already in Crail (from the CRM or support desk). Leave list-only subscribers out unless the person asks and has a clear purpose.
- Do not create companies from Mailchimp; the merge field COMPANY is free text.

## Field authority (coexist)

Mailchimp owns subscription and consent status, always. Crail never changes or overrides it, and never re-subscribes anyone. If a person asks through Crail to stop marketing email, that is a change to make in Mailchimp, with their agreement, through the pending external action.

## Reconcile

- Counts: members by status (subscribed, unsubscribed, cleaned) against matched people in Crail.
- No money totals.

## Edge cases

- Cleaned means the address bounced; treat it as a hint that the contact may have left the company.
- Transactional members are not marketing subscribers; do not treat them as having consented.
- Several audiences can hold the same email with different statuses; the most restrictive status wins.
