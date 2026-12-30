---
name: search-console-performance-report
description: Reads the Google Search Console Performance report correctly and turns it into a short monthly SEO report, explaining clicks, impressions, CTR and average position, filters, date comparisons, regex, brand versus non-brand, and the data's known gaps. Use when someone asks "how do I read Google Search Console", "what does average position mean", "make an SEO report from GSC", "why do my query totals not add up", "Search Console regex for non-brand", or wants a monthly search performance summary.
license: MIT
---

# How to Read the Google Search Console Performance Report

The Performance report is the closest thing to ground truth about how a site appears in a search engine's results. It is also easy to misread. This skill explains what each number really measures, how to slice it, and how to write a report a business owner can act on.

## Access and scope first

- Ask which property the user has: a **domain property** covers all protocols and subdomains; a **URL-prefix property** covers only that exact prefix. Reports from the two can differ.
- Ask which search type to look at. The report defaults to Web; Image, Video and News are separate, and Discover has its own report.
- Note the date range. The report keeps about 16 months of data, and the last day or two are usually incomplete. End a report a few days before today.

## What the four numbers mean

- **Clicks:** clicks on a search result that took the user to a page outside the search engine. A click that starts a new search inside the results page does not count. Some features count differently; check the help page for the feature in question.
- **Impressions:** how often a link to the site appeared on a page of results the user loaded. For normal results the user does not need to scroll down to it for it to count, but a result on page two only counts if the user opened page two. Carousels and some other features have their own rules.
- **CTR:** clicks divided by impressions.
- **Average position:** the average of the site's topmost position each time it appeared. It is not a rank tracker. A page shown at position 3 for one query and 40 for another averages to a number that describes neither.

Two rules follow from this. Always read position at the query level, not site wide. And when impressions rise sharply from new low-ranking queries, the average position worsens even if no ranking dropped.

## Why totals do not add up

The chart totals include all data. The query table hides queries that are too rare or private, to protect users, so the sum of rows in the Queries tab is usually below the chart total. Very long-tail sites can see a big gap. This is expected; mention it in reports so nobody thinks data is lost.

Grouping also matters. By property, a query that shows two of the site's pages counts one impression. By page, each page counts its own. Totals per page can therefore exceed property totals.

## Slicing the data

- **Compare mode:** use the date picker's compare tab. Compare equal-length periods, and year over year for seasonal businesses.
- **Filters:** query, page, country, device, search appearance. Combine them to answer one question at a time ("mobile clicks from the UK for the pricing page").
- **Regex filters** use RE2 syntax. Useful patterns:

```text
Brand terms (replace with the real brand and its misspellings):
(?i)acme|acmee|acme tools

Question queries:
^(how|what|why|when|where|which|who|can|does|is|are)\b

Blog section pages (page filter):
/blog/
```

Use "does not match regex" with the brand pattern to see non-brand performance, which is the better measure of SEO work.

- **Exports:** the interface export is capped (about a thousand rows per table). For more rows, use the API, a connector to a sheet or dashboard tool, or the bulk export to a data warehouse.

## Building the monthly report

Keep it to one page. A useful layout:

1. **Headline:** clicks and impressions for the month versus the previous month and the same month last year, non-brand split out.
2. **What moved:** top five queries and top five pages by gained clicks, and by lost clicks, each with a one-line reason if known.
3. **Opportunities:** queries with high impressions and low CTR near the top of page one (see low-ctr-query-fixes), and pages in positions roughly 8 to 20 for valuable queries.
4. **Health:** anything new in the Page indexing, Core Web Vitals, Manual actions and Security issues reports.
5. **Actions:** what was done last month, what is planned next.

## Reading changes honestly

- A drop on one day may be a data delay or a reporting issue. Check the report's annotations and the search engine's status dashboard before raising an alarm.
- Weekday and weekend patterns are normal for many sites. Use weekly or monthly views for trends.
- A change in clicks with flat impressions points at CTR: title, snippet, or result features. A change in impressions points at rankings, indexing, or demand.
- For a serious drop, use traffic-drop-diagnosis.

## Boundaries

Reading the report is read only. Do not add or remove users from the property, change settings, submit sitemaps, or request removals unless the user asks for that specific action and confirms it. Keep exported data private; it can reveal business information.
