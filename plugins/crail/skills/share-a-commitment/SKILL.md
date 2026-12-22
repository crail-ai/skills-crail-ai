---
name: share-a-commitment
description: Share a commitment with a customer or supplier on Crail so both sides see one set of terms, agree changes and see evidence. Use when the user says "share this with Globex".
---

# Share a commitment with another organisation

When a customer or supplier is also on Crail, a commitment between you can be shared: both organisations see one commitment with two signatories, its terms, status, obligations, proposed changes, the evidence either side attaches and a shared log. Nothing else crosses: no records, no figures' inputs, no other commitments. The commitment stays with the organisation that shared it. Follow **crail-foundation** (`skill: "crail/share-a-commitment"`, `skill_version: "0.3.0"`) and **review-commitments**.

`commitment_shared_list` shows every shared commitment from either side, what is waiting on you, and proposed changes. Start with it. `include_closed: true` adds declined and ended shares.

## Share one

1. Find the commitment (`commitment_outstanding` or `commitment_get`). It must be open. Only its owner, or an owner or admin, can share it.
2. Confirm with the person exactly what the other side will see: the title, amount, due date, status and obligations, and anything either side attaches later.
3. `commitment_share` with `commitment_id`, the counterparty's `domain` ("globex.example") or `org_id`, a `note` for them, and an `idempotency_key` such as `share:<commitment id>:<domain>`. If they are not on Crail yet, the invitation waits for their domain; say so.
4. The other organisation accepts or declines. Until then, nothing is agreed.

## Accept one shared with you

Accepting makes your organisation a party to the commitment, so it is a `commitment.share` decision: the person answering must be one of its approvers (usually an owner) and becomes your signatory.

1. Show the person the terms from `commitment_shared_list`, and who shared it.
2. Only on their clear instruction, `commitment_share_accept` with `share_id` and a `rationale`; `decline: true` to decline. If the person is not an approver, say who is and stop.

## Change it

Neither side changes a shared commitment alone.

- **Propose:** `commitment_share_propose_change` with `share_id`, what changes (`due`, `amount` and `currency`, `title`, or `status`: `in_progress`, `fulfilled`, `breached` or `cancelled`) and a `reason` the other side reads. Confirm the wording with the person first. Reporting a breach notifies the other side at once; be sure it is the person's view, not yours.
- **Answer:** `commitment_share_respond` with `change_id`, `accept` true or false and a `note`. Only the side that did not propose answers. Accepting applies the change to the one commitment both sides see.

Acting on a share is for your organisation's signatory on it, the commitment's owner, or an owner or admin.

## Show evidence

To show the other side a figure (hours delivered, units shipped, an amount due), record it first with `evidence_record` (or use a figure a Crail tool already recorded), then `commitment_share_attach_evidence` with `share_id`, `evidence_id` and a `note`. They see the figure, its method and fingerprint; never its inputs or your records. Say that to the person before attaching.

## End sharing

`commitment_share_end` with `share_id` and a `reason`. Either side can. The commitment itself is unchanged and stays with its owner; only the sharing stops. Confirm first.

`history_verify` in each organisation shows its own history of the share is intact.
