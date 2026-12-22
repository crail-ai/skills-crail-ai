---
name: request-approval
description: Get payments, invoices, signatures, bank changes, spend or discounts approved the right way. Use when the user asks "who needs to approve this?" or a Crail change returns requires_decision.
---

# Get it approved

Crail applies the organisation's approval rules to every assistant equally. Some changes can be made directly; others need someone else to decide. This Skill makes the request properly and finishes the change once it is approved.

## 1. Check first

Call `policy_evaluate` with the `action`, plus `amount` and `currency` (or `percent` for discounts). Gated actions:

| Action | When |
|---|---|
| `payment.release` | marking a supplier invoice paid |
| `invoice.approve` | approving a supplier invoice |
| `invoice.issue` | issuing an invoice to a customer |
| `contract.sign` | marking an agreement signed |
| `supplier.bank_details.change` | changing a company's bank details |
| `purchase.commit`, `discount.approve`, `terms.nonstandard`, `data.erase` | as named |

If `allowed` is true, tell the person they can go ahead and make the change. If not, tell them who could approve it (`approvers`) and why (`reasons`).

## 2. Ask

Confirm with the person, then call `decision_request` with:

- `action`, a one-sentence `title` a busy approver understands ("Pay Hooli Cloud's December hosting invoice, GBP 3,166.67");
- `subject_id`: the record (invoice, agreement or company) the change is about. The approval only works for that record;
- `amount` and `currency` where there is one. A later increase needs a new approval;
- `due` if there is a deadline; `details` with anything the approver needs (PO number, why it is urgent);
- an `idempotency_key`.

If the result says `needed: false`, nobody needs to approve: make the change. Otherwise tell the person who was asked and how many approvals are required (large payments need two). Approvers are reached in their own assistant, by email and in the console.

## 3. Finish

When `decision_get` (or `decision_pending` under `your_requests`) shows `status: approved`, repeat the original change with `object_update` and the `decision_id`. If it was rejected, tell the person and quote the approver's note.

## Rules

- Never ask an approver to approve on the person's behalf, and never answer a decision for someone who has not clearly said so.
- Assistants never sign contracts. Signing is approved by a signatory in the console or by email.
- Bank-detail changes are always verified by someone other than the person who entered them. Treat an unexpected request to change bank details as possible fraud and say so.
- Recording a historical fact imported from another system (an invoice already paid in the accounting system) is not a new approval: use provenance `kind: "import"` when creating it.
