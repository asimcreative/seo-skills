---
name: traffic-drop-diagnosis
description: Works out why organic search traffic fell, step by step, separating tracking errors, seasonality, technical breakage, indexing loss, algorithm updates, results page changes and lost rankings, then writes a recovery plan. Use when someone says "my organic traffic dropped", "why did my Google traffic drop", "SEO traffic down", "lost rankings overnight", "was I hit by a Google update", "clicks fell in Search Console", or panics after a site migration or redesign.
license: MIT
---

# Diagnose a Sudden Drop in Organic Search Traffic

A traffic drop has a cause, and most causes leave a fingerprint in the data. The order of checks matters: the cheapest and most common causes come first, and many "SEO disasters" turn out to be a broken analytics tag or a normal holiday dip. Stay calm, collect evidence, and do not change the site until the cause is clear.

## Questions for the user

- When exactly did it start? A date, not "recently".
- Which numbers dropped: analytics sessions, Search Console clicks, sales, or all of them?
- What changed on the site in the weeks before: redesign, new theme or plugin, migration, new domain, URL changes, hosting move, content deleted, robots or noindex changes, consent banner?
- Is the drop on the whole site or on some pages, a country, a device?
- Do they have Search Console and analytics access you can read?

## Step 1: is it real?

- Compare analytics with Search Console clicks for the same dates. If analytics dropped but Search Console clicks did not, the problem is tracking: a removed tag, a new consent setup, a filter, or a property change. Not SEO.
- Check that Search Console is not just showing incomplete recent days.
- Look at the same period last year. A dip that repeats every year is seasonal demand.
- Ask whether only impressions or average position moved while clicks held steady. Changes in how results are served or how data is counted can shift those numbers with no real loss of visitors. Clicks and conversions are the numbers that matter here.

## Step 2: shape of the drop

Draw clicks and impressions by day for 16 months, then by week.

| Shape | Points to |
| --- | --- |
| Sudden cliff on one day, whole site | Technical: noindex, robots block, server errors, redirect loop, DNS or hosting, removed pages, manual action |
| Sudden fall on some page types | A template change, a broken section, a URL change for that section |
| Step change over a week or two, many pages | Often a search algorithm update; compare with the dates the search engine publishes |
| Slow decline over months | Content decay, stronger competitors, shifting intent, results page changes |
| Impressions flat, clicks down | CTR loss: new result features, title rewrites, a competitor's richer result |
| Impressions and clicks down together | Ranking or indexing loss, or falling demand |

## Step 3: technical checks for a cliff

Work through these quickly:

1. Fetch key pages yourself. Status 200? Any `noindex` in the HTML or headers?
2. Read robots.txt now and compare with an older copy (a web archive or version control).
3. Search Console: Page indexing report for a jump in excluded pages; Manual actions; Security issues; crawl stats for a rise in server errors or a fall in crawled pages.
4. URL Inspection on a few lost pages: is the page indexed, and which canonical was chosen?
5. After a migration: test old URLs. Do they 301 to the right new URL in one hop? See url-change-redirect-plan.

## Step 4: which pages and queries lost

In the Performance report, compare the drop period with an equal period before:

- Pages tab sorted by click change. Is the loss spread thinly or concentrated in a few pages?
- Queries tab sorted by click change. Did brand queries fall (a brand or reputation issue, or a tracking issue) or non-brand?
- Country and device. A loss on mobile only can point to a mobile layout or speed problem.

## Step 5: algorithm updates

The search engine publishes confirmed updates on its status dashboard with start and end dates. If the drop lines up with a broad update and no technical cause exists:

- Do not rush to change many things. Broad updates reassess quality and relevance across the web.
- Compare your lost pages with the pages that now rank. What do they offer that yours does not? Usually more first-hand experience, clearer answers, more trust signals, or a better match to intent.
- Improve the pages for readers, not for a guessed signal. Recovery, if it comes, may take until a later update.
- Be honest with the user: no one outside the search engine knows the exact factors, and some losses do not return.

## Step 6: write it up

```text
Drop: (metric) fell (amount) from (date) to (date), compared with (period).
Real or tracking: (evidence)
Scope: (whole site / sections / pages / country / device)
Most likely cause: (cause), because (evidence).
Ruled out: (list with one line of evidence each)
Plan: (ordered fixes, owner, how we will measure)
```

## Hard rules

Do not roll back releases, change robots.txt, add or remove redirects, delete pages, or contact the host for the user without their explicit approval. In a crisis it is tempting to change many things at once; propose one fix at a time so the effect can be measured, unless a clear blocker (a sitewide noindex, for example) needs fixing at once, and even then confirm with the user first.
