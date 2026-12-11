# r3-brand: representation and theme, way4tech.com (2026-12-12)

Scope: header and mega menu, footer, home, /about/, /services/ index layout, /products/ listing on phones, shared menu CSS.
Not touched: service data copy (team servers), solution and suite page copy (team marketing).
Audited live first at 1366 and 390 wide (light only: the site has no dark mode, `color-scheme: light`), on home, /services/,
a service page, /solutions/, a suite, /products/, a product, /demos/, /odoo-guides/, /about/, /contact/, /blog/ and a country page.
Compared for structure only with two large Odoo service firms' home pages: both lead with partner badges, client logos,
ratings and testimonials, then services, industries, a process strip and a closing CTA. We have no partner status and no
published client proof, so the equivalents here are the things a buyer can open: store modules, live demos, guides, and the founder.

1. Mega menu slimmed: header HTML 71.7 KB to 23.6 KB on every page; header DOM 912 to 396 elements (Header.astro, global.css `.mm-*`).
   Every one of the ~170 links stays in the HTML. What went: a 90-character utility string repeated on each link (now short
   `.mm-a` classes), 66 inline SVG icons in the Services and Apps panels, and flag images in the Countries panel. Home page
   HTML 175 KB to 123 KB, /services/ 124 KB to 76 KB, /about/ 117 KB to 69 KB. Verified with Playwright DOM counts, live vs build.
2. Home, new "Who you work with" section in place of six highlight cards: founder (Waqas Riasat, Lahore), independent and not
   an Odoo partner, link to /about/; the six highlights kept as a plain two-column list instead of another card grid.
3. Home hero: eyebrow now "Independent Odoo developers, Lahore, Pakistan"; the "200+ modules" link shows the counted number
   (221 today) so it matches the stat row beside it.
4. Home: the standard-apps card grid (12 cards, with the unprovable line "we've deployed every core Odoo module at production
   scale") and the separate integrations card grid are now one two-column band of text links: all 39 Odoo app pages and all
   20 integration pages (more internal links than before, a fraction of the height).
5. Home: 22 industry suite cards are now a list grouped under the five suite groups (name plus one line each).
6. Home: "Why hire us" six dark cards replaced by "How an Odoo project runs with us": four numbered steps matching the contact
   page's promise, plus three short points. Dropped claims nothing backs (Slack access, Kubernetes).
7. Home: closing CTA lost its two blurred gradient blobs and the " - " dash; services grid shows 6 cards on phones, not 9 (keeping the hosting and server management cards team servers added).
8. /about/ rewritten: plain hero "An independent Odoo development company in Lahore, Pakistan" with four counted proof
   figures (modules, demos, guides, countries); "Who is behind Way4Tech" (founder, author page, LinkedIn, GitHub);
   a company facts panel (based in, founder, Odoo only, versions, delivery, partner status, contact); "How an engagement works"
   (four steps) and the three ways to buy; "How we build"; core services; countries; CTA. Removed the slogan hero, the duplicate
   stat rows and the repeated highlight sidebar. Only facts already in the repo or counted at build time; no team size, years or clients.
9. Country count was "18" in the STATS data (shown on /about/) while every other page says 21. Fixed.
10. Footer second row: six headings (two holding a single link, Arabic and Turkish parked under "Compare") are now five
    even columns: Products, Explore, Live demos, Learn, Company (Company links the founder's author page). Language links moved to
    the bottom bar, which now reads "Way4Tech, Lahore, Pakistan. Independent Odoo developers, not an Odoo partner."
11. /services/ index: eight category headings over three-column grids, most holding one card, are now category panels packed in
    two columns. Page 7,249 to 5,422px on desktop. Hero line lost "productized ... - delivered by senior engineers".
12. /products/ on phones: cards compacted (smaller padding and title, two-line summary, tighter gaps). The 3-per-suite collapse
    was already in place; page height at 390 wide 23,181 to 17,622px.
13. Highlight "Arabic, English, Urdu: multilingual project teams end-to-end" now says "project communication in Arabic, English
    and Urdu" (no team claim).

Checks: clean build (1275 pages), internal link check on dist, grep dist for devcynx / em-dash / "Odoo Partner".
Lighthouse could not load the live site from this machine (FAILED_DOCUMENT_REQUEST, Cloudflare), and local runs on a loaded
laptop give unstable TBT, so the before/after evidence here is bytes and DOM counts, which is what the menu's TBT came from.

Left for Waqas (cannot be built without real material): client logos or testimonials with permission, the Odoo App Store
rating/review count if worth showing, a real photo of the founder, and the street address for the Business Profile NAP.
