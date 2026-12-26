# Keyword map, round 5 (2026-12-27): gaps beyond round 4

Extends `KEYWORD_MAP_2026_12_R4.md` (the ownership table stays the record; the
same rules apply: one owner per keyword, the owner's title starts with it,
supporters link to the owner with descriptive anchors, owner links back).
This round covers search intents round 4 did not own: version intent,
cost intent, hiring intent, and a check of "odoo vs X" and niche suites.

## Who ranks (WebSearch, 2026-12-27)

| Query | Top results seen | What they have that we lacked |
|---|---|---|
| odoo 19 new features | odoo.com release notes, Webkul, Solvve | A plain feature list by app. We had only an 18 vs 19 decision post and a "traps" post. |
| odoo 20 features | odoo.com, Webkul, Cybrosys, Ksolves | Covered by our guide `/odoo-guides/odoo-20-whats-new-migration/` (2,300 words, ported 195 modules). No new page. |
| odoo implementation cost 2026 | Innowise, Appinventiv, Ecosire, ERPResearch | Cost by line item and cost drivers. Our `/pricing/` had tiers only, title did not start with the keyword. |
| odoo freelancer vs partner | Cybrosys, Ksolves, Octura, Brainvire (all partners) | Every ranking page is written by a partner and concludes "hire a partner". Gap for an honest independent view. |
| odoo vs SAP B1 / NetSuite / Zoho / QuickBooks / Dynamics BC | vendor pages, G2, partners | Already owned: all 11 `/compare/odoo-vs-<x>/` pages exist (SAP, SAP B1, NetSuite, Dynamics BC, Zoho, QuickBooks, Sage, Tally, ERPNext, spreadsheets). No new pages. |

## New owners (2 new pages, both 1,200+ words, traced to sources)

| Keyword (primary, then secondary) | Owner | Sources the content is traced to |
|---|---|---|
| odoo versions, odoo 19 features, what is new in odoo 19, odoo 17 vs 18 vs 19 vs 20, which odoo version, odoo version support | `/odoo-versions/` (new) | Odoo 19 and 20 release notes (read 12-27); our 19.0 porting traps (security groups, ir.cron, display_type, view validation, demo data default); `PORTING_19_TO_20.md` in the odoostore repo; module counts from `modules-catalog.ts` at build time |
| odoo freelancer, odoo freelancer vs partner, odoo agency, odoo partner vs freelancer vs in-house, who to hire for odoo | `/compare/odoo-freelancer-vs-agency/` (new) | Odoo partner directory and programme pages; our own hire and consultancy service terms; states plainly we are not an Odoo partner |

## Re-titled / enriched owners

| Keyword | Owner | Change |
|---|---|---|
| odoo implementation cost, odoo pricing, odoo community vs enterprise price | `/pricing/` | Title now "Odoo Implementation Cost and Pricing in USD" (was "Pricing - Transparent..."), H1 matches; new cost-by-line table (licence, hosting, implementation, modules, custom dev, migration, integrations, training, support) and "Community vs Enterprise: the price difference" block. No Odoo licence figures, per site policy. |
| odoo migration services, odoo upgrade, odoo 17/18 to 19, odoo 19 to 20 upgrade | `/services/odoo-migration/` | New section "Upgrade paths we run most" with the four routes and links to `/odoo-versions/`, the Odoo 20 guide and the 18 vs 19 post |
| hire odoo developer | `/services/hire-odoo-developer/` | New section "Freelancer, company, partner or in-house", links to the new compare page |
| odoo 20 new features, migrate odoo 19 to 20 | `/odoo-guides/odoo-20-whats-new-migration/` | Unchanged owner; now links `/odoo-versions/` for 17/18 readers |

## Supporting links added (supporter -> owner)

- `/compare/` -> `/compare/odoo-freelancer-vs-agency/`, `/odoo-versions/` (cards)
- `/services/odoo-migration/` -> `/odoo-versions/`
- `/services/hire-odoo-developer/` -> `/compare/odoo-freelancer-vs-agency/`, `/odoo-versions/`
- `/pricing/` -> `/odoo-versions/`, `/compare/odoo-freelancer-vs-agency/`, `/odoo-community/`, cost blog post
- Odoo 20 guide -> `/odoo-versions/`
- Owners link back: `/odoo-versions/` -> migration service, Odoo 20 guide, 18 vs 19 post, 19 traps post, AI compare, pricing, migrator, compare hub. `/compare/odoo-freelancer-vs-agency/` -> hire, consultancy, pricing, versions, community.

## Intent split (so titles do not compete)

- "odoo 20 ..." = the guide. "odoo versions / odoo 19 features / which version" = `/odoo-versions/`.
  "odoo 18 vs 19 upgrade now or wait" = the blog post. "odoo upgrade services" = `/services/odoo-migration/`.
- "odoo freelancer / partner vs freelancer" = compare page. "hire odoo developer" = service page.
  "odoo consultant" = `/services/odoo-consultancy/`.
- "odoo implementation cost / pricing" = `/pricing/`. "what does an implementation actually cost" (worked example) = blog post.

## Gaps measured, not filled this round

- Niche suites without an industry twin: `/suites/labour-camp/`, `/suites/auto-parts/`, `/suites/laboratory/`,
  `/suites/print-suite/`. Live word counts 957 to 1,100 (all suites are within that band, template-driven).
  Next step is one real rollout article per suite (blog in Odoo, not a new repo page), each linking the suite.
- "odoo developer <city>" / "odoo partner <city>": not targeted (doorway rule). The local team owns `/odoo-lahore/`.
- No GSC data yet, so none of this is ranked by measured impressions. Re-rank once Search Console has 28 days.
