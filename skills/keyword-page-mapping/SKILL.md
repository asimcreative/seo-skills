---
name: keyword-page-mapping
description: Groups a keyword list into clusters that one page can answer, using search results overlap, then assigns each cluster to one existing or planned URL so pages do not compete with each other. Use when someone has a big keyword export and asks "how do I group these keywords", "keyword clustering", "which page should target which keyword", "make a keyword map", "content plan from keywords", or is planning site structure for a new site or section.
license: MIT
---

# Keyword Clustering and Keyword-to-Page Mapping

A keyword map says, for every target search, which single URL is meant to rank for it. It stops two pages from fighting over the same term, shows gaps where a page is missing, and gives writers a clear target. The hard part is deciding which keywords belong together.

## Inputs to collect

- The keyword list, with any volume and intent notes already made. If there is none yet, run the keyword-research skill first.
- A list of the site's live URLs with their titles. A crawl export, the sitemap, or the pages report from Search Console all work.
- For each existing page, the queries it already gets impressions for (from Search Console, filtered by page). This shows what the search engine already thinks each page is about.

## The grouping rule

Two keywords belong on the same page when the search engine shows mostly the same results for them. Meaning alone is not enough: "laptop bag" and "laptop backpack" sound close but may show different products, while "how to tie a tie" and "tie knot steps" are the same need.

How to test it:

1. Search both terms in the target market.
2. Count how many of the top ten URLs appear in both.
3. Use a working threshold, not a law. A practical one: four or more shared URLs, same page. One to three, a judgment call based on intent and page type. None, separate pages. Tell the user the threshold you used.

Paid tools can do this overlap check in bulk. Without them, check by hand for the larger groups and use judgment for the long tail, where most terms clearly fall under a parent.

## Building the map

Work in a sheet with one row per keyword. A starting layout is in [keyword-map-template.csv](keyword-map-template.csv).

1. Sort keywords so likely groups sit together, then assign each a cluster name.
2. Pick the **primary keyword** of each cluster: the one that best states the need, usually the highest volume term that matches the dominant intent.
3. Decide the page type from the results (see serp-intent-analysis).
4. Assign a URL. Prefer an existing page that already gets impressions for the cluster. Only plan a new URL when no page fits.
5. Mark each cluster as one of: keep (page is fine), improve (page exists, needs work), create (no page), merge (two pages serve it today).
6. Connect clusters into parent and child topics. A broad cluster ("email marketing") becomes a hub page that links to narrower ones ("email subject lines", "welcome email examples"). This feeds the internal-linking-plan skill.

## Checks before you hand it over

- Every cluster has exactly one URL. Search the sheet for any URL listed under two clusters with the same intent; that is planned cannibalization.
- No page is mapped to clusters with different intent (a product page should not also target "how does X work" questions that need a guide).
- Every "create" row has a reason: real demand, the site can offer something better than what ranks, and a business case.
- The structure is not too deep. A visitor should reach any mapped page in a few clicks from the home page.

## Worked example

Hypothetical keywords for a site that sells coffee equipment:

```text
Cluster: pour over coffee guide (informational, guide)
  pour over coffee ratio, how to make pour over coffee, pour over grind size
  URL: /guides/pour-over/ (exists, improve)
Cluster: pour over coffee makers (commercial, category page)
  pour over coffee maker, best pour over dripper, pour over set
  URL: /shop/pour-over/ (exists, keep)
Cluster: chemex vs v60 (comparison, article)
  chemex vs v60, v60 or chemex which is better
  URL: /guides/chemex-vs-v60/ (create)
```

"Pour over grind size" might deserve its own page if results show dedicated pages for it. Check before deciding; do not split by habit.

## Traps

- Clustering only by shared words. "Apple pie recipe" and "apple pie calories" share words but not intent.
- Making a page for every variant. Thin near-duplicate pages split signals and often get filtered out.
- Forcing a cluster onto the home page. The home page usually ranks for the brand and one broad term. Give specific services their own pages.
- Leaving the map in a file nobody opens. Add the target cluster to each page's brief and to the content calendar.

## Agreement before changes

The map is a plan. Renaming URLs, merging pages or deleting pages from it can lose traffic if done badly. Present the map, list every URL change it implies, and get the user's approval before any page is moved, merged or removed. Use the url-change-redirect-plan skill for the moves.
