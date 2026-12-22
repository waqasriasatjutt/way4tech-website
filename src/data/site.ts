import { DEMO_COUNT } from './demos';
export const SITE = {
  name: 'Way4Tech',
  tagline: 'Odoo ERP that fits your business - not the other way around.',
  description: 'Odoo implementation and custom module company. 200+ modules published on the Odoo App Store. Implementation, customisation, hosting and support for Pakistan, the UAE, Saudi Arabia and 18 more markets.',
  url: 'https://way4tech.com',
  email: 'info@way4tech.com',
  alt_email: 'waqasriasatjutt@gmail.com',
  phone: '+92 315 411 4748',
  whatsapp: 'https://wa.me/923154114748',
  locations: ['Pakistan', 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Oman', 'Bahrain', 'United Kingdom', 'United States', 'Canada', 'Australia', 'Germany'],
  /* The registered locality. A Google Business Profile already exists under the
     name 'Way4tech Odoo Partner', and a profile only ranks where the website it
     points at carries the same name, address and phone. The site carried no
     address at all, so there was nothing for the profile to agree with.

     street is deliberately empty: the one line I cannot derive from anything in
     this repo is the street address on the profile, and a NAP that does not
     match the profile character for character is worse than none. Fill street
     with exactly what the Business Profile shows and the schema will emit it. */
  address: {
    street: '',
    locality: 'Lahore',
    region: 'Punjab',
    country: 'PK',
  },
  social: {
    linkedin: 'https://linkedin.com/in/waqasriasatjutt',
    github: 'https://github.com/waqasriasatjutt',
    /* The founder's own site. Its Person node points back here, and the author
       page points at it, so the two resolve to one entity instead of two people
       with the same name. Both directions are required; one is not enough. */
    personal: 'https://waqasriasat.com',
    /* Third-party company profile (checked 200, names way4tech.com, 2026-12-22). */
    goodfirms: 'https://www.goodfirms.co/company/way4tech',
  },
};

/**
 * Search Console and analytics identifiers.
 *
 * The site had none of these. No verification meta tag, no DNS TXT record, no
 * GA4, no Bing. Nothing was measuring it, which means there was no impression
 * data, no query data, no average position, no index coverage report, and no way
 * to submit a sitemap or ask for a URL to be recrawled. Every ranking question
 * about this site was unanswerable, including whether any of this work helped.
 *
 * Each value is emitted by Base.astro only when it is a non-empty string, so an
 * unconfigured field costs nothing and never renders an empty tag.
 *
 * Where to get them:
 *   googleSiteVerification - Search Console, "HTML tag" method, the content=""
 *     value only, not the whole tag. Verifying by DNS TXT at the Cloudflare
 *     nameservers is the sturdier option and makes this field unnecessary.
 *   ga4 - Google Analytics, Admin, Data Streams. Looks like G-XXXXXXXXXX.
 *   bingSiteVerification - Bing Webmaster Tools. Bing also feeds ChatGPT search.
 */
export const ANALYTICS = {
  googleSiteVerification: '',
  ga4: '',
  bingSiteVerification: '',
};

/**
 * WhatsApp deep link carrying the page the visitor is on.
 *
 * The bare wa.me link arrived with no context at all, so every enquiry from the
 * site's most-used channel in the Gulf started with "which page were you on".
 * Encoded rather than concatenated: paths contain characters wa.me will
 * otherwise swallow.
 */
export function whatsappHref(pathname?: string, subject?: string): string {
  const where = pathname && pathname !== '/' ? `https://way4tech.com${pathname}` : 'way4tech.com';
  const what = subject ? ` about ${subject}` : '';
  const text = `Hello Way4Tech, I would like to talk${what}. I am on ${where}`;
  return `${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

/*
 * Published modules on the Odoo App Store. On 2026-11-17 scripts/gen-catalogue.py
 * confirmed 212 distinct Way4Tech modules live on apps.odoo.com (most listed for
 * both 19.0 and 20.0). Stated as "200+" and always linked to the author listing
 * so anyone can check it. Recount before raising it.
 *
 * Every figure on this site must be something a buyer can verify. The old
 * "9+ years / 500+ deployments / 1000+ modules / Odoo Partner" block could not
 * be, and the site itself contradicted it.
 */
export const APP_STORE = {
  count: '200+',
  url: 'https://apps.odoo.com/apps/modules/browse?author=Waqas%20Riasat',
};

/* sameAs of the one Organization node (/#organization), shared by the English,
   Arabic and Turkish layouts so the entity reads the same everywhere. Each URL
   was fetched and returned 200 on 2026-12-22. Add a profile here only after it
   is live and names way4tech.com. */
export const ORG_SAME_AS: string[] = [
  'https://www.goodfirms.co/company/way4tech',
  APP_STORE.url,
  'https://github.com/waqasriasatjutt',
  'https://waqasriasat.com',
  'https://linkedin.com/in/waqasriasatjutt',
];

/*
 * Live demo systems run by Way4Tech, each checked on 2026-10-23 to answer 200
 * (the Odoo ones land on their login page). Every entry names the published
 * module it shows, so the claim on /case-studies/ can be checked twice over:
 * open the demo, open the store listing. Remove a demo here the day it goes down.
 */
export interface LiveDemo {
  url: string;
  title: string;
  what: string;
  /** Product slugs under /products/ that the demo runs. */
  products: string[];
  kind: 'website' | 'backend';
}
export const LIVE_DEMOS: LiveDemo[] = [
  { url: 'https://garage-guide.way4tech.com/', title: 'Garage and workshop', what: 'Job cards from estimate to invoice, vehicle history with VIN and odometer, inspection sheets, labour and parts, with service plans and insurance claims from the Enterprise add-on.', products: ['w4t-garage-management', 'w4t-garage-enterprise'], kind: 'backend' },
  { url: 'https://salon.way4tech.com/', title: 'Salon and spa website', what: 'A fictional salon website on Odoo, with its service menu and portal booking.', products: ['wt-salon-management', 'wt-enterprise-salon'], kind: 'website' },
  { url: 'https://facility-demo.way4tech.com/', title: 'Facility management (CAFM)', what: 'Site and asset register, planned maintenance, work orders and SLA clocks.', products: ['wt-facility-management'], kind: 'backend' },
  { url: 'https://facility-pro.way4tech.com/', title: 'Facility management, Pro build', what: 'The CAFM system with the extended feature set, for comparison with the base build.', products: ['wt-facility-management'], kind: 'backend' },
  { url: 'https://transport-demo.way4tech.com/', title: 'Transport and fleet', what: 'Fleet, trips, trip expenses, maintenance, drivers and analytics on Odoo 19.', products: ['wt-transport-management'], kind: 'backend' },
  { url: 'https://transport-pro.way4tech.com/', title: 'Transport and fleet, Pro build', what: 'The transport system with the extended feature set switched on.', products: ['wt-transport-management'], kind: 'backend' },
  { url: 'https://freight-demo.way4tech.com/', title: 'Freight forwarding and customs', what: 'Air, sea and road job files, master and house bills, containers, customs entries and profit by lane.', products: ['wt-freight-forwarding'], kind: 'backend' },
  { url: 'https://travel-demo.way4tech.com/', title: 'Travel agency and tours', what: 'Booking files with PNR, passports and visas, supplier cost and sell price, fixed departures.', products: ['wt-travel-agency'], kind: 'backend' },
  { url: 'https://restro.way4tech.com/', title: 'Restaurant suite and online ordering', what: 'Multi-branch restaurant POS with kitchen display, delivery and call centre, and a customer ordering website at /order (pickup, delivery, table QR, card payment, live tracking) whose orders land in the same inbox.', products: ['w4-resto-suite', 'w4-resto-website'], kind: 'backend' },
  { url: 'https://restaurant.way4tech.com/', title: 'Restaurant and cloud kitchen', what: 'Menu engineering with recipe cost, table and delivery orders, kitchen display and wastage.', products: ['wt-restaurant-management'], kind: 'backend' },
  { url: 'https://distributor-demo.way4tech.com/', title: 'Distributor and van sales', what: 'Van Sales Enterprise for field distribution on Odoo 20: order taker, delivery and van sales on one phone app.', products: ['wt-sale-distributor'], kind: 'backend' },
  { url: 'https://lab-demo.way4tech.com/', title: 'Diagnostic laboratory (LIMS)', what: 'A sample lab on Odoo 20: test requests in every stage, barcode samples, results flagged against ranges, pathologist sign-off, QR-checked reports and billing.', products: ['wt-lims'], kind: 'backend' },
  { url: 'https://rental-demo.way4tech.com/', title: 'Online rental store', what: 'A fictional hire company: date range booking, availability checks, period pricing and deposits on Odoo Website.', products: ['wt-rental-website', 'wt-rental-management'], kind: 'website' },
];

export const STATS = [
  { value: APP_STORE.count, label: 'Modules on the Odoo App Store' },
  { value: '19 + 20', label: 'Odoo versions we publish for' },
  { value: '21',      label: 'Country localisation guides' },
  { value: String(DEMO_COUNT), label: 'Live demo systems' },
];

export const HIGHLIGHTS = [
  { icon: '🧩', title: 'Odoo developers', desc: 'Python and OWL module work on Odoo Community, Enterprise and Odoo.sh.' },
  { icon: '🌍', title: '21 country guides', desc: 'Tax, e-invoicing, payroll and payment notes for each market we cover.' },
  { icon: '🖥️', title: 'Live demos', desc: 'Garage, salon, facility, transport, travel and more, running on real Odoo.' },
  { icon: '🔧', title: '200+ published modules', desc: 'Listed on the Odoo App Store, each with its own page and screenshots.' },
  { icon: '🛡️', title: 'Support and hosting', desc: 'Monitoring, backups and security patching on your server or ours.' },
  { icon: '💬', title: 'Arabic · English · Urdu', desc: 'Project communication in Arabic, English and Urdu.' },
];

/* ─────────────────────────────────────────────────────────────
 * SERVICES (18) - every major Odoo service you can sell
 * ───────────────────────────────────────────────────────────── */
export const SERVICES = [
  { slug: 'odoo-implementation', title: 'Odoo Implementation', tagline: 'End-to-end Odoo deployment, from discovery to go-live.', icon: '🚀', category: 'Core',
    short: 'Full-stack Odoo implementation: discovery, configuration, data migration, training, and go-live support with defined milestones and fixed deliverables.',
    details: ['Business process analysis & gap assessment','Module selection and configuration','Data migration from legacy systems (SAP, Oracle, QuickBooks, Tally)','User training and documentation','Go-live support and hypercare','Multi-company and multi-currency setup','Phased rollout strategy','Change management planning'] },
  { slug: 'odoo-customization', title: 'Odoo Customization', tagline: 'Custom modules built to match your exact workflow.', icon: '⚙️', category: 'Core',
    short: 'Custom modules, workflows, reports, and OWL components engineered so Odoo fits your business, not the other way around.',
    details: ['Custom Python modules and business logic','Workflow automation with server actions','Custom reports (QWeb, XLSX, PDF)','OWL component development','Industry-specific workflows','UX and branding customization','Automated tests (pytest, tours)','Code review and handover'] },
  { slug: 'odoo-development', title: 'Odoo Development', tagline: 'Odoo engineering: modules written to survive the next upgrade.', icon: '🧱', category: 'Core',
    short: 'Odoo development done as engineering: module architecture, automated tests, code review and a real upgrade path, so the code you pay for is still working after the next release.',
    details: ['Module architecture and dependency design','Python business logic and ORM work','OWL components and QWeb reports','Automated tests: unit, integration and tours','Code review against the Odoo guidelines','Version upgrade and deprecation handling','Reviewable git history, not a zip file','Documented handover so the code is not hostage'] },
  { slug: 'odoo-support', title: 'Odoo Support & Maintenance', tagline: '24/7 monitoring, bug fixes, performance tuning.', icon: '🛟', category: 'Core',
    short: 'SLA-backed support with priority ticketing, health monitoring, bug fixes, backup verification, and routine performance tuning.',
    details: ['Priority ticket response (2h/4h/8h tiers)','Bug fixes and emergency patches','Performance tuning and index optimization','Daily backup verification','Odoo version upgrades','User refresher training','Security patching','Monthly health reports'] },
  { slug: 'hire-odoo-developer', title: 'Hire Odoo Developer', tagline: 'Dedicated developers by the week or month.', icon: '👨‍💻', category: 'Talent',
    short: 'Senior Odoo developers, functional consultants, and project managers. Available on dedicated or part-time engagements with NDA and transparent tracking.',
    details: ['Senior Python + OWL developers','Functional consultants with 5+ years','Part-time, full-time, or sprint-based','Daily stand-ups and weekly reports','Direct Slack/WhatsApp access','NDA-protected engagements','Working-hour overlap with your timezone','Replacement guarantee within 7 days'] },
  { slug: 'odoo-integration', title: 'Odoo Integration', tagline: 'Connect Odoo with your stack and third-party APIs.', icon: '🔗', category: 'Core',
    short: 'Integrate Odoo with payment gateways, shipping carriers, e-commerce platforms, banking APIs, WhatsApp, and any custom REST/GraphQL service.',
    details: ['Payment gateways (Stripe, HyperPay, PayTabs, Mada, Razorpay)','Shipping carriers (Aramex, DHL, FedEx, local couriers)','E-commerce (Shopify, WooCommerce, Magento, Amazon)','WhatsApp Business API','Banking, ERP-to-ERP, EDI','Power BI / Metabase / Tableau connectors','Real-time webhook pipelines','Retry, idempotency, and audit logging'] },
  { slug: 'odoo-ai-integration', title: 'Odoo AI Integration', tagline: 'AI agents, your own LLM or local Ollama, on Community.', icon: '💬', category: 'Core',
    short: 'AI on Odoo Community or Enterprise: custom skills and agents on Basira, your own LLM or a local Ollama model, document capture and WhatsApp assistants, every action confirmed by a person.',
    details: ['Custom skills and agents on Basira','Your own LLM: Ollama, OpenAI-compatible, Anthropic or Gemini','Questions in English, Urdu, Roman Urdu and Arabic','Drafts a person confirms, within role limits','Audit trail of every question and action','Scanned bills to draft vendor bills with local OCR','WhatsApp assistants on the official Cloud API','Tuning from missed questions after go-live'] },
  { slug: 'odoo-migration', title: 'Odoo Migration & Upgrade', tagline: 'Upgrade safely from older Odoo versions.', icon: '🔄', category: 'Core',
    short: 'Safe database + code migration from Odoo 10 through 18 to the latest version, including custom modules, historical transactions, and user-uploaded attachments.',
    details: ['Database migration with zero data loss','Custom module code migration','Historical transaction validation','Test environment for sign-off','Cutover plan with rollback','User retraining on new version','Post-upgrade patch support','Community → Enterprise migration'] },
  { slug: 'odoo-consultancy', title: 'Odoo Consultancy', tagline: 'Expert advice on architecture, licensing, and strategy.', icon: '💡', category: 'Strategy',
    short: 'Strategic consulting for CTOs and founders: architecture reviews, licensing optimization, multi-tenant strategy, and 3-year ERP roadmaps.',
    details: ['Community vs Enterprise decision','On-premise vs cloud hosting','Multi-company and multi-tenant architecture','SaaS deployment planning','License & cost optimization','3-5 year ERP roadmap','Vendor evaluation (Odoo vs SAP vs NetSuite)','Data governance & compliance review'] },
  { slug: 'odoo-training', title: 'Odoo Training', tagline: 'Role-based training for users, admins, developers.', icon: '🎓', category: 'Talent',
    short: 'Structured training programs (end-user, administrator, and developer bootcamps) delivered on-site or remotely with hands-on labs and certification.',
    details: ['End-user training (sales, purchase, inventory, HR)','Admin training (security, users, backups)','Developer bootcamp (Python, OWL, XML)','Role-based curriculum','Hands-on lab exercises','Certification on completion','Video recordings of sessions','Post-training support channel'] },
  { slug: 'odoo-saas-hosting', title: 'Odoo SaaS & Hosting', tagline: 'Managed Odoo hosting, or your own multi-tenant Odoo SaaS platform.', icon: '☁️', category: 'Cloud',
    short: 'Managed Odoo hosting on Docker behind Cloudflare, or a multi-tenant Odoo SaaS platform you sell under your own name. Nightly backups with tested restores, monitoring, patching through staging, and a full export whenever you ask.',
    details: ['Single-tenant hosting for one company, or a multi-tenant platform for operators','Odoo 17 to 20, Community or Enterprise, one Docker stack per environment','Nightly database and filestore backups, kept off the server, restores drilled','A copy in your own office through the free Local Backup Agent','Cloudflare DNS, proxy and SSL on every hostname','Let\'s Encrypt certificates renewed automatically and watched anyway','Disk, memory, certificate and uptime monitoring with alerts to a person','Uptime target and response tier written into the agreement, reported monthly','Full database and filestore export on request: the exit path is in the contract'] },
  { slug: 'odoo-server-management', title: 'Odoo Server Management', tagline: 'Your own Linux server, run properly: backups, patching, monitoring, security.', icon: '🗄️', category: 'Cloud',
    short: 'Managed Linux servers for Odoo and the apps around it, on a VPS or cloud account you own. Docker stacks, reverse proxy and SSL, Postgres and worker tuning, nightly backups with tested restores, patching, monitoring and incident response.',
    details: ['Takeover review first: what runs, what is exposed, what is actually backed up','SSH key-only access, firewall rules, stray databases and unused services removed','Docker compose stack per app, reverse proxy with automatic Let\'s Encrypt certificates','Cloudflare DNS, proxy and SSL mode set per hostname','Nightly database and filestore backups with retention sized to the disk, plus an off-site copy','Restore drills to a scratch container, timed and recorded','Odoo workers and memory limits set from your real load, PostgreSQL tuned to the box','OS and container patching through staging first, then production','Disk, memory, certificate and uptime monitoring with alerts to a person','Incident response: contain, find the entry point, close it, rebuild clean, report'] },
  { slug: 'odoo-audit', title: 'Odoo Health Audit', tagline: 'Deep technical + functional audit of your instance.', icon: '🔍', category: 'Strategy',
    short: 'A 2-week audit covering code quality, database health, security, workflow efficiency, and license compliance, with a 50-page written report.',
    details: ['Code quality & security review','Database performance analysis','Unused/legacy modules audit','Workflow efficiency review','License compliance check','Security hardening checklist','50+ page written report','Executive briefing session'] },
  { slug: 'odoo-localization', title: 'Odoo Localization', tagline: 'Country-specific compliance out of the box.', icon: '🌍', category: 'Compliance',
    short: 'Tax, invoicing, e-invoicing, payroll, and accounting localization for 21 countries: ZATCA, FBR, GSTIN, VIES, EU VAT, and more.',
    details: ['ZATCA Phase 2 e-invoicing (KSA)','FBR FBR POS integration (Pakistan)','UAE VAT 5% & FTA reporting','India GST + GSTIN + e-Way Bill','EU VAT MOSS / OSS','US Sales Tax / Avalara','Arabic RTL + English bilingual layouts','Country-specific CoA and payroll'] },
  { slug: 'odoo-e-invoicing', title: 'E-invoicing & Clearance', tagline: 'ZATCA Phase 2, UBL 2.1, PEPPOL, SDI, IRN.', icon: '📋', category: 'Compliance',
    short: 'End-to-end e-invoicing enablement for ZATCA Phase 2 (KSA), UBL 2.1, PEPPOL, Italy SDI, and India IRN, with QR codes, XML generation, and clearance workflows.',
    details: ['ZATCA Phase 2 (KSA) clearance','UBL 2.1 XML generation','PEPPOL network integration','Italy SDI, India IRN, Egypt ETA','QR code signing (ECDSA)','Clearance & reporting workflows','Archive-ready long-term storage','Audit trail & re-submission'] },
  { slug: 'odoo-payroll-setup', title: 'Payroll Setup', tagline: 'Country-specific payroll configuration.', icon: '💰', category: 'HR',
    short: 'Design and configure payroll rule books for any country: tax slabs, social security, overtime, and allowances, with an audit trail from rule to payslip line.',
    details: ['Country-specific tax slabs & social security','Salary structures & grade mapping','Overtime, shift allowance, encashment','Loan, advance, arrears rules','Bank file generation (SAMA, SIF, SEPA)','Auditable rule → payslip line trace','End-of-service gratuity calculation','Year-end tax slips & Form 16/EPS'] },
  { slug: 'odoo-pos-deployment', title: 'POS Deployment', tagline: 'Retail / F&B / salon / clinic POS end-to-end.', icon: '🛒', category: 'Retail',
    short: 'Industry-specific POS rollout for retail, restaurant, salon, clinic, and car wash, with hardware integration (scanner, scale, printer, IoT box) and offline mode.',
    details: ['Industry-specific POS configuration','Hardware integration (scanner, scale, printer)','IoT box & direct-USB devices','Offline-first operation','Multi-store & multi-currency','Loyalty, gift card, membership','Kitchen display system (KDS)','ZATCA / FBR POS compliance'] },
  { slug: 'odoo-ecommerce', title: 'Odoo E-Commerce', tagline: 'High-conversion Odoo websites & shops.', icon: '🛍️', category: 'Digital',
    short: 'Odoo Website + eCommerce builds with SEO, payment gateways, shipping, multi-language, multi-currency, abandoned cart, and headless front-ends.',
    details: ['Odoo Website theme customization','Multi-language & multi-currency','Payment gateways & BNPL','Shipping carrier integrations','Abandoned cart recovery','SEO metadata, sitemaps, schema','Headless Odoo + Next.js/Astro','PWA & mobile-first layouts'] },
];

/* ─────────────────────────────────────────────────────────────
 * ODOO CORE MODULES (25) - every Odoo app with a dedicated page
 * ───────────────────────────────────────────────────────────── */
export const MODULES = [
  { slug: 'studio', title: 'Odoo Studio', icon: '🧰', category: 'Productivity', tagline: 'Build fields, views, reports and automations without code.', short: 'Odoo Studio is the no-code builder inside Odoo Enterprise. Add fields, redesign views, edit PDF reports and wire automations from the browser. It covers a lot, and knowing where it stops and real development starts is the difference between a fast project and an expensive one.', features: ['Add fields and change views in the browser','PDF report designer','Automation rules without Python','Approval steps on any model','Where Studio stops and a module starts','Keeping Studio changes upgrade-safe'] },
  { slug: 'iot', title: 'Odoo IoT', icon: '📡', category: 'Operations', tagline: 'Scales, printers, scanners and payment terminals on the shop floor.', short: 'The Odoo IoT box connects physical hardware to Odoo: weighing scales, receipt and label printers, barcode scanners, measurement tools and payment terminals. Most of the work in an IoT project is device compatibility, not Odoo.', features: ['IoT box setup and network','Scales and measurement tools in MRP and PoS','Label and receipt printers','Barcode scanner pairing','Payment terminal integration','What hardware is actually supported'] },
  { slug: 'field-service', title: 'Odoo Field Service', icon: '🚚', category: 'Operations', tagline: 'Scheduling, on-site tasks, timesheets and invoicing from the field.', short: 'Odoo Field Service plans and dispatches on-site work, tracks time and parts used, captures a signature on site, and turns the visit into an invoice. It sits on Project and Timesheets, so how those are configured decides how well it runs.', features: ['Task scheduling and dispatch','Mobile worksheets on site','Time and parts consumed per visit','Customer signature capture','Invoice from the worksheet','Recurring maintenance visits'] },
  { slug: 'rental', title: 'Odoo Rental', icon: '📅', category: 'Sales', tagline: 'Rental orders, availability, pickup and return, late fees.', short: 'Odoo Rental handles hire businesses: what is out, what is available, when it comes back and what to charge when it does not. Availability across overlapping bookings is where most rental implementations get difficult.', features: ['Rental pricing by hour, day or week','Availability across overlapping bookings','Pickup and return workflow','Late fees and damage charges','Serial-number tracked assets','Rental plus sale on one order'] },
  { slug: 'planning', title: 'Odoo Planning', icon: '🗓', category: 'HR', tagline: 'Shift planning, role coverage and publishing rosters to staff.', short: 'Odoo Planning builds shift rosters by role and publishes them to staff. It matters most where cover is a legal or contractual requirement rather than a preference.', features: ['Shifts by role and skill','Publish and notify staff','Open shifts staff can take','Cover gaps visible before the week starts','Planning against sales forecast','Timesheet reconciliation'] },
  { slug: 'elearning', title: 'Odoo eLearning', icon: '🎓', category: 'Marketing', tagline: 'Courses, quizzes, certification and student progress.', short: 'Odoo eLearning publishes courses with video, quizzes and certification, either free or paid through eCommerce. Common uses are customer onboarding, partner enablement and internal training records.', features: ['Course and lesson structure','Quizzes and certification','Paid courses through eCommerce','Progress and completion tracking','Certificates on completion','Forum and Q and A per course'] },
  { slug: 'events', title: 'Odoo Events', icon: '🎟', category: 'Marketing', tagline: 'Registration, ticketing, tracks and on-site check-in.', short: 'Odoo Events runs registration and ticketing, publishes the agenda to the website, takes payment and handles check-in on the day with a barcode scan.', features: ['Ticket types and pricing','Registration pages on the website','Payment at registration','Barcode check-in on the day','Speaker and track management','Follow-up email automation'] },
  { slug: 'fleet', title: 'Odoo Fleet', icon: '🚗', category: 'Operations', tagline: 'Vehicles, contracts, fuel, services and driver assignment.', short: 'Odoo Fleet tracks vehicles, who drives them, what they cost and when they are due for service. Odometer-driven service scheduling is the part that pays for itself.', features: ['Vehicle records and documents','Driver assignment history','Fuel and cost logging','Service scheduling by odometer or date','Lease and insurance contract renewals','Total cost per vehicle'] },
  { slug: 'barcode', title: 'Odoo Barcode', icon: '📪', category: 'Inventory', tagline: 'Scan-driven receipts, transfers, picking and inventory counts.', short: 'Odoo Barcode turns warehouse operations into scanning: receipts, internal transfers, picking, packing and stock counts. It needs a barcode strategy on products and locations first, which is where most of the setup effort goes.', features: ['Receipts and putaway by scan','Wave and batch picking','Pack and ship confirmation','Cycle counts and inventory adjustments','Lot and serial capture at scan','Barcode nomenclature setup'] },
  { slug: 'repairs', title: 'Odoo Repairs', icon: '🔧', category: 'Operations', tagline: 'Repair orders, parts consumed, warranty and re-invoicing.', short: 'Odoo Repairs manages items in for repair: what came in, what was used, what is under warranty and what gets invoiced. It links to stock, so parts consumed move correctly.', features: ['Repair order from a sale or RMA','Parts consumed against stock','Warranty versus chargeable','Quotation before repair','Return to customer workflow','Repair history per serial number'] },
  { slug: 'subscriptions', title: 'Odoo Subscriptions', icon: '🔁', category: 'Sales', tagline: 'Recurring plans, renewals, upsell and churn reporting.', short: 'Odoo Subscriptions runs recurring revenue: plans, automatic invoicing, renewals, upgrades and the reporting that tells you what is churning. Revenue recognition is the accounting side worth agreeing early.', features: ['Recurring plans and pricing','Automatic invoicing and payment','Upsell and downgrade mid-term','Renewal and churn reporting','Customer self-service portal','Deferred revenue posting'] },
  { slug: 'expenses', title: 'Odoo Expenses', icon: '💳', category: 'HR', tagline: 'Employee expense claims, approval and reimbursement.', short: 'Odoo Expenses captures claims from a phone, routes them for approval and posts the accounting entry. Reimbursement through payroll or as a supplier payment is a configuration decision, not a limitation.', features: ['Submit from mobile with a photo','Multi-step approval','Company card versus employee paid','Post to accounting automatically','Reimburse via payroll or payment','Re-invoice expenses to a customer'] },
  { slug: 'appointments', title: 'Odoo Appointments', icon: '📆', category: 'Sales', tagline: 'Online booking against real staff availability.', short: 'Odoo Appointments publishes bookable slots on the website, checks real calendar availability and creates the meeting. It is the front door for services businesses that currently book by phone.', features: ['Bookable slots by staff and resource','Availability from real calendars','Payment at booking','Reminders and rescheduling','Multiple appointment types','Booking pages per team'] },
  { slug: 'live-chat', title: 'Odoo Live Chat', icon: '💬', category: 'Marketing', tagline: 'Website chat, canned responses and lead capture.', short: 'Odoo Live Chat puts a chat window on the website, routes conversations to the right team and turns a conversation into a lead or a helpdesk ticket without retyping anything.', features: ['Chat routing by page and team','Canned responses','Convert a chat to a lead or ticket','Chatbot for out-of-hours','Visitor history and context','Rating after the conversation'] },
  { slug: 'sales', title: 'Odoo Sales', icon: '📈', category: 'Sales', tagline: 'Quotes, orders, pricelists, subscriptions.', short: 'Speed up the quote-to-order process with templates, pricelists, discounts, electronic signatures, and order confirmation workflows.', features: ['Configurable quote templates','Customer-specific pricelists','Upsell, cross-sell, subscription','Electronic signature on quote','Commission tracking','Real-time margin analysis'] },
  { slug: 'crm', title: 'Odoo CRM', icon: '🎯', category: 'Sales', tagline: 'Leads, opportunities, pipeline, activities.', short: 'End-to-end lead-to-opportunity pipeline with kanban, activities, predictive lead scoring, and VoIP/WhatsApp integration.', features: ['Lead capture from any source','Kanban pipeline by stage','Activity & task scheduling','Predictive lead scoring','VoIP & WhatsApp integration','Automated nurture sequences'] },
  { slug: 'inventory', title: 'Odoo Inventory', icon: '📦', category: 'Operations', tagline: 'Stock moves, warehouses, barcode, lots.', short: 'Multi-warehouse inventory with double-entry stock moves, barcode operations, lot/serial tracking, and fully integrated landed costs.', features: ['Multi-warehouse & multi-location','Barcode operations (wave, cluster, batch)','Lot, serial, expiry tracking','Putaway & removal strategies','Landed costs & AVCO/FIFO','Real-time valuation'] },
  { slug: 'purchase', title: 'Odoo Purchase', icon: '🛒', category: 'Operations', tagline: 'RFQ, PO, vendor bills, drop-shipping.', short: 'Automate procurement: vendor portal, RFQ, PO approvals, three-way match, and vendor performance analytics.', features: ['RFQ with multi-vendor comparison','PO approval workflows','Vendor portal self-service','Three-way match (PO/GR/Bill)','Vendor performance KPIs','Drop-shipping & consignment'] },
  { slug: 'accounting', title: 'Odoo Accounting', icon: '💼', category: 'Finance', tagline: 'Odoo Invoicing and accounting: ledger, AR/AP, tax, e-invoicing.', short: 'Full double-entry accounting with multi-currency, automated reconciliation, tax localization, e-invoicing, and IFRS/GAAP-ready reports.', features: ['Multi-company, multi-currency','Automated bank reconciliation','Tax localization (50+ countries)','E-invoicing (ZATCA, PEPPOL, SDI)','Fixed assets & depreciation','IFRS/GAAP reports'] },
  { slug: 'hr', title: 'Odoo HR', icon: '👥', category: 'HR', tagline: 'Odoo HRMS: employees, contracts, departments, onboarding.', short: 'Central employee directory with contracts, departments, org chart, skills, documents, and full onboarding/offboarding workflows.', features: ['Employee master data','Org chart & departments','Contracts & grade mapping','Onboarding & offboarding checklists','Skills & certifications','Document vault'] },
  { slug: 'payroll', title: 'Odoo Payroll', icon: '💰', category: 'HR', tagline: 'Salary rules, payslips, bank files.', short: 'Country-agnostic payroll engine with versioned rule books, batch processing, and audit trail from rule → payslip line.', features: ['Versioned salary rules','Batch payroll processing','Bank file generation','Loan & advance management','Year-end tax slips','Audit-ready payslip trace'] },
  { slug: 'attendance', title: 'Odoo Attendance', icon: '🕒', category: 'HR', tagline: 'Check-in/out, biometric, ZKTeco.', short: 'Attendance tracking via biometric devices, mobile app, kiosk, or PIN, with late/early/OT auto-detection and shift awareness.', features: ['ZKTeco biometric integration','Mobile/kiosk check-in','Shift & roster management','Late/early/OT detection','Geo-fenced check-in','Monthly summary reports'] },
  { slug: 'timesheets', title: 'Odoo Timesheets', icon: '⏱️', category: 'HR', tagline: 'Project time tracking and approvals.', short: 'Log time against projects and tasks with mobile entry, manager approvals, client invoicing, and profitability reports.', features: ['Mobile & desktop entry','Manager approval workflows','Client invoicing from timesheets','Billable vs non-billable','Project profitability','Utilization KPIs'] },
  { slug: 'leaves', title: 'Odoo Leaves', icon: '🏖️', category: 'HR', tagline: 'Time-off requests, balances, carry-forward.', short: 'Leave policies, balances, carry-forward, encashment, comp-off, and multi-level approvals, plus team calendar and conflict detection.', features: ['Multi-policy leave types','Carry-forward & encashment','Comp-off requests','Multi-level approvals','Team calendar','Balance history & forecasting'] },
  { slug: 'recruitment', title: 'Odoo Recruitment', icon: '🧲', category: 'HR', tagline: 'Job postings, pipeline, interviews.', short: 'Applicant tracking with kanban pipeline, resume parsing, interview scheduling, and integrations to LinkedIn, Indeed, and Bayt.', features: ['Job postings to multi-boards','Resume parsing','Interview scheduling','Feedback & scorecards','Offer letter & contracts','Referral program'] },
  { slug: 'appraisals', title: 'Odoo Appraisals', icon: '🏅', category: 'HR', tagline: '360° reviews, goals, KPIs.', short: '360-degree performance reviews with configurable forms, goal tracking, manager/peer feedback, and calibration meetings.', features: ['Configurable review forms','360° feedback','Goal & KPI tracking','Calibration meetings','Development plans','Review history'] },
  { slug: 'project', title: 'Odoo Project', icon: '📋', category: 'Services', tagline: 'Tasks, milestones, gantt, kanban.', short: 'Manage projects with kanban, gantt, milestones, subtasks, client portals, and analytic accounting integration.', features: ['Kanban & gantt views','Tasks, subtasks, milestones','Customer portal access','Time & material billing','Analytic accounting','Burn-down charts'] },
  { slug: 'helpdesk', title: 'Odoo Helpdesk', icon: '🎟️', category: 'Services', tagline: 'Tickets, SLA, escalations, knowledge.', short: 'Multichannel helpdesk with SLA policies, escalations, team rotations, knowledge base, and customer portal.', features: ['SLA policies & escalations','Team rotations','Knowledge base','Customer portal','Email-to-ticket','CSAT surveys'] },
  { slug: 'manufacturing', title: 'Odoo Manufacturing (MRP)', icon: '🏭', category: 'Operations', tagline: 'Odoo MRP: BOMs, work orders, routings, quality.', short: 'Full MRP: BOMs, routings, work orders, MRP planning, shop floor terminals, and quality checkpoints.', features: ['Multi-level BOMs','Work centers & routings','MRP planning & procurement','Shop floor terminal','Quality control points','Maintenance integration'] },
  { slug: 'maintenance', title: 'Odoo Maintenance', icon: '🔧', category: 'Operations', tagline: 'Preventive + corrective maintenance.', short: 'Plan preventive maintenance, track breakdowns, measure MTBF/MTTR, and integrate with MRP and fleet.', features: ['Preventive & corrective','MTBF / MTTR tracking','Work orders & parts','MRP & fleet integration','Meter-based triggers','Cost tracking per asset'] },
  { slug: 'quality', title: 'Odoo Quality', icon: '✅', category: 'Operations', tagline: 'Control points, checks, alerts.', short: 'Define quality control points across receipt, production, and delivery, with pass/fail, measures, and alert workflows.', features: ['Control points & tests','Pass/fail & measure','Quality alerts','Non-conformance workflow','ISO 9001 ready','SPC charts'] },
  { slug: 'website', title: 'Odoo Website', icon: '🌐', category: 'Digital', tagline: 'Drag-and-drop site builder with SEO.', short: 'Website builder with blocks, multi-lingual, SEO, blog, forum, and deep integration to CRM, eCommerce, events.', features: ['Drag-and-drop blocks','Multi-lingual & RTL','SEO & sitemap','Blog & forum','CRM form integration','A/B test snippets'] },
  { slug: 'ecommerce', title: 'Odoo eCommerce', icon: '🛍️', category: 'Digital', tagline: 'Online shop with payment + shipping.', short: 'Full-stack eCommerce with product variants, pricelists, payment gateways, shipping rules, abandoned cart, and loyalty.', features: ['Product variants & configurator','Multi-currency & multi-language','Payment gateways & BNPL','Shipping carriers','Abandoned cart recovery','Coupon & gift card'] },
  { slug: 'pos', title: 'Odoo POS (Point of Sale)', icon: '🧾', category: 'Retail', tagline: 'Odoo Point of Sale for retail and restaurants, offline capable.', short: 'Fast, offline-ready POS for retail and restaurants with hardware support, multi-store, loyalty, and tax compliance (ZATCA / FBR).', features: ['Offline-first operation','Hardware support (scanner, scale, printer)','Multi-store & multi-currency','Loyalty, gift card, membership','Kitchen display system','ZATCA/FBR compliance'] },
  { slug: 'marketing-automation', title: 'Marketing Automation', icon: '📣', category: 'Digital', tagline: 'Drip campaigns, lead scoring, segmentation.', short: 'Visual flow builder for drip campaigns, lead nurturing, segmentation, and triggered journeys across email, SMS, and WhatsApp.', features: ['Visual journey builder','Email + SMS + WhatsApp','Lead scoring','Segmentation','A/B test','Attribution reporting'] },
  { slug: 'email-marketing', title: 'Email Marketing', icon: '📧', category: 'Digital', tagline: 'Newsletters, A/B test, deliverability.', short: 'Responsive email builder with A/B testing, deliverability monitoring, bounce handling, and unsubscribe management.', features: ['Responsive template builder','A/B testing','Deliverability monitoring','Bounce & unsubscribe','Mailing list management','Analytics dashboard'] },
  { slug: 'sign', title: 'Odoo Sign', icon: '✍️', category: 'Services', tagline: 'Electronic signatures, legal-grade.', short: 'Legal-grade electronic signatures: templates, role-based fields, audit trail, and integration to contracts, offers, and HR docs.', features: ['Templated documents','Role-based fields','Audit trail (IP, timestamp)','Bulk send','Integration with CRM/HR','Compliance: eIDAS, ESIGN'] },
  { slug: 'documents', title: 'Odoo Documents', icon: '📂', category: 'Services', tagline: 'Document management + workflows.', short: 'Central document hub with workspaces, versioning, OCR, and workflow automation (share, request signature, create bill).', features: ['Workspaces & tagging','Versioning','OCR on PDFs & images','Workflow actions','Integration with all modules','GDPR-ready retention'] },
  { slug: 'knowledge', title: 'Odoo Knowledge', icon: '📚', category: 'Services', tagline: 'Wiki + procedures + runbooks.', short: 'Internal wiki with rich articles, property-based structured data, template library, and full-text search: the single source of truth for your team.', features: ['Rich article editor','Property-based data','Template library','Full-text search','Favorites & sharing','Versioning & history'] },
];

/* ─────────────────────────────────────────────────────────────
 * INDUSTRY SOLUTIONS (37)
 * ───────────────────────────────────────────────────────────── */
export const SOLUTIONS = [
  { slug: 'hospital-management', title: 'Hospital Management', icon: '🏥', tagline: 'Patient records, OPD/IPD, pharmacy, billing, insurance.', short: 'Complete HMIS on Odoo: patient registration, OPD/IPD, pharmacy, lab, radiology, billing, insurance claims, and electronic medical records.', features: ['Patient registration & EMR','OPD, IPD, ward management','Pharmacy with batch & expiry','Lab & radiology orders','Insurance claims & TPA','Doctor rosters & appointments','Billing & ZATCA e-invoicing','HL7/FHIR integrations'] },
  { slug: 'clinic-management', title: 'Clinic Management', icon: '🩺', tagline: 'Appointments, prescriptions, billing for clinics.', short: 'Single or multi-branch clinic management: appointments, prescriptions, billing, SMS reminders, and patient portal.', features: ['Appointment scheduling','Prescription templates','SMS / WhatsApp reminders','Patient portal','Insurance & TPA billing','Doctor commission','Walk-in queue management','Waiting room display'] },
  { slug: 'pharmacy', title: 'Pharmacy Management', icon: '💊', tagline: 'Batch, expiry, narcotic control, POS.', short: 'Retail & hospital pharmacy: batch/expiry tracking, narcotic register, prescription-linked POS, and automated reorder.', features: ['Batch & expiry tracking','Narcotic register','Prescription POS','Automated reorder','Supplier & distributor portals','Loyalty & membership','Insurance billing','Cold chain monitoring'] },
  { slug: 'dental-clinic', title: 'Dental Clinic', icon: '🦷', tagline: 'Treatment plans, procedures, imaging.', short: 'Dental-specific workflows: treatment plans, procedure billing, tooth chart, imaging archive, and recall reminders.', features: ['Treatment plans','Procedure catalog','Dental tooth chart','Imaging archive (DICOM lite)','Recall reminders','Insurance claims','Multi-dentist scheduling','Patient consent forms'] },
  { slug: 'hotel-hospitality', title: 'Hotel & Hospitality', icon: '🏨', tagline: 'Front desk, housekeeping, F&B, revenue.', short: 'Hotel PMS on Odoo: reservations, front desk, housekeeping, F&B POS, night audit, and OTA channel manager.', features: ['Reservation & front desk','Housekeeping management','F&B POS + room charging','Night audit','Channel manager (Booking, Expedia)','Revenue management','City/tourism tax','Group & corporate rates'] },
  { slug: 'restaurant-fnb', title: 'Restaurant & F&B', icon: '🍽️', tagline: 'Table POS, KDS, menu engineering.', short: 'Restaurant POS with table plan, kitchen display, menu engineering, split bills, tips, and central-kitchen BOM.', features: ['Table plan & floor','Kitchen display system','Split bills & tips','Menu engineering','Recipe BOMs','Central kitchen planning','Delivery app integrations','ZATCA Phase 2'] },
  { slug: 'retail-stores', title: 'Retail & Multi-Store', icon: '🏪', tagline: 'Multi-store POS, loyalty, eCommerce.', short: 'Retail chain operations: multi-store POS, central purchasing, loyalty, gift cards, and unified online+offline inventory.', features: ['Multi-store POS','Central purchasing','Loyalty & gift cards','Unified inventory','Online + offline sync','Store manager dashboards','Return & exchange','Employee discount control'] },
  { slug: 'supermarket', title: 'Supermarket & Grocery', icon: '🛒', tagline: 'Scale integration, weighted items, promos.', short: 'Supermarket chain operations: scale integration, weighted items, promotions, private-label, and fresh food traceability.', features: ['Scale & weighing integration','Weighted & loose items','Multi-buy promotions','Private-label management','Fresh traceability','Shelf-edge labels','Cashier performance','Shrinkage tracking'] },
  { slug: 'construction', title: 'Construction', icon: '🏗️', tagline: 'BoQ, job costing, valuations and retention.', short: 'Construction modules for Odoo 19 and 20 with BoQs, job costing, subcontractors, progress billing and retention, or Construction Cloud hosted by us.', features: ['Project BOQ & costing','Subcontractor ledgers','Progress billing & retention','Site equipment tracking','Material reconciliation','Safety & HSE','Drawings & RFIs','Subcontractor payroll'] },
  { slug: 'real-estate', title: 'Real Estate & Leasing', icon: '🏢', tagline: 'Listings, leases, rent roll, maintenance.', short: 'Property management: listings, leases, rent schedules, maintenance tickets, tenant portal, and utilities re-billing.', features: ['Property & unit master','Leases & renewals','Rent schedules & PDC','Tenant portal','Maintenance tickets','Utilities re-billing','Broker commissions','Eviction workflow'] },
  { slug: 'school-management', title: 'School Management', icon: '🎓', tagline: 'Students, fees, attendance, transport.', short: 'K-12 school ERP: admissions, students, fees, attendance, timetables, exams, transport, and parent portal.', features: ['Admissions & enrollment','Fee structure & collection','Daily attendance','Timetable & exams','Transport & routes','Parent portal & SMS','Library & hostel','Report cards & transcripts'] },
  { slug: 'university-college', title: 'University & College', icon: '🎓', tagline: 'Admissions, programs, credits, alumni.', short: 'Higher-education ERP with admissions, program/course management, credit hours, exams, alumni, and research grants.', features: ['Admissions funnel','Programs & courses','Credit hours & GPA','LMS integration','Alumni database','Research grants','Hostel & mess','Scholarship workflows'] },
  { slug: 'logistics-transport', title: 'Logistics & Transport', icon: '🚚', tagline: 'Trucking, dispatch, driver, freight billing.', short: 'Logistics ERP: trip planning, driver assignment, fuel tracking, freight invoicing, and fleet maintenance.', features: ['Trip planning & dispatch','Driver & truck assignment','Fuel & toll tracking','Freight invoicing','Vehicle maintenance','GPS integration','Subcontract trips','Customs paperwork'] },
  { slug: 'distribution-fmcg', title: 'Distribution & FMCG', icon: '📦', tagline: 'Van sales, route, promotions, returns.', short: 'FMCG distribution: van sales, route planning, dealer schemes, returns, and secondary-sales dashboards.', features: ['Van sales mobile app','Route planning','Dealer schemes','Returns & expiry','Secondary-sales reporting','Credit limits','Gift-pack & combos','KPI per van/rep'] },
  { slug: 'manufacturing-industry', title: 'Manufacturing (Discrete & Process)', icon: '🏭', tagline: 'MRP, shop floor, quality, traceability.', short: 'Discrete & process manufacturing: multi-level BOMs, routings, shop floor, quality, lot traceability, and subcontracting.', features: ['Multi-level BOMs','Work centers & routings','Shop floor terminal','Quality & SPC','Lot traceability','Subcontract workflows','OEE dashboards','Planning & scheduling'] },
  { slug: 'automotive-workshop', title: 'Automotive Workshop', icon: '🔧', tagline: 'Vehicle service, parts, labor.', short: 'Car workshop ERP: vehicle history, job cards, labor costing, spare-parts inventory, insurance claims.', features: ['Vehicle master & history','Job cards','Labor + parts costing','Spare-parts inventory','Insurance claim workflow','Service reminders','Warranty tracking','Technician KPI'] },
  { slug: 'agriculture', title: 'Agriculture & Farm', icon: '🌾', tagline: 'Crops, farms, harvest, cold-chain.', short: 'Farm management: crop plans, field operations, harvest, post-harvest, cold chain, and export compliance.', features: ['Crop & field planning','Activity tracking','Harvest & yield','Cold-chain monitoring','Export compliance','Subsidy tracking','Farmer contracts','Weather integrations'] },
  { slug: 'professional-services', title: 'Professional Services', icon: '💼', tagline: 'Time, billing, retainers, CAPEX.', short: 'Consulting, legal, engineering firms: time tracking, retainers, milestone billing, resource utilization, and CAPEX projects.', features: ['Retainer management','Milestone billing','Time & expense','Utilization dashboards','Billable vs non-billable','Engagement lifecycle','CAPEX project tracking','Client portal'] },
  { slug: 'ngo-nonprofit', title: 'NGO & Non-Profit', icon: '🤝', tagline: 'Donors, grants, beneficiaries, M&E.', short: 'NGO operations: donor management, grant accounting, beneficiary tracking, program monitoring & evaluation.', features: ['Donor management','Grant accounting','Beneficiary database','Program M&E','Restricted funds','Reporting to donors','Field data collection','Volunteer scheduling'] },
  { slug: 'salon-spa', title: 'Salon & Spa', icon: '💇', tagline: 'Bookings, stylists, commissions, POS.', short: 'Salon & spa ERP: appointment booking, stylist commissions, service + retail POS, loyalty, memberships.', features: ['Online booking','Stylist commissions','Service + retail POS','Loyalty & memberships','SMS/WhatsApp reminders','Chair/room utilization','Inventory (retail + back-bar)','Multi-branch'] },
  { slug: 'gym-fitness', title: 'Gym & Fitness Clubs', icon: '🏋️', tagline: 'Memberships, classes, trainers, door access.', short: 'Health club ERP: recurring membership billing, contract freeze, door access check-in, class timetable with waitlist, personal training packages, and churn reporting.', features: ['Membership plans & recurring billing','Contract freeze & transfer','Door access check-in','Class timetable & waitlist','Personal training packages','Trainer commission','Body measurement tracking','Retention & churn analysis'] },
  { slug: 'veterinary-clinic', title: 'Veterinary Clinics', icon: '🐾', tagline: 'Patients, consultations, vaccinations, pharmacy.', short: 'Veterinary practice ERP: patient records by species and breed, SOAP consultation notes, vaccination recalls, prescriptions with withdrawal periods, lab requests, surgery, boarding and grooming.', features: ['Patient records by species & breed','SOAP consultation notes','Vaccination schedule & recalls','Prescriptions & drug withdrawal','Lab requests & results','Surgery scheduling','Boarding & grooming','Pet insurance claims'] },
  { slug: 'laundry-dry-cleaning', title: 'Laundry & Dry Cleaning', icon: '🧺', tagline: 'Piece tagging, plant stages, routes, contracts.', short: 'Laundry and dry cleaning ERP: a barcode tag per garment, plant stages from sorting to packing, express surcharges, collection routes, hotel contract rates, and damage claims.', features: ['Garment tagging & barcodes','Plant stages through to packing','Rack & slot locations','Per-piece, per-kilo, per-metre pricing','Express & same-day surcharge','Pickup & delivery routes','Hotel & corporate contract rates','Damage & loss claims'] },
  { slug: 'jewellery-retail', title: 'Jewellery Retail', icon: '💍', tagline: 'Metal rate, making charge, buy-back, hallmark.', short: 'Jewellery retail ERP: dated metal rate per gram and purity, counter pricing from the rate plus making and wastage, old-gold buy-back, repair job cards, hallmark register, and stock by weight.', features: ['Dated metal rate per gram','Purity & wastage handling','Counter pricing off the rate','Old-gold buy-back with purity test','Repair & custom order job cards','Hallmark & purity register','Stone certificates','Approval memo issue & reconciliation'] },
  { slug: 'legal-practice', title: 'Legal Practice', icon: '⚖️', tagline: 'Matters, time recording, client money, bills.', short: 'Law firm management: conflict checks before a matter opens, limitation diary, time recording against a rate card, disbursements kept apart from fees, a segregated client account, and WIP reporting.', features: ['Conflict of interest checks','Matter file & limitation diary','Time recording on a rate card','Write-offs & write-downs','Disbursements kept off fees','Segregated client account','Bills of costs','WIP, realization & lock-up'] },
  { slug: 'printing-press', title: 'Printing Press', icon: '🖨️', tagline: 'Estimating, imposition, job tickets, spoilage.', short: 'Commercial print ERP: sheet imposition inside the estimate, litho and digital costing with plates, ink and make-ready split out, job tickets from prepress to dispatch, and reprint reasons.', features: ['Imposition & sheet calculation','Litho & digital estimating','Plates, ink & make-ready costed apart','Job ticket through to dispatch','Customer proof approval','Spoilage & reprint reasons','Quantity tolerance invoicing','Job cost against estimate'] },
  { slug: 'solar-epc', title: 'Solar EPC', icon: '☀️', tagline: 'Design, BOM, milestone billing, O&M.', short: 'Solar EPC and O&M: site surveys, string sizing and payback in the design, bill of materials off that design, milestone billing, grid connection paperwork, commissioning readings, and a warranty register.', features: ['Site survey & shading notes','String sizing & payback','Design straight to bill of materials','Milestone billing','Grid connection applications','Commissioning readings','Warranty register','Generation monitoring'] },
  { slug: 'travel-agency', title: 'Travel Agencies & Tour Operators', icon: '✈️', tagline: 'Booking files, itineraries, markup, departures.', short: 'Retail travel and tour operator ERP: booking files with PNR, passport and visa tracking, flight, hotel, transfer and cruise segments with cost and sell, fixed departures with seat inventory, and amendment fees.', features: ['Booking file with PNR','Passport & visa tracking','Flight, hotel, transfer, cruise segments','Supplier cost against sell price','Markup & commission','Fixed departures & seat inventory','Amendment & cancellation fees','Deposit & balance plans'] },
  { slug: 'insurance-brokerage', title: 'Insurance Brokerage', icon: '🛡️', tagline: 'Quotes, policies, renewals, claims, commission.', short: 'Broker and agency system: insurer commission terms, side-by-side market quotes, policies with installments, mid-term endorsements pro-rated over the remaining term, a renewal pipeline, and claims with reserves.', features: ['Market quotes side by side','Insurer commission terms','Policy with installment plan','Mid-term endorsements pro-rated','Renewal pipeline & retention','Claims with reserves','Adjuster assignment','Commission expected against received'] },
  { slug: 'coworking-space', title: 'Coworking Spaces', icon: '🪑', tagline: 'Desks, offices, meeting rooms, memberships.', short: 'Coworking and serviced office ERP: hot desks, dedicated desks, private offices and meeting rooms with a clash check, membership plans with room credits, company accounts, and one monthly invoice per account.', features: ['Hot desk, dedicated desk, private office','Meeting rooms with clash check','Membership plans & room credits','Company accounts & seat allocation','Day passes','Check-in, check-out, live occupancy','Registered address & mail handling','One monthly invoice per account'] },
  { slug: 'fuel-station', title: 'Fuel Stations & Forecourts', icon: '⛽', tagline: 'Tanks, dips, shift reconciliation, wet stock.', short: 'Forecourt ERP: underground tank dips, pump and nozzle meter readings, shift reconciliation to cash over or short, tanker deliveries with temperature correction, wet stock variance, and shop stock.', features: ['Tank dips & stock in the ground','Pump & nozzle meter readings','Shift reconciliation, over or short','Tanker deliveries & density','Wet stock variance','Pump price changes','Fleet credit accounts','Forecourt shop stock'] },
  { slug: 'freight-forwarding', title: 'Freight Forwarding', icon: '🚢', tagline: 'Job files, bills, charges, customs, lane margin.', short: 'Freight forwarding and customs broking: air, sea FCL, sea LCL and road job files, master and house bills, containers with VGM, chargeable weight, cost and sell on every charge, and gross profit by lane.', features: ['Air, sea FCL, sea LCL, road job files','Master & house bills','Containers & VGM','Chargeable weight calculation','Cost and sell per charge line','Agent profit share','Customs entry & duty capture','Gross profit by lane & salesperson'] },
  { slug: 'equipment-rental', title: 'Equipment Rental', icon: '🚜', tagline: 'Fleet, rate cards, off-hire, damage, utilization.', short: 'Plant, tool and machinery hire: a unit-level fleet with hour and kilometre meters, rate cards where the cheapest rate wins, availability across a date range, off-hire with meter overuse, and damage against hand-over condition.', features: ['Unit-level fleet register','Hour & kilometre meters','Rate cards, cheapest rate wins','Availability across a date range','Off-hire & meter overuse','Damage against hand-over condition','Deposits & late return penalties','Inspection certificates & utilization'] },
  { slug: 'car-wash', title: 'Car Wash & Detailing', icon: '🚿', tagline: 'Bookings, packages, bays, staff commission.', short: 'Car wash operations: portal and counter bookings, wash and detailing packages, bay allocation, staff scheduling, commission per washer, thermal receipts, and invoicing off the finished job.', features: ['Portal & counter booking','Wash & detailing packages','Service bay allocation','Staff scheduling & roster','Multi-stage job workflow','Staff commission','Thermal receipt printing','Invoicing from the finished job'] },
  { slug: 'event-management', title: 'Event & Wedding Planning', icon: '🎪', tagline: 'Venues, packages, suppliers, run sheets, budget.', short: 'Event and wedding planning ERP: a venue diary that refuses a double booking, packages priced per head or flat, supplier quotes with insurance and license checks, timed run sheets, guest list with RSVP, and budget variance.', features: ['Venue diary, double booking refused','Per-head or flat packages','Supplier quotes & documents','Insurance & license checks','Timed run sheets','Staffing roster','Guest list, RSVP & seating','Budget variance & payment milestones'] },
  { slug: 'facility-management', title: 'Facility Management', icon: '🧰', tagline: 'Asset register, PPM, work orders, SLA clocks.', short: 'CAFM for hard services: site, building, floor and space register, asset hierarchy with warranty and criticality, planned maintenance on interval or meter, reactive work orders with response and resolution clocks, and permit to work.', features: ['Site, building, floor & space register','Asset hierarchy & criticality','Planned maintenance on interval or meter','Reactive work orders','Response & resolution clocks','Permit to work','Spares issued off stock','Lifetime cost per asset'] },
  { slug: 'water-delivery', title: 'Bottled Water Delivery', icon: '💧', tagline: 'Containers, coupons, rounds, dispenser rental.', short: 'Bottled water plant and home delivery: a returnable container ledger with deposits, coupon books and subscriptions, daily rounds with load-out and reconciliation, dispenser rentals, and a quality test log per batch.', features: ['Returnable container ledger','Deposits held per container','Coupon books & subscriptions','Rounds with load-out','Driver reconciliation at day end','Delivery confirmed at the door','Dispenser & cooler rentals','Water quality test log per batch'] },
];

/* ─────────────────────────────────────────────────────────────
 * COUNTRY LANDING PAGES (18) - localized SEO
 * ───────────────────────────────────────────────────────────── */
export const COUNTRIES = [
  { slug: 'saudi-arabia', title: 'Saudi Arabia (KSA)', flag: '🇸🇦', currency: 'SAR', lang: 'ar-SA', abbr: 'KSA', cities: ['Riyadh','Jeddah','Dammam','Khobar','Makkah','Madinah','Jubail','Tabuk'],
    regions: ['Riyadh Province','Makkah Province','Eastern Province'],
    tagline: 'Odoo implementation for Riyadh, Jeddah and Dammam. ZATCA Phase 2 e-invoicing set up on the Odoo Saudi localisation.',
    highlights: ['ZATCA Phase 2 e-invoicing (Fatoorah)','Arabic RTL & bilingual interfaces','Saudi labor law & GOSI payroll','VAT 15%','Saudization (Nitaqat) tracking'] },
  { slug: 'uae', title: 'United Arab Emirates', flag: '🇦🇪', currency: 'AED', lang: 'en-AE', abbr: 'UAE', cities: ['Dubai','Abu Dhabi','Sharjah','Ajman','Ras Al Khaimah','Al Ain','Fujairah'],
    tagline: 'Odoo implementation for Dubai, Abu Dhabi and Sharjah. UAE VAT, Corporate Tax and the e-invoicing timetable in scope.',
    highlights: ['UAE VAT 5% & FTA reporting','Free-zone vs mainland setup','WPS payroll file generation','End-of-service gratuity','Corporate Tax 9% compliance'] },
  { slug: 'qatar', title: 'Qatar', flag: '🇶🇦', currency: 'QAR', lang: 'en-QA', cities: ['Doha','Al Rayyan','Lusail','Al Wakrah'],
    tagline: 'Odoo implementation for Doha. Qatar tax and payroll localisation in scope.',
    highlights: ['Qatar tax authority (GTA) compliance','QNB, CB bank files (WPS)','Qatarization tracking','Arabic + English bilingual'] },
  { slug: 'kuwait', title: 'Kuwait', flag: '🇰🇼', currency: 'KWD', lang: 'en-KW', cities: ['Kuwait City','Hawalli','Al Ahmadi','Farwaniya','Salmiya'],
    tagline: 'Odoo implementation for Kuwait City. PIFSS and WPS payroll in scope.',
    highlights: ['PIFSS social security','WPS payroll files','Arabic-first templates','Ministry of Commerce filings'] },
  { slug: 'oman', title: 'Oman', flag: '🇴🇲', currency: 'OMR', lang: 'en-OM', cities: ['Muscat','Salalah','Sohar','Nizwa','Sur'],
    tagline: 'Odoo implementation for Muscat. Oman VAT and Omanisation tracking in scope.',
    highlights: ['Oman VAT 5%','Omanization tracking','PASI social security','Arabic + English layouts'] },
  { slug: 'bahrain', title: 'Bahrain', flag: '🇧🇭', currency: 'BHD', lang: 'en-BH', cities: ['Manama','Muharraq','Riffa','Isa Town'],
    tagline: 'Odoo implementation for Manama. NBR VAT and SIO payroll in scope.',
    highlights: ['NBR VAT 10%','SIO social security','WPS payroll','English-first templates'] },
  { slug: 'pakistan', title: 'Pakistan', flag: '🇵🇰', currency: 'PKR', lang: 'en-PK', cities: ['Karachi','Lahore','Islamabad','Rawalpindi','Faisalabad','Multan','Peshawar','Sialkot'],
    regions: ['Punjab','Sindh','Khyber Pakhtunkhwa'],
    tagline: 'Odoo implementation for Lahore, Karachi and Islamabad. FBR Digital Invoicing, sales tax and payroll in scope.',
    highlights: ['FBR Finance Act 2024 tax slabs','EOBI + Provident Fund + SESSI','FBR POS real-time integration','GST + Provincial Sales Tax (SRB, PRA, KPRA)','Urdu + English bilingual'] },
  { slug: 'india', title: 'India', flag: '🇮🇳', currency: 'INR', lang: 'en-IN', cities: ['Mumbai','Delhi','Bangalore','Hyderabad','Chennai','Pune','Ahmedabad','Kolkata'],
    regions: ['Maharashtra','Karnataka','Telangana','Tamil Nadu','Gujarat','West Bengal'],
    tagline: 'Odoo implementation for Mumbai, Bangalore and Delhi. GST, IRN and e-way bill in scope.',
    highlights: ['GST + GSTR-1 / GSTR-3B','e-Invoicing IRN + e-Way Bill','TDS / TCS auto-computation','PF, ESI, Professional Tax','Form 16 / EPS / ESIC filing'] },
  { slug: 'bangladesh', title: 'Bangladesh', flag: '🇧🇩', currency: 'BDT', lang: 'en-BD', cities: ['Dhaka','Chattogram','Sylhet','Gazipur','Narayanganj','Khulna'],
    tagline: 'Odoo implementation for Dhaka and Chattogram. NBR VAT in scope.',
    highlights: ['NBR VAT 15%','Mushak-6.3 e-invoicing','Bangladesh labor law','Bangla + English layouts'] },
  { slug: 'egypt', title: 'Egypt', flag: '🇪🇬', currency: 'EGP', lang: 'ar-EG', cities: ['Cairo','Alexandria','Giza','New Cairo','6th of October City','Mansoura'],
    tagline: 'Odoo implementation for Cairo and Alexandria. ETA e-invoicing and e-receipt in scope.',
    highlights: ['ETA e-invoicing','VAT 14% & Schedule Tax','Social insurance (NOSI)','Arabic-first Odoo'] },
  { slug: 'jordan', title: 'Jordan', flag: '🇯🇴', currency: 'JOD', lang: 'ar-JO', cities: ['Amman','Zarqa','Irbid','Aqaba'],
    tagline: 'Odoo implementation for Amman. JoFotara e-invoicing and SSC payroll in scope.',
    highlights: ['ISTD e-invoicing','VAT 16%','Social Security (SSC)','Bilingual Arabic + English'] },
  { slug: 'turkey', title: 'Turkey', flag: '🇹🇷', currency: 'TRY', lang: 'tr-TR', cities: ['Istanbul','Ankara','Izmir','Bursa','Antalya','Konya','Gaziantep'],
    tagline: 'Odoo implementation for Istanbul and Ankara. GIB e-Fatura and e-Arşiv in scope.',
    highlights: ['GIB e-Fatura & e-Arşiv','KDV (VAT) 20%','SGK payroll','Turkish uniform CoA'] },
  { slug: 'united-kingdom', title: 'United Kingdom', flag: '🇬🇧', currency: 'GBP', lang: 'en-GB', abbr: 'UK', cities: ['London','Manchester','Birmingham','Leeds','Glasgow','Edinburgh','Bristol','Liverpool'],
    regions: ['England','Scotland','Wales','Northern Ireland'],
    tagline: 'Odoo implementation for London and Manchester. MTD VAT and RTI payroll in scope.',
    highlights: ['HMRC MTD VAT','RTI payroll & P45/P60','Pensions auto-enrolment','CIS subcontractor scheme'] },
  { slug: 'germany', title: 'Germany', flag: '🇩🇪', currency: 'EUR', lang: 'de-DE', cities: ['Berlin','Munich','Frankfurt','Hamburg','Cologne','Stuttgart','Düsseldorf'],
    regions: ['Bavaria','North Rhine-Westphalia','Baden-Württemberg','Hesse'],
    tagline: 'Odoo implementation for Berlin and Munich. GoBD, SKR03/SKR04 and E-Rechnung in scope.',
    highlights: ['GoBD compliance','SKR03 / SKR04 chart of accounts','ELSTER tax filings','DATEV export','German payroll (Lohn+Gehalt)'] },
  { slug: 'france', title: 'France', flag: '🇫🇷', currency: 'EUR', lang: 'fr-FR', cities: ['Paris','Lyon','Marseille','Toulouse','Lille','Bordeaux','Nantes'],
    regions: ['Île-de-France','Auvergne-Rhône-Alpes','Occitanie','Hauts-de-France'],
    tagline: 'Odoo implementation for Paris and Lyon. FEC export and the e-invoicing reform in scope.',
    highlights: ['FEC file export','PEPPOL e-invoicing','French Chart of Accounts (PCG)','DSN social declaration'] },
  { slug: 'poland', title: 'Poland', flag: '🇵🇱', currency: 'PLN', lang: 'pl-PL', cities: ['Warsaw','Krakow','Wroclaw','Poznan','Gdansk','Lodz','Katowice'],
    regions: ['Masovia','Lesser Poland','Lower Silesia','Greater Poland'],
    tagline: 'Odoo implementation for Warsaw, Krakow and Wroclaw. KSeF e-invoicing on the Odoo Polish localisation.',
    highlights: ['KSeF structured e-invoicing','Polish chart of accounts (l10n_pl)','Vendor bills fetched from KSeF','JPK reporting scoped per project','PLN and EUR multi-currency'] },
  { slug: 'belgium', title: 'Belgium', flag: '🇧🇪', currency: 'EUR', lang: 'nl-BE', cities: ['Brussels','Antwerp','Ghent','Bruges','Liege','Leuven'],
    regions: ['Flanders','Wallonia','Brussels-Capital'],
    tagline: 'Odoo implementation for Brussels, Antwerp and Ghent. Peppol e-invoicing on the Odoo Belgian localisation.',
    highlights: ['Peppol structured e-invoicing','Belgian chart of accounts (l10n_be)','Odoo as its own Peppol access point','Dutch, French and English interfaces','Intervat VAT return figures'] },
  { slug: 'united-states', title: 'United States', flag: '🇺🇸', currency: 'USD', lang: 'en-US', abbr: 'USA', cities: ['New York','Los Angeles','Chicago','Houston','Miami','Dallas','Atlanta','San Francisco','Seattle'],
    regions: ['California','Texas','New York','Florida','Illinois','Georgia','Washington'],
    tagline: 'Odoo implementation for New York, Los Angeles and Chicago. Sales tax and 1099 reporting in scope.',
    highlights: ['Avalara / TaxJar integration','Multi-state sales tax nexus','1099 reporting','ACH & check-run','US GAAP reporting'] },
  { slug: 'canada', title: 'Canada', flag: '🇨🇦', currency: 'CAD', lang: 'en-CA', cities: ['Toronto','Vancouver','Montreal','Calgary','Ottawa','Edmonton'],
    regions: ['Ontario','British Columbia','Quebec','Alberta'],
    tagline: 'Odoo implementation for Toronto and Vancouver. GST, HST and PST in scope.',
    highlights: ['GST + HST + PST handling','T4, T4A, ROE forms','CPP & EI payroll','Bilingual EN + FR'] },
  { slug: 'australia', title: 'Australia', flag: '🇦🇺', currency: 'AUD', lang: 'en-AU', cities: ['Sydney','Melbourne','Brisbane','Perth','Adelaide','Gold Coast'],
    regions: ['New South Wales','Victoria','Queensland','Western Australia','South Australia'],
    tagline: 'Odoo implementation for Sydney and Melbourne. GST and STP Phase 2 in scope.',
    highlights: ['GST 10%','Single Touch Payroll (STP) Phase 2','Superannuation SuperStream','BAS reporting','Australian CoA'] },
  { slug: 'malaysia', title: 'Malaysia', flag: '🇲🇾', currency: 'MYR', lang: 'en-MY', cities: ['Kuala Lumpur','Petaling Jaya','Johor Bahru','Penang','Shah Alam','Ipoh','Kuching'],
    regions: ['Selangor','Penang','Johor','Sarawak'],
    tagline: 'Odoo implementation for Kuala Lumpur, Penang and Johor Bahru. MyInvois e-invoicing on the Odoo Malaysian localisation.',
    highlights: ['MyInvois validation and QR code','Malaysian chart of accounts (l10n_my)','Self-billed e-invoice flows','SST reporting scoped per project','English and Bahasa Malaysia interfaces'] },
];

/* ─────────────────────────────────────────────────────────────
 * INTEGRATIONS (20)
 * ───────────────────────────────────────────────────────────── */
export const INTEGRATIONS = [
  { slug: 'stripe', title: 'Stripe', category: 'Payments', tagline: 'Global card payments with radar fraud.' },
  { slug: 'hyperpay', title: 'HyperPay', category: 'Payments', tagline: 'MENA payment gateway with Mada, Apple Pay.' },
  { slug: 'paytabs', title: 'PayTabs', category: 'Payments', tagline: 'GCC cards, tokenization, recurring.' },
  { slug: 'razorpay', title: 'Razorpay', category: 'Payments', tagline: 'India UPI, cards, subscriptions.' },
  { slug: 'mada', title: 'Mada', category: 'Payments', tagline: 'Saudi domestic card scheme.' },
  { slug: 'aramex', title: 'Aramex', category: 'Shipping', tagline: 'Middle East courier & international shipping.' },
  { slug: 'dhl', title: 'DHL', category: 'Shipping', tagline: 'Global express and eCommerce shipping.' },
  { slug: 'fedex', title: 'FedEx', category: 'Shipping', tagline: 'Express, ground, and freight.' },
  { slug: 'shopify', title: 'Shopify', category: 'eCommerce', tagline: 'Two-way Shopify ↔ Odoo sync.' },
  { slug: 'woocommerce', title: 'WooCommerce', category: 'eCommerce', tagline: 'WooCommerce ↔ Odoo catalog + orders.' },
  { slug: 'magento', title: 'Magento / Adobe Commerce', category: 'eCommerce', tagline: 'Magento ↔ Odoo sync with warehouses.' },
  { slug: 'amazon', title: 'Amazon Seller', category: 'eCommerce', tagline: 'Amazon Seller Central orders & inventory.' },
  { slug: 'whatsapp', title: 'WhatsApp Business', category: 'Messaging', tagline: 'WhatsApp OTP, templates, conversations.' },
  { slug: 'zkteco', title: 'ZKTeco Biometric', category: 'Hardware', tagline: 'Fingerprint & face attendance devices.' },
  { slug: 'quickbooks', title: 'QuickBooks', category: 'Finance', tagline: 'Import from QuickBooks to Odoo.' },
  { slug: 'sap', title: 'SAP', category: 'ERP', tagline: 'SAP master & transaction sync.' },
  { slug: 'salesforce', title: 'Salesforce', category: 'CRM', tagline: 'Salesforce ↔ Odoo leads & opportunities.' },
  { slug: 'hubspot', title: 'HubSpot', category: 'CRM', tagline: 'HubSpot ↔ Odoo two-way contact sync.' },
  { slug: 'power-bi', title: 'Power BI', category: 'Analytics', tagline: 'Odoo → Power BI data pipeline.' },
  { slug: 'metabase', title: 'Metabase', category: 'Analytics', tagline: 'Open-source BI on top of Odoo.' },
];

/* ─────────────────────────────────────────────────────────────
 * WT PRODUCTS (our own modules)
 * ───────────────────────────────────────────────────────────── */
export const PRODUCTS = [
  { slug: 'wt-hrms-core',         title: 'WT HRMS Core',         category: 'HRMS', tagline: 'Employee dashboard, approval engine, HR foundation.', short: 'Role-based OWL dashboard, multi-level approval chains, and enhanced employee profiles. Foundation of the 20-module HRMS suite.' },
  { slug: 'wt-hrms-payroll',      title: 'WT HRMS Payroll',      category: 'HRMS', tagline: 'Country-agnostic payroll engine with rule versioning.', short: 'Salary structures, Python rule engine with safe_eval, batch processing, and audit trail linking every payslip line to the rule that fired.' },
  { slug: 'wt-hrms-payroll-pk',   title: 'WT HRMS Payroll - Pakistan', category: 'HRMS', tagline: 'Pakistan tax slabs, EOBI, PF, SESSI out of the box.', short: 'FBR Finance Act 2024 tax slabs, EOBI, Provident Fund, SESSI contributions, and default Pakistan Standard salary structure.' },
  { slug: 'wt-hrms-attendance',   title: 'WT HRMS Attendance',   category: 'HRMS', tagline: 'Late, early, overtime detection with shift awareness.', short: 'Automatic late/early/overtime computation based on shift schedule. Monthly summary reports per employee.' },
  { slug: 'wt-hrms-leave',        title: 'WT HRMS Leave Management', category: 'HRMS', tagline: 'Policies, carry-forward, encashment, comp-off.', short: 'Leave policies with carry-forward rules, leave encashment with approval, compensatory off requests, balance tracking.' },
  { slug: 'wt-hrms-loans',        title: 'WT HRMS Loans',        category: 'HRMS', tagline: 'Employee loans with amortization schedule.', short: 'Loan requests with approval workflow, auto-generated amortization schedule, installment tracking, payroll deduction.' },
  { slug: 'wt-hrms-documents',    title: 'WT HRMS Documents',    category: 'HRMS', tagline: 'Document vault with expiry tracking and alerts.', short: 'Employee document storage with automatic expiry detection, daily cron alerts, 8 pre-loaded document types.' },
  { slug: 'wt-hrms-assets',       title: 'WT HRMS Assets',       category: 'HRMS', tagline: 'Asset allocation to employees with return tracking.', short: 'Laptop, phone, SIM, vehicle allocation with issue/return workflow, condition tracking, full history per asset.' },
  { slug: 'wt-saas-odoo-kit',     title: 'WT SaaS Odoo Kit',     category: 'SaaS', tagline: 'Turn your server into a multi-tenant Odoo SaaS.', short: 'Control plane for deploying Odoo tenants across servers. NPM proxy integration, Cloudflare DNS, backup & restore, tenant lifecycle.' },
  { slug: 'wt-sale-dashboard',    title: 'WT Sale Dashboard',    category: 'Dashboards', tagline: 'OWL dashboard for Sales with 10 KPI tiles and charts.', short: 'Real-time sales KPIs, period filters, Chart.js analytics for revenue, orders, customers, salespersons.' },
  { slug: 'wt-purchase-dashboard',title: 'WT Purchase Dashboard',category: 'Dashboards', tagline: 'Vendor spend, RFQ, and PO analytics.', short: 'Purchase KPI dashboard with vendor analytics, spend trends, RFQ pipeline, bill status.' },
  { slug: 'wt-inventory-dashboard',title:'WT Inventory Dashboard',category: 'Dashboards', tagline: 'Stock value, low stock alerts, movement trends.', short: 'Inventory KPI dashboard with stock valuation, low stock alerts, pending receipts/deliveries, stock movement charts.' },
  { slug: 'wt-accounting-dashboard',title:'WT Accounting Dashboard',category: 'Dashboards', tagline: 'Revenue, AR/AP, cash flow in one view.', short: 'Accounting KPI dashboard with revenue/expense trends, accounts receivable/payable, invoice aging, cash flow.' },
  { slug: 'wt-crm-dashboard',     title: 'WT CRM Dashboard',     category: 'Dashboards', tagline: 'Pipeline, win rate, activity tracking.', short: 'CRM KPI dashboard with pipeline value, win rate, lead source analytics, salesperson performance.' },
  { slug: 'wt-project-dashboard', title: 'WT Project Dashboard', category: 'Dashboards', tagline: 'Task progress, overdue, team workload.', short: 'Project KPI dashboard with task progress, overdue tasks, team workload, project completion percentage.' },
  { slug: 'wt-pos-saloon',        title: 'WT POS Saloon',        category: 'POS', tagline: 'Salon POS with stylist booking and service tracking.', short: 'Point of Sale customized for hair salons and beauty parlors with stylist selection, service booking, loyalty.' },
  { slug: 'wt-pos-dashboard',     title: 'WT POS Dashboard',     category: 'POS', tagline: 'POS analytics: session revenue, cashier performance.', short: 'POS analytics dashboard showing session revenue, cashier performance, top products, daily/weekly trends.' },
  { slug: 'wt-odoo-pos-delivery', title: 'WT POS Delivery',      category: 'POS', tagline: 'Delivery mode, driver assignment, tracking.', short: 'POS extension for delivery orders with driver assignment, delivery tracking, printable delivery slips.' },
  { slug: 'wt-salon-management',  title: 'WT Salon Management',  category: 'Industry', tagline: 'Complete salon ERP with bookings and inventory.', short: 'Back-office salon management with appointments, services, stylists, commissions, inventory of salon products.' },
  { slug: 'wt-dental-management', title: 'WT Dental Management', category: 'Industry', tagline: 'Dental clinic management with patient records.', short: 'Patient records, treatments, dental procedures, appointments, billing: everything a dental clinic needs in Odoo.' },
  { slug: 'wt-dental-clinic-pos', title: 'WT Dental Clinic POS', category: 'Industry', tagline: 'POS for dental clinics with procedure billing.', short: 'Point of Sale for dental clinics: procedure-based billing, patient treatment plans, insurance tracking.' },
  { slug: 'wt-car-wash-pos',      title: 'WT Car Wash POS',      category: 'Industry', tagline: 'Car wash POS with package tracking.', short: 'POS for car wash businesses: service packages, membership cards, vehicle tracking.' },
  { slug: 'wt-real-estate',       title: 'WT Real Estate',       category: 'Industry', tagline: 'Property listings, leases, tenant management.', short: 'Real estate management: property listings, leases, rent collection, tenant management, maintenance.' },
  { slug: 'wt-school-management', title: 'WT School Management', category: 'Industry', tagline: 'School ERP with students, fees, attendance.', short: 'Complete school ERP: students, enrollment, fees, attendance, timetables, transport, exams, reports.' },
  { slug: 'way4tech-logistics',   title: 'Way4Tech Logistics',   category: 'Specialty', tagline: 'Trucking, dispatch, and freight management.', short: 'Logistics module for trucking companies: trip management, driver assignment, fuel tracking, maintenance, freight billing.' },
  { slug: 'wt-sale-distributor',  title: 'WT Sale Distributor',  category: 'Specialty', tagline: 'Distributor sales with territory and commissions.', short: 'Distributor management: territories, sales reps, commissions, multi-tier pricing, route planning.' },
  { slug: 'wt-whatsapp-otp',      title: 'WT WhatsApp OTP',      category: 'Specialty', tagline: 'Login, signup, verification via WhatsApp OTP.', short: 'WhatsApp OTP authentication for Odoo: login, signup, order verification via WhatsApp Business API.' },
  { slug: 'odoo-barcode-scanner', title: 'Offline Barcode Scanner', category: 'Specialty', tagline: 'Full-screen barcode scanner with offline cache.', short: 'Standalone barcode scanner app that loads products into IndexedDB for fully offline price checking. Works without internet.' },
  { slug: 'wt-enterprise-theme',  title: 'WT Enterprise Theme',  category: 'Specialty', tagline: 'Enterprise-style theme for Odoo Community.', short: 'Modern enterprise theme for Odoo Community edition: side menu, home menu, color presets, responsive design.' },
];

/* INDUSTRIES (legacy short list, used by home page strip) */
export const INDUSTRIES = [
  { slug: 'retail-stores', title: 'Retail & POS', icon: '🏪', description: 'POS, inventory, multi-store, e-commerce for retail chains.' },
  { slug: 'restaurant-fnb', title: 'Restaurant & F&B', icon: '🍽️', description: 'Table POS, KDS, menu engineering, delivery integrations.' },
  { slug: 'hospital-management', title: 'Healthcare', icon: '🏥', description: 'Hospitals, clinics, pharmacies: patient records, billing, insurance.' },
  { slug: 'school-management', title: 'Education', icon: '🎓', description: 'Schools, universities: students, fees, exams, transport.' },
  { slug: 'manufacturing-industry', title: 'Manufacturing', icon: '🏭', description: 'MRP, BOMs, work orders, quality, maintenance.' },
  { slug: 'salon-spa', title: 'Salon & Spa', icon: '💇', description: 'Appointments, stylists, commissions, loyalty.' },
  { slug: 'logistics-transport', title: 'Logistics', icon: '🚚', description: 'Trucking, dispatch, fuel tracking, fleet maintenance.' },
  { slug: 'real-estate', title: 'Real Estate', icon: '🏢', description: 'Property listings, leases, tenant portal, maintenance.' },
  { slug: 'gym-fitness', title: 'Gyms & Fitness', icon: '🏋️', description: 'Member data, billing dates, door hardware, class schedule: what a club settles before go-live.' },
  { slug: 'veterinary-clinic', title: 'Veterinary', icon: '🐾', description: 'Patient history, vaccination recalls, drug stock and insurance, in the order a practice loads them.' },
  { slug: 'laundry-dry-cleaning', title: 'Laundry', icon: '🧺', description: 'Tagging, plant stages and collection routes: the setup a laundry needs before the first ticket.' },
  { slug: 'jewellery-retail', title: 'Jewellery', icon: '💍', description: 'Weight, purity and the daily rate: how a jeweller moves stock and counter pricing onto Odoo.' },
  { slug: 'legal-practice', title: 'Legal', icon: '⚖️', description: 'Matters, time capture and client money: what a firm decides before an Odoo go-live.' },
  { slug: 'printing-press', title: 'Printing', icon: '🖨️', description: 'Estimating rules, machine rates and job tickets: sequencing a rollout in a print shop.' },
  { slug: 'solar-epc', title: 'Solar EPC', icon: '☀️', description: 'Design, procurement and site work on one system: how an EPC contractor phases the rollout.' },
  { slug: 'travel-agency', title: 'Travel', icon: '✈️', description: 'Booking files, supplier costs and departures: moving an agency off spreadsheets.' },
  { slug: 'insurance-brokerage', title: 'Insurance', icon: '🛡️', description: 'Policies, renewals and commission reconciliation: what a brokerage prepares first.' },
  { slug: 'coworking-space', title: 'Coworking', icon: '🪑', description: 'Desks, rooms and monthly billing: setting up a rollout for a flexible workspace.' },
  { slug: 'fuel-station', title: 'Fuel Stations', icon: '⛽', description: 'Tanks, pumps and shift handover: what a forecourt puts in place before Odoo takes readings.' },
  { slug: 'freight-forwarding', title: 'Freight Forwarding', icon: '🚢', description: 'Job files, charge codes and agent accounts: phasing Odoo into a forwarding office.' },
  { slug: 'equipment-rental', title: 'Equipment Rental', icon: '🚜', description: 'Fleet register, rate cards and meter readings: how a hire company gets running on Odoo.' },
  { slug: 'car-wash', title: 'Car Wash', icon: '🚿', description: 'Bays, packages and commission rules: a short rollout for one site or a small chain.' },
  { slug: 'event-management', title: 'Events', icon: '🎪', description: 'Venues, suppliers and run sheets: how an events firm phases Odoo across a season.' },
  { slug: 'facility-management', title: 'Facilities', icon: '🧰', description: 'Asset register first, then planned maintenance and work orders: the order a CAFM rollout runs in.' },
  { slug: 'water-delivery', title: 'Water Delivery', icon: '💧', description: 'Containers, coupons and rounds: what a water plant sets up before the first delivery run.' },
];

/* Case studies.
 *
 * The six anonymous stories that used to live here (hotel chain, pharmacy
 * chain, distributor, hospital, construction group, retail chain) carried no
 * client name, shared one templated narrative and one unattributed quote, and
 * could not be verified. They were removed on 2026-10-23 and their URLs 301 to
 * /case-studies/, which now lists only work anyone can open: the live demos
 * below and the published modules behind them.
 *
 * Add an entry here only with the client's written permission to be named.
 */
export interface CaseStudy {
  slug: string;
  title: string;
  industry: string;
  country: string;
  tagline: string;
  metrics: { k: string; v: string }[];
}
export const CASE_STUDIES: CaseStudy[] = [];

/* Pricing tiers */
export const PRICING = [
  { name: 'Starter', price: 'From $4,900', period: 'per project', desc: 'Single-module implementations for SMBs.', features: ['Up to 2 modules','10 users','Discovery + config + training','4 weeks','1 month hypercare'], cta: 'Start small', highlight: false },
  { name: 'Growth', price: 'From $14,900', period: 'per project', desc: 'Multi-module roll-outs with customization.', features: ['Up to 6 modules','50 users','Custom modules + reports','8 weeks','3 months hypercare'], cta: 'Most popular', highlight: true },
  { name: 'Enterprise', price: 'Custom', period: 'scope-based', desc: 'Multi-company, multi-country, full-stack.', features: ['Unlimited modules','Unlimited users','Custom architecture','Phased rollout','SLA-backed support'], cta: 'Talk to us', highlight: false },
];

/* FAQs (SEO) */
export const FAQS = [
  { q: 'Are you an official Odoo partner?', a: 'No. Way4Tech is an independent Odoo development and implementation company. We publish 200+ modules on the Odoo App Store under the author name Waqas Riasat, and we implement and customise Odoo Community, Odoo Enterprise and Odoo.sh. An Enterprise subscription is bought from Odoo S.A.; we do the implementation and development work around it.' },
  { q: 'Can I hire a dedicated Odoo developer from you?', a: 'Yes. You can hire Odoo developers full time, part time or by the sprint, working to your backlog with daily updates and direct chat with the engineer writing the code. The same team builds and maintains our own published modules.' },
  { q: 'Do you have ready-made Odoo modules for my industry?', a: 'Probably. We publish industry suites on the Odoo Apps Store for garages, hotels, schools, hospitals and clinics, construction, real estate, van sales and distribution, restaurants, jewellery, transport and freight, facility management (CAFM), labour camps, gyms, salons, rental and travel. Most have a live demo and a free step-by-step guide.' },
  { q: 'How long does a typical Odoo implementation take?', a: 'Single-module Starter projects run 3-4 weeks. Multi-module Growth projects run 8-12 weeks. Enterprise multi-country rollouts run 4-9 months with phased go-lives.' },
  { q: 'Do you support Odoo Community or only Enterprise?', a: 'Both. We recommend Community for cost-sensitive teams with technical maturity, Enterprise for teams that want Studio, IoT, MRP II, and full vendor support. We also migrate Community ↔ Enterprise.' },
  { q: 'Do you handle ZATCA Phase 2 e-invoicing in Saudi Arabia?', a: "Yes. ZATCA Phase 2 clearance and reporting runs on Odoo's own Saudi e-invoicing localisation. We configure it, onboard each invoicing unit with ZATCA, and test clearance in the simulation environment before go-live." },
  { q: 'Can you migrate us from Odoo 14/15/16/17 to the latest version?', a: 'Yes. Our migration service covers database, custom modules, attachments, and historical transactions, with a test environment for sign-off before cutover.' },
  { q: 'Do you provide ongoing support?', a: 'Yes. Support contracts with agreed response times, plus monitoring, backups and security patching for the servers we host.' },
  { q: 'Which countries do you work with?', a: 'We are based in Pakistan and work remotely, mostly with clients in Pakistan, the UAE and Saudi Arabia. We publish localisation guides for 21 markets: Saudi Arabia, UAE, Qatar, Kuwait, Oman, Bahrain, Pakistan, India, Bangladesh, Egypt, Jordan, Turkey, UK, Germany, France, Poland, Belgium, US, Canada, Australia and Malaysia.' },
  { q: 'Do you offer fixed-price projects?', a: 'Yes. For well-scoped implementations we deliver fixed-price with milestones. For discovery-phase work or ongoing customization we offer transparent T&M.' },
];
