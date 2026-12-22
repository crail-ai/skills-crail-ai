# Front

Category: Work, projects and service desks · Comes in as: person, note · Field map: [front.json](front.json) · [All systems](INDEX.md)

## What matters here

Front is a shared inbox: teams handle customer and supplier email, chat and SMS as Conversations, and keep Contacts with their handles. For Crail the useful parts are the external contacts and which conversations are open, assigned and tagged (for example "renewal" or "escalation").

## Read

If your assistant has a Front connector, read with the person's own sign-in; they see only the inboxes they belong to and their own private inbox, which must not be imported without their explicit choice.

| Front | Crail type | Key fields |
|---|---|---|
| Contact | person (`customer_contact`, or `supplier_contact` if the person says so) | id, name, handles (email, phone), groups, updated_at |
| Conversation | note about the contact | id, subject, status, inbox, assignee, tags, created_at |

Bring in open conversations in shared inboxes the person chooses, or with chosen tags. Each note: subject, then status, inbox, assignee, tags and link. Message bodies stay out. A promise made in a thread (a reply, a quote, a delivery date) can become a commitment with `commitment_create`, after the person confirms.

## Changes since last time

Cursor: the conversation's last activity time (Front exposes it on the conversation; the name may differ by connector). Read conversations with activity after the cursor `source_status` shows; if the connector cannot filter, read the inbox's open conversations and let `source_ingest` skip unchanged ones.

## Without a connector

Analytics exports provide conversation lists as CSV (typically Analytics → export; names vary by plan and version). Contacts can be exported from the Contacts view. Run `import_analyse` on each file.

## Matching

- person: email handle.
- note: conversation id as `external_id`.
- Link people to companies by email domain only when that company already exists in Crail; do not create companies from Front.

## Field authority (coexist)

Front should own conversation status, assignee and tags. Contact names and emails are better owned by the CRM when both are connected.

## Reconcile

- Counts: contacts brought in, open conversations per inbox.
- No money totals.

## Edge cases

- Private (individual) inboxes are personal; never read them unless the owner asks.
- Internal discussions between teammates are not customer conversations; leave them out.
- Contacts can hold several handles (emails, phone, social); use email for matching.
