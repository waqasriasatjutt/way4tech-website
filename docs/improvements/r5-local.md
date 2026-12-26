# Round 5, team local (2026-12-27)

Scope: the one Lahore page, cities and capitals inside the existing country hubs, local
business schema. No shared CSS, layout or nav touched. No page per city (rule 11).

| What | Why | File |
|---|---|---|
| New data file: capital, time difference from Lahore, working week, languages, a market intro and 4 to 9 city notes for all 21 markets (135 cities). Each note says where the city sits (province, emirate, state), the rule that changes the build there (PRA/SRB/KPRA in Pakistan, GSTIN and Professional Tax per Indian state, Scottish and Welsh tax codes, Canadian HST/PST/QST, Abu Dhabi pension split, DIFC DEWS, Aqaba zone, Sarawak SST, German church tax by state, Australian state payroll tax, US states with no income tax) and what a project there configures first. No clients, counts or new rates. | "odoo riyadh", "odoo dubai", "odoo karachi", "odoo sydney", "odoo toronto" had a city chip and nothing else on the hub. One section inside the indexable hub instead of a doorway page per city. | src/data/country-local.ts |
| New section `#cities` on every country hub: H2 "Odoo in <city1>, <city2> and <city3>", capital / working week / time difference / languages and currency, then one H3 "Odoo in <City>" per city, with links to the real guide where one exists (ZATCA, WPS SIF, labour camp, Pakistan couriers, e-Fatura, e-Irsaliye, Lahore page). Jump link "Cities" added. Pakistan variant says the office is in Lahore and links /odoo-lahore/. | Local keywords as real content, ~400 to 700 extra words per hub. | src/pages/countries/[slug].astro |
| Service schema on the hubs: every City in areaServed now carries containedInPlace Country. | Disambiguates "Hyderabad", "Birmingham" style city names. | src/pages/countries/[slug].astro |
| /countries/ hub: capital and "N cities covered" on each card, a paragraph naming the city coverage, link to /odoo-lahore/. | Hub already existed; enriched rather than rebuilt. | src/pages/countries/index.astro |
| New page /odoo-lahore/ (the only location page allowed): NAP from SITE (no street), FBR vs PRA tax in one company, PESSI/EOBI payroll, FBR digital invoicing and PRA POS (guides only: the FBR module is not sold here), 11 published Pakistan modules with App Store prices read from MODULE_CATALOG, Lahore industries mapped to real suites (manufacturing, retail, restaurant, distribution, laboratory, hospital), how we work, hosting (Odoo Online ruled out for modules), Beyond Lahore, 6 FAQs. JSON-LD: BreadcrumbList, ProfessionalService (@id /odoo-lahore/#business, parentOrganization = /#organization, address without street, areaServed Lahore/Punjab/Pakistan), FAQPage. | "odoo developer lahore", "odoo lahore", "odoo consultant lahore"; the GBP needs a page whose NAP matches it. | src/pages/odoo-lahore.astro |
| About page "Where we work": "Lahore" now links /odoo-lahore/. | Inbound link to the new page from the entity page. | src/pages/about.astro |

## New country pages: none
Checked the guides for markets outside the 21 hubs: Philippines (PayMongo), Nigeria (Interswitch),
Brazil (Melhor Envio), Nordics (Vipps MobilePay), Southeast Asia (Ninja Van). Each is one connector
guide with no localization, tax or payroll work behind it, so a country page would be thin. Turkey
is the only market besides Pakistan with our own localization modules (wt-tr-*), and it already has a
hub plus /tr/.

## Needs Waqas
- Street line for SITE.address.street, exactly as on the Google Business Profile. The schema on every
  page and /odoo-lahore/ emits it automatically once filled.
- GBP website link: point the profile at https://way4tech.com/odoo-lahore/ (or the home page) and keep
  the name "Way4Tech" (not "...Odoo Partner": we are not one).

## Checks (local build)
- npm run build: 1,320 pages, complete. Internal link scan of dist: 0 broken from this change (11 pre-existing `/<winapp>/download` links, served by public/_redirects).
- /odoo-lahore/: title 52 chars, meta 140, one H1, self canonical, 4 JSON-LD blocks all parse, ~1,750 words, 0 em-dashes.
- 21 hubs render `#cities`; Pakistan, Saudi, US hubs: titles 47 to 54, JSON-LD parse clean.
