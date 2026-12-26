# Google Business Profile and listings pack, way4tech.com (2026-12-27)

Paste-ready copy for Waqas. Everything here is copy only: nothing in this file changes the site.
It builds on `docs/OFFPAGE_PLAN_2026_12.md` sections 2, 4, 8, 9 and 10 (which explain why) and gives the
exact text for each field. Rule for every listing: the same name, address and phone (NAP), character for
character. Google and Bing compare them; a listing that disagrees with the site counts against both.

## 0. Do these three things first (Waqas, 10 minutes)

1. **Rename the profile.** It is still named `Way4tech Odoo Partner`. Change it to `Way4Tech`.
   Way4Tech is not an Odoo partner, and Google treats keywords in the business name as spam (a common
   reason profiles get suspended). The keyword belongs in the description and services, below.
2. **Decide the street line.** The site deliberately shows no street. Either:
   - you have a real office customers can visit: put the exact street line in the profile, then send it so
     it goes into `SITE.address.street` in `src/data/site.ts` (the site schema must match the profile), or
   - you work remotely: choose *service-area business*, hide the address, and every listing below uses
     `Lahore, Punjab, Pakistan` only.
   Do not mix the two. Wherever this file says `[STREET]`, use your choice or delete the placeholder.
3. **Get the review link.** GBP dashboard -> *Ask for reviews* (or *Get more reviews*) -> copy the short
   `g.page/r/...` link. It replaces `[REVIEW LINK]` in section 7.

## 1. Master NAP block (copy this everywhere)

```
Name:      Way4Tech
Address:   [STREET], Lahore, Punjab, Pakistan
Phone:     +92 315 4114748
Email:     info@way4tech.com
Website:   https://way4tech.com/
WhatsApp:  https://wa.me/923154114748
Founder:   Waqas Riasat
```

Phone format: always `+92 315 4114748` in listings (the site writes `+92 315 411 4748`; Google normalises
both to the same number, so either is safe, but pick one per listing and never use a second number).

Website link per listing (UTM so each listing shows up separately in GA4 once GA4 is installed):

| Listing | Website field |
|---------|---------------|
| Google Business Profile | `https://way4tech.com/?utm_source=gbp&utm_medium=organic&utm_campaign=profile` |
| Bing Places | `https://way4tech.com/?utm_source=bing_places&utm_medium=organic&utm_campaign=profile` |
| Apple Business Connect | `https://way4tech.com/?utm_source=apple_maps&utm_medium=organic&utm_campaign=profile` |
| Clutch, GoodFirms, DesignRush, LinkedIn, Facebook, PSEB, P@SHA | `https://way4tech.com/` (plain: these show the URL publicly and some strip parameters) |

If the round 5 page `/odoo-lahore/` is live when you do this, use it instead of `/` for the GBP and Bing
website field (keep the same UTM). A local profile pointing at a local page is a stronger match.

## 2. Google Business Profile: profile fields

**Business name:** `Way4Tech`

**Primary category:** `Software company`

**Additional categories (pick these, max 9):**
- `Computer consultant`
- `Business management consultant`
- `Computer support and services`
- `Software training institute` only if you really run paid training sessions; otherwise skip it

**Service area (if you hide the address):** Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Punjab,
Pakistan, United Arab Emirates, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain. Google lets you list up to 20,
but it ranks a profile mostly near its own location, so do not expect the Gulf entries to win the local pack
there. They tell buyers you work remotely for those markets.

**Hours:** your real hours. If you do evening calls for the Gulf, say so in hours only if somebody answers.

**Opening date:** the real date the business started (leave empty if unsure; do not guess a year).

**Attributes:** *Online appointments*, *Onsite services* only if you visit clients, *Language assistance*
(English, Urdu). Skip any you cannot honour.

**Description (paste as is, 714 characters, limit 750):**

> Way4Tech is an independent Odoo development company in Lahore, Pakistan, founded by Odoo developer Waqas Riasat. We implement, customise, migrate and support Odoo Community and Enterprise for businesses in Pakistan, the UAE, Saudi Arabia and further afield: custom modules, integrations, FBR and ZATCA e-invoicing, Pakistan and Gulf payroll, hosting and server management. Our own apps are on the Odoo App Store, including industry suites for garages, restaurants, retail, distribution and van sales, hospitals, schools and facility management, plus Basira, an AI business agent for Odoo Community. Every product has a live demo you can log into before you buy. Message us on WhatsApp to talk through your project.

No phone numbers, links or prices in the description: Google rejects them there.

## 3. GBP services (24 services, each with a description and its UTM link)

GBP *Services* -> *Add custom service*. Name max 140 characters, description max 300. GBP does not show the
link inside a service, so the link is for the matching *Product* (section 4) or post button. Keep the list
in this order (the first ones show first).

| # | Service name | Description (paste) | Link |
|---|--------------|---------------------|------|
| 1 | Odoo implementation | Odoo set up for how your business really runs: scoping, configuration, data migration from spreadsheets or old software, user training and go-live support. | https://way4tech.com/services/odoo-implementation/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 2 | Odoo customization | Changes to standard Odoo screens, reports, workflows and fields, built as a proper module so it survives upgrades. | https://way4tech.com/services/odoo-customization/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 3 | Custom Odoo module development | New Odoo apps built from your requirements, in Python and OWL, for Odoo 17, 18, 19 and 20. | https://way4tech.com/services/odoo-development/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 4 | Hire an Odoo developer | A dedicated Odoo developer for your backlog, by the hour or by the month, working in your repository. | https://way4tech.com/services/hire-odoo-developer/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 5 | Odoo migration and upgrade | Move from an older Odoo version to 18, 19 or 20, including custom modules and data checks before cutover. | https://way4tech.com/services/odoo-migration/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 6 | Odoo integration | Connect Odoo to Shopify, WhatsApp, couriers, banks, payment gateways and your own systems through their APIs. | https://way4tech.com/services/odoo-integration/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 7 | Odoo e-invoicing (FBR, ZATCA, UAE) | E-invoicing set up in Odoo for Pakistan FBR Digital Invoicing, Saudi ZATCA and the UAE programme, tested against the authority sandbox. | https://way4tech.com/services/odoo-e-invoicing/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 8 | Odoo payroll setup | Payroll in Odoo for Pakistan and the Gulf: salary rules, income tax slabs, EOBI and social security, payslips and bank files. | https://way4tech.com/services/odoo-payroll-setup/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 9 | Odoo localization | Country setup in Odoo: chart of accounts, taxes, reports and the local rules the standard package does not cover. | https://way4tech.com/services/odoo-localization/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 10 | Odoo support | Ongoing Odoo support: fixes, user questions, small changes and health checks, with a named developer. | https://way4tech.com/services/odoo-support/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 11 | Odoo hosting (SaaS) | Odoo hosted for you on a managed server with backups, SSL and updates, Community or Enterprise. | https://way4tech.com/services/odoo-saas-hosting/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 12 | Odoo server management | Your own Odoo server looked after: Docker, Nginx, PostgreSQL, backups, monitoring and performance tuning. | https://way4tech.com/services/odoo-server-management/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 13 | Odoo audit | A review of an existing Odoo database and its custom code: what is broken, what is risky, and what to fix first. | https://way4tech.com/services/odoo-audit/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 14 | Odoo consultancy | Independent advice before you buy or build: edition, modules, hosting and a realistic budget. | https://way4tech.com/services/odoo-consultancy/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 15 | Odoo eCommerce website | Online shop on Odoo with live stock, payment gateway and delivery, linked to sales and inventory. | https://way4tech.com/services/odoo-ecommerce/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 16 | Odoo POS deployment | Point of sale on Odoo for shops and restaurants: tills, receipt printers, barcode scanners and offline use. | https://way4tech.com/services/odoo-pos-deployment/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 17 | Odoo training | Hands-on Odoo training for your users and admins, on your own database and processes. | https://way4tech.com/services/odoo-training/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 18 | AI agent for Odoo (Basira) | Basira answers business questions from your Odoo data in English, Urdu, Roman Urdu and Arabic, for Odoo Community. | https://way4tech.com/services/odoo-ai-integration/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 19 | Odoo HRMS and payroll software | HR, attendance, leave and payroll on Odoo Community, with a Pakistan payroll guide and live demo. | https://way4tech.com/suites/hr-payroll/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 20 | Van sales and distribution software | Order taker and delivery apps for route sales, van stock and cash collection on Odoo 19 and 20. | https://way4tech.com/suites/distribution/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 21 | Garage and workshop software | Job cards, inspections, labour and parts for car workshops, on Odoo. | https://way4tech.com/suites/garage/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 22 | Restaurant software | POS, kitchen display and online ordering for restaurants, on Odoo. | https://way4tech.com/suites/restaurant/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 23 | Hospital and laboratory software | Patients, appointments, lab tests and reports on Odoo, with a live demo. | https://way4tech.com/suites/hospital/?utm_source=gbp&utm_medium=organic&utm_campaign=services |
| 24 | Odoo database backup | Automatic encrypted Odoo backups to cloud storage or a PC in your office, with restore tests. | https://way4tech.com/products/wt-db-backup-cloud/?utm_source=gbp&utm_medium=organic&utm_campaign=services |

## 4. GBP products (8)

*Products* -> *Add product*. Name, category (use the one in brackets), description (max 1,000), button
*Learn more* with the link. Leave the price empty: store prices change with versions and the product page
shows the current one.

| Product | Category | Description | Button link |
|---------|----------|-------------|-------------|
| Basira AI business agent for Odoo | AI for Odoo | Ask your Odoo questions in plain words: sales, stock, dues, staff. Answers in English, Urdu, Roman Urdu and Arabic, and asks before it changes anything. For Odoo Community. Live demo on the site. | https://way4tech.com/odoo-ai/?utm_source=gbp&utm_medium=organic&utm_campaign=products |
| HRMS and Pakistan payroll | Odoo suites | Employees, attendance, leave, loans and payroll on Odoo Community, with income tax slabs and a step-by-step Pakistan payroll guide. | https://way4tech.com/suites/hr-payroll/?utm_source=gbp&utm_medium=organic&utm_campaign=products |
| Van Sales Enterprise | Odoo suites | Route sales for distributors: order taker and delivery phone apps, van stock, cash collection and returns. Odoo 20 Community, no Enterprise licence needed. | https://way4tech.com/van-sales-software/?utm_source=gbp&utm_medium=organic&utm_campaign=products |
| Garage management | Odoo suites | Job cards, vehicle inspections with priced advisories, flat rate labour against clocked time, and parts on Odoo. | https://way4tech.com/suites/garage/?utm_source=gbp&utm_medium=organic&utm_campaign=products |
| Restaurant suite | Odoo suites | Restaurant POS, kitchen display and a website ordering page that sends orders straight to the kitchen. | https://way4tech.com/suites/restaurant/?utm_source=gbp&utm_medium=organic&utm_campaign=products |
| Facility management | Odoo suites | Assets, maintenance requests, planned maintenance and service contracts for facility teams on Odoo. | https://way4tech.com/suites/facility-management/?utm_source=gbp&utm_medium=organic&utm_campaign=products |
| Accounting Pro | Odoo suites | Extra accounting reports and tools for Odoo Community, with a live demo and a user guide. | https://way4tech.com/suites/accounting-pro/?utm_source=gbp&utm_medium=organic&utm_campaign=products |
| Automatic database backup | Odoo tools | Scheduled, encrypted Odoo backups to S3, Google Drive, Dropbox, OneDrive, SFTP or a NAS, with restore to a new database for testing. | https://way4tech.com/products/wt-db-backup-cloud/?utm_source=gbp&utm_medium=organic&utm_campaign=products |

Photos for products: use the matching `public/og/` image or the first screenshot on each page.

## 5. Eight weekly GBP posts

*Add update* -> type *Update*, button *Learn more*. One a week from Mon 2026-12-28. Use the same text on
the LinkedIn company page (drop the UTM there and use `utm_source=linkedin`). Each under 1,500 characters.
Attach one screenshot from the linked page.

**Week 1 (28 Dec): live demos**
> Before you pay for any Odoo app, you should be able to click through it. Every Way4Tech product has a live demo you can log into: garage, restaurant, van sales, HR and payroll, hospital, school and more. Pick the one closest to your business and try your real day in it.
Link: `https://way4tech.com/demos/?utm_source=gbp&utm_medium=organic&utm_campaign=post_w1`

**Week 2 (4 Jan): FBR Digital Invoicing**
> Selling in Pakistan and on the FBR Digital Invoicing list? The invoice has to reach FBR before it counts. Our guide shows what Odoo needs: the right customer and product data, the sandbox test, and what happens when FBR rejects an invoice.
Link: `https://way4tech.com/countries/pakistan/e-invoicing/?utm_source=gbp&utm_medium=organic&utm_campaign=post_w2`

**Week 3 (11 Jan): Basira AI agent**
> Ask Odoo "which customers owe us more than 90 days?" in English, Urdu or Roman Urdu and get the list. Basira is our AI business agent for Odoo Community. It reads your own data and asks before it changes anything. Watch it on the live demo.
Link: `https://way4tech.com/odoo-ai/?utm_source=gbp&utm_medium=organic&utm_campaign=post_w3`

**Week 4 (18 Jan): Pakistan payroll**
> Running payroll in Odoo Community for a Pakistan team? Our step-by-step guide covers salary structures, income tax slabs, EOBI and PESSI contributions, and the payslip run.
Link: `https://way4tech.com/odoo-guides/odoo-payroll-pakistan/?utm_source=gbp&utm_medium=organic&utm_campaign=post_w4`

**Week 5 (25 Jan): backups**
> When did you last restore your Odoo backup to check it works? A backup nobody has restored is a hope, not a plan. Here is how to back up Odoo automatically and test the restore on a copy.
Link: `https://way4tech.com/blog/odoo-backup-and-restore-that-you-have-tested/?utm_source=gbp&utm_medium=organic&utm_campaign=post_w5`

**Week 6 (1 Feb): van sales**
> Distributors: your salesman takes the order at the shop, the driver delivers and collects cash, and you see it all by route the same evening. Van Sales Enterprise runs on Odoo 20 Community, no Enterprise licence needed.
Link: `https://way4tech.com/van-sales-software/?utm_source=gbp&utm_medium=organic&utm_campaign=post_w6`

**Week 7 (8 Feb): access errors**
> "You are not allowed to access this record." The most common Odoo support question we get, and usually a five-minute fix once you know which of the three layers is blocking you. Our guide walks through each one.
Link: `https://way4tech.com/blog/odoo-access-error-how-to-find-and-fix-it/?utm_source=gbp&utm_medium=organic&utm_campaign=post_w7`

**Week 8 (15 Feb): implementation cost**
> What does an Odoo implementation really cost? It depends on the modules, the data you bring and how much has to change. Our breakdown shows where the money goes, so you can budget before you talk to anyone.
Link: `https://way4tech.com/blog/what-an-odoo-implementation-actually-costs/?utm_source=gbp&utm_medium=organic&utm_campaign=post_w8`

After week 8, repeat the pattern with one guide or product a week. Week 9 suggestion: the slow-Odoo post
(`/blog/odoo-running-slow-what-to-check-first/`).

## 6. Ten Q&A

Google has been retiring the public Q&A section on Maps profiles since late 2025 and in many regions owners
can no longer post questions. If your dashboard still shows *Q&A*, post each question from the owner account
and answer it straight away. If it does not, use these same ten as posts (one every few weeks) and as the
FAQ on LinkedIn and Facebook. The site already answers most of them, so the wording is consistent.

1. **Are you an official Odoo partner?** No. Way4Tech is an independent Odoo development company. We build
   and publish our own modules on the Odoo App Store and implement Odoo Community and Enterprise.
2. **Do you work with businesses outside Lahore?** Yes. Most projects are remote, for clients across
   Pakistan, the Gulf and further afield. Meetings are on video call at hours that suit your time zone.
3. **Can I try your apps before I buy?** Yes. Every product has a live demo at way4tech.com/demos with a
   login you can use straight away.
4. **Do you work on Odoo Community or Enterprise?** Both. Many of our modules are made for Community, so
   you can get the features without an Enterprise subscription.
5. **Which Odoo versions do you support?** New work targets Odoo 19 and 20. We also maintain and migrate
   databases on older versions.
6. **Can you set up FBR or ZATCA e-invoicing in Odoo?** Yes. We set up and test e-invoicing for Pakistan
   (FBR Digital Invoicing) and Saudi Arabia (ZATCA), and advise on the UAE programme.
7. **Do you do Pakistan payroll in Odoo?** Yes: salary rules, income tax slabs, EOBI, loans and payslips,
   with a public step-by-step guide.
8. **How much does an Odoo implementation cost?** It depends on the number of apps, users, data and custom
   work. Our blog post "What an Odoo implementation actually costs" breaks it down; send us your list and we
   quote a fixed scope.
9. **Can you host Odoo for us?** Yes, on a managed server with backups and SSL, or we look after your own
   server.
10. **How do I start?** Send a WhatsApp message to +92 315 4114748 or use the form at way4tech.com/contact
    with what you sell, how many users and what you use today.

## 7. Review request messages

Rules (Google and Clutch both enforce them): ask real clients only, one at a time, never offer anything in
return, never ask for five stars, never write the review for them, never review yourself from family or
staff accounts. Replace `[REVIEW LINK]` with the `g.page/r/...` link from step 0.3.

**English (WhatsApp or email):**

> Hi [first name], hope all is well at [company]. A small favour: we are building up Way4Tech's Google
> profile and an honest review from you would help a lot. It takes two minutes. If you were happy with the
> [project, e.g. Odoo payroll setup], you can leave a few lines here: [REVIEW LINK]
> If anything was not right, please tell me directly instead, I would rather fix it. Thank you either way.
> Waqas, Way4Tech

**Roman Urdu (WhatsApp):**

> Assalam o alaikum [first name], umeed hai [company] mein sab khairiyat hai. Aik chhoti si guzarish thi:
> hum Way4Tech ka Google profile bana rahe hain aur aap ka honest review bohat madad karega. Sirf do minute
> lagte hain. Agar aap [project, maslan Odoo payroll setup] se mutmain hain to yahan chand lines likh dein:
> [REVIEW LINK]
> Agar koi cheez theek nahi thi to please mujhe seedha batayein, main pehle usay theek karna chahunga.
> Bohat shukriya.
> Waqas, Way4Tech

**Reply to every review within 48 hours.** Template for a good one: `Thank you [name], it was good working
with you on [project]. We are here whenever you need us.` For a bad one: thank them, state the fact without
arguing, give the WhatsApp number, fix it offline.

## 8. Directory listings: identical copy per site

Short description (for fields limited to about 160 characters, 143 here):

> Independent Odoo development company in Lahore: implementation, custom modules, migration, e-invoicing,
> payroll, hosting and our own Odoo apps.

Long description: use the GBP description in section 2. Where a site allows more (Clutch, GoodFirms,
LinkedIn), add this paragraph after it:

> Services: Odoo implementation, customization, custom module development, migration and upgrade,
> integration, e-invoicing (FBR, ZATCA, UAE), payroll setup, localization, support, hosting and server
> management, audits, training and AI for Odoo. We are not an Odoo partner; we are developers who build on
> Odoo every day.

Logo: `public/logo-w4t.png`. Cover/banner: `public/og.png`.

### Bing Places (bingplaces.com)
- Sign in with a Microsoft account -> *Import from Google Business Profile*. This copies name, address,
  phone, hours and categories. Do it only AFTER section 0 is done on GBP, or the old name is copied.
- Check after import: name `Way4Tech`, website = Bing UTM link (section 1), category *Software company*
  (Bing may call it *Computer software*), description = GBP description.
- Bing feeds Copilot and some ChatGPT search results, so this is worth the 5 minutes.

### Apple Business Connect (businessconnect.apple.com)
- Add a location -> *Way4Tech*, category *Software company* (or *Computer consultant* if that is the closest
  Apple offers), address as section 1, phone `+92 315 4114748`, website = Apple UTM link.
- If you choose *service-area* on GBP, Apple needs a real address to verify a place card; skip Apple until
  you have one you are happy to show. A place card with a home address is worse than none.
- Add the logo and the GBP description as the *About*.

### Clutch (clutch.co/get-listed)
- Company name `Way4Tech`, website `https://way4tech.com/`, HQ Lahore, Pakistan (street as section 1).
- Tagline (max 50): `Odoo development and custom modules`
- Description: long description above.
- Service lines: ERP Consulting and SI 60%, Custom Software Development 25%, E-Commerce Development 10%,
  AI Development 5% (same split as GoodFirms, OFFPAGE_PLAN section 9).
- Min project size and hourly rate: the same numbers you put on GoodFirms (e.g. USD 1,000+ and USD 25-49/hr).
- Employees: the honest band.
- Portfolio: 6 items, each a product with its live demo and store link. No client names.
- Reviews: Clutch interviews the client. Send the client the Clutch review link Clutch gives you, with the
  English message above (replace "Google profile" with "Clutch profile").

### GoodFirms (goodfirms.co/company/way4tech, already exists)
- Apply the field fixes in OFFPAGE_PLAN section 9. Address: the exact section 1 line (it currently says
  "Gullberg"; if you keep Liberty Market, the spelling is "Gulberg").
- Phone `+92 315 4114748`, website `https://way4tech.com/`, description = long description above.

### DesignRush (designrush.com/agency/register)
- Free listing only, never a paid tier. Name, website, location as section 1.
- Services: *Software Development*, *ERP Consulting* (whatever is closest), description = short
  description + the services paragraph.

### LinkedIn company page
- Copy is ready in OFFPAGE_PLAN section 8 (tagline, About, specialties). Location: section 1 address.
  Phone `+92 315 4114748`, website `https://way4tech.com/`.
- Send the page URL once created: it goes into the Organization `sameAs` on the site.

### Facebook page
- Create -> Page -> name `Way4Tech`, category *Software Company* (+ *Information Technology Company*).
- Bio (max 101): `Independent Odoo development company in Lahore. Implementation, custom modules and our own Odoo apps.`
- About / Intro: GBP description. Contact: section 1 NAP, website `https://way4tech.com/`, WhatsApp button
  -> +92 315 4114748. Location: same as GBP (or *service area* Lahore if the address is hidden).
- Post the weekly GBP post here too (`utm_source=facebook`).

### PSEB (Pakistan Software Export Board, techdestination.com and pseb.org.pk)
- PSEB registration is for IT/ITeS companies and freelancers exporting services; it gives a listing in the
  PSEB directory and tax benefits on export income. Register under the exact legal name you trade as.
  If the legal entity is a sole proprietorship in Waqas's name, register it as such and use `Way4Tech` as
  the trade name: never a name that differs from what the bank and FBR know.
- Fields: company name, NTN, address as section 1, phone, email `info@way4tech.com`, website
  `https://way4tech.com/`, services = the services paragraph, export markets = Gulf, UK, US, Europe (only
  the ones you have really invoiced).
- Documents usually asked: NTN certificate, CNIC, proof of address, a bank statement or invoice showing
  foreign remittance. Check the live form for the current list and fee before you start.

### P@SHA (pasha.org.pk)
- Membership is paid and needs PSEB registration plus the company documents. It gives a member listing on
  pasha.org.pk and event access. Decide after PSEB; the listing is a good .org.pk link but not urgent.
- If you join: same name, address, phone, website and short description as above.

## 9. Consistency check (after everything is live, 15 minutes)

Search Google for `"Way4Tech" Lahore` and `"+92 315 4114748"` and open every result. Each must show the same
name, the same address line (or Lahore only), and the same phone. Fix any old variant you find: old Upwork
or freelancer profiles that say `Way4tech Odoo Partner`, other phone numbers, or "Gullberg". Write the list
of live listing URLs into `docs/OFFPAGE_PLAN_2026_12.md` (or send them) so the site's `sameAs` can include
the strong ones (LinkedIn page, Clutch, GoodFirms, Facebook).

## UTM convention used in this file

`utm_source` = the listing (`gbp`, `bing_places`, `apple_maps`, `linkedin`, `facebook`), `utm_medium=organic`,
`utm_campaign` = where inside the listing (`profile`, `services`, `products`, `post_w1`..`post_w8`). Once GA4
is installed, *Reports -> Acquisition -> Traffic acquisition*, filter session source `gbp`, shows exactly
which part of the profile sends visitors.
