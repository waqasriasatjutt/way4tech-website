# Round 4, ui2 team (2026-12-22): visual and conversion fixes

Scope: visual/UX fixes in components, CSS and pages. Nav, mega menu and the home AI
section belong to the ai team and were not touched.

## How the audit was run

- Playwright (Python, Chromium) against live way4tech.com, 27 templates, 1440x900 and
  390x844, light and dark OS (108 fold shots plus full-page shots of the light runs).
  Per page: horizontal overflow, tap targets under 24px, CLS, images without size,
  console errors, H1 count, and which links sit in the first screen.
- Lighthouse 12 mobile on 6 templates, before (live) and after (live, after deploy).
- Screenshots: session scratchpad `ui2/` (`before-<page>-<d|m>-<light|dark>-fold.png`,
  `-full.png`), local build checks in `ui2/local3/`, live after shots `after-*`.

## Findings that were fine

- No horizontal overflow on any of the 27 pages at 390px or 1440px.
- No console errors apart from the expected 404 on the 404 page.
- Dark OS renders the same as light (the site is light-only by design, `color-scheme: light`).
- One H1 per page; CLS 0 on all pages except the 404 (0.05).

## Defects found and fixed

| # | Defect | Fix | File |
|---|--------|-----|------|
| 1 | Two breadcrumb trails stacked in the hero (the Crumbs component plus an old hand-written nav) on 171 pages: services, solutions, modules, industries, countries, integrations, compare, case studies | Removed the hand-written nav, kept the Crumbs component (it carries aria-label and aria-current) and closed the doubled gap | `src/pages/{services,solutions,modules,industries,countries,integrations,compare}/[slug].astro`, `industries/index.astro`, `case-studies/index.astro` |
| 2 | Basira (wt_agent), Basira Lite and the 9 skill packs said "Not listed" and "Request this module" although all 11 are live on apps.odoo.com 20.0 (checked: 200, a fake module gives 404) | Set storeUrl, storeUrls 20.0 and published true for the 11 entries (the ai team made the identical change in 2e954b2, so it merged as theirs). The published count is computed, so it moves from 245 to 256 everywhere | `src/data/modules-catalog.ts` |
| 3 | Product heroes: no guide link above the fold, "All modules" used as a hero button, price floating as loose text, empty right half on desktop | Hero row is now Buy on Odoo Apps with the price (or Ask for a quote) + Try the demo + Read the guide, with the demo login and a quote link on the line below. Landscape banner moved into the right half on desktop (hidden on mobile, not repeated in the body on desktop) | `src/pages/products/[slug].astro` |
| 4 | Free store modules showed "Pricing on request" in the sidebar and no price in the spec strip | Shows "Free". Sidebar second button is now Try the demo when a demo exists | `src/pages/products/[slug].astro` |
| 5 | Suite heroes: demo only, no guide and no buy path above the fold; WhatsApp button wrapped alone on mobile | Hero row is Try the demo + Read the guide + Buy on Odoo Apps (or Ask for a quote), quote and WhatsApp as text links under it | `src/pages/suites/[slug].astro` |
| 6 | Service pages: empty right half, no demo or guide path in the first screen, "All 17 services" as the second button | "Check our work" card (demos with login, guides, store listings) on desktop, text links on mobile; second button is WhatsApp the developer | `src/components/HeroProof.astro` (new), `src/pages/services/[slug].astro` |
| 7 | Compare pages: same empty right half and no demo path | Same card, second button Try Odoo in a live demo | `src/pages/compare/[slug].astro` |
| 8 | Guide pages: nothing to click in the hero but the author name | Try the live demo (chapter's, else the hub's) + Get the module, with the demo login | `src/pages/odoo-guides/[slug].astro` |
| 9 | Pricing: no button in the first screen; "Transparent pricing. No surprise invoices." read as stock copy; plan buttons sent no source to the CRM; "$4,900" beside "USD 49" module prices | Plain H1 and lede, three hero buttons (quote, demo, module prices anchor), plan buttons tag `source=pricing-<plan>`, plan prices shown as USD | `src/pages/pricing.astro` |
| 10 | Contact: tall hero pushed the form below the first screen on desktop; generic "Let's talk about your project." | Shorter hero padding, specific H1 and lede (30-minute call with the developer, written scope) | `src/pages/contact.astro` |
| 11 | /van-sales-software/: four phone shots (2x2) made the hero column ~1,400px, so the H1 sat mid-screen and all three buttons were below the fold at 1440x900; four eager images on mobile | Two shots beside the heading on desktop, shots 3-4 lazy and mobile only | `src/pages/van-sales-software/index.astro` |
| 12 | Blog filter: the count inside the selected "All" chip was grey on purple, near invisible | Count inherits the chip colour at 75% opacity | `src/pages/blog/index.astro` |
| 13 | 404: "Did you mean" appeared above the buttons and pushed them down after load (CLS 0.05); 3-letter word matches ("not" in "notifications") gave junk suggestions | Buttons first (with a Live demos button), suggestions under them; a suggestion now needs a score above 3 | `src/pages/404.astro` |

## Not fixed, for someone else

- Lighthouse SEO is 92 on every page because of `robots.txt` line `Content-Signal: search=yes,ai-train=no,use=reference`. That line is injected by Cloudflare's managed robots.txt, not the repo: dashboard fix (seo3 / Waqas).
- Footer and breadcrumb links are 17-20px tall. They pass target-size by spacing, so left alone.
- Basira product page has no banner or screenshots in module-media, so its hero right half stays empty.
- Product "What you get" list (source code, installation, one-hour walkthrough, 90 days support) is printed for every module, including USD 19 store packs. Waqas should confirm that applies to store purchases.

## Lighthouse mobile, live, before (349da6f's parent) and after (349da6f)

Perf / A11y / Best practices / SEO. Run from the same laptop; TBT swings by hundreds
of ms between runs on this machine, so read the performance score as a range.

| Template | Before | After |
|----------|--------|-------|
| Home `/` | 70/100/100/92 (TBT 2,850 ms) | 86/100/100/92 (TBT 520 ms) |
| Service `/services/odoo-customization/` | 83/100/100/92 | 96/100/100/92 |
| Suite `/suites/accounting-pro/` | 72/100/100/92 | 97/100/100/92 |
| Product `/products/wt-agent/` | 96/100/100/92 | 94/100/100/92 |
| Guide `/odoo-guides/basira-ai-business-agent-odoo/` | 97/100/100/92 | 96/100/100/92 |
| Pricing `/pricing/` | 96/100/100/92 | 96/100/100/92 |

LCP 1.4 to 2.4 s and CLS 0 on all six, before and after. SEO 92 is the Cloudflare
robots.txt Content-Signal line on every page (see above).

## After (live re-shoot)

`ui2/after-*` in the session scratchpad: no overflow and no console errors on any of the
27 pages; every product and suite page now shows demo, guide and buy/quote in the first
screen at 390px and 1440px; 404 CLS 0. Home desktop shows CLS 0.026 after the ai team's
new home band (not changed here).
