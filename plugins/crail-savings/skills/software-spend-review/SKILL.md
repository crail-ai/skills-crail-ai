---
name: software-spend-review
description: Review software subscriptions with their owners and count savings only once cancellations are evidenced. Use when the user says "review our SaaS spend" or "cancel this tool".
---

# Software spend review

A fair review rests on facts: what each subscription costs, who uses it and for what. Savings are counted only when a cancellation is evidenced. Follow **crail-foundation** (`skill: "crail-savings/software-spend-review"`).

## 1. Before you start

- `organisation_describe`, then `schema_discover`. You need the `software_subscription` type (pack `software-review`). If it is missing, preview `pack_install` with `pack_id: "software-review"` and `dry_run: true`, and install once the person agrees; `pack_list` shows what is already installed. Only owners, admins and schema editors can install.
- `source_status` lists systems already connected to Crail, with their recorded monthly cost.

## 2. List the subscriptions

1. Sources: the accounting system's supplier list, card statements, and expense claims in the `software` category, as exports or through the person's connectors. Never invent a subscription or a price; if a cost is unknown, leave it empty and ask.
2. For each, `object_search` type `software_subscription` by `vendor` and `product`, then `object_create` missing ones with `vendor`, `product`, `category`, `annual_cost`, `currency`, `seats`, `renews_on`, `notice_days`, `status: "active"`, `verdict: "undecided"`. `idempotency_key` `subscription:<vendor>:<product>`, provenance `kind: "import"` with the export as input.
3. Link each `subscribed_from` the vendor's `company` record (search first).
4. Show the list sorted by annual cost, with totals by currency. Say which entries came from which source.

## 3. Ask the owners

For each subscription, find its owner (who pays, or who administers it) and ask, through `message_send` with `about_id` the subscription or in conversation:

- Who uses it, how many active users, how often?
- What would break if it stopped tomorrow? Which other systems depend on it?
- Does another tool already do this? Could shared records in Crail and people's assistants do it?

Record answers as `note` records linked to the subscription, in the owner's words. Usage figures come from the tool's own admin reports; if there are none, say the figure is the owner's estimate.

## 4. Classify

Propose a verdict for each, with the reason in one or two sentences:

- **keep**: used and not duplicated;
- **consolidate**: overlaps another tool the organisation already pays for;
- **replace**: the work could move to Crail or another existing tool (use **move-off-a-system** in crail-sources to do it safely);
- **cancel**: little or no use.

Describe tools neutrally by what they do and how they are used here. Do not disparage any vendor or product. The owner and the person decide; record the agreed `verdict` with provenance `kind: "human_decision"`.

## 5. Act before the deadline

For each cancel, replace or consolidate, `commitment_create` a notice commitment (`kind: "notice"`, `subject_id` the subscription, `owner_id` its owner, `due` before `renews_on` minus `notice_days`). See **renewals-and-notices** in crail-legal for contracts with notice clauses.

## 6. Count the saving only when it is real

- A system connected as a source: after any migration, `source_retire` with `confirm: false` to preview, then with `confirm: true`, the cancellation `evidence` (confirmation reference, email or final invoice) and `monthly_cost` if not recorded. That records the verified saving.
- Any other subscription: `object_update` it to `status: "cancelled"` with the evidence document stored (`document_store`, `object_id` the subscription), and fulfil the notice commitment with that evidence.

Report proposed savings and verified savings separately. Until the evidence is recorded, a saving is only proposed.
