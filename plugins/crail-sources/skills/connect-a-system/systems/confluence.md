# Confluence

Category: Files, documents and data · Comes in as: note · Field map: [confluence.json](confluence.json) · [All systems](INDEX.md)

## What matters here

Confluence holds what teams wrote down: meeting notes, decision logs, project pages, runbooks and policies. For Crail the valuable pages are those that record something that happened or was agreed (meeting notes, decision logs, retrospectives) and the pages that describe a project or customer. They come in as notes linked to the company, project or agreement they concern, so a colleague's assistant can find them. Policies and runbooks are usually better left in Confluence and linked.

## Read

If your assistant has a Confluence connector, read with the person's own Atlassian sign-in; space and page restrictions apply, so pages they cannot see are not imported. Agree the spaces (and, ideally, page labels such as "meeting-notes" or "decision") first.

| Confluence item | Crail type | Key fields |
|---|---|---|
| Page (meeting notes, decision log, project page) | note | id, title, space key, version.number, version.when (last updated), created date, labels, body |

Keep the body short: a summary plus the page link is usually enough, unless the person asks for the full text.

Decisions found on a page (a decision log table, or the Confluence decision macro) are not recorded as Crail decisions automatically. Show them to the person; with their agreement record each through `decision_request` and `decision_resolve`, citing the page. Actions with an owner and a due date can likewise be proposed as commitments with `commitment_create`.

## Changes since last time

Cursor: the page's last-updated time (version.when). Ask for pages in the agreed spaces updated after the cursor; Confluence's search language (CQL) supports a lastmodified filter, which connectors may expose. A higher version number means the page changed.

## Without a connector

A space admin can export a space to HTML or PDF, or single pages to Word or PDF (from the page's more-actions menu or space settings; names vary by plan and version, and Cloud and Data Center differ). Attach the files and run `import_analyse` on any page tables.

## Matching

- note: page id as `external_id`; linked with `about` to the company (by name or domain mentioned), project or agreement, confirmed with the person.
- Pages from Confluence and notes from a meeting assistant about the same meeting: link them, do not merge.

## Field authority (coexist)

Confluence owns the page. Crail owns the decisions and commitments recorded from it, with the page as evidence.

## Reconcile

- Counts: pages in the agreed spaces and labels versus notes created.

## Edge cases

- Page trees can be large; never import a whole site; work space by space with the person.
- Templates and empty "meeting notes" pages: skip pages with no content beyond the template.
- Archived spaces and pages: leave out unless asked.
- Personal data in meeting notes (names of candidates, health or performance matters): leave out and say why.
