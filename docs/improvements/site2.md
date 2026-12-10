# site2 improvements, way4tech.com content templates (2026-12-10)

Scope: /learn/ and the OWL course, /countries/*, /industries/* and /solutions/*, /about/, /author/, /blog/ index.
Not touched: titles, meta, schema (seo2); nav, forms, CTA components, home, products, demos (ux).
Audited live at 1366 and 390 wide first. Each item checked in the built dist and live after deploy.
The same pass on waqasriasat.com (31 items) is logged in that repo's docs/improvements/site2.md.

1. Lesson pages: collapsible "Course contents" with all 40 lessons by part, the current one marked (/learn/odoo-owl/*/). Lessons only linked previous and next before.
2. Lesson pages: progress bar under "lesson N of 40", and the part in the breadcrumb.
3. Lesson pages: reading progress kept on the device (localStorage): a lesson counts as read when its end is reached; ticks show in the contents. Nothing is sent anywhere.
4. Copy button on every code block in a lesson, with room above the first line so it never covers code. The course says to type the code into a module; copying 40 lines by hand on a phone picked up stray text.
5. "On this page" list of the lesson's sections (h2s) at the top.
6. Left and right arrow keys move between lessons (ignored while typing or with modifier keys).
7. Lesson body line height raised to 1.75 for long paragraphs and list items.
8. Course index: "Start lesson 1" button, "Continue where you left off" link and read ticks from the same on-device progress (/learn/odoo-owl/).
9. /learn/: "Start the first lesson" went to the course index, not a lesson. Now the first lesson, by name, with a separate "See all 40 lessons".
10. /learn/: said "Eighteen markets"; the country list has 21. Now read from the data.
11. /learn/: "Over 200 modules" is now the counted number of published store modules.
12. Country pages said "Odoo versions v12 to v19" and "we work on Odoo 17, 18 and 19" while the store modules ship for 20. Now v12 to v20 and 17 to 20, on the country page, its FAQ, the topic pages and the cost pages.
13. Country pages: new "Our Odoo guides for <country>" section, chosen from each guide's own region field and skipping guides already listed at the bottom (/countries/*/). Pakistan now links its payment gateway, courier and queue guides; Saudi Arabia links the SMSA/Naqel/Aramex connector guide that the shipping section listed only as "paid connector".
14. /countries/: 21 cards in one grid are now grouped by region (GCC, South Asia, Middle East and Türkiye, Europe, Americas, Asia Pacific) with jump chips and counts.
15. Solution pages that canonicalise to an industry page (25 of 37) now show a visible "Read the full rollout plan" box linking it. Nothing on the page told a reader the deeper page existed.
16. Solution pages: "Other industries" was the same first six solutions on all 37 pages; now the six that follow each page, so every solution gets linked.
17. /solutions/: short explainer of solutions vs industries with a link to /industries/, and a "Rollout plan" badge on the sectors that have one.
18. /industries/: button said "25 Odoo modules"; /modules/ lists 39. Now read from the data.
19. /about/: the "live demo systems" link went to /case-studies/; now /demos/.
20. /about/: said the author page "lists every published module"; it shows six. Now points to the module catalogue for every module and to the author page for the developer.
21. /about/: new "What you can check before you talk to us" row: user guides (with PDF count), live demos, suites, OWL lessons, all counted at build time and linked.
22. /about/: the demo count linked to /demos/ came from the shorter case-studies list; now counted from the /demos/ directory itself.
23. /author/waqas-riasat/: new "Guides, a course and running demos" section with counted guides (and PDFs), OWL lessons and demos. The page counted only blog posts, the smallest of the three.
24. /author/waqas-riasat/: links his build write-ups on waqasriasat.com/work/ (rel=me).
25. /blog/: search box and topic filter buttons with counts (tags used on 2+ posts), live result count, ?tag= supported. 40 posts had no way to narrow them.
26. /blog/: lede described the publishing plumbing ("authored directly from our Odoo portal"); now says what the posts cover.
