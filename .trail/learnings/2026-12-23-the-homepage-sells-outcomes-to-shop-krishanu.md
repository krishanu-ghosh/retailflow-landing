---
title: "The homepage sells outcomes to shop owners, and its screenshots come from sample data, not a live account"
author: "Krishanu.ghosh@Global.local"
date: 2026-12-23
branch: main
id: l-bdee2fa0
scope: repo
status: active
src: agent
touches:
  - design.md
  - gst-billing-software.html
  - index.html
  - shots/cafe-bills-desktop.webp
  - shots/cafe-bills-phone.webp
  - shots/cafe-dashboard-desktop.webp
  - shots/cafe-dashboard-phone.webp
  - shots/cafe-kitchen-desktop.webp
  - shots/cafe-kitchen-phone.webp
  - shots/cafe-pos-desktop.webp
---

## Decided
The user said on 2026-12-23 that the landing page is a marketing page, not a developer showcase. New app features are described by what the owner gains (bill from anywhere in the shop, never miss an online order), and purely technical changes are left out.
The phone version gets its own section because every business type shares it. The site no longer promises an Android app: the web app is added to the home screen instead, and store listings were put off.
The FAQ says a sale needs an internet connection, because offline selling was put off.

## Watch out
Phone alerts are sent only once the server has its push key. Until that is set, the alert claims are not true in production.
The Live outlet picture is still the older one from the test cafe; all others were retaken with made-up shop and cafe data, so the captions say sample data. Alt text quotes the figures in the pictures.

In the code: index.html #phone, styles.css .pocket, shots/*.webp. The pictures were made from the web app's mocked phone suite (web/e2e/phone, playwright.phone.config.ts) in a copy of the repo, with 390x844 and 1440x1000 windows, so no server or database was needed. Push key: VAPID_PRIVATE_KEY.
