# Round 3, team servers, 2026-12-12: server management service and the hosting story

One line per change: what, where, why, how verified. "Built" means `astro build` in the
worktree plus a check of the generated HTML; "live" means way4tech.com after deploy.

## New service: Odoo server management
1. New service `/services/odoo-server-management/` (src/data/site.ts SERVICES, category Cloud, after hosting). The site sold hosting on our servers but had nothing for the buyer who already owns a VPS or cloud account and needs it run. Slug chosen against docs/KEYWORD_MAP_2026_12.md: "odoo hosting" stays owned by /services/odoo-saas-hosting/; this page takes "odoo server management, managed odoo server, odoo server administration", a different intent (the client owns the server). Verified: page built, title and H1 in dist.
2. Full detail entry (src/data/services-detail.ts): meta title and description, H1, lede, three intro paragraphs from how the fleet is actually run (20+ Ubuntu servers, Odoo 17 to 20, one multi-tenant platform with about 85 tenant databases), five phases (takeover review, hardening, proven restore, capacity and tuning, operations), what the client provides, four decisions, six failure modes taken from real operations (disk full of backups, workers killed by memory limits, proxy worker build-up, forgotten databases, hand-copied files, hostnames that skip the proxy), out of scope, pricing note with no figures, eight FAQs. No client names, servers or hostnames.
3. Non-Odoo apps are a section on the same page ("Server management for apps other than Odoo") rather than a separate thin page: same arrangement, same backups and patching, with the condition stated (Linux, containers or services, restorable).
4. "What we run on the server" section: Ubuntu LTS, Docker compose per app, Odoo 17 to 20, PostgreSQL, Nginx Proxy Manager or Nginx with Let's Encrypt, Cloudflare DNS/proxy/SSL/Pages, Plesk where already used.
5. "Backups you can hold yourself" section linking the free Local Backup Agent (/backup/) and both backup guides; module cards for Cloud Backup Pro, Local Backup Agent Link and the audit log.
6. Incident response described as a capability (contain, entry point, close, rebuild clean, restore, report), not as a client story.
7. New optional `sections` field on ServiceDetail and its renderer in src/pages/services/[slug].astro (after "What is included"), so the tiers and adjacent-scope blocks use the same data model as everything else. Services without it render as before. Verified: other service pages unchanged in dist apart from related links.
8. Server line icon (Lucide `server`, vendored) and the emoji mapping for it (src/data/icons.ts).
9. Schema: the page gets the same Service + BreadcrumbList + FAQPage JSON-LD as every service; OG image is the services card (/og/services.jpg). Verified in dist.
10. No country variants: /services/<slug>/<country>/ is generated only for the six CROSSED services and every one is noindex, so the new service is deliberately left out (no doorway pages).

## Where it shows
11. Services mega menu (automatic, Cloud services sit in the Core column), services index grid, and the "All N services" counts (now 17).
12. Services index "Not sure which service you need?" gains two cards: hosting ("you want someone else to run Odoo") and server management ("you have a server nobody really owns"); intro now says six starting points.
13. Footer services column adds hosting and server management after the first eight (Footer.astro); neither was in the footer before.
14. Home services grid is an explicit list of nine: the seven build services plus hosting and server management (index.astro). The grid said "from discovery to hosting" but showed no hosting card.
15. Related links: hosting, support, migration and audit pages now list server management in "Read next"; server management lists hosting, support, migration, audit, consultancy.
16. Contact form option "Hosting / server management", with the keyword fallback (hosting, server, saas, backup) so the "Scope this work" buttons on both pages preselect it; the lead API maps it to the service page for x_enquiry_url (contact.astro, functions/api/lead.ts).
17. Resources page "Running Odoo on Docker" now points at server management, which is the page about running Odoo on Docker.
18. llms.txt: hosting and server management listed as services with one line each; hosting removed from the "also" list.
19. Both backup guides add the two service pages to linkFrom, so each service page shows them under "Odoo guides on this topic".
20. KEYWORD_MAP row for the new page.

## Hosting page fixes (/services/odoo-saas-hosting/)
21. Removed claims the operation cannot back as written: "99.9% SLA" in the tagline and list, "auto-scaling infrastructure", "disaster recovery and geo-redundancy". Replaced by what is true: uptime target and response tier written into the agreement and reported monthly, sizing from real load, off-site backups with drilled restores.
22. New "Three ways to host Odoo with us" section: managed single instance, managed SaaS platform (on the WT SaaS Odoo Kit, which runs our own platform), and your server with our management, linking the new page and the kit. No prices.
23. New "Backups you can hold yourself" section: Cloud Backup Pro, free Local Backup Agent, local PC/NAS guide; Local Backup Agent Link added to the module cards.
24. New "Odoo.sh and Odoo Online" section: what we do on Odoo.sh (branches, staging builds, submodules, version bumps, SSH into builds) and the export route for Odoo Online.
25. Three new FAQs: an honest answer to "Do you offer a 99.9% uptime SLA?", "Which plan do I need?", "Can we keep our own copy of the backups?". Intro gains the stack paragraph and the pointer to server management. Pricing note says staging is priced as its own smaller environment.
