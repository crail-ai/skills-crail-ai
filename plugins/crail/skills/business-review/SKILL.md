---
name: business-review
description: Run a weekly or monthly business review of commitments, pipeline, cash and decisions, with every figure traced to its records. Use when the user asks "how are we doing" or for the weekly review.
---

# Business review

One page the leadership team can trust: what we promised, what is coming in, what cash looks like, and what is waiting for a decision. Every figure is worked out from records and recorded as evidence, so anyone can ask where it came from. Follow **crail-foundation** (`skill: "crail/business-review"`).

## 1. Before you start

- `organisation_describe`, then `schema_discover` to see which types exist. Sections for types that are not installed (for example `deal` without the `crm` pack, `bank_account` without `cash-forecast`) are left out and named as missing, not guessed.
- Ask the period: weekly (default: the last 7 days and the next 14) or monthly (last month and the month ahead), and the reporting currency. Never convert currencies without rates the person gives.
- `source_status`: list connected systems that are stale. Figures from a stale system are marked as such.
- If there is a previous review (`document_list` with `kind: "report"`), read it to show changes since then.

## 2. Gather

**Commitments**

- `commitment_outstanding` with `scope: "all"`: missed (`breached`), due in the coming period, by direction. Lead with what is missed and owed to customers.
- Fulfilled in the period: `include_closed: true`, counted by direction.

**Pipeline** (if `deal` exists)

- `object_search` type `deal`: open pipeline by stage (sum of `amount`), weighted pipeline (`amount` × `probability`), deals won and lost in the period, deals whose `expected_close` has passed.

**Cash** (finance, owners and admins only; otherwise leave the section out and say why)

- Bank: `object_search` type `bank_account`, with `balance_as_of`; flag balances older than a few days.
- Owed to us: open receivable invoices, overdue by age. Owed by us: payable invoices due in the coming period.
- `forecast_cash` (13 weeks by default) for the lowest closing balance and its week.

**Decisions**

- `decision_pending`: what is waiting, for whom, and since when. Decisions resolved in the period from `event_history`, briefly.

**Anything else the person tracks**: projects at risk (`object_search` type `project`, `status` `on_hold`), budgets (`budget_status`) if the budgets pack is installed.

## 3. Record every figure

For each headline figure, `evidence_record` with:

- `title` naming the figure and period ("Open pipeline, w/c 14 Dec 2026");
- `calculation` (`{"op": "sum"}`, `{"op": "weighted_sum", "weights": [...]}`, `{"op": "count"}`, `{"op": "difference"}`);
- `inputs` the records and fields used (kind `object` with `id` and `field`, kind `commitment`, or kind `external` with `value` and `source` for a figure the person supplied);
- `method: "deterministic"`.

Never record personal data as an input. Figures that came from `forecast_cash` are already recorded; cite them. If an earlier review's figure is being corrected, pass `supersedes`.

## 4. Write the review

Keep it to one page, in this order:

1. **Headlines:** three to five sentences on what changed and what needs a decision.
2. **Commitments:** missed, due soon, fulfilled, with owners.
3. **Pipeline:** open, weighted, won and lost, with the change since the last review.
4. **Cash:** balance, owed both ways, lowest forecast point.
5. **Decisions waiting**, oldest first.
6. **Data notes:** stale sources, missing sections, figures supplied by people.

Every figure carries its evidence id; "where did this come from?" is answered with `evidence_explain`. Present interpretations as yours and figures as calculated. Do not give financial advice.

## 5. Keep it

`document_store` the review with `kind: "report"`, a name such as "Business review w/c 2026-12-14", the text, `idempotency_key` `business-review:<period>`, and provenance `kind: "deterministic"` with the evidence ids as `inputs`. Share it only as the person asks (`document_share` or `message_send` to a team).

## 6. Make it regular

- If your assistant can run scheduled or recurring tasks, offer one that runs this Skill every Monday morning (or the first working day of the month) and sends the person the draft.
- Also offer `schedule_create` (`every: "week"` or `"month"`) with a commitment to the review's owner (`kind: "report"`, `direction: "internal"`, `due_in_days: 1`), so the review shows in their briefing and is chased if it slips.
