# seo2: technical SEO, content accuracy and performance (2026-12-10)

Audit method: full build, every page parsed (title, meta, canonical, robots,
hreflang, JSON-LD, headings, images, links), JSON-LD checked against
schema.org and Google's documented requirements, 1,884 outbound URLs
requested, live response headers checked with curl. Re-run after the changes:
0 broken internal links, 0 Product nodes without an offer, 0 articles without
an image, 0 hreflang on noindexed pages, every breadcrumb and collection item
resolves to a built page.

## Structured data

1. Module pages are typed SoftwareApplication with platform (Odoo series), softwareVersion, sku (technical name), sub-category and up to five screenshots. Where: /products/*/ (247). Why: a module is software, and the node said nothing about what it runs on. Verified: JSON-LD on /products/wt-hrms-onboarding/.
2. Product type only where a real store offer exists. Where: 52 /products/*/ pages for unlisted or unpriced modules (Accounting Pro, couriers, payments...). Why: Google treats every Product node as a merchant listing and reports one with no offer, review or rating as an error. Verified: validator, 0 Product nodes without offers.
3. Odoo's own apps credited to Odoo S.A. Where: /modules/*/ (39). Why: the app node named Way4Tech as provider and carried a USD 0 offer, which called Studio and other Enterprise apps free. Now the app has its publisher and no price. Verified: JSON-LD on /modules/crm/, /modules/studio/.
4. Implementation Service node on every Odoo app page, linked to the app by @id. Where: /modules/*/. Why: what we sell there is the implementation. Verified: JSON-LD.
5. Every guide Article now has an image (the guide's first real screenshot, else the section card). Where: /odoo-guides/*/ (380). Why: Article markup without image is not eligible for article results. Verified: validator, 0 articles without image.
6. Product user-guide chapters are TechArticle with articleSection; stand-alone regulatory guides stay Article. Where: 369 chapter pages. Verified: JSON-LD on /odoo-guides/odoo-hrms/.
7. Guide chapters point at their hub (isPartOf), name the modules they document (about, with our product URL), and attach the printable PDF (associatedMedia). Where: /odoo-guides/*/. Verified: JSON-LD.
8. Construction Cloud guide chapters: image, @id, author, and real datePublished/dateModified from the chapter file's history; article dates also in Open Graph. Where: /software/construction-cloud/guide/*/ (60). Verified: validator.
9. /erp-software/ Article gets image, datePublished and dateModified. Verified: JSON-LD.
10. Comparison pages carry an Article node (headline, image, dates from the data file's history, both products as about). Where: /compare/*/ (10). Verified: JSON-LD on /compare/odoo-vs-sap/.
11. Industry pages carry a Service node (Odoo rollout for that industry, with the industry as audience). Where: /industries/*/ (25). Why: the canonicalised /solutions/ twins had one and the canonical pages did not. Verified: JSON-LD.
12. Integration pages carry a Service node for the connector build. Where: /integrations/*/ (20). Verified: JSON-LD.
13. OWL course: Offer with category Free, image and linked provider/author @ids. Where: /learn/odoo-owl/. Why: Google's course list asks for the price even when it is free. Verified: JSON-LD.
14. OWL breadcrumbs start at Home. Where: /learn/odoo-owl/ and its 40 lessons. Why: the trail began at "Learn" with no root. Verified: validator.
15. /demos/ is a CollectionPage listing all 70 demos. Verified: JSON-LD.
16. /modules/ is a CollectionPage of the 39 Odoo apps. Verified: JSON-LD.
17. /solutions/ is a CollectionPage whose items use each solution's canonical URL (the /industries/ twin where one exists). Verified: validator, every item resolves.
18. /countries/ is a CollectionPage of the 21 market pages. Verified: JSON-LD.
19. /blog/ carries a Blog node with its posts, using the same @id the posts already point to with isPartOf. Verified: JSON-LD.
20. /about/ is marked AboutPage about the Organization. Verified: JSON-LD.
21. Arabic and Turkish pages carry the Organization node. Where: /ar/*, /tr/* (16). Why: they were the only pages without it. Verified: JSON-LD on /ar/uae/.
22. Every Service provider on country, solution, Arabic and Turkish pages references the one Organization by @id instead of an anonymous copy. Where: /countries/*/, /solutions/*/, /ar/*, /tr/*. Verified: JSON-LD.
23. Organization node gains knowsAbout, email and telephone. Where: every page. Verified: JSON-LD on /.

## Meta, canonical, hreflang, sitemap

24. hreflang removed from noindexed pages. Where: 238 service-by-country and country-topic pages. Why: a noindexed page asking to be shown in a region is a contradiction search engines ignore. Verified: validator, 0 left.
25. Module pages share their own banner (1000x500, real size in og:image:width/height) instead of the generic products card. Where: /products/*/ with a banner (about 230). Verified: meta on /products/wt-hrms-onboarding/.
26. The default share card is a 55 KB JPEG instead of the 367 KB og.png. Where: home and every page without a section card, plus Organization and BlogPosting publisher images. Why: WhatsApp drops link previews for images over about 300 KB. Verified: file size, meta.
27. Arabic and Turkish og:description and twitter:description use the same clamped text as the meta description. Where: /ar/*, /tr/*. Verified: meta.
28. Sitemap lastmod for the 8 Construction Cloud feature pages comes from their template and data, not the build time. Verified: sitemap-0.xml.
29. Sitemap lastmod for /odoo-guides/user-guides/, /demos/ and /careers/ reads their own template and data files. Why: the directory took the guide template's date, demos and careers ignored their data. Verified: sitemap-0.xml.
30. Thin duplicate consolidated: /products/way4tech-logistics/ (191 words, superseded) names /products/wt-transport-management/ canonical, says so on the page, and is out of the sitemap. Verified: canonical tag, sitemap.

## Internal links and content accuracy

31. Guide sidebars link each module to its page on this site, with the store link underneath only where the catalogue confirms a live listing. Where: /odoo-guides/*/. Why: every module went to apps.odoo.com, including the 24 that are built but not listed, whose store URLs are dead ends. Verified: rendered sidebar on /odoo-guides/odoo-hrms/ and an Accounting Pro chapter.
32. Windows app pages list their guides. Where: /backup/, /bridge/, /callerid/, /capture/, /face/, /posbridge/, /tally/, /weighbridge/, /windows-apps/. Why: 10 guides already named these pages in linkFrom, but the template never rendered the block. Verified: link check script, 0 linkFrom paths unrendered.
33. 10 guides pointed linkFrom at /modules/wt_*/ URLs that do not exist; now the real /products/*/ pages list them (AI assistant, coworking, equipment rental, laundry, marketing automation, quotation follow-up, sales commission, water delivery, WhatsApp, WhatsApp OTP). Verified: same script.
34. Transport and freight industry pages recommended the superseded "Way4Tech Logistics" entry; they now link Transport Management and Freight Forwarding. Where: /industries/logistics-transport/, /industries/freight-forwarding/. Verified: rendered page.
35. Suite count is computed from the data (23, pages said 22). Where: /services/, /software/. Verified: rendered page.
36. llms.txt: 21 markets (said 18), adds the three missing country links (Poland, Belgium, Malaysia), and states the independent, non-partner status. Verified: file.
37. llms.txt: new sections for the 23 industry suites, the demos page, the user-guide directory, Construction Cloud and the Windows apps. Verified: every URL in it is a built page.
38. Two outbound sources updated to their final URLs (FBR rate card over https, PayMongo docs host). Where: /odoo-guides/odoo-payroll-pakistan/, /odoo-guides/odoo-paymongo-payment-gateway/. Verified: curl.

## Performance

39. Hashed CSS and JS under /assets/ cached for a year (immutable). Why: Pages served them with max-age=0, so every page view revalidated the 76 KB stylesheet before first paint. Verified: live header was max-age=0 before; check after deploy.
40. Share cards under /og/ cached for a day. Verified: header after deploy.
41. Static images, fonts and flags (/og/*, /shots/*, /fonts/*, /flags/*, icons, manifest) no longer invoke the Pages Function (the www redirect middleware) on every request. Where: public/_routes.json. Verified: file.

## Checked and left alone

- HowTo markup: not added. Google stopped showing HowTo results in 2023, and no page would gain from it.
- FAQPage stays where it is: all of it is real, visible Q&A.
- apps.odoo.com answered 403 to the automated check (rate limit), so store URLs were not re-verified here.
- zatca.gov.sa and mohre.gov.ae refuse connections from outside their countries; those links are not broken.
- Header mega menu (71 KB of HTML per page) is the main TBT cost; it belongs to the ux team.
- 28 guide and blog headlines run past 110 characters. Not an error under current guidance, so left as written.
