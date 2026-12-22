# Klaviyo

Category: Marketing · Comes in as: person · Field map: [klaviyo.json](klaviyo.json) · [All systems](INDEX.md)

## What matters here

Klaviyo is an email and SMS marketing platform, mostly for online shops. It holds profiles (mostly consumers), lists and segments, consent per channel, and events (orders, site activity). For Crail, only consent for people Crail already knows matters, typically business customers of a shop or wholesale contacts. Consumer marketing profiles should stay in Klaviyo.

## Read

If your assistant has a Klaviyo connector, read with the person's own sign-in or the access their account allows.

| Klaviyo object | Crail type | Key fields |
|---|---|---|
| Profile | person | id, email, first_name, last_name, phone_number, organization, title, subscriptions.email.marketing.consent, subscriptions.sms.marketing.consent, updated |

Use the Klaviyo profile id as `external_id`.

## Changes since last time

Cursor: `updated`. Klaviyo's profile listing can filter on updated greater than a time (in its current API); use the cursor `source_status` shows. Suppressions (unsubscribes, bounces) change consent; re-read the suppression state for matched people each run.

## Without a connector

Export a list or segment to CSV (typically Audience → Lists & Segments → choose one → Manage → Export; names vary by plan and version). Include the consent columns. Then `import_analyse`.

## Matching

- person: email. By default bring in only profiles whose email matches a person already in Crail. Leave list-only subscribers out unless the person asks and has a clear purpose.
- Do not create companies from the free-text organization field.

## Field authority (coexist)

Klaviyo owns email and SMS consent, suppressions and list membership. Crail never changes or overrides them. A request to stop marketing becomes a change to make in Klaviyo, with the person's agreement.

## Reconcile

- Counts: matched profiles by consent status (subscribed, unsubscribed, never subscribed, suppressed).
- No money totals: order revenue reconciles from the shop or payment system, not from Klaviyo events.

## Edge cases

- SMS consent is separate from email consent and has stricter rules in many countries; bring in phone numbers only if the task needs them.
- Klaviyo profiles may have no email (phone only); leave those out.
- Predictive fields (expected lifetime value, churn risk) are model estimates; leave them out.
