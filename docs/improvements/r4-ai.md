# Round 4, ai team (2026-12-22)

Goal: way4tech.com ranks for and converts on AI-for-Odoo searches ("odoo ai agent", "ai for odoo community",
"odoo ai without openai", "odoo ai integration", "odoo chatgpt / llm integration", "local llm odoo ollama",
"odoo ai assistant urdu arabic", "odoo 20 ai community vs enterprise"). Before this round AI existed only as
product pages and the Basira guide series: no hub, no service, no comparison, nothing in the menu or on home.

| What | Why | File |
|---|---|---|
| New hub /odoo-ai/ (about 2,800 words in main): what Basira does, Fill with Basira, skills by app (table, prices from catalogue), languages, voice, morning brief, trust, brain options, other AI modules, Basira vs Odoo AI, limits, guide chapters (from the series), FAQ. SoftwareApplication + FAQPage + BreadcrumbList JSON-LD. Demo link and login from demos.ts. | Category page for the AI queries; one place to convert (demo, free Lite, store, service). | src/pages/odoo-ai.astro |
| New service /services/odoo-ai-integration/ via SERVICES + SERVICE_DETAIL (phases, client provides, decisions, failure modes, out of scope, FAQs, modules). Only real modules claimed: wt_agent, wt_agent_lite, wt_ai_assistant, wt_doc_capture (local Tesseract OCR), wt_whatsapp_connector. No wt_wa_assistant claim (not on the store). Not added to the CROSSED country list, so no /services/odoo-ai-integration/<country>/ pages. | "odoo ai integration", "odoo llm / ollama" buying intent. | src/data/site.ts, src/data/services-detail.ts |
| New comparison /compare/odoo-ai-community-vs-enterprise/. Static page (the COMPARISONS template hard-codes "Odoo vs X" and a migration block), same rules: no prices, Odoo facts only from odoo.com release notes and docs (cited, Odoo 20 credits sentence re-checked live 12-22), and a "when not to buy Basira" callout. Card added to /compare/. | "odoo 20 ai community vs enterprise". | src/pages/compare/odoo-ai-community-vs-enterprise.astro, src/pages/compare/index.astro |
| Basira catalogue entries (11 wt_agent*) set published: true with 20.0 store URLs. All 11 listings answer 200 on apps.odoo.com; the catalogue still said "not on the store", so product pages showed no Buy link. Same result gen-catalogue.py gives on its next run. | Product pages and hub can link the store. | src/data/modules-catalog.ts |
| Header: new top-level "Odoo AI" mega panel (hub, Lite, service, comparison, AI Assistant, guide, demo); mobile menu entry. Checked at 1024 and 1280 wide, header stays one row. | Site-wide internal links to the hub. | src/components/Header.astro |
| Home: one compact "AI for Odoo Community" band after Services, prices from the catalogue. | Home link equity to the hub and service. | src/pages/index.astro |
| Product pages: "Overview" link to /odoo-ai/ on every Basira module, wt-ai-assistant, wt-whatsapp-connector and the two doc-capture modules. /products/ Basira suite heading links to /odoo-ai/. | Cross-links. | src/pages/products/[slug].astro, src/pages/products/index.astro |
| Guides: an "Odoo AI" sidebar box on the Basira hub, all its chapters, the Claude AI Assistant, WhatsApp and scanned-bills OCR guides. | Cross-links. | src/pages/odoo-guides/[slug].astro |
| /demos/: Basira card gets "Odoo AI overview, prices and comparison" (optional `more` field on DemoItem). | Cross-links. | src/data/demos.ts, src/pages/demos.astro |
| Suites related lists: hr-payroll, distribution, accounting-pro -> /odoo-ai/; integrations -> the AI service. (There is no "sales" suite.) | Cross-links. | src/data/suites.ts |
| llms.txt: "AI for Odoo" section and the AI service line. | LLM crawlers. | public/llms.txt |

Not claimed anywhere (no evidence on the site): the Basira 2.0 LLM planner, Enterprise compatibility, Odoo AI prices.
