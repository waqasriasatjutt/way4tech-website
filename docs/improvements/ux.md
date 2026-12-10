# UX and conversion pass, 2026-12-10 (team ux)

One line per improvement: what, where, why, how verified. "Local" means Playwright
against the built dist at 390px and 1366px; "live" means way4tech.com after deploy.

## Site-wide (Base, Header, Footer, global.css)
1. Skip to content link as the first tab stop, main gets id="main" (Base.astro, all English pages). ~250 menu links stood between a keyboard user and the page. Verified: first Tab focuses it, Enter moves focus to main.
2. One visible focus ring for every link, button, field and summary (global.css). Only the primary button and cards had one. Verified by tabbing the header and footer.
3. Desktop mega menus report aria-expanded, open on click as well as hover/focus, close on Escape and on an outside click (Header.astro). Verified: click sets aria-expanded=true, Escape closes and returns focus.
4. Phone menu: Escape closes it, a link tap closes it, the page behind stops scrolling while it is open, the button label switches between Open and Close menu (Header.astro). Verified locally.
5. Module search box at the top of the phone menu, landing on /products/?q= (Header.astro). The phone menu had no search. Verified: "garage" lands on 4 matches.
6. Phone call-to-action bar (WhatsApp + Get a quote) after the first screen of scrolling, hidden near the footer and on contact/careers (Base.astro). Verified: shows after scroll at 390px, hidden at 1366px.
7. The bar's quote link carries the page path as source and the module or suite as product, like the in-page buttons. Verified in the built HTML of /products/wt-hrms-core/.
8. Back-to-top button after two screens of scrolling, focus returns to main (Base.astro). Verified locally.
9. prefers-reduced-motion: no smooth scroll, no card lift, no menu fade (global.css).
10. Footer: WhatsApp opens with the page it was sent from and in a new tab; LinkedIn gets its icon instead of the text "in"; Quote and Demo buttons under the contact block (Footer.astro).
11. Footer column labels are headings and the footer has a hidden heading, so screen reader heading lists reach it (Footer.astro).
12. Footer "20+ integrations" now counts the integrations list (Footer.astro); the "Built with Astro" line became a Back to top link.
13. Header WhatsApp icon has a full label ("opens in a new tab"); decorative chevrons and menu icons are aria-hidden (Header.astro).

## Lead forms (contact, careers, functions/api)
14. Contact form validates every required field at once with a message under each field, aria-invalid and aria-describedby, focus on the first problem (contact.astro). Verified: empty submit flags name, email, phone, service, message.
15. Email checked when the visitor leaves the field (contact.astro). Verified: "bad@" shows "That email address does not look complete."
16. Phone numbers typed as 00971... are rewritten to +971... before the country-code check (contact.astro). Verified locally.
17. Success state replaces the form with a confirmation panel, WhatsApp and demo buttons, focused and announced (role=status, aria-live) so nobody sends twice (contact.astro).
18. Error and result messages are announced to screen readers and focused (contact.astro, careers/apply.astro).
19. Time trap against bots: the page sends how long the form was open; posts under 2 seconds get a silent success and no lead (functions/api/lead.ts, functions/api/apply.ts, both forms).
20. Honeypot wrapped and labelled so it is hidden from assistive tech as a block, not an unlabelled field (contact, careers/apply).
21. Message box: helpful placeholder, 4000-character limit matching the server, counter in the last 400 (contact.astro).
22. "Fields marked * are required" note at the top of the form (contact.astro).
23. Arriving from a module or suite page preselects "Product inquiry" instead of "Select a service" (contact.astro).
24. "Check our work before you write" panel beside the form: published module count, demo count and country guide count, each computed from the data and linked (contact.astro).

## Catalogue and directories
25. /products/: search box over name, summary, category and suite, with live result count (products/index.astro). Verified: ?q=payroll gives 7 of 247.
26. /products/: suite, Odoo version and price filters; the filtered view is written to the URL so it can be shared (?q=, ?suite=, ?v=, ?price=). Verified: Odoo 20 gives 236, priced 213.
27. /products/ on phones shows 3 cards per suite with "Show all N" (cards stay in the HTML). Mobile height 70,148px to about 23,000px. Verified locally.
28. /products/: empty state with "Ask about a module" (prefilled with the search) and Clear filters. Verified with a nonsense query.
29. Pricing clarity on product cards: "USD 249 one-time", "Price on Odoo Apps" for listed modules without a manifest price, "Price on request" otherwise, plus one line explaining store prices and paid dependencies (products/index.astro).
30. Product pages: "Try the demo" button in the hero when a demo exists, with its login printed under it; price reads "one-time, on Odoo Apps" for store modules (products/[slug].astro). Verified on /products/wt-hrms-core/.
31. Product pages: the demo links lower down print the real login instead of "ask us for a demo login" (products/[slug].astro).
32. /demos/: three-step "how to sign in" panel (open, which box gets w4demo / Demo2026, what the login can do) (demos.astro).
33. /demos/: industry filter chips with counts (aria-pressed), combined with the text filter; ?industry= and ?q= deep links. Verified: ?industry=healthcare shows 4 of 70.
34. /demos/: live "N of 70 demos shown" count; filter uses class toggles instead of re-querying inline styles on every key press (demos.astro).
35. /demos/: copy buttons and Open demo links name the demo for screen readers; the "Copied" toast is announced and sits above the phone CTA bar (demos.astro).
36. /demos/ on phones: 4 cards per group with "Show all" (demos.astro).
37. /odoo-guides/: search across 78 guides with ?q= support, category jump links, empty state pointing at the module guide directory (odoo-guides/index.astro). Verified: payroll gives 5.
38. /odoo-guides/ on phones: 4 guides per category with "Show all" (odoo-guides/index.astro).
39. /odoo-guides/user-guides/: search plus "Has a PDF" and "Has a demo" filters, result count, empty state (user-guides.astro). Verified: garage gives 4.
40. /odoo-guides/user-guides/: table captions, scope="col" headers, link text that names the module for screen readers; phones show 5 rows per suite with "Show all".
41. Guide pages end with Ask a question, Try the live demo (when the guide has one, with its login) and WhatsApp, instead of one button (odoo-guides/[slug].astro).
42. Suite pages: WhatsApp button in the hero and the demo login under "Try the demo", read from the demo directory (open demos say no login is needed) (suites/[slug].astro). Verified on /suites/garage/.
43. Solution pages: WhatsApp button in the sidebar next to Get a quote (solutions/[slug].astro).
44. Every page WhatsApp button (37 links in 16 templates) opens the chat with the page address prefilled, so the first message says where the visitor came from.

## Breadcrumbs, home, 404
45. Visible breadcrumbs (new Crumbs component) on 14 hubs: contact, demos, products, suites, industries, services, modules, solutions, pricing, integrations, countries, compare, recent work, resources. The schema trail was there, nothing on screen.
46. Visible breadcrumbs on 7 detail templates: industries, services, modules, solutions, integrations, compare, countries (several hundred pages).
47. /odoo-guides/ gets a visible breadcrumb; guide directory crumb marks the current page with aria-current.
48. Home: integration cards link to their own integration page instead of all pointing at /integrations/; "See all 20" counts the list.
49. Home: the shared demo login is printed above the demo cards, and each card shows its own login or "open, no login needed".
50. Home on phones: 6 cards each for modules, solutions, suites and integrations with "See all" buttons; mobile height 23,851px to about 19,200px.
51. Home: hero WhatsApp link opens in a new tab with context; FAQ plus signs hidden from screen readers; final CTA tagged source=home.
52. 404: search box for modules or guides, and a "Did you mean" list built from the sitemap by matching the words of the missed address. Verified: /products/wt-hrms-cor/ suggests /products/wt-hrms-core/ first.
53. 404: Live demos, Industry suites and Odoo guides added to the "Main sections" cards; WhatsApp opens in a new tab.
54. Screenshot gallery dialog: accessible name, "3 of 12" position, 44px buttons, next image preloaded (ShotGallery.astro).
