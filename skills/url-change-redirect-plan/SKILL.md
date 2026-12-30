---
name: url-change-redirect-plan
description: Plans URL changes, redesigns and site migrations so search traffic survives, with a full old to new redirect map, one-hop 301s, updated links, canonicals and sitemaps, a launch checklist and a script that tests the redirects. Use when someone says "we are changing our URLs", "site migration SEO checklist", "moving to a new domain", "redesign without losing rankings", "redirect map", "301 redirects", or traffic fell after a relaunch.
license: MIT
---

# Site Migration and 301 Redirect Plan Without Losing Rankings

Changing URLs is one of the easiest ways to lose search traffic, and one of the most preventable. Every old URL carries links, bookmarks and history. A redirect tells browsers and search engines where that value went. A migration fails when old URLs are forgotten, redirected to the wrong place, or chained through several hops.

## Decide whether to change at all

Ask the user why the URLs must change. Good reasons: a new domain, a new platform that cannot keep the old paths, a structure that truly confuses users. Weak reason: "shorter URLs look nicer" on a site that ranks well. If the gain is small, keep the URLs and avoid the risk.

## Inventory every old URL

Missing URLs are the most common failure. Combine all of these and remove duplicates:

- A full crawl of the current site.
- The XML sitemaps.
- Search Console Performance, Pages tab, 16 months (export via the API if there are many).
- The analytics landing pages report for 12 months or more.
- URLs with external links, from Search Console's Links report or a backlink tool.
- Server logs, if available, for URLs crawlers and users still request.
- Images and PDFs that get traffic.

## Build the map

One row per old URL, in a sheet:

```csv
old_url,new_url,type,notes
https://example.com/services/web-design.html,https://example.com/web-design/,301,
https://example.com/blog/2019/05/invoice-tips/,https://example.com/guides/freelance-invoice/,301,merged into new guide
https://example.com/old-promo/,,410,expired offer with no replacement
```

Rules for the map:

- Redirect each old URL to the **most relevant** new URL: the same content, or the closest replacement. Not everything to the home page; mass redirects to the home page are often treated like 404s.
- Use a **permanent** redirect (301 or 308) for permanent moves. Use temporary ones (302, 307) only for real temporary moves.
- **One hop.** Old URL straight to the final URL. Update existing redirects from earlier moves so they also point straight to the final URL.
- Keep query strings that matter (filters, tracking) in mind; decide whether they pass through.
- Use pattern rules for big, regular sets, then test samples from every pattern.
- Mark pages that are truly gone with no replacement as 404 or 410.

## Launch checklist

Before launch, on staging:

1. Run the map through the redirect checker: [check-redirects.mjs](check-redirects.mjs), for example `node check-redirects.mjs redirect-map.csv 500` (the last number is the pause between requests in milliseconds). It reads the map and reports for each row the status, hops and final URL. The type column accepts 301 (the default), 308, 302, 307, 404 or 410, and the script fails a row whose first response does not match. Keep commas out of the notes column, since it reads plain CSV. On staging behind a login, run it from a machine that can reach staging, or test a sample by hand.
2. Confirm new pages return 200, with self-referencing canonicals, the right titles, and no `noindex` left over from staging.
3. Update internal links, navigation, canonicals, hreflang (if used) and structured data to the new URLs directly.

On launch day:

1. Put the redirects live together with the new site.
2. Check robots.txt on the live site. A staging "disallow all" copied to production is a classic disaster.
3. Run the redirect checker against production.
4. Submit the new XML sitemap in Search Console. For a domain move, use the Change of Address tool in the old domain's property, after verifying both.
5. Inspect a sample of key URLs with URL Inspection.

After launch, for weeks:

- Watch the Page indexing report and server logs for 404s from old URLs you missed; add redirects.
- Compare clicks by page against the pre-launch baseline. Some fluctuation is normal for a few weeks.
- Keep redirects in place for a long time. The search engine's site move guide advises at least a year, and longer is safer because external links and bookmarks keep sending visitors.
- Ask owners of important external links to update them where practical.

## Pitfalls

- Redirect rules in two places (the server and a plugin) that fight each other and loop.
- Trailing slash and case changes nobody mapped (`/Page` vs `/page/`).
- HTTP to HTTPS plus old path to new path done as two hops. Combine them.
- Removing the old domain or hosting before redirects have done their work.

## Approval and safety

Redirects and server configuration changes affect the whole site. Share the map, the server rules and the test results with the user, and only deploy after they approve. Run the checker only against sites the user owns or manages, at a gentle rate, and back up server config files before editing them.
