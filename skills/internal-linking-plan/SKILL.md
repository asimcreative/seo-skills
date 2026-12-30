---
name: internal-linking-plan
description: Plans and audits the links between pages on one site so important pages get found, crawled and understood, covering hub and pillar pages, orphan pages, anchor text, click depth, broken internal links and a list of links to add. Use when someone asks for an "internal linking strategy", "which pages should I link to", "find orphan pages", "anchor text for internal links", "topic clusters", "pillar pages", or a new page gets no impressions because nothing links to it.
license: MIT
---

# Internal Linking Plan and Orphan Page Audit

Internal links are how visitors and crawlers move through a site. They tell the search engine which pages the site considers important and what each page is about, through the anchor text. They are one of the few ranking inputs the site owner fully controls, and they are often neglected after a site grows past a few dozen pages.

## What you need

- A crawl of the site: every URL, the links between them, and their anchor text. A desktop crawler, a CMS plugin export, or a small script on a small site all work.
- The list of priority pages: the ones that make money or leads, and the targets from the keyword map.
- Search Console's Links report (internal links per page) and the Performance report per page.
- The XML sitemap, to compare against what the crawl finds.

## Audit: the five things to measure

1. **Orphan pages.** URLs in the sitemap or in Search Console that no crawled page links to. The crawler cannot find them from the home page, and visitors never will.
2. **Click depth.** How many clicks from the home page each page needs. Priority pages buried deep get less attention. Note the ones beyond three or four clicks.
3. **Links to priority pages.** Count internal links pointing to each priority page. A key service page with two internal links while an old news post has fifty is a sign of an upside-down site.
4. **Anchor text.** Group anchors pointing to each page. "Click here", "read more" and bare URLs say nothing about the target. One page reached by five different topics in its anchors may be confusing the search engine.
5. **Broken and redirected links.** Internal links that hit 404s or go through redirects. Fix them to point directly at the final URL.

## Crawlable links only

The search engine reliably follows links written as an `a` element with an `href` attribute pointing to a real URL. These may not be followed:

```html
<span onclick="location.href='/pricing/'">Pricing</span>
<a href="javascript:void(0)" onclick="goTo('pricing')">Pricing</a>
```

Use a normal link instead:

```html
<a href="/pricing/">See pricing plans</a>
```

Adding `rel="nofollow"` to internal links does not save "crawl budget" or push value elsewhere. Leave internal links followable unless there is a specific reason.

## Plan: hubs and clusters

From the keyword map, take each parent topic and its children:

- The **hub** page covers the broad topic and links to every child page with descriptive anchors.
- Each **child** page links back to the hub and to its closest siblings where it helps the reader.
- Priority pages get links from high-traffic pages that relate to them. Find those with Search Console: sort pages by clicks, then find the ones on related topics.
- Navigation and footer links help, but a contextual link inside body text, next to relevant words, tells the reader and the engine more.

## Writing anchors

- Describe the target page in a few natural words: "freelance invoice template", "how we price website projects".
- Vary the wording across the site naturally. Do not force the exact keyword into every anchor.
- Do not link the same target twice in one paragraph or link every mention.
- Make the anchor make sense out of context; screen reader users often move through links on their own.

## Output: the link list

Deliver a sheet the user or an editor can work through:

```text
Source URL | Where on the page (section or sentence) | Anchor text | Target URL | Reason
/blog/first-client-tips/ | paragraph on sending the first bill | freelance invoice template | /templates/invoice/ | priority page, only 2 internal links
```

Order the list by the value of the target page, then by the traffic of the source page.

## Checking the work

Crawl again after the links are added. Confirm orphan count is down, priority pages gained links, and no new broken links appeared. Watch impressions for the target pages over the following weeks. Internal links are rarely the only cause of a change, so report them as one factor.

## Before editing pages

Adding links means editing live content and sometimes menus and templates. Share the link list and get the user's OK before making edits, especially sitewide changes to navigation or footers, which affect every page at once.
