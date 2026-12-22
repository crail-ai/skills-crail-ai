---
name: crail-foundation
description: Rules for reading and changing the organisation's shared records in Crail. Use whenever a Crail tool is about to be called, or the user asks about company records or where a number came from.
---

# Working with the organisation in Crail

Crail holds the records the whole organisation shares. Colleagues' assistants read and change the same records, so every change you make is visible to them, attributed to this user, and kept in a verifiable history. Work carefully and say what you did.

## 1. Discover before you act

- Call `organisation_describe` once at the start of any conversation that touches company records. It tells you the organisation, who the user is, their roles, and which record types exist.
- Never assume a schema. Use `schema_discover` to list types and `schema_describe` for one type's attributes, required fields and personal fields before creating or updating records of that type.
- Use `whoami` if you need the user's roles (for example before a change only admins may make).
- Crail's tools are in groups, and a focused connector carries only some of them. If a tool this Skill or another names is not available, call `capability_list` with the tool name or the need: it gives the group and the connector address the user can add (for example `/mcp/g/finance-ledger`). An error's `connect` list says the same. Tell the user; do not work around a missing tool.

## 2. Search before you create

- Always `object_search` before `object_create`. Match on the strongest identifier available: company `domain`, `registration_number` or `tax_id` (in `attrs`), invoice `number`, then name `text`.
- People's names, emails and phone numbers are encrypted, so `text` cannot find them. Use an exact match instead: `{"type": "person", "personal": {"email": "priya@acme.com"}}`. Case and spacing are ignored.
- If a likely match exists, show it and ask whether it is the same thing. Never create a near-duplicate silently.

## 3. Every write is safe to retry and explains itself

For `object_create`, `object_update`, `relationship_link`, `relationship_unlink` and `event_publish`:

- **idempotency_key**: derive it from the intent, not a random value, so a retry cannot double-write. Example: `create:company:acme.com`, `update:<id>:status-signed:2026-12-16`.
- **provenance**: always send
  - `skill`: the Skill doing the work (for example `crail/attention-today`), and `skill_version` (this plugin's version);
  - `kind`: `human_decision` when the user explicitly decided it, `model_judgement` when you inferred or extracted it (from a document, email or conversation), `deterministic` when you calculated it from records, `import` when copied from another system;
  - `inputs`: the record ids, document names or `system:external_id` references you used.

## 4. Updates never overwrite a colleague

- `object_get` first, then pass its `version` as `expected_version` to `object_update`.
- On a version conflict: read again, re-apply only the user's intended change, and tell the user if a colleague changed something relevant in the meantime.
- Retire records with `archive: true`. History is kept; nothing is deleted.

## 5. Errors tell you what to do next

Errors come back as `{"error": {code, explanation, suggested_next_tool, details}}`. Read the explanation, follow `suggested_next_tool` (for example `schema_describe` after a validation error), fix all listed violations at once, and retry with the same idempotency key.

## 6. Ask first, then act once

Summarise and get one explicit confirmation before:

- recording a promise or deadline to a customer, supplier or colleague;
- anything that changes money owed, paid or approved;
- changing a record type (`schema_define`, `relationship_type_define`) — only owners, admins and schema editors can;
- bringing in more than 20 records at once;
- erasing a person's data (`subject_erase`), which only a privacy officer, admin or owner may request, and which cannot be undone.

## 7. Numbers have sources

When you state a figure from Crail, say which records it came from. When you calculate one, show the inputs. If someone asks "where did this come from?", use `object_timeline` for a record's history and provenance, and `history_verify` to confirm the organisation's history has not been altered.

## 8. Personal data

Personal attributes (names, emails, phone numbers) are encrypted automatically. Record only what the task needs. When recording personal data about someone other than the record itself, set `subject_id` to that person's record.

## 9. Be honest about state

Only say something was recorded when the tool result confirms it. If a tool is unavailable or the user lacks permission, say so plainly and suggest who can help (an owner or admin from `organisation_describe`).

## 10. If tokenshore is also connected

tokenshore is an engineering product with its own tools. It holds work items, code changes, reviews, releases, engineering decisions and service levels; Crail holds promises, business decisions, money and audit evidence. `whoami`, `attention_today`, `message_send`, `policy_set`, `history_verify`, `api_key_list`, `api_key_revoke`, `migration_cutover` and `migration_rollback` exist in both and act only on their own product: use the one for the record in question and say which. For "what needs me?", ask both. When a promise depends on engineering work, link it with `commitment_link_work` (see `work-with-tokenshore`).

## 11. Software you build for someone

People ask their assistant for scripts, reports and small apps (a morning stock list, an invoice checker, a dashboard). When what you build reads or writes the organisation's records:

- **Register it** with `tool_register` the first time it runs: its name, the person who owns it, what it is for and which figures or records it produces. That is how the owner, finance and auditors know which tool made which number. Re-register it if what it produces changes.
- **Record its figures** with `evidence_record`, citing the records it used, so anyone can trace and recheck a number it reports.
- **Never put a token in a file.** Read the person's Crail token from the environment while they run it themselves. For anything that runs unattended or is shared, ask an owner or admin to create an API key in Crail's console and keep it in the environment or a secret store, never in the code.
- Prefer Crail's records over each system's own export when both have the data, so the tool and its colleagues agree.
