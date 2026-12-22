---
name: onboard-new-hire
description: Turn an accepted offer into a filled role, the new colleague's record and an owned onboarding plan. Use when the user says "they accepted" or "our new hire starts on Monday".
---

# Onboard a new hire

When a candidate accepts, the position is filled: Crail makes the new colleague's person record from the candidate, marks the offer accepted and the role filled, and creates an onboarding commitment for the hiring manager. The rest of onboarding (inviting them to Crail, equipment, access, first-week tasks) follows **onboard-employee** in the crail plugin. Follow **crail-foundation** (`skill: "crail-people/onboard-new-hire"`, `skill_version: "0.1.0"`).

## 1. Check

- The offer must be approved or made (see **make-an-offer**), and the position open. `object_get` both.
- Confirm with the person: the candidate accepted, the start date, and who runs onboarding (default the hiring manager).

## 2. Fill the position

`position_fill` with `position_id`, `candidate_id`, `offer_id`, `start_date` (`YYYY-MM-DD`, default the position's) and `onboarding_owner_id` if not the hiring manager.

The result:

- a person record for the new colleague, made from the candidate (name and email only), linked `fills` the position;
- the offer marked accepted, the candidate marked hired and the position filled;
- an onboarding commitment ("Onboard the new <role> starting <date>"), owned by the onboarding owner and due on the start date.

Show the person each of these. For someone hired without recruitment (an internal move, a contractor), `position_fill` with `person_id` instead of the candidate and offer.

## 3. The onboarding plan

Follow **onboard-employee** for the new person's record:

- invite them to Crail with the right teams and roles (`identity_invite`), at a time the person chooses;
- agree the starter plan (equipment, accounts, access, first-week plan, policies, 30-day check-in) and record each item as a commitment with an owner and date, `subject_id` the new person;
- equipment that costs money goes through **procure-to-pay** if crail-finance is installed.

Keep personal data minimal, as **onboard-employee** says: no home address, personal contact details, salary, bank, identity or right-to-work details in Crail. They belong in the HR system.

## 4. Close the loop

When the starter plan is recorded, fulfil the onboarding commitment from step 2 (`commitment_fulfil`) with the plan's commitment ids as evidence, or leave it open until the first day if the person prefers. Other candidates for the same requisition: move them to `rejected` or `withdrawn` (**recruitment**) and set the requisition to `filled`.
