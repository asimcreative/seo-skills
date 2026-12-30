---
name: keyword-cannibalization-fix
description: Finds pages on one site that compete for the same search and fixes it by merging, redirecting, re-targeting, canonicals or internal links, with proof from Search Console before and after. Use when someone says "two of my pages rank for the same keyword", "my ranking keeps swapping between pages", "keyword cannibalization", "how to check keyword cannibalization in Search Console", "duplicate blog posts on the same topic", or rankings for a term bounce up and down for no clear reason.
license: MIT
---

# Find and Fix Keyword Cannibalization

Cannibalization is when several pages of the same site target the same need, and the search engine keeps switching which one to show, or shows none of them well. Not every overlap is a problem. Two pages showing for one query is fine when they serve different intents, or when the site holds two strong positions. The fix is only needed when the overlap costs clicks.

## Confirm it is real

Use Search Console, Performance report, for the last 3 to 6 months.

1. Filter by the query (exact match, or a regex for close variants).
2. Open the Pages tab. List every URL with impressions for that query.
3. Switch the chart to a daily view with the position line. Add a page filter for each URL in turn. If the URLs take turns, each holding the query for a few days or weeks, that swapping is the classic sign.
4. Check whether the pages answer the same need. Read both. If one is a buying page and one is a guide, they may be serving different searches that share a phrase.

Real cannibalization needs both: the same intent, and a measurable cost such as swapping, both stuck on page two, or the weaker page outranking the better one.

False alarms to rule out:

- A query with tiny impressions spread over many pages. Not worth fixing.
- Site links or a second result directly under the first. That is a good outcome.
- A category page and its products. They are meant to coexist.

## Choose the fix

| Situation | Fix |
| --- | --- |
| Two pages say the same thing, one is clearly better | Merge the useful parts into the better page, 301 redirect the other to it |
| Both pages have value but overlap | Re-target one: change its focus, title and headings to a different, real need |
| One page should rank, the other must stay for users (for example, a print version or a filtered list) | Keep it, add a canonical tag pointing to the main page, or noindex it |
| Several thin posts on one topic | Combine them into one complete guide and redirect the rest |
| The wrong page wins because the site links to it more | Change internal links and anchors to point to the intended page |

Pick the main page by evidence: more clicks over the period, more external links, better match to the intent, and the cleaner URL. Do not pick by date or by which one someone likes more.

## Doing a merge well

1. Copy every unique useful section, image, example and question from the losing page into the main page. Keep facts current.
2. Update the main page's title and headings to cover the merged scope.
3. Put a 301 redirect from the old URL to the main URL. Not to the home page.
4. Update internal links across the site to point straight to the main URL, so they do not go through the redirect.
5. Remove the old URL from the XML sitemap.
6. In Search Console, inspect the main URL and request indexing.

## Re-targeting instead of merging

When both pages should exist, make the difference obvious to people and to the search engine:

- Give each a different primary keyword and intent, recorded in the keyword map.
- Rewrite titles and the H1 so they no longer read as twins.
- Remove the sections that duplicate each other, and link between the pages with clear anchors ("pricing details", "setup guide").

## Measure the result

Write down before the change: the query, each URL's clicks, impressions and average position, over a fixed period. Compare the same length of time after the change, starting a couple of weeks after the redirect so the engine has time to process it. Report the combined clicks for the query, not only the position of one URL. Expect noise; one week is not proof.

## Mistakes that make it worse

- Redirecting to a page that does not cover the old page's content. Visitors bounce and the signals do not carry over well.
- Using canonical tags between pages that are not near duplicates. The engine may ignore them.
- Deleting a page with external links without a redirect.
- Fixing every overlap the tool flags. Many are harmless.

## Get approval

Merging, redirecting and noindexing change live pages and can drop traffic if wrong. Show the user each proposed change with the evidence and the expected effect, and wait for a clear yes before editing content, adding redirects or changing tags. Back up the old page content first.
