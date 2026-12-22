---
name: holiday-cover
description: Lend someone's approvals to a colleague while they are away, within limits and dates, check who covers whom, end cover early. Use when the user says "I'm on holiday next week".
---

# Holiday cover

A person can lend some of their approval authority to a colleague for a while: for example "Sam approves supplier invoices up to 5,000 GBP for me from 22 to 31 December". Decisions answered under cover record both people. Cover never weakens the controls: the delegate still cannot approve anything they asked for themselves, and assistants never sign. Follow **crail-foundation** (`skill: "crail/holiday-cover"`, `skill_version: "0.3.0"`) and **request-approval**.

## 1. Arrange cover

1. Find out what the person approves: `identity_memberships` for their roles, and `policy_evaluate` for an action and amount if in doubt. They can lend only authority they hold. Owners and admins can set up cover for someone else.
2. Agree, in plain words:
   - who covers (`identity_resolve`): a person, never an assistant or service, and never the person themselves;
   - which approvals: specific actions such as `payment.release` and `invoice.approve`, or all of their authority (`["*"]`). Lend the least that keeps work moving;
   - a limit (`max_amount` with `currency`), if any;
   - from when (`starts_at`, default now) and until when (`ends_at`; without it, cover lasts until ended, so suggest a date);
   - the reason ("Priya on holiday 22-31 December").
3. Read it back as one sentence and get a clear yes. Then `delegation_create` with `to_identity_id` (and `from_identity_id` when an owner or admin sets it up for someone else), `actions`, `max_amount`, `currency`, `starts_at`, `ends_at`, `reason`, and an `idempotency_key` such as `cover:<from>:<to>:<start>`.
4. Offer to tell the delegate with `message_send`.

Known actions: `payment.release`, `invoice.approve`, `invoice.issue`, `purchase.commit`, `supplier.bank_details.change`, `contract.sign`, `discount.approve`, `terms.nonstandard`, `data.erase`, `migration.cutover`. Lending `contract.sign` lets the delegate sign in the console or by email; it never lets an assistant sign. Lending `supplier.bank_details.change` deserves a second confirmation.

## 2. What the delegate sees

Decisions the delegate may answer under cover appear in their `decision_pending` (as on behalf of the delegator) and their **attention-today** briefing. They answer as usual (**request-approval**); the record names them as the person who decided and the delegator as on whose behalf.

The delegate cannot approve:

- anything they requested themselves (segregation of duties holds under cover);
- anything above the limit, or outside the actions and dates lent;
- a signature through an assistant.

To test before it matters: `policy_evaluate` with `identity_id` the delegate, the `action`, `amount` and `currency`, and `requester_id` the person whose request it would be. `allowed` with `via_delegation` means the cover works; `requires_decision` lists who else can decide.

## 3. Check cover

`delegation_list` (optionally `identity_id` for one person, `status` `active`, `scheduled`, `expired` or `revoked`) shows who covers for whom, with actions, limits and dates. Present it as sentences ("Adam approves payments up to 1,000 GBP for Fiona until 23 December").

`sod_check` shows whether anyone could request and approve the same thing alone; run it if the person is worried a cover arrangement weakens a control.

## 4. End cover

`delegation_revoke` with `delegation_id` and a `reason`. Either person, whoever set it up, or an owner or admin can end it, and it stops at once. Cover also ends by itself at `ends_at`. A person deactivated by the company directory loses every cover they gave or received.
