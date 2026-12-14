---
title: "The site says e-invoicing is coming soon, and café features come with every plan"
author: Krishanu-ghosh
date: 2026-12-14
branch: main
id: l-5e1c0a14
scope: repo
status: active
src: agent
touches:
  - index.html
  - gst-billing-software.html
  - pricing.html
---

## Decided
The site used to say RetailFlow "generates e-invoices (IRN)". In the web app no GSP vendor is connected yet: every e-invoice and e-way bill call returns "no GSP vendor is configured". So the home page and the GST page now say e-invoicing (IRN) and e-way bills are coming soon, and the FAQ answers "Not yet". Put the claim back only once a GSP adapter ships.
The permissions count says "over 80" because the app has 81, counted on 2026-12-14. Some of those exist only for cafés and bars.
The pricing page says café and bar features (tables, kitchen tickets, QR menu, recipes, happy hours, bar pegs) come with every plan. That's true because the app switches them on by business type, not by plan tier. Batch brewing is left out of that list because it runs on manufacturing, which only the Enterprise plan unlocks.

## Watch out
The café screenshots in shots/cafe-* and live-outlet-desktop.webp come from a test café account. The alt text quotes their figures (₹19,255 today, 23 guests, ₹16,359.50 unpaid, 20.5% food cost), so update the alt text whenever you retake them.

In the code: web app internal/einvoice/client.go (NotConfiguredClient), internal/middleware RequireTierFeature (no food-service feature), permissions table.
