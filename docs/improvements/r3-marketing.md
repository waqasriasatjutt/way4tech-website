# r3-marketing: conversion, solutions coverage and site-wide flaws (2026-12-11)

Scope: suites, demos, pricing, product and solution templates, guides with stale facts, the static /guides/ pages, llms.txt.
Not touched: layout, theme, home, about, /products/ listing (brand); the server management service (servers); Basira (agent-guide).
Method: catalogue regenerated from the store branches, every demo on /demos/ requested and logged into through its own
login form, the built dist parsed page by page (links, titles, descriptions, images, CTAs, em-dashes, banned words),
1,944 outbound URLs requested, codespell over src/.

## Solutions and products coverage

1. Catalogue regenerator no longer drops store listings when apps.odoo.com rate-limits. Where: scripts/gen-catalogue.py. Why: the first run got 403 on almost every 19.0 page and silently removed 190 live 19.0 store links. Now a non-answer keeps the last confirmed listing, retries with backoff, and the run reports how many it kept. Verified: rerun, counts below.
2. Catalogue regenerated from odoostore 19.0 and 20.0 (latest 091938fa). Where: src/data/modules-catalog.ts. Result: 245 modules, all with a confirmed store listing. The store scan that was stuck on 12-03 has gone through: the 17 Accounting Pro modules and 7 payment and courier modules (PayMongo, Interswitch, Vipps MobilePay, COD verification, Melhor Envio, Ninja Van, Pakistan couriers) now show as live on apps.odoo.com 20.0, so their product and suite pages link to the store and show the offer instead of "not on the store". The store rate-limited the 19.0 checks, so 191 listings kept their last confirmed URL. doc/COVERAGE_2026_12.md regenerated: 244 of 245 modules have a guide hub, 239 a PDF, 194 a live demo; 71 of 71 demos answer 200.
3. New suite page: Laboratory (LIMS). Where: /suites/laboratory/. Why: Laboratory Management is on the store (USD 399, Odoo 20) with a 6-chapter guide and a 92-page PDF, but had no suite, no demo listed and no path from the hospital suite. Content from the guide and manifest only. Verified: built page, demo login checked.
4. New suite page: Manufacturing and Shop Floor. Where: /suites/manufacturing/. Why: Shop Floor Control, PLM / ECO and the new PLM Fabrication module (all on the store) and their 5 guides and live demo sat on no suite page. Verified: built page.
5. Lab demo added to /demos/ (lab-demo.way4tech.com, non-admin lab.manager login) and to the case-study demo list. Verified: HTTP 200 and a real login through /web/login.
6. Auto Parts Wholesale suite said "not on the Odoo Apps Store yet; ask us". It is listed for Odoo 19 and 20. Module card with price added, the "price on request" box and the stale FAQ answer replaced. Where: /suites/auto-parts/, and the same "not yet on the store" line in the three auto parts guides.
7. Garage suite now carries Car Wash Management and Car Wash POS (both on the store, previously on no suite page), the car wash demo, guide link and a car wash FAQ. Where: /suites/garage/.
8. Distribution suite updated to Van Sales Enterprise 20.0.10: badge, module role, and a "what is new" entry for the 200-van hardening and the field app UX round, plus the eight translations. Source: odoostore 20.0 commits ab111d5d, 8c1fd88a, cb299e5c. Where: /suites/distribution/.
9. Hospital suite links the new laboratory suite. llms.txt lists the laboratory and manufacturing suites.

## Demos

10. All 70 listed demos return 200 and every printed login works (tested by posting the login form and checking the redirect, not just the status). No dead demo.
11. "Every Odoo demo opens with the same login" was not true (distribution, auto parts and now the lab use their own). Reworded on /demos/ and the 404 page. llms.txt demo count 70 to 71.

## Conversion

12. Every suite page ends with a "Next step" block: try the demo, buy the lead module on the Odoo Apps Store (link from the catalogue, only when a live listing exists), talk to us, WhatsApp, and the free PDF guide. Why: the main column ended on FAQs; the store link existed in the data but was never offered. Where: all suite pages.
13. Product pages: "View on Odoo Apps" now says "Buy on Odoo Apps" (or "Get it free on Odoo Apps" for free modules). Where: /products/*/ hero.
14. Pricing page: new block with the real store pricing (number of listed modules, free count, price range and median, all computed from the catalogue at build time) and links to suites, modules and demos. Why: /pricing/ only covered project pricing, so a buyer looking for a USD 249 module saw "From $4,900". Where: /pricing/.
15. /suites/ and /solutions/ index pages end with a next-step block (demo, contact, guides). They were the two hub pages with no call to action in the page body.
16. Contact form checked end to end: validation answers 400 without a phone number; one marked TEST submission created lead 361 in the portal CRM (please delete). Code reviewed: honeypot, time trap, phone with country code, retry without metadata, internal note not mailed to the visitor.

## Stale facts and flaws

17. Gym guides said there is no member portal or online booking; Gym Management 2.0 (19.0.2.0.1, 20.0.2.0.1) has both. Fixed the hub FAQ, the module paragraph, the "does not do" callout and the class booking FAQ; the suite FAQ now lists the real dependencies (Website and Portal too). Where: /odoo-guides/odoo-gym-management/, /odoo-guides/odoo-gym-class-booking-waitlist/, /suites/gym/.
18. Static user guides under /guides/ (linked from store listings): 223 images got their real width and height read from the files, 9 pages got a meta description, and the em-dashes in the CAFM guide went. Why: these were most of the "images without dimensions" and every page with an empty description.
19. Country cost pages: the one em-dash in the template replaced. Where: /countries/*/cost/ (21 pages).
20. Spelling: "Plateforme Agreee" corrected to "Plateforme Agréée" (France e-invoicing). codespell found nothing else that was not a trade term (despatch, ream, IIF, tread).

## Checked and left alone

- 0 broken internal links, 0 duplicate titles and 0 duplicate descriptions among indexed pages before and after.
- "Odoo partner" hits are all the "we are not an official Odoo partner" answer. No devcynx anywhere.
- The 264 remaining img tags without dimensions are the empty lightbox image in the gallery dialog (filled by script), not content images.
- Suite word counts are now 816 to 1,828 rendered words (gym 912, school 862, jewellery 898, retail 957, rental 921, garage 871, facility 974), so the "400 to 500 word" problem from earlier notes is gone.
