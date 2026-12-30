---
name: on-page-seo-audit
description: Audits one page against its target keyword and gives a prioritised fix list covering indexability, title and headings, intent match, content quality, images, internal links, structured data and page experience. Use when someone asks for an "on-page SEO audit", "check my page SEO", "on-page SEO checklist", "why is this page not ranking", "optimize this blog post for SEO", or pastes a URL and wants to know what to fix first.
license: MIT
---

# On-Page SEO Audit Checklist for One Page

An on-page audit looks at one URL and asks: can the search engine find and read it, does it clearly answer the search it targets, and is it the best answer a visitor could get? The result is a short list of fixes in order of impact, not a score out of 100.

## Before you start

- Get the URL and the one search it should rank for. If the user lists five unrelated keywords for one page, that is the first finding.
- Ask for Search Console access or an export of the page's queries. Real data beats guesses.
- Search the target term in the right country and note the top results. You will compare against them.

## Pass 1: can it be indexed?

Nothing else matters if this fails. Check in this order:

1. The page returns status 200, not a redirect or an error.
2. No `noindex` in the robots meta tag or in an `X-Robots-Tag` response header.
3. The robots.txt file does not block the URL.
4. The canonical tag points to the page itself, or to the version you want indexed.
5. The main content is in the HTML the search engine renders. If text loads only after a click or from a script that fails, it may not be seen. Use the URL Inspection tool's live test and view the rendered HTML.
6. Search Console's URL Inspection shows the page as indexed, and the chosen canonical matches the user's.

If any of these fail, stop and report it first. See page-indexing-fixes.

## Pass 2: does it match the search?

- Compare the page type and angle to what ranks (see serp-intent-analysis). A mismatch here outweighs every small fix below.
- Is the main answer near the top? A visitor should see within the first screen that they are in the right place.
- Does it cover what the top results cover, and add something they lack: first-hand experience, original photos, data, a tool, clearer steps, an honest comparison?
- Is it accurate and current? Outdated prices, steps or screenshots hurt trust.
- Is it clear who wrote it and why they can be trusted, for topics where that matters (health, money, legal, safety)?

## Pass 3: on-page elements

| Element | What good looks like |
| --- | --- |
| Title tag | Unique, leads with the topic, gives a reason to click (see title-tag-and-meta-description) |
| H1 | One clear main heading that matches the topic |
| Subheadings | H2 and H3 follow a logical outline, and read like the questions people ask |
| URL | Short, readable, words separated by hyphens; do not change an established URL just for keywords |
| Body | Uses the terms and related ideas a real expert would use, without stuffing |
| Images | Descriptive file names, alt text that describes the image for someone who cannot see it, sizes suited to the layout, modern formats where supported |
| Internal links in | Important related pages link to this page with descriptive anchors |
| Internal links out | The page links to the next step a visitor needs |
| Structured data | Valid markup that matches visible content, where a type fits (see structured-data-markup) |

## Pass 4: page experience

- Check the page on a phone. Text readable without zoom, buttons easy to tap, no pop-up that covers the content on arrival.
- Run a page speed test and note the Core Web Vitals for the page or its group in Search Console. Report big problems (very slow main content, layout that jumps, slow response to taps). Do not chase a perfect lab score.
- HTTPS everywhere, no mixed content warnings.

## Prioritising the findings

Rank each finding by impact and effort:

1. **Blockers:** anything from pass 1.
2. **Intent and quality gaps:** wrong page type, missing core sections, outdated content.
3. **Clarity fixes:** title, H1, headings, first screen.
4. **Support:** internal links, images, structured data, speed.

Write each finding as: what is wrong, why it matters for this page, the exact fix, and how to check it is done. "Add alt text" is weak. "The three product photos have empty alt text; describe each, for example 'stainless pour over kettle with gooseneck spout'" is useful.

## Things not to report as problems

- Keyword density targets. There is no fixed density to hit.
- A word count below a competitor's, on its own. Length follows the need.
- Missing meta keywords.
- Every warning a tool prints. Filter them through judgement.

## Before touching the page

The audit is read only. Present the ranked list and agree with the user which fixes to make. Ask before you edit content, change the URL, add markup, or alter templates that affect many pages.
