# Help Scout

Category: Work, projects and service desks · Comes in as: person, note · Field map: [help-scout.json](help-scout.json) · [All systems](INDEX.md)

## What matters here

Help Scout holds the customers who write in (Customers) and their Conversations across mailboxes. In Crail, customers join the shared person record (linked to their company by email domain) and active conversations become notes, so other teams can see what is open with a customer.

## Read

If your assistant has a Help Scout connector, read with the person's own sign-in; they see only the mailboxes they have access to.

| Help Scout | Crail type | Key fields |
|---|---|---|
| Customer | person (`customer_contact`) | id, firstName, lastName, emails, jobTitle, organization, updatedAt |
| Conversation | note about the customer | id, number, subject, status, mailboxId, assignee, createdAt, userUpdatedAt |

Bring in customers who have active or pending conversations, or those the person names, rather than everyone who ever wrote in. Each note: conversation number and subject, then status, mailbox, assignee and link. Thread bodies stay out. A promised follow-up by a date can become a commitment with `commitment_create`, after the person confirms.

Help Scout's organization field is a name; Crail links the person to a company through the email domain when that company is already in Crail (from the CRM or accounting). Do not create companies from Help Scout names alone.

## Changes since last time

Cursor: `userUpdatedAt` for conversations (changes made by people, not automation) and `updatedAt` for customers. Help Scout's conversation list can usually be filtered by a modified-since time; read changes after the cursor `source_status` shows.

## Without a connector

Reports and customer lists can be exported to CSV (typically from Reports, or the Customers list; names vary by plan and version). Run `import_analyse` on each file.

## Matching

- person: email.
- note: conversation id as `external_id`; keep the conversation number in the title.

## Field authority (coexist)

Help Scout should own conversation status and assignment. Customer names and emails are better owned by the CRM if both are connected.

## Reconcile

- Counts: customers brought in, active and pending conversations.
- No money totals.

## Edge cases

- A customer can have several email addresses; match on each, keep one person.
- Spam and deleted conversations are not real work; leave them out.
- Docs (knowledge base) and Beacon data are not records for Crail.
