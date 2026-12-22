# Keyword ownership map, round 4 (2026-12-22)

Extends `KEYWORD_MAP_2026_12.md` (which stays the record of how the head terms
were researched). This version is the ownership table: for every main keyword,
ONE owning URL, the pages that support it, and the rule the supporting pages
follow. It covers every suite, every service, the top module of each suite,
the van sales pillar, demos, compare pages and the AI products.

## Rules

1. **One owner per keyword.** The owner's `<title>` starts with the keyword.
   No other page's title starts with the same phrase.
2. **Supporting pages link to the owner** in body copy or a link block, with
   descriptive anchor text (the keyword or the owner's name, never "click
   here" or "read more").
3. **The owner links back** to its supporters, so the pair reads as one topic.
4. **Intent split, so titles do not compete:**
   - suite `/suites/<x>/` = "odoo X software / system / module" (buy intent,
     every module and price),
   - module `/products/<key>/` = the module's own name (one specific listing),
   - guide hub `/odoo-guides/<x>/` = "odoo X user guide / step by step",
   - industry `/industries/<x>/` = "odoo for X" plus rollout plan and cost,
   - solution `/solutions/<x>/` = "odoo for X" only where no industry twin
     exists (the 25 twins are canonicalised to `/industries/`),
   - service `/services/<x>/` = "odoo <service> services",
   - blog = the question behind the service ("what does it cost", "why do
     implementations fail").
5. The apps.odoo.com listing usually outranks the site for module terms
   (measured 12-22). The site page is the second result we can win; the store
   listing's `website` field should point at the matching `/products/<key>/`
   (store team, r4).

## Measured state (live crawl 2026-12-22, all 1,036 sitemap URLs)

Supporter -> owner links: **0 missing** of 61 checked pairs.
Owner -> supporter links: **28 missing** before r4 (suites never linked their
industry page; services never linked the blog posts answering their
questions). Fixed in r4 by the suite "Rollout by industry" block and the
service "Further reading" block. Title prefixes: no two pages in the table
below share a leading phrase.

## Suites (buy intent)

| Keyword (primary) | Owner | Top module page (module name) | Guide hub (how-to) | Industry / solution (rollout) |
|---|---|---|---|---|
| odoo construction management software, odoo boq job costing | `/suites/construction/` | `/products/wt-construction-management/`, `/products/wt-construction-management-enterprise/` | `/odoo-guides/odoo-construction-management/` | `/solutions/construction/` |
| odoo real estate software, odoo property management | `/suites/real-estate/` | `/products/wt-real-estate/`, `/products/wt-real-estate-enterprise/` | `/odoo-guides/odoo-real-estate-management/` | `/industries/real-estate/` |
| odoo restaurant pos, odoo restaurant online ordering | `/suites/restaurant/` | `/products/w4-resto-suite/` | `/odoo-guides/odoo-restaurant-management/` | `/industries/restaurant-fnb/` |
| odoo retail online ordering, click and collect odoo | `/suites/retail/` | `/products/w4-retail-base/` | n/a | `/industries/retail-stores/` |
| odoo garage management software, odoo workshop | `/suites/garage/` | `/products/w4t-garage-management/`, `/products/w4t-garage-enterprise/` | `/odoo-guides/odoo-garage-management/` | `/solutions/automotive-workshop/` |
| odoo labour camp management, staff accommodation odoo | `/suites/labour-camp/` | `/products/wt-labour-camp/` | `/odoo-guides/odoo-labour-camp-management/` | n/a |
| odoo auto parts wholesale, dealer portal odoo | `/suites/auto-parts/` | `/products/w4t-auto-parts-wholesale/` | `/odoo-guides/odoo-auto-parts-wholesale/` | n/a |
| odoo hrms community, odoo hr and payroll | `/suites/hr-payroll/` | `/products/wt-hrms-suite/`, `/products/wt-hrms-core/`, `/products/wt-hrms-payroll/` | `/odoo-guides/odoo-hrms/` | `/countries/pakistan/payroll/` (PK payroll) |
| odoo van sales, odoo fmcg distribution software | `/suites/distribution/` | `/products/wt-sale-distributor-enterprise/` | `/odoo-guides/odoo-distribution-management/` | `/solutions/distribution-fmcg/` |
| odoo hospital management, odoo medical billing | `/suites/hospital/` | `/products/wt-hospital-management/` (+ enterprise, ultimate) | `/odoo-guides/odoo-clinic-management/` | `/industries/hospital-management/` |
| odoo lims, laboratory management odoo | `/suites/laboratory/` | `/products/wt-lims/` | lab guide hub | n/a |
| odoo shop floor, odoo oee, odoo engineering change | `/suites/manufacturing/` | `/products/wt-shop-floor/` | n/a | `/industries/manufacturing-industry/` |
| odoo cafm, odoo facility management software | `/suites/facility-management/` | `/products/wt-facility-management/`, `/products/wt-facility-enterprise/` | `/odoo-guides/odoo-cafm-facility-maintenance/` | `/industries/facility-management/` |
| odoo salon and spa management | `/suites/salon-spa/` | `/products/wt-salon-management/` | `/odoo-guides/odoo-salon-spa-management/` | `/industries/salon-spa/` |
| odoo transport management, odoo freight forwarding software | `/suites/transport-logistics/` | `/products/wt-transport-management/`, `/products/wt-freight-forwarding/` | `/odoo-guides/odoo-transport-management/` | `/industries/logistics-transport/`, `/industries/freight-forwarding/` |
| odoo project management pro, odoo timesheet grid, work tracker | `/suites/project-work-tracker/` | `/products/wt-project-pro/` | `/odoo-guides/odoo-project-management/` | `/solutions/professional-services/` |
| odoo gym management software | `/suites/gym/` | `/products/wt-gym-management/` | `/odoo-guides/odoo-gym-management/` | `/industries/gym-fitness/` |
| odoo school management system | `/suites/school/` | `/products/wt-school-management/`, `/products/wt-enterprise-school/` | `/odoo-guides/odoo-school-management/` | `/industries/school-management/`, `/solutions/university-college/` |
| odoo hotel management system, odoo pms | `/suites/hotel/` | `/products/wt-hotel-management/` | `/odoo-guides/odoo-hotel-management/` | `/solutions/hotel-hospitality/` |
| odoo jewellery software, gold rate making charges | `/suites/jewellery/` | `/products/wt-jewelry-management/` | `/odoo-guides/odoo-jewellery-management/` | `/industries/jewellery-retail/` |
| odoo travel agency software | `/suites/travel-agency/` | `/products/wt-travel-agency/` | `/odoo-guides/odoo-travel-agency-management/` | `/industries/travel-agency/` |
| odoo label printing, odoo direct print | `/suites/print-suite/` | `/products/wt-print-suite/`, `/products/w4-direct-print/` | `/odoo-guides/odoo-label-printing/` | n/a |
| odoo rental management community | `/suites/rental/` | `/products/wt-rental-management/`, `/products/wt-equipment-rental/` | `/odoo-guides/odoo-rental-management/` | `/industries/equipment-rental/` |
| odoo 20 community accounting, accounting pro | `/suites/accounting-pro/` | `/products/wt-accounting-pro/` | `/odoo-guides/odoo-accounting-pro/` | `/modules/accounting/` (implementation) |
| odoo shopify connector, odoo n8n | `/suites/integrations/` | `/products/wt-shopify-connector/`, `/products/wt-n8n-connector/` | `/odoo-guides/odoo-shopify-connector/` | `/integrations/shopify/` |
| odoo industry software (all suites) | `/suites/` | n/a | n/a | `/industries/`, `/solutions/` |

Module pages (r4): every module page links its suite as "Odoo <suite> suite"
(was the bare catalogue heading, and modules filed under Accounting and
Finance, Healthcare and similar headings had no suite link at all). Related
modules now rotate through the suite, so every module is linked from its
siblings. Module pages also link the guide chapters that document them.

## Van sales pillar

| Keyword | Owner | Supporting |
|---|---|---|
| van sales software, van sales app, van sales app for distributors (not Odoo-branded) | `/van-sales-software/` | `/van-sales-software/how-to-choose/`, `/odoo-guides/odoo-van-sales/`, `/odoo-guides/odoo-distribution-management/` |
| how to choose van sales software, van sales software checklist | `/van-sales-software/how-to-choose/` | `/van-sales-software/`, `/suites/distribution/` |
| odoo van sales, odoo fmcg distribution | `/suites/distribution/` | pillar (r4: now links the suite and the three module pages in body copy) |
| van sales and field sales enterprise (module name) | `/products/wt-sale-distributor-enterprise/` | pillar, buyer's guide (r4), suite |

## Services

| Keyword | Owner | Supporting (link to owner) |
|---|---|---|
| odoo services | `/services/` | home, footer |
| odoo implementation services | `/services/odoo-implementation/` | `/blog/odoo-implementation-checklist/`, `/blog/what-an-odoo-implementation-actually-costs/`, `/blog/odoo-implementation-timeline-week-by-week/`, `/blog/why-odoo-implementations-fail/`, `/services/odoo-implementation/<country>/` |
| odoo customization services | `/services/odoo-customization/` | `/blog/odoo-build-buy-or-configure/`, every module page CTA |
| odoo development company | `/services/odoo-development/` | `/services/hire-odoo-developer/` |
| hire odoo developer | `/services/hire-odoo-developer/` | `/services/odoo-development/`, `/careers/` |
| odoo migration services, odoo upgrade | `/services/odoo-migration/` | `/migrator/`, `/blog/odoo-18-vs-odoo-19-upgrade-now-or-wait/`, `/integrations/quickbooks/` |
| odoo support services, odoo amc | `/services/odoo-support/` | `/services/odoo-audit/` |
| odoo integration services, odoo api | `/services/odoo-integration/` | `/integrations/`, `/integrations/<x>/`, `/integrations/sap/` |
| odoo hosting, odoo cloud hosting | `/services/odoo-saas-hosting/` | `/services/odoo-server-management/`, `/blog/run-your-own-odoo-saas/` |
| odoo server management | `/services/odoo-server-management/` | `/services/odoo-saas-hosting/` |
| odoo consultant | `/services/odoo-consultancy/` | `/blog/scoping-an-odoo-project-that-survives/` |
| odoo training | `/services/odoo-training/` | `/learn/odoo-owl/` |
| odoo health check, odoo audit | `/services/odoo-audit/` | `/blog/odoo-implementation-early-warning-signs/` |
| odoo localization | `/services/odoo-localization/` | `/blog/what-an-odoo-country-localization-contains/`, `/countries/<c>/` |
| odoo e-invoicing, zatca odoo, peppol odoo | `/services/odoo-e-invoicing/` | `/countries/<c>/e-invoicing/`, `/blog/odoo-e-invoicing-clearance-vs-reporting/` |
| odoo payroll setup | `/services/odoo-payroll-setup/` | `/blog/odoo-payroll-localization-what-ships/`, `/suites/hr-payroll/` |
| odoo pos implementation | `/services/odoo-pos-deployment/` | `/modules/pos/`, `/suites/restaurant/` |
| odoo ecommerce development | `/services/odoo-ecommerce/` | `/modules/ecommerce/`, `/blog/odoo-payment-gateway-when-stripe-is-not-available/`, `/blog/odoo-delivery-carriers-what-actually-ships/` |
| odoo payroll implementation (Odoo's own app) | `/modules/payroll/` | `/services/odoo-payroll-setup/` |
| odoo pricing, odoo implementation cost | `/pricing/` | `/blog/what-an-odoo-implementation-actually-costs/` |

## AI (pages owned by the ai team, live on main from 2e954b2)

| Keyword | Owner | Supporting |
|---|---|---|
| odoo ai, odoo ai agent, ai for odoo community, odoo ai without enterprise | `/odoo-ai/` | `/odoo-guides/basira-ai-business-agent-odoo/`, `/products/wt-agent/`, every Basira pack page and `/products/wt-ai-assistant/` ("Overview" link) |
| odoo ai integration services, add ai to odoo | `/services/odoo-ai-integration/` | `/odoo-ai/`, `/suites/integrations/` |
| odoo ai community vs enterprise, odoo 19/20 ai alternative | `/compare/odoo-ai-community-vs-enterprise/` | `/compare/`, `/odoo-ai/` |
| basira (module name), basira ai business agent | `/products/wt-agent/` | `/products/wt-agent-<pack>/`, `/products/wt-agent-lite/`, Basira guide |
| basira user guide | `/odoo-guides/basira-ai-business-agent-odoo/` | `odoo-ai-*` chapters |
| odoo claude assistant, bring your own key ai odoo | `/products/wt-ai-assistant/` | `/odoo-ai/` |

## Demos, compare, general

| Keyword | Owner | Supporting |
|---|---|---|
| odoo live demo, odoo demo | `/demos/` | every suite "Demo logins" button, module pages |
| odoo <industry> demo | `/demos/` card -> guide hub and suite (r4: each card now links "Modules and prices: <suite>" and "<demo> user guide") | |
| odoo vs <x> | `/compare/odoo-vs-<x>/` | `/compare/`, `/erp-software/` |
| odoo community vs enterprise | `/odoo-community/` | `/blog/odoo-community-vs-enterprise-decided-properly/` |
| odoo modules 19 and 20, odoo apps | `/products/` | `/suites/` |
| odoo user guide | `/odoo-guides/` | `/odoo-guides/user-guides/` |
| odoo implementation <country> | `/countries/<c>/` | `/services/<s>/<c>/`, `/blog/odoo-implementation-in-<c>/` |

## Not targeted, on purpose

- "odoo partner <city>": the official partner directory owns it, and we are
  not in it. No geo or city pages are added (doorway risk, 206 pages were
  noindexed for that once).
