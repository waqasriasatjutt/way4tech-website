# Off-page and authority plan, way4tech.com (2026-12-22)

Owner: Waqas. Written by the round 4 content team. Every item marked **WAQAS** needs an account in
his own name, so nobody else can do it. Copy below is ready to paste. Nothing here claims Odoo
partnership, certification, invented clients, reviews or numbers.

## Why this plan, in one paragraph

way4tech.com has 1,036 indexable URLs, clean technical SEO and long, specific content, and it still
ranks for almost nothing while our own apps.odoo.com listings rank #1 for the same niche queries
(PK payroll, labour camp, van sales, AI agent). The difference is authority: apps.odoo.com is linked
from everywhere, way4tech.com is linked from almost nowhere. More pages will not fix that. Links,
mentions, a verified business entity and reviews will. The order below is by impact per hour.

## Ranked list

| # | Item | Who | Effort | Why it ranks here |
|---|------|-----|--------|-------------------|
| 1 | Measurement: GSC, GA4, Bing, AI crawlers | WAQAS (15 min) | tiny | Without it nothing below can be judged |
| 2 | Google Business Profile: rename + address + category | WAQAS | 30 min | Local pack for "odoo developer lahore"; entity confirmation |
| 3 | Odoo store listings link to the module page, not the homepage | store team (in progress) | done by us | 446 of 469 manifests point at `/`; each fix is a relevant link from the strongest domain we have |
| 4 | Client reviews (GBP + GoodFirms + Clutch) | WAQAS | 1 h + follow-ups | Reviews are the trust signal every directory and Google uses |
| 5 | Odoo forum answers (15 themes below) | WAQAS | 30 min each | Topical links from odoo.com, read by exactly our buyers |
| 6 | Engineering posts cross-posted with canonical | WAQAS | 20 min each | dev.to/Hashnode/Medium pass readers and links back to the original |
| 7 | GitHub profile README + public free modules | WAQAS | 2 h | github.com links, developer trust, AI crawler citations |
| 8 | LinkedIn company page | WAQAS | 45 min | Entity signal, sameAs target, sharing channel |
| 9 | GoodFirms profile fixes | WAQAS | 30 min | Exists but has placeholder data and a claim the site no longer makes |
| 10 | Clutch profile | WAQAS | 1 h + review calls | Strongest B2B directory; reviews are verified |
| 11 | YouTube walkthroughs per suite | WAQAS | 1 h per video | Video results on product queries; embeds on product pages |
| 12 | Basira press angle | WAQAS sends | 2 h | One-time news hook: AI agent for Community, Urdu, no AI subscription |
| 13 | Old pages.dev results showing "Gold Partner" | WAQAS (GSC) | 10 min | Stale false claim still in Google |

---

## 1. Measurement first (week 1, WAQAS, 15 minutes)

1. **Google Search Console.** A `google-site-verification` TXT is already on the way4tech.com DNS, so the
   Domain property is probably verified. Open https://search.google.com/search-console, confirm
   `way4tech.com` (Domain) is listed, then **Sitemaps -> add `https://way4tech.com/sitemap-index.xml`**.
   Add `waqasriasat.com` as a second Domain property the same way (TXT record; any of us can write the TXT
   into Cloudflare once you paste it).
2. **Bing Webmaster Tools.** https://www.bing.com/webmasters -> "Import from Google Search Console". One
   click, it brings both sites and sitemaps. IndexNow already pings Bing on every deploy.
3. **GA4.** https://analytics.google.com -> Admin -> Create property "Way4Tech" -> Web stream
   `https://way4tech.com` -> copy the `G-XXXXXXXXXX` id. Send it over; it goes in `ANALYTICS.ga4` in
   `src/data/site.ts` (both sites already fire `generate_lead`, `whatsapp_click`, `store_outbound` etc. the
   moment the id is set). Mark `generate_lead` and `whatsapp_click` as key events in GA4.
4. **Cloudflare AI Crawl Control.** Dashboard -> way4tech.com -> **AI Crawl Control** -> allow GPTBot,
   ClaudeBot, PerplexityBot, Google-Extended; and **Signals -> Managed robots.txt: off**. Repeat for
   waqasriasat.com. Our token cannot do this (it lacks Bot Management). `Google-Extended: Disallow`
   currently keeps the site out of Google AI Overviews.
5. **GSC removals for the old pages.dev host.** `way4tech-website.pages.dev` is noindexed but Google still
   shows it with old "Gold Partner" text. If the pages.dev property cannot be verified, use
   https://search.google.com/search-console/remove-outdated-content for each stale URL that still shows.

## 2. Google Business Profile (week 1, WAQAS)

The existing profile is named **"Way4tech Odoo Partner"**. Rename it to **Way4Tech**. Two reasons: Way4Tech
is not an Odoo partner (the site says so in its FAQ), and Google's guidelines treat keywords in the business
name as spam that can get a profile suspended.

- **Name:** `Way4Tech`
- **Primary category:** `Software company`
- **Additional categories:** `Computer consultant`, `Business management consultant`
- **Website:** `https://way4tech.com/`
- **Phone:** `+92 315 4114748` (same as the site footer)
- **Address:** GoodFirms lists *Crystal Tower, 4th Floor, Liberty Market, Gulberg, Lahore, Punjab 58000*.
  If that is the real office, use exactly one spelling everywhere (note GoodFirms has "Gullberg"; the usual
  spelling is "Gulberg"). Then send the final street line: it goes into `SITE.address.street` in
  `src/data/site.ts` so the site's Organization schema matches the profile character for character.
  If you work from home and do not want the address public, choose "service area business" and hide the
  address; then leave `street` empty on the site.
- **Service areas:** Lahore, Pakistan, United Arab Emirates, Saudi Arabia (max 20; add the markets you serve).
- **Opening hours:** your real hours.
- **Description (713 chars, limit 750, paste as is):**

> Way4Tech is an independent Odoo development company in Lahore, founded by Odoo developer Waqas Riasat. We
> build, customise and support Odoo for businesses in Pakistan, the Gulf and further afield: implementation,
> custom modules, migrations between versions, integrations, e-invoicing (FBR, ZATCA, UAE), payroll and
> hosting. Our own apps are published on the Odoo App Store, including industry suites for garages,
> restaurants, facility management, hospitals, schools, distribution and van sales, and Basira, an AI
> business agent for Odoo Community that answers in English, Urdu, Roman Urdu and Arabic. Every product
> has a live demo you can log into before you buy. Send us a
> message on WhatsApp to talk it through.

- **Services (add each, with this one-liner):** Odoo implementation; Odoo customization; custom Odoo module
  development; Odoo migration and upgrade; Odoo integration; Odoo e-invoicing (FBR, ZATCA); Odoo payroll
  setup (Pakistan, Gulf); Odoo hosting and server management; Odoo support; AI agent for Odoo (Basira).
- **Products:** add 6: Basira AI agent, HRMS + Pakistan payroll, Van Sales, Garage Management, Restaurant
  suite, Facility Management. Each links to its `/products/<slug>/` page.
- **Photos:** logo (`public/logo-w4t.png`), cover (`public/og.png`), 5 product screenshots from `public/og/`
  or the store listings. Real office photo if there is an office.
- **Posts:** one post a week (see calendar), each linking to one guide or product.
- **Reviews:** see section 4.

## 3. Store listing links (store team, in progress)

446 of 469 manifests set `'website'` to `https://way4tech.com`. The store team is changing each to the
module's own page (`https://way4tech.com/products/<slug>/`). Nothing for Waqas except approving the
publish. After it lands, check three listings on apps.odoo.com show the new link.

## 4. Reviews from existing clients (week 2, WAQAS)

Ask the clients who are happy and would say so. Never write reviews for them, never offer anything in
return (both Google and Clutch remove incentivised reviews), never ask for 5 stars.

**WhatsApp / email template (fill the brackets, send one at a time, personally):**

> Assalam o alaikum [first name], hope all is well at [company]. A small favour: we are building up
> Way4Tech's public profiles and an honest review from you would help a lot. It takes two minutes. If you
> are happy with the [project, e.g. Odoo payroll setup], you could leave a few lines here:
> [GBP review link]
> If anything was not right, please tell me directly instead, I would rather fix it. Thank you either way.
> Waqas

- GBP review link: GBP dashboard -> "Ask for reviews" -> copy the short link.
- Second wave (week 4): the same people who said yes, asked for GoodFirms
  (https://www.goodfirms.co/company/way4tech -> Write a review). Clutch reviews are done by Clutch calling
  the client (section 10).
- Target: 5 GBP reviews in 6 weeks, 3 GoodFirms, 2 Clutch. Real ones only.
- Also ask apps.odoo.com buyers who emailed thanks to rate the module on the store (the store has its own
  rating system; this helps listings, which then link to the site).

## 5. Odoo forum answers (from week 2, WAQAS, 2 a week)

https://www.odoo.com/forum/help-1. Rules that keep this from being spam: answer the question completely in
the post itself; link a module only when it is the answer, and say "disclosure: I wrote this module";
link a guide when it explains the steps better than a forum post can. One link per answer. Search the
forum for each theme, pick the open questions with no accepted answer, newest first.

| # | Question theme people ask | Our answer to link |
|---|---------------------------|--------------------|
| 1 | Pakistan payroll in Odoo: income tax slabs, EOBI, PESSI/SESSI | `/products/wt-hrms-payroll-pk/` + the HRMS blog post |
| 2 | FBR Digital Invoicing / POS integration in Odoo | `/products/wt-fbr-digital-invoicing/`, `/odoo-guides/fbr-digital-invoicing-odoo/` |
| 3 | ZATCA Phase 2 on Odoo Community: "invoice is blocked", "journal is stuck" | blog post `/blog/zatca-odoo-19-invoice-chain-journal-blocked/` (once published), `/odoo-guides/zatca-e-invoicing-odoo-community/` |
| 4 | `_sql_constraints` not created / `stock.move` has no field `name` in Odoo 19 | blog post `/blog/odoo-19-traps-that-break-a-module-silently/` (once published) |
| 5 | AI assistant / chat with your data on Odoo Community (no Enterprise) | `/products/wt-agent-lite/` (free), `/odoo-guides/basira-ai-business-agent-odoo/` |
| 6 | Van sales / route sales / order taker app for distributors | `/products/wt-sale-distributor/`, `/van-sales-software/` |
| 7 | Garage / workshop job cards in Odoo | `/products/w4t-garage-management/`, `/odoo-guides/odoo-garage-management/` |
| 8 | Labour camp / staff accommodation management | `/products/wt-labour-camp/` |
| 9 | ZKTeco biometric attendance into Odoo (ADMS push) | `/products/wt-zkteco-adms/` |
| 10 | Tally or QuickBooks to Odoo migration | `/odoo-guides/odoo-tally-to-odoo-migration/`, `/products/wt-migration-tally/` |
| 11 | JazzCash / Easypaisa / Safepay / PayFast payment in Odoo website | `/products/wt-payment-jazzcash/` etc. |
| 12 | Pakistan couriers (TCS, Leopards, PostEx...) in Odoo delivery | `/products/wt-delivery-pk-couriers/` |
| 13 | Post-dated cheques (PDC) and cheque printing in Community | `/products/wt-accounting-pro-cheque/`, `/odoo-guides/odoo-20-pdc-cheques-cheque-printing/` |
| 14 | Direct printing to a local printer / receipt printer without IoT box | `/products/w4-direct-print/`, `/odoo-guides/odoo-direct-print-agent-queue-troubleshooting/` |
| 15 | WhatsApp messages from Odoo without Enterprise | `/products/wt-whatsapp-connector/` |

Also worth the same treatment: r/Odoo on Reddit and the `[odoo]` tag on Stack Overflow (no links unless they
answer the exact question; Reddit removes self-promotion fast).

## 6. Cross-post the engineering posts with rel=canonical (from week 3, WAQAS)

Three drafts are in Odoo (blog 1, unpublished): ids **44** (Odoo 19 traps), **45** (ZATCA chain), **46**
(Basira without a language model). Publish one a week on way4tech.com first. Wait until Google has indexed
it (GSC URL inspection), then cross-post. The canonical tag tells Google the way4tech.com copy is the
original, so the cross-post adds readers and a link without competing.

- **dev.to** (best fit for code posts). New post, paste the HTML converted to Markdown, front matter:
  ```
  ---
  title: Odoo 19 traps that break a module without an error
  published: true
  tags: odoo, python, erp, opensource
  canonical_url: https://way4tech.com/blog/odoo-19-traps-that-break-a-module-silently/
  ---
  ```
  ZATCA post tags: `odoo, python, einvoicing, saudiarabia`; canonical
  `https://way4tech.com/blog/zatca-odoo-19-invoice-chain-journal-blocked/`.
  Basira post tags: `odoo, ai, python, nlp`; canonical
  `https://way4tech.com/blog/odoo-ai-agent-without-a-language-model/`.
- **Hashnode**: Article settings -> "Are you republishing?" -> paste the original URL (sets canonical).
- **Medium**: use https://medium.com/p/import with the way4tech.com URL; the import sets the canonical
  automatically. Do not copy-paste into a new story (that does not set it).
- End every cross-post with: *Originally published on [way4tech.com](URL). I build Odoo modules at
  Way4Tech.* Link the author name to `https://way4tech.com/author/waqas-riasat/`.
- Also post the Odoo 19 traps post to r/Odoo as a text summary with the link, and the Basira post to
  r/Python or Hacker News ("Show HN" only if Lite is free to try, which it is).

## 7. GitHub (week 3, WAQAS)

GitHub is the developer's CV and a domain AI assistants cite heavily.

**Profile README** (create a public repo named exactly `waqasriasatjutt`, add `README.md`):

```markdown
# Waqas Riasat

Odoo developer in Lahore. I run [Way4Tech](https://way4tech.com/) and publish Odoo apps for
Community and Enterprise on the [Odoo App Store](https://apps.odoo.com/apps/modules/browse?author=Waqas%20Riasat).

**What I build**
- [Basira](https://way4tech.com/products/wt-agent/): an AI business agent for Odoo Community that answers
  in English, Urdu, Roman Urdu and Arabic, with no AI subscription. [Lite is free](https://way4tech.com/products/wt-agent-lite/).
- Industry suites: [garage](https://way4tech.com/suites/garage/), [restaurant](https://way4tech.com/suites/restaurant/),
  [facility management](https://way4tech.com/suites/facility-management/), [HR and Pakistan payroll](https://way4tech.com/suites/hr-payroll/),
  [distribution and van sales](https://way4tech.com/suites/distribution/), and [more](https://way4tech.com/suites/).
- Services: [Odoo development](https://way4tech.com/services/odoo-development/),
  [migrations](https://way4tech.com/services/odoo-migration/), [e-invoicing](https://way4tech.com/services/odoo-e-invoicing/).

**Writing**
- [Odoo 19 traps that break a module without an error](https://way4tech.com/blog/odoo-19-traps-that-break-a-module-silently/)
- [ZATCA in Odoo 19 Community: why one timeout blocks the journal](https://way4tech.com/blog/zatca-odoo-19-invoice-chain-journal-blocked/)
- [An AI agent for Odoo that does not need a language model](https://way4tech.com/blog/odoo-ai-agent-without-a-language-model/)

Personal site: [waqasriasat.com](https://waqasriasat.com/)
```
(Only list a blog link after that post is published.)

**Public repos worth making** (free, LGPL modules only; never the paid OPL ones, never client code):
1. `odoo-19-porting-checks`: the grep checklist from the Odoo 19 traps post as a small script, README links
   to the post. Cheap to make, very linkable.
2. One public repo per free LGPL module already on the store (for example the small utilities such as
   `wt_show_record_id`, `wt_recent_records`, `wt_order_line_numbers`; check the manifest licence first).
   Each README: what it does, screenshot, store link, and "Docs: https://way4tech.com/products/<slug>/".
3. Set the GitHub profile "Website" field to `https://way4tech.com/` and company to `Way4Tech`.

## 8. LinkedIn company page (week 2, WAQAS)

https://www.linkedin.com/company/setup/new -> Company.

- **Name:** Way4Tech · **URL:** linkedin.com/company/way4tech · **Website:** https://way4tech.com/
- **Industry:** Software Development · **Size:** the honest band (likely 2-10) · **Type:** Privately held
- **Location:** same address as GBP (or Lahore only)
- **Tagline (max 120):** `Odoo development, custom modules and AI for Odoo Community. Lahore, working worldwide.`
- **About (paste):**

> Way4Tech is an independent Odoo development company in Lahore, Pakistan, founded by Odoo developer
> Waqas Riasat.
>
> We implement, customise, migrate and support Odoo for businesses in Pakistan, the UAE, Saudi Arabia and
> beyond. We also publish our own apps on the Odoo App Store: industry suites for garages, restaurants,
> facility management, hospitals, schools, distribution and van sales, HR with Pakistan payroll, and Basira,
> an AI business agent for Odoo Community that answers in English, Urdu, Roman Urdu and Arabic without an
> AI subscription.
>
> Every product has a live demo you can log into: https://way4tech.com/demos/
> Guides: https://way4tech.com/odoo-guides/
> We are not an Odoo partner; we are developers who build on Odoo every day.

- **Specialties:** Odoo, Odoo development, Odoo customization, Odoo migration, ERP implementation,
  e-invoicing, FBR, ZATCA, Pakistan payroll, HRMS, van sales, AI agents, Odoo Community
- Add the page as current employer on Waqas's personal profile (this is what connects the two).
- Once the page exists, send the URL: it goes into the Organization `sameAs` on the site.
- Post the same weekly item as GBP. Waqas reshares from his profile, which is where the reach is.

## 9. GoodFirms fixes (week 2, WAQAS, vendor login)

Checked live on 2026-12-22 (https://www.goodfirms.co/company/way4tech). Problems:

| Field | Now | Change to |
|-------|-----|-----------|
| Tagline | "Your Business, Smarter with Odoo Expert ERP Solutions That Drive Growth" | `Odoo development, custom modules and AI for Odoo Community` |
| Employees | "Freelancer" | the real band (2-9 if there is a team) |
| "Why choose us" | "Nine Years of Odoo Expertise" | `Our own apps on the Odoo App Store` / `Live demo for every product` / `Community and Enterprise` (the site removed unverifiable year counts; keep the two consistent, or state a year you can back up) |
| Service focus | Software Development 100% | ERP Consulting and SI 60%, Software Development 25%, E-commerce Development 10%, Artificial Intelligence 5% |
| Industry focus | ten industries at 10% each plus empty rows | pick the 5 you really serve, e.g. Retail/Distribution 30, Automotive 20, Hospitality 20, Healthcare 15, Education 15 |
| Client focus | Large 50% | Small 60, Medium 35, Large 5 (or your real split) |
| Address | "Gullberg" | the exact GBP spelling |
| Portfolio | empty | add 6 items: each a product with its live demo link and store link (no client names) |
| Reviews | 0 | section 4 |

Description: replace with the GBP description above, plus the services list already there.

## 10. Directories: which are worth it

| Directory | Verdict | Why |
|-----------|---------|-----|
| **Clutch** (clutch.co/get-listed) | **Do it** | Verified client reviews by phone; ranks for "odoo developers pakistan". Free listing; ignore the paid sponsorship. |
| **GoodFirms** | Fix (section 9) | Already exists. |
| **apps.odoo.com author page** | Already strongest | Keep adding modules; links fixed in section 3. |
| **odoo.com/partners** | Decide | Only via the paid Odoo Ready partner programme (about USD 1,950/yr). Owns every "odoo partner <country>" query. Business decision, not SEO. |
| **DesignRush** | Free listing only | Low value for ERP buyers; never pay. |
| **TopDevelopers, ITFirms, SoftwareWorld, TechBehemoths** | Skip | Pay-to-rank lists, thin pages, little real traffic. |
| **Crunchbase** | Free profile, 15 min | Entity signal used by Google's Knowledge Graph and AI tools. |
| **Product Hunt** | Once, for Basira Lite | One launch day; links and an audience of builders. |
| **P@SHA** (Pakistan Software Houses Association) | Consider | Membership listing on a .org.pk domain; also export-related credibility. |
| **Bing Places** | Import from GBP | 5 minutes after GBP is clean. |

Clutch copy: reuse the LinkedIn "About" text; services split as in the GoodFirms table; min project size
USD 1,000 or your real number; hourly band USD 25-49 (as on GoodFirms, keep them equal).

## 11. YouTube walkthroughs (from week 4, one a week, WAQAS)

Channel name "Way4Tech". Screen recording, 4 to 8 minutes, voice over in English (Urdu versions are a
bonus for the PK audience). Each video: log into the public demo (`w4demo` / `Demo2026`), do one real
workflow end to end. Description template:

```
<One sentence: what the viewer will see.>
Try it yourself: https://<host>/ (login w4demo / Demo2026)
Guide: https://way4tech.com<guide path>
Module: https://way4tech.com/products/<slug>/
Chapters:
00:00 What this is
00:30 <step 1>
...
```

| Week | Video | Demo host | Page to link |
|------|-------|-----------|--------------|
| 4 | Basira: ask your Odoo in Urdu and English | basira-demo.way4tech.com | /products/wt-agent/ |
| 5 | Pakistan payroll in Odoo: run a month | hr19.way4tech.com | /suites/hr-payroll/ |
| 6 | Van sales: a salesman's day on the phone app | distributor-demo.way4tech.com | /van-sales-software/ |
| 7 | Garage job card from estimate to invoice | garage-guide.way4tech.com | /suites/garage/ |
| 8 | Restaurant: order to kitchen screen to bill | restro.way4tech.com | /suites/restaurant/ |
| 9 | Facility management work orders and spares | facility-demo.way4tech.com | /suites/facility-management/ |
| 10 | Labour camp: rooms, beds and occupancy | labourcamp-demo.way4tech.com | /suites/labour-camp/ |
| 11 | Accounting Pro: PDC cheques and budgets | accountingpro-demo.way4tech.com | /suites/accounting-pro/ |
| 12 | Real estate: leases, PDCs and owner statements | realestate-pro.way4tech.com | /suites/real-estate/ |

Once a video is up, send the link; the ui/content team embeds it on the matching product or suite page
(VideoObject schema), which is where the ranking benefit lands.

## 12. Press angle: Basira (week 5, WAQAS sends)

**Angle:** a Lahore developer released an AI business agent for the free edition of Odoo that answers in
Urdu, Roman Urdu, Arabic and English, works without paying an AI company, and never writes to the books
without the user's confirmation. Odoo's own AI is Enterprise-only and has no Urdu.

**Where:** ProPakistani, TechJuice, MIT Technology Review Pakistan (tech desk emails), Dawn Aurora tech
section; Arab News / Gulf News tech desks for the Arabic angle; the Odoo community (forum "News", r/Odoo,
Odoo LinkedIn groups). Skip paid wire services; they give nofollow links and no readers.

**Release (paste, fill the date):**

> **Lahore developer releases Basira, an AI business agent for Odoo Community that speaks Urdu**
>
> LAHORE, [date]. Way4Tech has released Basira, an AI business agent for the free Community edition of
> Odoo, the open-source business software used by small and mid-sized companies worldwide. Owners and staff
> ask questions in English, Urdu, Roman Urdu or Arabic, by text or voice ("pichle mahine kitni sale hui?",
> "how much does Ali Traders owe?") and get exact figures from their own Odoo data, each linked to the
> records behind it.
>
> Unlike most AI assistants, Basira does not need a subscription to an AI company. Questions are matched to
> tested skills inside the customer's own server, figures come straight from the database under each user's
> access rights, and voice is transcribed inside the browser. Nothing is written to the books until the user
> confirms a draft. Companies that want broader answers can connect a language model on their own server or
> their own cloud key; any change that model proposes is rehearsed on the live data and rolled back before
> the user decides.
>
> "Odoo's own AI features are for the paid Enterprise edition and do not speak Urdu," said Waqas Riasat,
> founder of Way4Tech. "Most businesses here run Community. They wanted to ask their system a question in
> the language they think in, and get a number they can trust."
>
> Basira Lite is free on the Odoo App Store. The core module is USD 49, with skill packs for sales, stock,
> accounting, purchase, CRM, HR, manufacturing, point of sale and projects at USD 19 each. A live demo is
> open at https://basira-demo.way4tech.com/ (login w4demo / Demo2026).
>
> About Way4Tech: an independent Odoo development company in Lahore that builds custom Odoo systems and
> publishes industry apps on the Odoo App Store. https://way4tech.com/
>
> Contact: Waqas Riasat, info@way4tech.com, +92 315 4114748

## 13. Already done this round (not for Waqas)

- Three engineering posts drafted in Odoo (ids 44, 45, 46), unpublished, ready to toggle one per week.
- waqasriasat.com now links to the key way4tech.com pages with descriptive anchors (see the round 4
  content log).
- Store manifests' `website` field being pointed at module pages (store team).

---

## 12-week calendar (starting Mon 2026-12-28)

| Week | Waqas does | We do |
|------|-----------|-------|
| 1 | GSC sitemap, Bing import, GA4 id, CF AI Crawl Control, GBP rename + description + address | Put GA4 id + street in site.ts, deploy, verify tags live |
| 2 | LinkedIn page; GoodFirms fixes; review requests to 5 clients; 2 forum answers | Add LinkedIn to sameAs; publish post 44 (Odoo 19 traps) |
| 3 | GitHub README + porting-checks repo; cross-post post 44 (dev.to, Hashnode, Medium); 2 forum answers | Publish post 45 (ZATCA) |
| 4 | Clutch listing; YouTube video 1 (Basira); cross-post 45; GoodFirms review asks | Publish post 46 (Basira); embed video 1 |
| 5 | Basira press release out; Product Hunt launch for Lite; video 2; 2 forum answers | Cross-link coverage; check GSC for new queries |
| 6 | Video 3; cross-post 46; Crunchbase profile; 2 forum answers | Next engineering post from backlog (inventory import trap) |
| 7 | Video 4; follow up reviews; 2 forum answers | First GSC review: which pages gain impressions |
| 8 | Video 5; P@SHA decision; 2 forum answers | Engineering post (publicWidget to Interaction port) |
| 9 | Video 6; 2 forum answers | Improve the 10 pages with impressions but CTR under 1% |
| 10 | Video 7; second round of review requests | Engineering post (monitoring table retention trap) |
| 11 | Video 8; 2 forum answers | Internal links from pages that gained links to money pages |
| 12 | Video 9; review the whole plan with the numbers | Report: referring domains, impressions, leads vs week 1 |

GBP and LinkedIn: one post a week throughout, each linking one guide or product.

## How to measure

Weekly, 15 minutes, in a sheet:

| Metric | Where | Week 1 baseline | Week 12 target (realistic) |
|--------|-------|-----------------|----------------------------|
| Referring domains | GSC -> Links -> Top linking sites; Bing WMT -> Backlinks | record it | +25 real domains |
| Branded impressions ("way4tech") | GSC Performance, query contains "way4tech" | record | 3x |
| Non-brand impressions | GSC, excluding "way4tech" | record | 5x |
| Niche queries in top 20 | GSC: "odoo labour camp", "odoo van sales", "odoo pakistan payroll", "odoo ai agent community", "zatca odoo community", "odoo 19 sql_constraints" | record positions | 3 of 6 in top 20 |
| GBP | GBP Performance: searches, calls, website clicks | record | upward trend |
| Leads | GA4 key events `generate_lead`, `whatsapp_click`; Odoo CRM tag `web:*` | record | upward trend |
| Store clicks | GA4 `store_outbound` | record | upward trend |
| AI citations | ask ChatGPT/Perplexity/Claude "AI agent for Odoo Community in Urdu" monthly | not cited | cited by at least one |

Expectations, honestly: branded and long-tail queries move in 4 to 8 weeks; "odoo developer lahore" needs
GBP plus reviews and 2 to 4 months; country "odoo partner" queries need the paid partner badge and 12+
months. If week 8 shows no new referring domains, the bottleneck is execution of sections 4 to 7, not the
site.
