# monday sales CRM

Category: CRM and sales · Comes in as: company, person, deal · Field map: [monday-crm.json](monday-crm.json) · [All systems](INDEX.md)

## What matters here

monday sales CRM is a set of monday.com boards: usually Accounts, Contacts, Deals and Leads, joined by connect-board columns. Every organisation renames and extends these boards, so treat the column names below as a starting point and let `import_analyse` propose the mapping from real items. For non-CRM monday boards use the [monday.com profile](monday.md).

## Read

If your assistant has a monday.com connector, read with the person's own sign-in; it sees only the boards and workspaces they can open. Ask which boards hold accounts, contacts and deals.

| Board (typical) | Crail type | Typical columns |
|---|---|---|
| Accounts | company | item name, Domain or Website, Country, Address, Industry, Account owner |
| Contacts | person (`customer_contact`) | item name, Email, Phone, Title, Accounts (connect column) |
| Deals | deal | item name, Stage (status column), Deal value, Currency, Close probability, Expected close date, Accounts (connect column), Owner |

Each item has a numeric item id; use it as `external_id`. Column ids differ from their titles; match by title and confirm.

## Changes since last time

Cursor: the item's updated_at. Where the connector can filter items by updated time, read only items updated after the cursor `source_status` shows; otherwise page through the board and let unchanged items be skipped. Items moved to another board, archived or deleted drop out; the periodic `reconcile_run` reports them.

## Without a connector

Each board exports to Excel (typically from the board's menu, Export board to Excel; names vary by plan and version). Groups become sections in the sheet. Export Accounts, Contacts and Deals and run `import_analyse` on each.

## Matching

- company: domain, then name (to review).
- person: email.
- deal: item id, linked with `deal_with` to the connected account.
- Stage: the status labels (for example New, Discovery, Proposal, Negotiation, Won, Lost) map to lead, qualified, proposal, negotiation, won or lost. Agree the table once.

## Field authority (coexist)

monday should own deal stage, value, probability, close date and owner. Crail can own commitments, decisions and agreements.

## Reconcile

- Counts: items on each board (excluding archived).
- Totals: open pipeline (deal value of deals not won or lost) per currency.

## Edge cases

- Groups are often used as stages ("Won", "Lost"); if the Stage column is empty, use the group name.
- Connect-board columns can link several items; link each.
- Subitems often hold products or line items; leave them out unless asked.
- Formula and mirror columns may be empty through an API read; read the underlying column instead.
