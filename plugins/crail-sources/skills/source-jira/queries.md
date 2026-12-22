# Jira: what to read

## Projects

All projects the person names: id, key, name, lead (account id and, if visible, email), archived, project category.

## Promise issues

Use a JQL search such as:

```
project in (<KEYS>) AND duedate is not EMPTY AND statusCategory != Done
  AND (labels = customer-commitment OR issuetype = Milestone)
ORDER BY updated ASC
```

Replace the last condition with the rule the person gives you. On re-runs add `AND updated >= "<cursor>"` and drop the `statusCategory` filter, so issues that were finished since the last run are seen and their commitments closed.

Fields: key, summary, issuetype, status, statusCategory, assignee (account id, display name, email if visible), duedate, resolutiondate, labels, fixVersions (name, releaseDate), updated, and the customer field if the site has one.

Leave out: descriptions, comments, attachments, watchers and work logs.

Incremental field: `updated` (store the largest value as the cursor).

If an assignee's email is hidden by their Atlassian privacy settings, ask the person who owns the item instead of guessing.

## Reconcile

- Projects: count, against the Jira project list.
- Promises: count of open issues matching the rule, against open commitments with `details.jira` set for the same projects.
- Due dates: every open commitment's `due` equals its issue's `duedate`.
