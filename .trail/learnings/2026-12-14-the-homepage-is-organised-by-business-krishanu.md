---
title: "The homepage is organised by business type, with one tab per type, instead of feature sections that mix shops and cafés"
author: "Krishanu.ghosh@Global.local"
date: 2026-12-14
branch: main
id: l-3c75220b
scope: repo
status: active
src: agent
touches:
  - 404.html
  - design.md
  - gst-billing-software.html
  - index.html
  - pricing.html
  - privacy.html
  - script.js
  - sitemap.xml
  - styles.css
  - terms.html
---

## Decided
The owner said the four business types (Retail / Industry, Café, Bar, Café & Bar) didn't come through on the homepage and features felt scattered: retail content was spread across hero, "Built for", screenshots, scan, inventory and reports, while café/bar sat in its own section further down. So (2026-12-14) everything type-specific moved into one type picker right after the hero, and only what every type shares stays outside it.
- One tab per type; each shows who it's for, what the screens are built around, and what that type never sees (taken from the app's type rules: retail hides tables/KOT/orders, food types hide quotations, proformas and challans).
- Bar and Café & Bar link to the café demo. The owner confirmed that's fine: the live demo only has retail and café.
- Scan, Inventory and Reports sections were dropped as duplicates of the module index and the full feature list.
- Arrangement: the demo button is at the top of each type panel; the two "why switch" sections (one bill / four ledgers, spreadsheets) sit together before the module list; roles and security are one section (#team).
- Bar and Café & Bar reuse the café screenshots, captioned as coming from the demo café.

## Watch out
- Other pages link to index.html#cafe-bar. That works because the tab ids are the type slugs and script.js selects the tab from the hash. Don't rename the tab ids.
- New type-specific content goes in #biz-panel with data-for="<slugs>", not in a new top-level section, or the scatter comes back.
- A one-line scrolling row (overflow-x: auto, nowrap) inside a grid column still widens a plain 1fr column to its full length, which clipped the hero at 320–360px. Such columns need minmax(0, 1fr).
- Headless Chrome here won't go below ~485px wide, so phone widths must be checked inside fixed-width iframes; it also renders hash URLs and very tall windows blank here; preview by setting the hash in an inline script on a copy.

In the code: index.html #setup / #biz-panel, script.js "Business type tabs", styles.css "BUSINESS TYPES (#setup)", design.md Variants.
