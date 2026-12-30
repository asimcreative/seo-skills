---
name: content-refresh-plan
description: Finds older pages that are losing clicks or never reached their potential in Search Console, decides whether to update, merge, redirect or leave each one, and writes the update plan with a way to measure it. Use when someone asks "which old blog posts should I update", "content decay", "my old posts are losing traffic", "content refresh", "content pruning", "should I delete old blog posts for SEO", or wants more from existing content before writing new pages.
license: MIT
---

# Content Refresh Plan: Update, Merge or Prune Old Blog Posts

Updating a page that already has some search visibility is often faster than ranking a new one. The work is in choosing the right pages and making changes that matter to readers, not changing a date and a few words. This skill covers the selection, the decision for each page, and the follow-up.

## Pull the data

From Search Console, Performance report, Pages tab:

1. Compare the last 3 months with the same 3 months a year earlier, if the site is old enough. This removes most seasonal effects. If not, compare with the previous 3 months and say that seasonality may affect it.
2. Export pages with clicks, impressions, CTR and position for both periods.
3. Add any analytics data the user has: conversions or leads per page.

From the site: the publish or last update date of each page, and its word count or type, from a crawl or the CMS.

## Find the candidates

Sort pages into these buckets:

| Bucket | Sign | Usual action |
| --- | --- | --- |
| Decaying | Clicks down a lot year on year, impressions also down | Update and expand |
| Slipping CTR | Impressions steady, clicks down | Check what changed on the results page, rewrite title and intro |
| Striking distance | Average position roughly 8 to 20 for a valuable query | Improve depth and internal links |
| Outdated | Facts, prices, screenshots or steps no longer true | Correct, even if traffic is fine |
| Overlapping | Two or more pages on the same need | Merge (see keyword-cannibalization-fix) |
| Dead weight | No impressions for a long time, no links, no business use | Improve, merge, or remove with a redirect |

The position band for striking distance is a working rule, not a law. Use the queries that bring business value, not just any query.

## Diagnose before you edit

For each chosen page, search its main query and compare with what ranks now. Ask:

- Did intent shift? A query that once showed guides may now show tools or videos.
- Did a competitor publish something clearly better or fresher?
- Did the page lose internal links in a redesign?
- Is the page now partly wrong?
- Did a results page feature (an answer box, a video row, ads) push all normal results down? That reduces clicks without any fault in the page.

Write the cause next to the page. The update follows from the cause.

## What a real refresh includes

- Correct every outdated fact and check sources again.
- Add what the current top results cover that the page lacks, and the user's own unique input (new data, new examples, photos).
- Cut sections that no longer help. Shorter can be better.
- Improve the first screen so the answer is clear at once.
- Update the title and description if they no longer match the queries the page gets.
- Add internal links from newer related pages.
- Change the visible updated date only when the content changed meaningfully. Changing dates without real changes misleads readers.
- Keep the same URL. Changing it adds risk for no gain.

## Pruning with care

Removing pages can help when they are thin, wrong or duplicated, but it is easy to delete something that brings leads or links.

- Before removing any page, check its clicks over 12 months, its external links (from a backlink tool or the Links report), and whether it gets conversions.
- Prefer merge plus redirect to plain deletion when there is any value.
- Use a 404 or 410 only for pages with no value and no relevant redirect target.

## Measuring

Log each refresh: URL, date, what changed, the main queries, and the baseline clicks and position. Review after enough time for recrawl and settling; for most sites a month or two is a fair first look. Compare equal periods and note seasonality.

## Approval

Show the user the bucket list and the plan for each page before changing anything. Updates to live content, redirects and removals need their explicit go ahead, one batch at a time. Keep a copy of every page before editing it.
