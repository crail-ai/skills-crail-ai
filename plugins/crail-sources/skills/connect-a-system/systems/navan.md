# Navan

Category: Expenses, spend and procurement · Comes in as: expense_claim · Field map: [navan.json](navan.json) · [All systems](INDEX.md)

## What matters here

Navan (formerly TripActions) holds business travel bookings and, where Navan Expense is used, card and out-of-pocket expenses. Crail brings in the spend as expense claims linked to the traveller, so travel cost shows against budgets and cost centres. Itineraries themselves stay in Navan.

## Read

If your assistant has a Navan connector, read with the person's own access; travel and finance admins see the whole company. Say which parts were covered.

| Navan object | Crail type | Key fields |
|---|---|---|
| Booking (flight, hotel, car, rail) | expense_claim (`travel` or `accommodation`) | booking id, vendor, total amount, currency, booking date, travel dates, cost centre or department, booking status, traveller email |
| Expense (Navan Expense) | expense_claim | transaction id, merchant, amount, currency, date, category, policy status, user email |

Status: booked or pending approval → submitted; approved or completed → approved; reimbursed → paid; cancelled or rejected → rejected (keep cancelled bookings only if they carry a fee).

## Changes since last time

Cursor: the booking or transaction's last-modified time where available; otherwise booking date with a look-back window covering changes and cancellations.

## Without a connector

A travel or finance admin can download booking and expense reports as CSV from the reporting area (names vary by plan and version). Run `import_analyse` on each file and confirm the mapping.

## Matching

- expense_claim: the tool's own id as `external_id`; never match claims by amount and date alone.
- claimant: traveller or user email to a person already in Crail; never create people from Navan.
- Travel dates, destinations and passport details are personal and not needed; leave them out.

## Field authority (coexist)

Navan should own bookings, fares and expense approval. Crail can own budgets and any commitments (for example a trip approved against a customer project).

## Reconcile

- Counts: bookings and expenses in the period.
- Totals: `amount` per currency, compared with the travel and card entries in accounting.

## Edge cases

- Changed bookings can create several records (original, exchange, refund); keep each with its own id and sign.
- Unused tickets and credits are not spend until used; leave them out unless asked.
