---
title: "The homepage sells the owner's evening, and the detail lives on a separate features page"
author: "Krishanu.ghosh@Global.local"
date: 2026-12-28
branch: homepage-marketing-rebuild
cost: { minutes: 9, tokens: 192240 }
id: l-51901d72
scope: repo
status: active
src: agent
touches:
  - index.html
  - script.js
  - styles.css
  - design.md
---

## Decided
The user asked on 2026-12-28 for the homepage to read as marketing, not a developer showcase. It now follows the owner's evening: one bill, the notebook at 10 pm beside the same day in RetailFlow, one promise per business type, owner questions, phone, offer, short form, five questions. Module lists, permission counts, shortcuts, role tables and the spreadsheet comparison moved whole to a features page.
The form asks only for name, phone and kind of business.
Cafes and bars are told to ask for a price, because the plans on the pricing page are shop plans.

## Tried and ruled out
Using launch film footage: the film was never finished. A section with owner photos, testimonials or a founder note: the user dropped it.

A drawn (flat vector) stamp in the hero: the user wanted it realistic and in 3D, so it is rendered frames instead.
Fading every section in on scroll: the user said it feels weird. Content is now simply there, with one scroll-linked section.

## Watch out
Don't put feature lists back on the homepage; add them to the features page.
WhatsApp buttons stay hidden until a business number is set. Never put in a placeholder number.
The form still sends all four original fields, with the kind of business inside the message, because the sheet behind it expects them.

In the code: index.html, features.html, script.js (WHATSAPP_NUMBER, sendContact), styles.css "HOMEPAGE AS A MARKETING PAGE", design.md Variants.
