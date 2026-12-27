# Round 5, design team (2026-12-27): speed, brand finish, home CLS

Scope: shared CSS, layouts, components, home. Evolves the existing palette (logo purple
#6F2872 = brand-700, logo navy #0B254D = ink-900, teal accent); nothing redesigned.

## How it was measured

- Lighthouse 12, mobile (default throttling), live way4tech.com before the change, and
  a local gzip static server serving `dist/` from origin/main (before) and from this
  branch (after), run back to back on the same machine so the noise hits both sides.
- Accessibility + best practices sweep: 33 templates (home, about, contact, pricing,
  services, suites, products, modules, industries, solutions, countries, compare,
  integrations, demos, guides, blog, learn, Odoo AI, case studies, careers, ar, tr,
  van sales, Windows apps, 404), mobile.
- Desktop Lighthouse on the home page for CLS.

## Changes

| # | What | Why | File |
|---|------|-----|------|
| 1 | The first scroll check of the phone CTA bar / back-to-top script now waits for `load` and a frame | It read `scrollHeight` while the page was still parsing, which forced a layout of the whole document: Lighthouse "forced reflow" 85 to 215 ms on every page. A fresh load starts at the top, where both controls are hidden anyway | `src/layouts/Base.astro` |
| 2 | Site CSS inlined into each page (`build.inlineStylesheets: 'always'`) | The ~14 KB gzipped stylesheet was the only render-blocking request left; on a phone that is a second round trip before first paint. HTML grows from ~26 KB to ~41 KB gzipped | `astro.config.mjs` |
| 3 | `<!--email_off-->` around body content in all three layouts | Cloudflare Email Obfuscation rewrote the footer address to "[email protected]" and added a render-blocking `email-decode.min.js` to every page. The address is public contact info | `src/layouts/Base.astro`, `BaseAr.astro`, `BaseTr.astro` |
| 4 | Home hero: grid `items-start`, "check our work" card offset `lg:mt-10` | Centred, the card moved when Inter replaced the fallback font and the left column changed height: desktop CLS 0.031 on that card | `src/pages/index.astro` |
| 5 | Brand finish: text selection in brand purple; `.text-brand-gradient` (purple to teal, light tints, 10:1+ on navy) on the home H1 phrase; a short purple-to-teal rule before every `.eyebrow` (mirrored in RTL); primary buttons get a subtle top-to-bottom shade of the same purple (white text above 7:1 on both stops) | Waqas asked for colour/theme work; this evolves the logo colours instead of replacing them | `src/styles/global.css`, `src/pages/index.astro` |
| 6 | Hero "live" dot: a soft ring that grows and fades (CSS keyframes, transform + opacity only, 2.4 s), off under `prefers-reduced-motion` | Subtle motion asked for; compositor only, no layout, no JS | `src/styles/global.css`, `src/pages/index.astro` |
| 7 | /demos/ card buttons: aria-label now starts with the visible text ("Open demo: X", "Copy share line ...") | WCAG 2.5.3 label in name; voice users say what they see | `src/pages/demos.astro` |

Tried and reverted: `content-visibility: auto` on the footer and home sections below
the fold. It cut home style/layout time by 60% (826 to 326 ms), but skipped blocks have no
layout, so axe/Lighthouse could not read their colours and failed colour-contrast on the
footer: accessibility fell from 100 to 92-96 on every page. A note in global.css says so.

## Numbers

Lighthouse mobile, Perf / A11y / Best practices / SEO.

Live, before (origin/main fd6b157):

| Template | Score | FCP | LCP | TBT | CLS |
|----------|-------|-----|-----|-----|-----|
| Home `/` | 96/100/100/92 | 1.8 s | 2.0 s | 170 ms | 0 |
| Suite `/suites/accounting-pro/` | 95/100/100/92 | | 2.1 s | 160 ms | 0 |
| Service `/services/odoo-customization/` | 97/100/100/92 | | 2.3 s | 40 ms | 0 |
| Guide `/odoo-guides/basira-ai-business-agent-odoo/` | 98/100/100/92 | | 2.1 s | 10 ms | 0 |
| Blog `/blog/odoo-19-traps-that-break-a-module-silently/` | 95/100/100/92 | 1.9 s | 2.1 s | 170 ms | 0 |

Home desktop, live before: perf 99, CLS 0.031 (the hero card, fixed by #4).

Local, same machine, before then after back to back (other builds were running on the
laptop, so TBT swings by hundreds of ms; the forced-reflow column is the steady signal):

| Template | Before perf / TBT / reflow | After perf / TBT / reflow |
|----------|----------------------------|---------------------------|
| Home | 80-94 / 290-830 ms / 142-311 ms | 94-100 / 0-270 ms / none |
| Suite | 88-92 / 350-470 ms / 159-168 ms | 96 / 210-230 ms / none |
| Service | 99 / 0 ms / 95-152 ms | 95-99 / 0-220 ms / none |
| Guide | 92-94 / 270-350 ms / 148-221 ms | 94-98 / 140-290 ms / none |
| Blog | 96-99 / 80-220 ms / 85-107 ms | 90-99 / 110-430 ms / none |

Accessibility + best practices, local after, mobile: 100/100 on all 33 templates in the
sweep. One non-scored warning (label-content-name-mismatch) on /demos/: the card buttons'
aria-labels did not start with their visible text; fixed (`src/pages/demos.astro`).

Live, after (97d455f deployed, `?v=` cache-buster so every run hit a fresh copy):

| Template | Before | After | After FCP / LCP / TBT / CLS |
|----------|--------|-------|-----------------------------|
| Home `/` | 96/100/100/92 | 97/100/100/92 (97 again on a second run) | 2.1 s / 2.1-2.2 s / 0-10 ms / 0 |
| Suite | 95/100/100/92 | 97/100/100/92 | 2.1 s / 2.1 s / 0 ms / 0 |
| Service | 97/100/100/92 | 96/100/100/92 (96 again) | 2.1 s / 2.3 s / 0-30 ms / 0 |
| Guide | 98/100/100/92 | **100**/100/100/92 | 1.2 s LCP / 0 ms / 0 |
| Blog post | 95/100/100/92 | **100**/100/100/92 | 1.2 s LCP / 30 ms / 0 |
| Home desktop | 99, CLS 0.031 | 99, **CLS 0** | |

Live home main thread: style and layout 1,363 ms before, 495 ms after; TBT 170 ms to
0-10 ms; no render-blocking requests left (was the CSS file and Cloudflare's
email-decode.min.js). What still keeps home, suite and service at 96-97 is FCP/LCP around
2.1 s, two thirds of it "render delay" after a ~650 ms simulated TTFB: the 1,400-element
DOM (most of it the header's mega menu, which the nav owner should trim) and the
Cloudflare Web Analytics beacon. SEO 92 is the Cloudflare robots.txt line below.

## Not fixed here, for Waqas (Cloudflare dashboard)

- Lighthouse SEO stays 92 on every page until Cloudflare's managed robots.txt
  (Content-Signal line) is turned off: Security > Bots / AI Crawl Control.
- `static.cloudflareinsights.com/beacon.min.js` (Cloudflare Web Analytics, auto-injected)
  is a ~200 ms long task on a throttled phone. Keep it while it is the only traffic
  measurement; once GA4 or GSC is set up it can be switched off under Web Analytics.
- Email Obfuscation can stay on: the layouts now opt out of it.
