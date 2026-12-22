# AI usage exports: what to look for

Vendors change their admin consoles and exports often, and what is available depends on the plan. Look for columns with these meanings; the names will differ. If a meaning is missing, leave the field empty and say so.

| Crail field | Look for | Notes |
|---|---|---|
| `vendor` | the console's product name | lower case, as registered |
| `plan` | plan, tier, subscription, licence type | for example team, business, enterprise |
| `seats` | seats purchased, licences, assigned seats | purchased if both are shown; say which |
| `active_users` | active users, users with activity in the period | use the vendor's definition and period; never infer it from logins or messages yourself |
| `monthly_cost` | billing page or invoice | annual plans: divide by 12 and say so |
| `currency` | billing currency | ISO 4217 |
| `team` | group, workspace, cost centre | only when seats are bought or charged per team |
| `renews_on` | renewal date, term end | |

## Typical shapes

- **Member or seat list:** one row per person with a last-active date. Count rows for seats and rows active within the period for active users, then discard the list.
- **Usage summary:** totals per day or month. Use the vendor's active-user figure for the period.
- **API or token usage:** spend per project or key. This is model provider usage, not seats: record it as its own `ai_subscription` (plan "API") with `monthly_cost` and no seats.

## Leave out

Names, email addresses, user ids, prompts, conversation titles, file names, per-person message or token counts, IP addresses and device details.
