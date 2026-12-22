# Round 4, content team (2026-12-22)

| What | Why | Where |
|------|-----|-------|
| Engineering blog draft id 44 "Odoo 19 traps that break a module without an error" (`/blog/odoo-19-traps-that-break-a-module-silently/`), unpublished | Link-earning content from real fixes (odoostore commits c44b1bb8, 352eed6c, odoostore-19 736f3393; memory feedback_odoo19_model_data_gotchas) | Odoo portal, blog 1 |
| Engineering blog draft id 45 "ZATCA in Odoo 19 Community: why one timeout blocks the journal" (`/blog/zatca-odoo-19-invoice-chain-journal-blocked/`), unpublished | Code reading of l10n_sa_edi (Odoo 19 Community source); targets the two real error strings people search; distinct from the setup guide | Odoo portal, blog 1 |
| Engineering blog draft id 46 "An AI agent for Odoo that does not need a language model" (`/blog/odoo-ai-agent-without-a-language-model/`), unpublished | Basira architecture from os20-agent/wt_agent code (matcher, rehearsal, grounding check); supports AI products | Odoo portal, blog 1 |
| Off-page and authority plan with paste-ready copy, 12-week calendar, measurement | Diagnosis is authority, not pages | docs/OFFPAGE_PLAN_2026_12.md |
| waqasriasat.com: descriptive links to way4tech.com services, suites, Basira | Pass personal-entity authority to money pages, not only the homepage | waqasriasat-website repo |

To publish a draft: set `website_published=True` on the blog.post (odoo shell on the kit), then dispatch
`odoo-blog-publish` to rebuild. One per week per the plan.
