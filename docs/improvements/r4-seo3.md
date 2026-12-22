# Round 4, seo3 team (2026-12-22)

Technical SEO, internal links, keyword ownership and the pages.dev mirror.
Not touched: nav and mega menu, home page, AI pages (ai team owns those).

## Measured first

The audit crawled all 1,036 live sitemap URLs (stdlib crawler; HTML entities
decoded before measuring). The table is in the session scratchpad
`r4_crawl.tsv`. It holds per URL: status, title and description length, H1
count, canonical, robots, JSON-LD validity and types, words, inlinks, images
without size, and bytes.

| Check | Live before | Local build after |
|---|---|---|
| sitemap URLs, all 200 | 1,036 | 1,044 (+8 new module pages) |
| titles > 60 / descriptions > 155 | 0 / 0 | 0 / 0 |
| duplicate titles / descriptions | 0 / 0 | 0 / 0 |
| H1 != 1, canonical not self, invalid JSON-LD, no BreadcrumbList | 0 each | 0 each |
| indexable pages with < 3 inlinks | 18 | **0** |
| module pages with < 5 inlinks | 44 | **0** |
| guide pages with < 5 inlinks | 60 | 27 |
| blog posts with < 3 inlinks | 6 | 0 |
| owner -> supporter links missing (keyword map pairs) | 28 | **0** |
| supporter -> owner links missing | 0 | 0 |
| broken internal links | 0 | 0 (the 12 `/x/download` links are 302s in `_redirects`) |

The "239 pages with an image lacking width/height" is a false positive: it is
the empty lightbox `<img data-dialog-img>` in the gallery dialog (no src, no
layout shift). Left alone.

## Changes

1. **Module pages, related modules rotate** (`src/pages/products/[slug].astro`).
   Every page used to show the first 6 modules of its suite, so in big suites
   (HRMS 33, Restaurant 23, Accounting 23) the same 6 got all the sibling
   links. The list now starts after the current module and wraps around.
2. **Module pages, suite link fallback and anchor text** (same file). Modules
   filed under a catalogue heading without a suite page (Accounting and
   Finance, Healthcare, ...) now link the suite that sells them, via
   `PRODUCT_SUITE`. The anchor is now "Odoo <suite> suite" after "Every module
   and price:", where it used to be the bare heading.
3. **Module pages, guide chapters** (same file). The page now links the
   chapters that document the module, not only the hub. This fixed the
   9 guide chapters that only their hub and siblings linked to.
4. **Module titles** (same file, `buildProductTitle`). `' ('` is now a cut
   point, so a long name drops its parenthetical instead of being cut inside
   it ("Product Customizer for eCommerce (3D and 2D" was the result before).
5. **Service pages, "Further reading"** (`src/pages/services/[slug].astro`).
   This is a curated list per service of the blog posts and integration pages
   that answer that service's questions. 12 services get one. It fixes the
   6 near-orphan blog posts and the SAP and QuickBooks integration pages.
   The e-invoicing service now links six country e-invoicing pages.
6. **Suite pages, "Rollout by industry"** (`src/pages/suites/[slug].astro`).
   This links the industry or solution page for the suite's sector. The
   industry page already linked the suite, but the suite never linked back.
   Data changes in `src/data/suites.ts`:
   - manufacturing gets `solution: manufacturing-industry`;
   - school also gets `university-college`;
   - hr-payroll related links `/countries/pakistan/payroll/`;
   - integrations related links `/integrations/shopify/`.
7. **Demo cards** (`src/pages/demos.astro`). "Read the user guide" became
   "<demo> user guide". Cards also gain "Modules and prices: <suite>",
   resolved from the guide hub through `GUIDE_SUITE`.
8. **Van sales pillar and buyer's guide**
   (`src/pages/van-sales-software/index.astro`, `how-to-choose.astro`,
   `src/content/guides/odoo-van-sales.mdx`). The pillar and the buyer's guide
   now link the three module pages and the distribution suite in body copy.
   The van sales guide links the buyer's checklist.
9. **pages.dev 301** (`functions/_middleware.ts`). `way4tech-website.pages.dev`
   (exact host only) now 301s to the same path on https://way4tech.com, next
   to the existing www rule. Preview hosts `<hash>.way4tech-website.pages.dev`
   are untouched. The `_headers` noindex stays as the fallback.
10. **Organization sameAs** (`src/data/site.ts` `ORG_SAME_AS`, `Base.astro`,
    `BaseAr.astro`, `BaseTr.astro`). There is one shared list for the English,
    Arabic and Turkish Organization nodes (same `@id`). It adds GoodFirms
    (200, names way4tech.com) and waqasriasat.com, and keeps the apps.odoo.com
    author page, GitHub and LinkedIn. Every URL was fetched and returned 200 on
    12-22. The Arabic and Turkish nodes had no sameAs before.
11. **Catalogue regenerated** (`scripts/gen-catalogue.py`,
    `src/data/modules-catalog.ts`). The lead asked for 8 store modules on
    odoostore 20.0 that had no page. All 8 exist on origin/20.0 and now build
    from their manifests:
    - Listed on apps.odoo.com 20.0: `theme_w4_aura`, `w4_3d_core`,
      `w4_product_3d`, `w4_product_customizer`, `w4_store_3d_suite`,
      `w4_virtual_tryon`, `wt_sale_distributor_whatsapp`.
    - Built but not listed yet: `wt_sale_distributor_payment`. Its page has
      no store link and the usual "Request this module" button.

    The six 3D/AR modules get their own `/products/` group, "3D eCommerce and
    AR", so they link each other. The regen also refreshed manifest names and
    versions of existing modules; Basira packs are now published.
12. **Keyword ownership map** in `docs/KEYWORD_MAP_2026_12_R4.md`. It lists
    each keyword with its owner and supporting URLs, for every suite, service,
    top module, the van sales pillar, demos, compare and AI. The AI rows are
    marked pending until the ai team's URLs are on main.

## Left open

- 27 guide chapters still have 3-4 inlinks. They are deep chapters linked
  from their hub, a sibling and now the module page. This is acceptable.
- `/products/` page weight is 480 KB of HTML (264 cards).
