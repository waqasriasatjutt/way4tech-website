# Round 5, team seo4 (2026-12-27): keyword gaps beyond round 4

| What | Why | File |
|---|---|---|
| New page `/odoo-versions/`: 17/18/19/20 table, Odoo 19 features by app, 17/18->19 and 19->20 custom-code traps, which version to run, how upgrades run, FAQ + FAQPage schema, sources | No owner for "odoo versions", "odoo 19 features", "which odoo version"; content traced to Odoo release notes and our own porting record; counts read from the catalogue | `src/pages/odoo-versions.astro` |
| New page `/compare/odoo-freelancer-vs-agency/`: four supplier types, side-by-side table, what partner status means, vetting checklist, red flags, hybrid model, where not to hire us, FAQ + schema | Every ranking page for "odoo freelancer vs partner" is written by a partner; honest independent view, says plainly we are not a partner | `src/pages/compare/odoo-freelancer-vs-agency.astro` |
| Compare hub: two new cards | Internal links to both new pages | `src/pages/compare/index.astro` |
| `/pricing/`: title and H1 now start with "Odoo implementation cost"; new cost-by-line table and Community vs Enterprise price block, cost drivers, links | Owner of "odoo implementation cost" had a title that did not start with the keyword and no cost breakdown | `src/pages/pricing.astro` |
| `/services/odoo-migration/`: section "Upgrade paths we run most" (17/18->19, 19->20, 16->19/20, Community) | Version-upgrade intent on the service owner | `src/data/services-detail.ts` |
| `/services/hire-odoo-developer/`: section "Freelancer, company, partner or in-house" | Supporter link to the new compare page; not-a-partner statement | `src/data/services-detail.ts` |
| Odoo 20 guide: one line linking `/odoo-versions/` | Supporter -> owner | `src/content/guides/odoo-20-whats-new-migration.mdx` |
| Keyword map round 5 | Ownership for the new intents, who ranks, gaps left | `docs/KEYWORD_MAP_2026_12_R5.md` |

Checks: titles <= 60 (49, 49, 43 chars), descriptions <= 155, one H1 each, self canonical via Base,
BreadcrumbList + FAQPage JSON-LD. No Odoo prices, no rates, no partner claim. No em-dashes.
