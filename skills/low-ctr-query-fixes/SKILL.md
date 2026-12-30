---
name: low-ctr-query-fixes
description: Finds queries and pages that get many impressions but few clicks for their position, works out why from the live results page, and rewrites titles, snippets or content to win more clicks, with a fair before and after test and a script that ranks the opportunities. Use when someone asks about "high impressions low clicks", "low CTR in Search Console", "how to improve click-through rate", "my page ranks but nobody clicks", or wants quick SEO wins from rankings they already have.
license: MIT
---

# Fix Low CTR in Search Console: High Impressions, Low Clicks

A page in the top few results that few people click is losing traffic it has already earned. Often the cause is a title that does not match the query, a snippet that says nothing, or a results page crowded with other features. Some low CTR cannot be fixed and should be left alone. This skill separates the two.

## Get the right export

From Search Console, Performance report, last 3 months, Web search:

1. Turn on all four metrics.
2. Export the Queries table, and separately the Pages table. For query and page together, filter by one page at a time, or use the API, which can return query and page in one table.
3. Remove brand queries with a regex filter. Brand CTR is naturally high and distorts the picture.

The script [ctr-opportunities.mjs](ctr-opportunities.mjs) reads a Queries export (CSV) and lists rows where CTR is low compared with other queries at a similar position on the same site. Run it with `node ctr-opportunities.mjs Queries.csv`. Optional arguments set the minimum impressions (default 100) and the ratio below the band median that counts as low (default 0.5): `node ctr-opportunities.mjs Queries.csv 50 0.6`. It uses the site's own numbers as the baseline, because CTR by position varies a lot between industries and result layouts, and published averages do not fit every site. A band needs at least five queries to get a baseline, so small sites may see few results; lower the minimum impressions, and treat the output as a shortlist to check by hand. The script expects numbers with a dot as the decimal mark (1.5, not 1,5); if the export uses commas for decimals, convert it first.

## Shortlist

Keep queries that are:

- At an average position of about 1 to 10. Below that, the fix is ranking, not clicks.
- Well below the site's own median CTR for that position band.
- Worth something: they match a page that serves the business.
- Big enough to matter: enough impressions that a better CTR would change real clicks.

## Find the cause on the results page

Search each query in the right market and look at the page as a searcher would:

| What you see | Likely cause | Fix |
| --- | --- | --- |
| Your title does not contain the words of the query | The page ranks for a variant the title ignores | Rewrite the title around the query wording |
| Your title was rewritten by the engine | Your own title fits the query poorly | Make it shorter and more descriptive of the page |
| Your snippet is a random sentence from the page | No good summary near the top | Write a clear opening paragraph and meta description |
| Competitors show stars, prices, images, dates | Their results look richer | Add valid structured data where eligible, add a strong image |
| An answer box or summary answers the question | The searcher got the answer without clicking | Accept lower CTR, or target the follow-up need |
| Ads, map pack or shopping results fill the top | Your result sits low on the screen | Little to fix in the snippet; judge by clicks, not CTR |
| Average position is good but only for a few impressions | Position is unstable | Fix ranking stability, not the title |
| Wrong page of yours shows for the query | Cannibalization or weak targeting | See keyword-cannibalization-fix |

## Rewrite with intent in mind

- Put the searcher's own words at the start of the title.
- Answer the "why this one" question: a format, a scope, a proof point, or freshness that is real.
- Make the first sentence of the page a direct answer, so the snippet the engine picks is useful.
- Keep promises honest. A clickbait title that the page does not back up raises clicks and then bounces.

See title-tag-and-meta-description for title and description craft.

## A fair test

CTR depends on position, so comparisons must hold position roughly steady.

1. Record for each changed page: the main queries, impressions, clicks, CTR and average position over the 28 days before the change.
2. Note the change date. Request indexing in URL Inspection to speed up the recrawl.
3. Search the query after a few days to confirm the new title shows.
4. Compare the 28 days after the new title appeared with the 28 days before.
5. Judge success only if average position stayed within about a position of the baseline. If position moved, the CTR change is not a clean result.

Change one group of pages at a time so you can tell which edits helped. Keep a log of every version.

## Do not chase these

- Image, video or news search CTR with the same rules. Layouts differ.
- Queries with only a handful of impressions. The numbers are noise.
- Queries where the site appears for an unrelated meaning.

## Approval

Title and content edits change live pages. Present the shortlist with the cause and the proposed rewrite for each, and only publish the changes the user approves. Record the old versions for rollback.
