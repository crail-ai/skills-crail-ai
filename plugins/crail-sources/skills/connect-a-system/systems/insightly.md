# Insightly

Category: CRM and sales · Comes in as: company, person, deal, project · Field map: [insightly.json](insightly.json) · [All systems](INDEX.md)

## What matters here

Insightly keeps Organisations, Contacts, Opportunities and, unusually for a CRM, Projects that deliver what was sold. Bring in all four: projects become Crail projects linked to their customer, so delivery commitments sit next to the deal that created them.

## Read

If your assistant has an Insightly connector, read with the person's own sign-in; record visibility follows their permissions and team.

| Insightly object | Crail type | Key fields |
|---|---|---|
| Organisation | company | ORGANISATION_NAME, WEBSITE, ADDRESS_BILLING_COUNTRY / STREET / CITY / POSTCODE, OWNER_USER_ID |
| Contact | person (`customer_contact`) | FIRST_NAME, LAST_NAME, EMAIL_ADDRESS, PHONE, TITLE, ORGANISATION_ID |
| Opportunity | deal | OPPORTUNITY_NAME, OPPORTUNITY_STATE (OPEN, WON, LOST, ABANDONED, SUSPENDED), STAGE_ID, BID_AMOUNT, BID_CURRENCY, PROBABILITY, FORECAST_CLOSE_DATE, links to organisation |
| Project | project | PROJECT_NAME, STATUS (NOT STARTED, IN PROGRESS, DEFERRED, CANCELLED, COMPLETED), STARTED_DATE, COMPLETED_DATE, OPPORTUNITY_ID, links to organisation |

Ids such as ORGANISATION_ID and OPPORTUNITY_ID are the `external_id`.

## Changes since last time

Cursor: `DATE_UPDATED_UTC`. Insightly's API has a search with an updated_after_utc style filter on most objects; where the connector exposes it, read records updated after the cursor `source_status` shows. Otherwise re-read in full and let unchanged records be skipped.

## Without a connector

Export each object to CSV (typically from System Settings → Export Data, or a list view's export; names vary by plan and version). Run `import_analyse` on organisations first, then contacts, opportunities and projects.

## Matching

- company: domain of WEBSITE, then name (to review).
- person: email.
- deal and project: id only; deals link with `deal_with`, projects with `for_customer` to the organisation.
- Opportunity stage: WON → won, LOST or ABANDONED → lost; open ones map their pipeline stage to lead, qualified, proposal or negotiation.
- Project status: NOT STARTED → planned, IN PROGRESS → active, DEFERRED → on_hold, COMPLETED → done, CANCELLED → cancelled.

## Field authority (coexist)

Insightly should own opportunity stage, amount and forecast date, and project status and dates. Crail can own commitments made inside a project, decisions and agreements.

## Reconcile

- Counts: organisations, contacts, open opportunities, open projects.
- Totals: open pipeline (BID_AMOUNT of open opportunities) per currency.

## Edge cases

- BID_AMOUNT may be per unit with a BID_TYPE (fixed, per hour, per month) and a BID_DURATION; multiply out before totals and say so.
- Links between records sit in a LINKS list rather than plain fields; read it to find the organisation.
- SUSPENDED opportunities are neither open nor closed; ask the person how to treat them.
