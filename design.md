# Design: RetailFlow

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: modern-minimal
- Shape of the first page: composed (Index, Figures, Table, Split, Rows — built for a content-rich retail SaaS redesign, not a single catalog macrostructure)
- Theme: **Midnight + brass** (since 2026-11-25; replaced Hallmark's Coral to give the site a premium, dark look). Coral was dealt 1/3, seed retailflow-pos-billing-inventory-6f83.
- Axes: dark/grotesk-sans/warm · posture: restrained

## Tokens
`tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(14.5% 0.014 265);  --color-paper-2: oklch(18% 0.016 265);  --color-paper-3: oklch(21.5% 0.018 265);
  --color-ink: oklch(95% 0.008 80);  --color-ink-2: oklch(84% 0.012 78);  --color-muted: oklch(68% 0.016 260);  --color-rule: oklch(100% 0 0 / 0.08);
  --color-accent: oklch(78% 0.115 78) /* brass */;  --color-accent-ink: oklch(17% 0.02 70);  --color-accent-2: oklch(81% 0.11 80);  --color-focus: oklch(84% 0.13 85);
  --font-display: "General Sans", ui-sans-serif, system-ui, sans-serif;  --font-body: var(--font-display);  --font-outlier: "Geist Mono", ui-monospace, monospace;
  --radius-card: 14px;  --radius-stock: 12px;  --radius-pill: 999px;  --rule-hair: 1px;
}
```
The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `tokens.css`. The material: midnight surfaces with a faint brass bloom and grain; `.stock` is a dark glass panel; `.desk` is a brass spotlight with a faint ledger grid; `.board` is a lifted panel with a brass glow. The signature invoices (`.doc`, `.post-bill`) stay lit cotton paper, the one warm-white object on the dark page, and re-scope the ink/rule/muted tokens locally. Primary actions are brass (`.btn--primary`, `.btn--card`, `.form-submit`). Pages use the reversed logo `brand/lockups/retailflow-horizontal-reversed.svg`. The original Coral material is described — see `references/themes/coral.md` in the Hallmark skill, and `styles.css`'s `.stock`, `.desk`, `.board`, `.stamp-paid` utilities.

## Controls
- Primary: `.btn--primary` / `.btn--card` — brass gradient with dark type, `--radius-stock`, 48px tall, lift + glow on hover.
- Secondary: `.btn--quiet` — outline, same radius and height, no fill.
- Nav (since 2026-12-28): the outlined "Try demo" (`.nav-demo`) is the only button at every width; "Open app" is a plain link on desktop, because it is for existing customers.
- Nav action and the feature-list toggle are quiet/outline too — nav actions stay quieter than the hero's (craft.md § 9).

## Motion
- Character: calm. Only the hero fades in, on load (`[data-reveal]` does nothing below it: sections that faded in on scroll sat blank too long). The homepage has one scroll-linked moment, `#tonight`, done in CSS with `view-timeline`; browsers without it show the finished state. No scroll-jacking. Sticky bars are near-solid, not blurred, on ≤60rem so scrolling stays at 60 fps. Under reduced motion everything shows finished.

## Exports
`tokens.css` and `base.css` in this project, imported at the top of `styles.css`. No Tailwind, DTCG or shadcn blocks requested yet — add here on request, per `export-formats.md`.

## Share picture
`share-card.jpg` (1200x630) is the preview WhatsApp and social apps show for every page except the user guides, which still use `og-image.png`. It is a screenshot of `brand/share-card.html`; remake it if the hero headline or the sample bill changes. Keep it under 300 KB.

## Variants
- `index.html` (since 2026-12-28, a marketing page built around the owner's evening): hero (the bill prints, a 3D-rendered rubber stamp (`.stamper`, 20 frames in `shots/stamp-frames.webp`) comes in, presses and lifts off to leave the PAID mark, then it ticks off stock, GST and books: `.bill-live`) → `#tonight` (handwritten `.notebook` in Kalam beside the `.closed` day) → `#setup` (four type tabs; each type gets one `.biz-one`: a promise, three benefits, one picture, a demo button) → `#features` (`.worries`, six owner questions; keeps the id older links use) → `#phone` → `#early-access` → `#contact` (name, phone, kind of business) → `#faq` (five). No module lists, permission counts or keyboard shortcuts here; they belong in `features.html`. Main action: live demo; second: "Get set up free" (`#contact`), because the RetailFlow team creates accounts. The tab ids are the type slugs (`retail`, `cafe`, `bar`, `cafe-bar`), linked from other pages. WhatsApp buttons (`[data-whatsapp]`) stay hidden until `WHATSAPP_NUMBER` is set in script.js.
- `features.html`: the detail that used to be on the homepage, moved whole: module index and full list, `#team`, `#setup` with every screenshot gallery and card grid, `#one-system`, spreadsheet comparison. Its layout notes, from when it lived on index.html: hero posture Stage (the signature invoice fills the right column), nav edge-aligned, footer mast. Since 2026-12-14 the page is organised by business type: the hero ends with type chips (Retail / Industry, Café, Bar, Café & Bar) and the first section after it is `#setup`, a 4-tab type picker (`.biz-tabs`; tab ids are the slugs `retail`, `cafe`, `bar`, `cafe-bar`, so `index.html#cafe-bar` lands on that type). Inside `#biz-panel` every block carries `data-for="<types>"` and script.js shows only the chosen type's blocks: an intro (who it's for, what the screens are built around, what's not shown), the shop or café screenshot gallery (`.demo` / `figure.shot-pair`), the ICP or food-service cards, Live outlet (food types), and a demo CTA (shop demo for retail, café demo for the three food types; there is no bar demo). With scripting off the tabs hide and every block shows. Each type's demo button sits in its intro at the top of the panel, not at the bottom. Section order after #setup: On your phone (`#phone`, band, since 2026-12-23: three phones in `.pocket`, a swipe row on ≤40rem), One bill / four ledgers, Spreadsheets vs RetailFlow (band), the 12-module index (two columns from 70rem, tag chips hidden on phones), Team & data (`#team`: roles, then the audit-trail split `#security`; band), Early access, FAQ (band), CTA, contact. Bands alternate. On phones (≤60rem) the type tabs become a sticky, swipeable pill row under the nav, and switching type scrolls back to the panel's start; on ≤40rem the shop/food/role card grids become swipe rows with a "Swipe for more" hint, the screenshot tabs one scrolling row; the hero puts the copy and its two buttons above the invoice, and the type chips ("Built for …") take the place of a third. The old Scan, Inventory and Reports sections were removed; their facts live in the module index and the "Show all features" list. Since 2026-12-23 the main action everywhere on the page is the live demo and the second is "Get set up free" (`#contact`), because accounts are created by the RetailFlow team and the app has no sign-up; "Open app" in the nav is for existing customers. Below the invoice, `.posted` shows what that bill updated (stock, GST, books); it replaced the made-up counters and the `.card-peek` slip. On ≤60rem the nav keeps a `.nav-demo` button beside the menu.
- `pricing.html`: no Stage hero — a plain centred header (`pricing-hero`) leading straight into the EAP offer card; same nav, same footer, same Midnight + brass material throughout (tier cards use `.stock`/`.board` surfaces, the billing-cycle switcher uses the theme's `--press-groove`).
- `business-guide.html` and `user-manual.html` (since 2026-12-26): long reference pages in the same Midnight + brass theme. They load `tokens.css` and share `guide.css` and `guide.js`, not `styles.css`, because their `.btn`, `.badge` and `.flow` name parts of the app. Contents list on the left (a drawer on ≤900px) with a topic filter; tables become cards on ≤640px; print switches to ink on white with a darker brass. The two pages share all their text except the platform administration parts, which only the user manual has. Both are built from `_guides/` (see its README): edit there, not in the pages.
