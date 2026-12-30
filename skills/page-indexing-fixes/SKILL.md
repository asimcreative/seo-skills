---
name: page-indexing-fixes
description: Reads the Search Console Page indexing report and URL Inspection tool, explains each not indexed reason in plain words, decides which ones are a real problem, and fixes causes such as noindex, robots.txt blocks, canonical conflicts, soft 404s, server errors and thin duplicate pages. Use when someone asks "why is my page not indexed", "crawled currently not indexed", "discovered currently not indexed", "duplicate without user-selected canonical", "page not showing on Google", or pages are missing from search.
license: MIT
---

# Fix Pages Not Indexed in Google Search Console

Every site has pages that are not indexed, and most of them should not be: redirects, filtered URLs, old pages, duplicates. The skill is to find the pages that should be indexed but are not, understand the reason the search engine gives, and fix the cause rather than pressing "Request indexing" again and again.

## Start with the right pages

1. Make a list of URLs that must be indexed: money pages, key guides, new posts. Ideally this is the XML sitemap.
2. In the Page indexing report, filter to the submitted sitemap. That shows the status of the pages the site says matter, instead of every URL the crawler ever found.
3. For each "not indexed" reason, open the example URLs and check whether they belong in the must-index list. If none do, the reason is not a problem.

## The reasons, what they mean, what to do

Wording in the report changes over time; match by meaning if a label differs.

| Reason | Plain meaning | Usual fix if the page should be indexed |
| --- | --- | --- |
| Excluded by noindex tag | The page or its headers say do not index | Remove the noindex from the template, plugin setting or header |
| Blocked by robots.txt | Crawling is not allowed | Allow the path in robots.txt. A blocked page can still appear without content if linked, so use noindex, not robots, to keep a page out |
| Page with redirect | The URL redirects elsewhere | Normal. Link and list the final URL instead |
| Not found (404) | The URL returns 404 | Fine if the page is truly gone. If it moved, redirect it |
| Soft 404 | Returns 200 but looks empty or like an error | Add real content, or return a proper 404 or redirect |
| Server error (5xx) | The server failed when crawled | Check logs, hosting limits, firewall rules that block crawlers |
| Redirect error | The redirect is broken: a loop, a chain that is too long, or a redirect to a bad or empty URL | Point the URL in one hop to a working final page |
| Blocked due to unauthorized request (401) or access forbidden (403) | The crawler was asked to log in or was refused | Remove the login or firewall rule for public pages; private pages are right to stay out |
| Alternate page with proper canonical tag | A duplicate correctly points to another page | Normal, nothing to fix |
| Duplicate without user-selected canonical | The engine sees duplicates and none is marked | Add a canonical to the main version, cut duplicate URLs at the source |
| Duplicate, Google chose different canonical than user | Your canonical was not accepted | Make signals agree: internal links, sitemap, redirects and canonical all point to one URL; make the pages less alike if they are distinct |
| Crawled, currently not indexed | Crawled, judged not worth indexing for now | Improve the page's value and uniqueness, add internal links; thin or near-duplicate pages often sit here |
| Discovered, currently not indexed | Known but not crawled yet | Often a crawl priority issue: weak internal links, too many low-value URLs, slow server |
| Indexed, though blocked by robots.txt | Indexed from links alone; the engine cannot read the page | If it should be indexed, allow crawling. If it should be out, allow crawling and add noindex |

## Checking one URL properly

Use URL Inspection:

1. Look at "URL is on Google" or not, then at the details: the referring sitemap, last crawl, crawl allowed, indexing allowed, user-declared canonical and the engine-selected canonical.
2. Run "Test live URL" to see the current version, and view the rendered HTML and screenshot. Main content missing from the rendered HTML means a rendering problem.
3. After fixing, use "Request indexing" once. Repeating it does not help.

For a whole reason group, fix the cause, then click "Validate fix" in the report. Validation can take a while; it rechecks the examples.

## Quality reasons are not technical bugs

"Crawled, currently not indexed" on large numbers of pages is usually a signal that the site has many pages with little unique value: tag pages, near-identical location pages, product variants, auto-generated text. Fixes are editorial:

- Merge or remove weak pages, and stop generating them.
- Make the remaining pages clearly different and useful.
- Link important pages from strong pages.

Do not expect every page of a large site to be indexed. Focus on the ones that matter.

## Robots.txt and noindex: the classic mix-up

If you want a page out of the index, it must be crawlable so the engine can see the noindex. Blocking it in robots.txt as well hides the noindex, and the URL can stay listed. The order is: add noindex, wait until it drops out, then block crawling only if there is a crawl load reason.

## Proof of the fix

Write down for each fixed group: the reason, the count of affected must-index URLs, the cause, the change made and the date. Recheck the report and a sample of URLs with URL Inspection after a few weeks.

## Ask first

Changing robots.txt, meta robots tags, canonicals, redirects or sitemaps can remove many pages from search at once if done wrong. Explain the planned change and its reach (how many URLs, which templates) and get the user's go ahead before editing. Test on a few URLs before rolling out sitewide where possible.
