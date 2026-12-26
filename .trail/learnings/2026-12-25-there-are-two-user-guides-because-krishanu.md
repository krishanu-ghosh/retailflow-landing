---
title: "There are two user guides because one is for customers and the other is the full edition for RetailFlow's own team"
author: Krishanu
date: 2026-12-25
branch: main
id: l-e16f68cb
scope: repo
status: active
src: agent
touches:
  - business-guide.html
  - sitemap.xml
  - user-manual.html
  - tokens.css
---

## Decided
The full manual came first (2026-07-15). On 2026-07-17 it was copied into a public guide for businesses with the platform admin parts taken out, and the site's links were moved to that copy. The two share almost all their text. The full manual adds only the admin console, its flows, its access levels and wrong-portal sign-in help; the public guide instead says when to contact RetailFlow.
On 2026-12-26 the user asked for both to use the landing page's black and gold look instead of their old green theme. This replaces the earlier note that the docs pages keep their own styles; the demo playbook and test suite were not part of the request.

## Watch out
Change shared text in both guides, or they drift apart.
The full manual is hidden from search and not linked, but anyone with the address can open it. Never put sign-in addresses or security details in it.
The guides are written from the web app's dev branch, which can be ahead of what customers have. Check what is released before publishing them.

In the code: business-guide.html (index, in sitemap.xml), user-manual.html (noindex, canonical points to business-guide.html); shared look in guide.css and guide.js on top of tokens.css; split made in fd153aa.
