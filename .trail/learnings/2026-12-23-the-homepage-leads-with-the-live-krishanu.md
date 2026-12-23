---
title: "The homepage leads with the live demo, because visitors cannot create an account themselves"
author: "Krishanu.ghosh@Global.local"
date: 2026-12-23
branch: main
id: l-c1951c74
scope: repo
status: active
src: agent
touches:
  - design.md
  - index.html
  - script.js
  - styles.css
  - business-guide.html
---

## Decided
The homepage's main button is the live demo and the second is "Get set up free", which goes to the contact form. RetailFlow's team creates every account, so a button that opens the app leaves a new visitor at a login page with no way in. "Open app" stays in the nav for existing customers only.
On phones the headline and buttons come before the invoice picture, which used to push both below the first screen.

## Tried and ruled out
The animated revenue, sales and SKU counters in the hero were dropped: they were made-up numbers and were cut off at the bottom of a laptop screen. What the sample invoice updated (stock, GST, books) is shown instead, since it backs up the headline.

## Watch out
Don't promise instant sign-up or "no sales call" unless self-service sign-up ships.
The GST and pricing pages follow the same rule.
The contact form is the only way to get an account, so it says "sent" only when it can read the reply. A Google script that saves the message but returns nothing looks the same as one that failed, and shows the "couldn't confirm" message; the script has to return a text or JSON reply.

In the code: script.js sendContact (doPost must return ContentService output); index.html hero, .cta-band and #contact; styles.css .posted and .nav-demo; the app's / redirects signed-out visitors to /login; business-guide.html section 2.1 describes onboarding.
