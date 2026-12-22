# Safety rules for working a system by computer use

These rules apply every time your assistant reads or types into a system on the person's screen. They come before speed and before completeness: when in doubt, stop and hand back.

## Who is signed in

- The person signs in themselves, on their own machine, with their own account. You do not type, read, store or repeat passwords, PINs, one-time codes or recovery answers.
- Never use another person's session, a shared or generic login, a service account or a window someone left open. If the screen shows a different user name from the person you are working with, stop.
- Work only in the company, environment and client the person agreed (production versus test, company code, ledger, branch). If the system asks you to switch, stop and ask.

## Stop and hand back

Stop typing, tell the person what you see, and wait for them when any of these appears:

- a sign-in, MFA, one-time code or "verify it's you" prompt;
- a CAPTCHA or "are you a robot" check;
- a licence, seat-limit, security, certificate, audit or "unauthorised access is prohibited" warning;
- a password expiry or change screen;
- a record-locked or "in use by another user" message (do not break the lock);
- a prompt to run a batch, close a period, rebuild indexes, compact a database, update the software or reorganise files;
- an error or dialogue you do not understand, or a screen that does not match what you expected.

## Never

- Bypass a control: approval workflows, segregation of duties, holds, blocks, credit limits, mandatory fields, warnings.
- Change system settings, user options, defaults, report layouts, printers, menus, permissions, users or passwords.
- Open design, layout, administration or developer modes (for example Access design view, FileMaker layout mode, an IBM i command line, SAP transaction codes outside the agreed list).
- Run update, delete or "mass change" functions, imports, or action queries.
- Install software, add browser extensions or change the remote desktop's settings.
- Copy data out of the system anywhere other than Crail and the evidence you store.

## Writing back

- Only to carry out an external action from `external_action_pending`, one record at a time, exactly the payload.
- If the action shows `requires_decision`, wait for the approved decision before opening the screen. Money and bank details always need this under computer use: payments, payable approval and release, supplier bank detail changes and journal posting.
- Enter exactly the payload, save once, re-read from the display screen, compare field by field, store a screenshot, then `external_action_confirm` with `method: "computer_use"` and `verification`.
- If the read-back differs, confirm with `matches: false` and explain; it goes to `needs_review`. Do not retry and do not correct it yourself.
- If the system adds a step after save ("Post now?", "Release for payment?", "Print cheque?", "Send remittance?"), choose the option that does nothing further and hand back if unsure.
- Pause between records so the person can follow and stop you.

## Sessions and timeouts

- Legacy systems often sign out after a few minutes idle, and remote desktops disconnect. If you are signed out mid-batch, stop: ask the person to sign in again, then restart from the last batch you sent (the `cursor` you recorded). Do not re-send a half-read page as complete.
- If you are signed out mid-change, do not assume the save happened or did not happen: re-open the record in display mode and read it back before doing anything else.
- Close what you opened when you finish (back out to the main menu); leave signing out to the person.

## Evidence and privacy

- Capture only the region you need, per batch: the table or form, not the desktop, not other windows or notifications.
- Leave unrelated personal data out of captures where you can (scroll, narrow the selection, crop). Note it in the evidence when you cannot.
- Keep only the last four digits of bank account numbers.
- Never capture a screen showing a password, a one-time code or a security question.
