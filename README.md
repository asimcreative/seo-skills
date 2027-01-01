# SEO Skills: 16 agent skills for keyword research, on-page SEO audits, content briefs, internal linking, indexing fixes and Google Search Console

**SEO Skills is a free, open-source collection of 16 SEO agent skills for keyword research, on-page SEO audits, content briefs, internal linking, fixing pages not indexed and reading Google Search Console. Each skill is a SKILL.md file that tells your agent what to check first, the order of work, the traps to avoid and how to prove a change helped. They use the open Agent Skills format, so they work in Claude Code, Codex, Cursor and other agents.**

[![CI](https://github.com/asimcreative/seo-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/seo-skills/actions/workflows/ci.yml) [![Skills: 16](https://img.shields.io/badge/skills-16-0c6b4e.svg)](#all-16-skills) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**[Browse and search the skills on the website](https://asimcreative.github.io/seo-skills/)**

If these skills save you time, a ⭐ star on GitHub helps other people find them.

## Install

Choose skills from a list, for any supported agent (needs Node.js 22 or newer):

```bash
npx skills add asimcreative/seo-skills
```

Install one skill by name:

```bash
npx skills add asimcreative/seo-skills --skill low-ctr-query-fixes
```

In Claude Code, add the marketplace once, then install the plugin:

```text
/plugin marketplace add asimcreative/seo-skills
/plugin install seo-skills@seo-skills
```

To install by hand, copy a folder from `skills/` into your agent's skills folder, for example `.claude/skills/`.

## All 16 skills

| Skill | What it does |
| --- | --- |
| [answer-ready-content](skills/answer-ready-content/SKILL.md) | Shapes a page so search engines and AI answer features can quote a clear, correct answer from it, with direct answers under question headings, steps, tables, visible sources and snippet controls, while keeping the page worth a click. |
| [content-brief-writing](skills/content-brief-writing/SKILL.md) | Writes an SEO content brief a writer can follow without guessing, with the target keyword and search intent, the angle that can beat what ranks, an H2 outline, questions to answer, sources, internal links, length reasoning and a definition of done. |
| [content-refresh-plan](skills/content-refresh-plan/SKILL.md) | Finds older pages that are losing clicks or never reached their potential in Search Console, decides whether to update, merge, redirect or leave each one, and writes the update plan with a way to measure it. |
| [internal-linking-plan](skills/internal-linking-plan/SKILL.md) | Plans and audits the links between pages on one site so important pages get found, crawled and understood, covering hub and pillar pages, orphan pages, anchor text, click depth, broken internal links and a list of links to add. |
| [keyword-cannibalization-fix](skills/keyword-cannibalization-fix/SKILL.md) | Finds pages on one site that compete for the same search and fixes it by merging, redirecting, re-targeting, canonicals or internal links, with proof from Search Console before and after. |
| [keyword-page-mapping](skills/keyword-page-mapping/SKILL.md) | Groups a keyword list into clusters that one page can answer, using search results overlap, then assigns each cluster to one existing or planned URL so pages do not compete with each other. |
| [keyword-research](skills/keyword-research/SKILL.md) | Builds a keyword list for a site or a topic, from seed terms to a short, ranked list of targets, with search intent, a realistic difficulty read from the live results and a reason for each pick, using free tools first. |
| [low-ctr-query-fixes](skills/low-ctr-query-fixes/SKILL.md) | Finds queries and pages that get many impressions but few clicks for their position, works out why from the live results page, and rewrites titles, snippets or content to win more clicks, with a fair before and after test and a script that ranks the opportunities. |
| [on-page-seo-audit](skills/on-page-seo-audit/SKILL.md) | Audits one page against its target keyword and gives a prioritised fix list covering indexability, title and headings, intent match, content quality, images, internal links, structured data and page experience. |
| [page-indexing-fixes](skills/page-indexing-fixes/SKILL.md) | Reads the Search Console Page indexing report and URL Inspection tool, explains each not indexed reason in plain words, decides which ones are a real problem, and fixes causes such as noindex, robots.txt blocks, canonical conflicts, soft 404s, server errors and thin duplicate pages. |
| [search-console-performance-report](skills/search-console-performance-report/SKILL.md) | Reads the Google Search Console Performance report correctly and turns it into a short monthly SEO report, explaining clicks, impressions, CTR and average position, filters, date comparisons, regex, brand versus non-brand, and the data's known gaps. |
| [serp-intent-analysis](skills/serp-intent-analysis/SKILL.md) | Reads a live search results page to work out what the searcher wants and what kind of page can rank, covering intent type, page format, content angle, competitor strength and features such as maps, videos, question boxes and AI summaries. |
| [structured-data-markup](skills/structured-data-markup/SKILL.md) | Adds and checks schema.org structured data in JSON-LD for common page types such as Article, Product, Organization, BreadcrumbList and LocalBusiness, matching what is visible on the page and the search engine's current rich result rules, then validates it. |
| [title-tag-and-meta-description](skills/title-tag-and-meta-description/SKILL.md) | Writes and rewrites title tags and meta descriptions that match the search, read well when cut short, and earn the click, for one page or a batch, with a way to test the change against Search Console data. |
| [traffic-drop-diagnosis](skills/traffic-drop-diagnosis/SKILL.md) | Works out why organic search traffic fell, step by step, separating tracking errors, seasonality, technical breakage, indexing loss, algorithm updates, results page changes and lost rankings, then writes a recovery plan. |
| [url-change-redirect-plan](skills/url-change-redirect-plan/SKILL.md) | Plans URL changes, redesigns and site migrations so search traffic survives, with a full old to new redirect map, one-hop 301s, updated links, canonicals and sitemaps, a launch checklist and a script that tests the redirects. |

## Good skills to try first

| Your problem | Skill |
| --- | --- |
| My page shows up in Google but almost nobody clicks it | [low-ctr-query-fixes](skills/low-ctr-query-fixes/SKILL.md) |
| My organic traffic suddenly dropped and I do not know why | [traffic-drop-diagnosis](skills/traffic-drop-diagnosis/SKILL.md) |
| Search Console says crawled, currently not indexed | [page-indexing-fixes](skills/page-indexing-fixes/SKILL.md) |
| I do not know which keywords to write pages for | [keyword-research](skills/keyword-research/SKILL.md) |
| Two of my pages keep swapping for the same keyword | [keyword-cannibalization-fix](skills/keyword-cannibalization-fix/SKILL.md) |
| We are redesigning the site and changing URLs | [url-change-redirect-plan](skills/url-change-redirect-plan/SKILL.md) |

## Who it is for

For site owners, bloggers, freelancers, marketers and developers who look after a website's search traffic and want an agent that works like a careful SEO specialist. You get methods for choosing keywords, mapping them to pages, auditing and rewriting pages, planning links and redirects, and reading Search Console without misleading yourself, plus two small scripts for CTR opportunities and redirect testing. The skills never promise rankings, and the agent asks before it changes a live page.

## How a skill works

1. The agent sees only the name and description of each installed skill.
2. When your request matches a description, the agent loads the full instructions.
3. The agent follows the steps, checks the result, and tells you what it did and what it could not check.

You can also name a skill yourself: "Use the low-ctr-query-fixes skill."

## What is in each skill

- **A clear trigger:** the situations and the words people use when they need it.
- **The order of work:** what to find out first and what to do next.
- **Known traps:** the mistakes that cause real problems.
- **Proof:** how to check that the result is right.
- **Limits:** what needs your decision or approval, and what the agent must not guess.

## Quality checks

`npm test` runs on every change. It checks the format of every skill, every relative link, the syntax of code samples, filler wording and promises that cannot be kept, and how much text any two skills share. It cannot prove that advice fits your situation, so review what your agent does.

## FAQ

### What does average position mean in Google Search Console?

It is the average of your site's topmost position each time it appeared in results, across all the queries and searches in your filter. Read it per query, because a site-wide average mixes very different rankings and can get worse when you start appearing for new, low-ranking queries.

### Why does Search Console say crawled, currently not indexed?

It means Google fetched the page and chose not to index it for now, which often happens with thin, near-duplicate or weakly linked pages. Make the page clearly useful and different, link to it from strong pages, then request indexing once.

### How do I fix keyword cannibalization?

First confirm it is real: the same intent, and a cost such as two URLs swapping for the query in Search Console. Then merge the weaker page into the stronger one with a 301 redirect, re-target one page to a different need, or point internal links at the page you want to rank.

### Do meta descriptions affect SEO rankings?

Google has said meta descriptions are not a ranking factor, but a good one can be shown as the snippet and win clicks. Google often writes its own snippet from the page when that matches the query better.

### How do I get my content into AI Overviews?

Google's documentation says the same SEO practices apply and no special markup or file is needed. Make sure the page is indexed and allows snippets, answer the question plainly under a matching heading, and back facts with sources; nobody can guarantee being cited.

### How long does SEO take to show results?

There is no fixed time. Changes show only after pages are crawled again, and the effect depends on the competition, the site's history and the size of the change. Measure each change against a baseline over equal periods instead of expecting a set date.

### What are agent skills?

An agent skill is a folder with a SKILL.md file: a short description that says when it applies, and instructions for doing one kind of task well. The agent reads the full instructions only when your request matches the description.

### Which tools can use these skills?

Any agent that supports the open Agent Skills format, including Claude Code, Codex, Cursor and GitHub Copilot. The files are plain Markdown, so you can also paste one into any chat assistant.

### Are these skills free for commercial work?

Yes. The MIT license covers personal, client and commercial use.

### Can I suggest or fix a skill?

Yes. Open an issue or a pull request at https://github.com/asimcreative/seo-skills. Corrections with a source are the most welcome.

## See also

- [web-dev-skills](https://github.com/asimcreative/web-dev-skills): 410 agent skills for web developers
- [More open-source projects by the author](https://github.com/asimcreative)

If a skill saved you time, a star helps other people find it.

## License and author

[MIT](LICENSE). Made by [Muhammad Asim Saleem](https://www.asimsaleem.dev), a full-stack developer from Karachi, Pakistan.
