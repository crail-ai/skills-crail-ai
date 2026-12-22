---
name: work-a-legacy-system
description: Work a legacy system with no connector or usable export by computer use, reading its screens and reports as the person, with evidence. Use when a system can only be reached through its own screens.
---

# Work a legacy system by computer use

Some systems have no connector and no export that holds what is needed: a green-screen ERP, a desktop accounts package on a remote desktop, an in-house Access database, an old intranet site. Your assistant can still work them through **computer use**: reading screens, list views and printable reports, and typing into forms, signed in as the person, on their own machine. You are responsible for that integration. Crail's part is to make it safe, recorded and checkable: every batch you read carries evidence, every change you make is approved first where it must be and read back afterwards, and the copy is reconciled against the system's own totals every week.

Follow **crail-foundation** and **connect-a-system** throughout; this Skill replaces only the reading and writing steps. Read [safety.md](safety.md) before the first session and [patterns.md](patterns.md) for terminals, remote desktops and reading tables off a screen.

**Crail never asks for, and never stores, anyone's login to another system.** The person signs in themselves. You never type a password, never read one aloud, and never put one in a Crail record, a screenshot or a note.

## 0. Decide that computer use is the right route

Use this order of preference, and say which you chose and why:

1. **A connector** your assistant already has for the system: follow **connect-a-system**.
2. **An export**: a CSV, Excel, PDF or text file the system produces from a list, report or print screen. Many "no export" systems can print a report to a file or save a list to a spreadsheet; check the profile's "Without a connector" section first.
3. **Computer use**, only when there is no connector, no export, or the export lacks what is needed (for example it leaves out the due date or the supplier's tax number).

Even under computer use, prefer the system's own report, print and list screens, and its built-in exports, over opening records one by one. Running a report and reading or saving its output is faster, less error-prone and gives better evidence. Open individual records only for fields no list or report shows.

Find the system in [connect-a-system's INDEX](../connect-a-system/systems/INDEX.md). Profiles for legacy systems have a "Working it by computer use" section naming the screens, transaction codes and menu paths that list and report data; names vary by version and configuration, so confirm them with the person on their screen.

## 1. Set up the session safely

1. Ask the person to open the system and **sign in themselves**, on their own machine, with their own account. Never use another person's session, a shared login or a colleague's open window, even if offered.
2. Agree what you will do in this session: which screens, which records, read only or with approved changes. Say that you will stop and hand back if anything unexpected appears.
3. **Stop and hand back** to the person, without trying to get round it, whenever you meet: a sign-in or MFA prompt, a CAPTCHA, a licence, security, certificate or "unauthorised use" warning, a password expiry or change screen, a prompt to switch user, company or environment that was not agreed, or any message you do not understand.
4. Never bypass a control, never change the system's settings, options, users, permissions, printers or layouts, and never install anything. If a screen offers to "remember" or "save" a setting, decline.

[safety.md](safety.md) has the full list, including session timeouts and what to do if you are signed out mid-batch.

## 2. Register the source

`source_register` as in **connect-a-system**, with `access_method: "computer_use"`, mode `mirror`, the `object_types` and the `field_map` from the profile's field map, and `sync_expected_hours` of 168 (weekly) unless the person wants more often. Use the instance name the person uses (company code, environment, file name). The registration records that this copy is read off screens, so colleagues know how it was obtained.

## 3. Look before importing

Run the list or report the profile names for each kind of record, read the first page or two (about 20 records) and propose the mapping as in **connect-a-system** step 2, with `import_analyse` on the rows you read. Check the columns against the field map, the date and number formats ([patterns.md](patterns.md)), and which columns are personal. Confirm once with the person: counts, mapping, match rule, three example records.

## 4. Read in batches, with evidence

Read page by page, one batch per page or per screenful of a report, or per report file:

1. **Filter on the screen, not by eye.** Use the screen's own selection fields (customer range, company code, status, posting date or last-changed date) so the system decides what is in scope.
2. **Capture evidence for each batch.** Before turning the page, take a screenshot of only the region you read (see privacy below), or, when the report saves to a file, keep the file. `document_store` it (`kind: "other"` for a screenshot, `"report"` or `"export"` for a report file, with an `idempotency_key` such as `cu:<system>:<screen>:<cursor>:<page>`), then note the returned id, its SHA-256 if you have it, and the time.
3. **Send the batch.** `source_ingest` the records with `method: "computer_use"` and `evidence: [{"kind": "screenshot", "document_id": "...", "sha256": "...", "captured_at": "...", "note": "FBL5N page 3 of 12"}]` (`"report_file"` for a saved report, `"screen_text"` when you copied the text from the screen). Give the `cursor` and `query` as below. For a sheet-like list that is its own record type, `import_apply` takes the same `method` and `evidence`.
4. **Check the page arithmetic.** If the screen shows a record count or page total, compare it with what you read before moving on; re-read the page if they differ.

### Paging and changes since last time

- Use the screen's own date filters for incremental reads: last changed, entered, or posted date, whichever the profile names. Record the newest date you read as the `cursor` in `source_ingest`, and the screen and selection as `query` (for example `"ME2N, document date 2026-12-01 to 2026-12-15, purchasing org 1000"`).
- Next time, read from the cursor `source_status` shows, overlapping by a day so nothing at the boundary is missed. Unchanged records are skipped, so the overlap is safe.
- If the screen has no date filter, read the whole list each time and rely on Crail skipping unchanged records.
- Screen reads miss deletions and reversals. The weekly reconciliation (step 5) catches them.

## 5. Reconcile every week

Computer-use copies drift more easily than connector copies, so reconcile **weekly** and before anything depends on the copy:

1. Open the system's own totals screens: the aged debtors or customer balances report, the aged creditors or supplier balances report, open purchase order totals, record counts on list screens (the profile's Reconcile section names them).
2. Capture each as evidence, and `reconcile_run` with `method: "computer_use"`, a complete fresh snapshot read the same way, and `totals` for the money fields, per currency.
3. Any difference becomes a task for the connection's owner: find the records that differ, re-read them from their screens, fix and reconcile again.

Where the assistant can run scheduled tasks, offer a weekly task in the person's assistant that reads changes since the cursor and runs the reconciliation, while the person is signed in. Otherwise, remind the person each week.

## 6. Writing back, only through external actions

You may change a legacy system only to carry out an external action Crail has listed, one record at a time, exactly as listed. [safety.md](safety.md) covers the controls in detail.

1. `external_action_pending` for the source. Each action has the record, the fields and the values to enter (the payload). If it shows `requires_decision` (for example a payment, approving a payable, changing supplier bank details or posting a journal), do not start it until the decision is approved: if none exists, `decision_request` it and wait, then check it with `decision_get`.
2. Tell the person which record you will change and what you will type, and get their go-ahead for this record.
3. Open the record on its own maintenance screen and **enter exactly the payload**: no other field, no "while I am here" tidying, no defaults accepted for fields the payload does not set unless the screen requires them and the person agrees.
4. Save once. Read the system's response line or message.
5. **Read back.** Re-open the saved record from the screen (display mode, not change mode) and read each field in the payload.
6. **Compare field by field** with the payload, allowing only for display formatting (dates, thousands separators). Take a screenshot of the saved record and `document_store` it.
7. `external_action_confirm` with outcome `done`, the system's id for the record, `method: "computer_use"` and `verification: {"read_back": {"field": "value", ...}, "matches": true, "evidence": [{"kind": "screenshot", "document_id": "..."}]}`.
8. **If anything differs**, confirm with `matches: false` and a note explaining the difference. Crail puts the action into `needs_review` for a person to look at. Never retry blindly, never "correct" it with a second save on your own judgement. When the person has checked the screen, record their verdict with `external_action_review` (`verdict: "correct"`, or `"incorrect"` with a note saying what is wrong, which puts it back on the list to make again). Changes waiting for review block a migration cut-over and retiring the system.
9. If the save was refused (an error on the status line), confirm with outcome `failed` and the message as the response, with a screenshot.
10. Pause between saves, so the person can follow and stop you, and so the system is not hammered.

Never submit a payment, approve a document, release a block or post a journal beyond the approved payload, even if the screen offers it on the next step ("Post now?", "Release for payment?"). Answer such prompts with the cautious option and hand back if unsure. A computer-use action confirmed without verification also goes to `needs_review`, so always read back.

## 7. Privacy

- Capture only the region of the screen you need: the table or the form, not the whole desktop, not other windows, not email or chat notifications.
- Avoid capturing unrelated personal data: other employees' names in a header, a customer's full bank details, salary columns. Scroll or narrow the selection rather than capture it. If a screenshot unavoidably holds personal data, say so in its evidence note.
- Bring in only the fields the task needs, and mark personal fields as the profile's field map lists them under `personal` (map the rest to `null`).
- Bank account numbers: keep only the last four digits, on screen captures too where you can crop.

## 8. Moving off the legacy system

Once Crail holds the data and the weekly reconciliations are clean, the person may want to retire the legacy system: follow **move-off-a-system**. With computer use, the parallel run and the "verify history" step matter even more: rebuild last period's key report from Crail and compare it with the legacy system's own printed report, captured as evidence, before anyone switches anything off.

## Report

Summarise: what you read (screens and selections), how many records per type, evidence captured, the cursor for next time, reconciliation result, any external actions made and how each read back, and anything you stopped on and handed back.
