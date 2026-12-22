---
name: work-with-tokenshore
description: Use Crail and tokenshore together. Use when both are connected, a tool name exists in both, or a promise to a customer or colleague depends on engineering work in tokenshore.
---

# Work with tokenshore

Some organisations connect both Crail and tokenshore to the same assistant. Each keeps its own record, and nothing needs to move between them. Follow **crail-foundation** (`skill: "crail/work-with-tokenshore"`, `skill_version: "0.3.0"`).

| Kept in Crail | Kept in tokenshore |
|---|---|
| Promises to customers, suppliers and colleagues (commitments) | Work items, claims, code changes, reviews, test evidence |
| Business decisions and approvals; policies for money and records | Releases, rollbacks, incidents; release approvals |
| Money: budgets, invoices, payments, forecasts | Engineering decisions, contracts, objectives and service levels |
| Customers, suppliers and other records; audit evidence | Engineering spend and practice packs |

## Rules

1. **Same name, different product.** `whoami`, `attention_today`, `message_send`, `policy_set`, `history_verify`, `api_key_list`, `api_key_revoke`, `migration_cutover` and `migration_rollback` exist in both. Each acts only on its own product. Pick the one for the record in question, say which product you used, and ask if unsure.
2. **"What needs me?"** Call both `attention_today` tools and give one answer, grouped by product.
3. **A promise that depends on engineering work.** Keep the promise in Crail. Ask which tokenshore work items deliver it (refs like `web/W-12`), then call `commitment_link_work` with `add`. Calling it with no changes shows the links and what each is waiting for.
4. **When it ships.** If an owner or admin has connected tokenshore, Crail marks the promise kept once every linked item is done and a release of that project goes live in production. The work and the release are its evidence. If the release is rolled back, the owner is told: check with the customer whether the promise still stands. Without the connection, mark it kept yourself with evidence (`commitment_fulfil`) after checking tokenshore.
5. **Engineering dates and service levels** stay in tokenshore (`objective_set`). Record them in Crail only when someone outside engineering was promised them.
6. **Approvals.** Business approvals (spend, discounts, contracts) happen in Crail. Release approvals happen in tokenshore with a passkey. Neither approves for the other.

## Connecting the two (owners and admins)

1. `tokenshore_relay_create` returns the address for tokenshore's webhook and the next steps.
2. In tokenshore's console, add a webhook with that address for `work.done`, `work.updated`, `release.live` and `release.rolled_back`.
3. tokenshore shows a signing secret once. The person enters it in Crail's console (Systems, tokenshore). Never ask for it, and never paste it into a chat: Crail refuses it from an assistant.

`tokenshore_relay_list` shows connections and whether each has its secret; `tokenshore_relay_remove` disconnects one.
