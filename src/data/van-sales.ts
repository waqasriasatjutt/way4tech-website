/*
 * Van Sales product facts shared by /van-sales-software/ and
 * /van-sales-software/how-to-choose/.
 *
 * Every feature below was checked against the source code of the Odoo 20
 * release (Van Sales Enterprise 20.0.10, audit of 2026-12-03 in
 * Documents/van_sales_addons_plan/audit_2026_12/01_feature_inventory.md).
 * The 20.0.11 lines (offers offline, sell more, shop app help, pay by phone,
 * voice orders) follow the release reports R2_* and R4_voice_report.md in the
 * same folder. The 20.0.12 lines (WhatsApp, principal portal, shelf counts,
 * bought vs sold, supervisors and teams, delivery trips, API and webhooks, shop
 * licence, cold chain) follow R3_integrator_report.md and R3_a/b/c_report.md.
 * The 20.0.13 lines (photo orders, local names offline, shops that order by
 * themselves, WhatsApp orders, faster entry, ideas, ask your data, MCP, shelf
 * photo hint) follow R4_integrator_report.md and R4_a/b/c_report.md. Any AI
 * wording must stay with the honest line in VAN_LIMITS: optional, off by
 * default, no AI fees from us, the customer's own key or local model.
 * Do not add a line here for something that is planned: the honest limits
 * list is where planned work is mentioned, as not available.
 *
 * Prices are read from the store catalogue, never typed here.
 */
import { MODULE_CATALOG } from './modules-catalog';

const price = (key: string): number => MODULE_CATALOG[key]?.price ?? 0;

export const VAN_PRICES = {
  base: price('wt-sale-distributor'),
  van: price('wt-sale-distributor-van'),
  enterprise: price('wt-sale-distributor-enterprise'),
};

/** What a buyer pays on the Odoo App Store for each tier, dependencies included. */
export const VAN_TIERS = [
  {
    key: 'wt-sale-distributor',
    name: 'Van Sales and Field Sales (base)',
    total: VAN_PRICES.base,
    fits: 'Order taking and delivery: routes, visits, orders, proof of delivery and cash collection on the phone, with a manager dashboard.',
  },
  {
    key: 'wt-sale-distributor-van',
    name: 'Van Sales',
    total: VAN_PRICES.base + VAN_PRICES.van,
    fits: 'Adds vans with their own stock: load, sell from the van on the spot, take goods back, print a receipt and see sales by van.',
  },
  {
    key: 'wt-sale-distributor-enterprise',
    name: 'Van Sales Enterprise',
    total: VAN_PRICES.base + VAN_PRICES.van + VAN_PRICES.enterprise,
    fits: 'Everything on this page: the offline phone app for every role, settlement, credit control, promotions that work offline, principals with their own portal, supervisors and teams, delivery trips, GPS, the shop app, shops that order by themselves, pay by phone, voice and photo orders, WhatsApp notices and orders, ideas for managers, an API and the industry features.',
  },
];

export const usd = (n: number) => `${n.toLocaleString('en-US')} USD`;

export interface FeatureGroup {
  id: string;
  title: string;
  lede: string;
  items: string[];
}

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: 'phone-app',
    title: 'One phone app for every job',
    lede: 'Order takers, van sellers, delivery drivers, the counter, tele-sales and managers sign in to the same app and see only their own work, at most six tiles each with the next shop on top.',
    items: [
      'Works offline: orders, van sales, deliveries, collections, returns, new shops, store checks and surveys are kept on the phone and sent once when the signal is back. Each record carries its own id, so nothing is saved twice.',
      'Android app (APK) or install from the browser on Android, iPhone and SUNMI handhelds, with your logo as the icon.',
      'Bluetooth and SUNMI thermal printers, 58 mm and 80 mm receipts, camera and scanner barcode reading.',
      'Nine languages on the phone: English, Arabic and Urdu right to left, French, Spanish, Portuguese, Turkish, Indonesian and German.',
      'Eight colour themes in light and dark, or your company colours. Larger text for users who need it.',
      'Help on every screen, tips that point at the button, read aloud, a big confirm before money or stock moves, and undo where it is safe.',
      'Sign in by scanning a QR code from the back office. No typing of server addresses.',
      'Voice orders (switch per company): hold the microphone and say "5 carton Coke, 2 Pepsi". The phone\'s own speech recognition and a word matcher do the work, no AI needed. English, Urdu, Roman Urdu, Arabic and French numbers, cartons, packs and dozens, and your local product names.',
      'Every voice order is shown as a list to check before anything goes in the cart. No signal? Type the order in the same box and the phone still reads it. Prices, offers, credit limits and stock apply as for any order.',
      'Your word list of local product names (koka kola, doodh) travels with "Save today for offline", so voice and typed orders know them on a phone that has not been online that day.',
    ],
  },
  {
    id: 'routes',
    title: 'Routes, beat plans and visits',
    lede: 'The permanent journey plan (PJP) lives in Odoo, and the phone always shows the next shop.',
    items: [
      'Routes by weekday with each shop visited weekly, every two or four weeks, every N weeks or monthly, and an eight-week visit plan grid.',
      'Route order optimisation with opening hours, closed days, visit windows and service minutes. Straight-line distance or real road distances from your own OSRM server.',
      'Check-in with GPS and a fence around the shop, a visit outcome and a reason when there is no order.',
      'A short brief before each visit: what the shop usually buys, what it owes, missing must-stock items and the offers it qualifies for.',
      'Missed and no-order shops go to a call list each night, so tele-sales can still take the order and credit it to the route rep.',
    ],
  },
  {
    id: 'van',
    title: 'Van sales and van stock',
    lede: 'Each van is a stock location. What is loaded in the morning has to be sold, returned or explained at night.',
    items: [
      'Load and unload with a load sheet. A suggested load for tomorrow from pre-orders and expected sales, trimmed to the weight and volume of the van.',
      'Sell from the van: delivery, invoice and cash in one step, with a printed receipt.',
      'Take goods back into the van with a reason and a credit note, kept apart from sellable stock.',
      'One guided Finish day: count the stock, count the cash by note and coin, hand over, and the manager recounts and verifies. A shortage is booked to the seller.',
      'Settle before selling: a van that did not close yesterday cannot sell today until it does (optional).',
      'Van assignment per day with driver, helper, route and odometer.',
    ],
  },
  {
    id: 'orders',
    title: 'Order taking and delivery',
    lede: 'Pre-sales and delivery as two jobs, or van sales as one. Most distributors run both.',
    items: [
      'Catalogue with your price lists, stock, taxes, cartons and units, brand filters and pictures.',
      'Products with sizes and colours chosen from one card, with a quantity per size.',
      'Suggested order per shop with the reason in plain words, for example "sells about 3 a week, next visit in 7 days, 4 ordered not delivered yet".',
      'Sell more (switch per company): the suggested order also offers products similar shops buy, stock to clear, items the shop missed last time and the next step of an offer, each with one short sentence on why. The rep ticks, changes or says no thanks, and a line refused twice stops coming back.',
      'Faster order entry, no AI (switch per company): Same as last time puts the shop\'s last order in the cart, a big number pad with the shop\'s usual quantities, usual products first, and burst scanning item after item. Each order records how it was entered and how long it took.',
      'Lost sales recorded per product when the van or warehouse runs short. Out of stock, the phone offers up to 3 substitutes from your substitute lists or the same brand and size, and a refusal is kept so you see what to stock.',
      'Delivery app: the route\'s deliveries with signature or photo proof, part delivery, skip with a reason, goods returned and payment at the door.',
      'Cold chain (switch per company): the driver confirms the cold box and the temperature on delivery, and a reading out of range raises an alert for the office.',
      'Warehouse counter for walk-in and credit customers with a barcode scanner, returns, refunds and a cash drawer count at close.',
    ],
  },
  {
    id: 'trips',
    title: 'Delivery trips and trucks',
    lede: 'For pre-sales deliveries: which order goes on which truck, in which order, and when it arrives. Off until you switch it on.',
    items: [
      'Plan tomorrow\'s trucks in one click. Deliveries that are due and ready are filled into trucks by weight, volume and number of drops, and whatever did not fit is listed with the reason.',
      'Each trip is put in driving order with an arrival time for every stop. A truck over its weight, volume or drops cannot be released without a written reason.',
      'Delivery windows: shops ask for a morning or afternoon delivery in their order app, the stop keeps that window or the shop\'s opening hours, and a stop that will arrive late is flagged.',
      'Load sheet PDF: what to load with a tick box, the load order with the last drop first, delivery windows, arrival times and signature lines.',
      'The driver sees My trips on the phone, starts the trip and delivers in driving order, also without signal.',
    ],
  },
  {
    id: 'money',
    title: 'Cash, credit and collections',
    lede: 'The part that decides whether van sales make money: every rupee, riyal or dollar is tied to an invoice and a person.',
    items: [
      'Collect against chosen invoices in cash, cheque or bank, on the phone, online or offline.',
      'Cheque register with bounce handling and promises to pay that are followed up.',
      'A risk score from 0 to 100 for each customer every night, from days late, overdue share, bounced cheques, broken promises and trend.',
      'Bands that the phone enforces even offline: credit, collect first, cash only or blocked. Over the limit needs a manager approval for that one sale.',
      'New shops added on the phone are cash only until a manager approves them, with owner details, ID and licence photos and the GPS pin.',
      'Debt ageing chips on the phone, a collection planner ordered by overdue and risk, and customer statements as PDF or 58/80 mm print.',
      'Shop licence check (switch per company): no sale to a shop whose licence is missing or ended, on every channel, offline phones included. The rep sends the new licence from the phone for approval.',
      'Pay by phone (switch per company): a link or QR code from the van or the shop app, paid through a payment provider you already use in Odoo with the free payment bridge. The invoice is marked paid only when the provider confirms, and the money shows on the day settlement apart from the van cash.',
    ],
  },
  {
    id: 'promotions',
    title: 'Promotions, schemes and claims',
    lede: 'Trade schemes that the phone applies the same way the office does, with the cost known per line.',
    items: [
      'One set of offer rules for the office and the phone, so the driver sees the offers and the total the invoice will show, even without signal.',
      'Cartons count in units: a carton of 24 counts as 24 toward a "buy 12" offer. While selling, the phone shows the next step, such as "Add 2 more for 5% off".',
      'An offline van sale with an offer and cash is never refused. If the office total comes out lower, the sale is made, the extra cash is kept as the shop\'s credit, and the difference has one plain reason that managers see before closing the van day.',
      'New or changed offers can need a manager\'s approval, in the back office or on the phone, and an offer can be given only to some channels: van, order taker, counter, shop app, call list or office.',
      'Buy X get Y (the free product can differ), quantity slabs, amount slabs and bundle prices, pooled across a mix of products.',
      'Exclusive or stackable schemes with a priority, aimed at customer tags, territories, routes or price lists.',
      'Budgets per scheme or principal with alerts at 80% and 100%, and an automatic stop when the budget is used.',
      'Funding by the company, the principal or shared by a percentage, and the return on each promotion against a baseline period.',
      'Claims to principals for promotions, damaged and expired goods and price differences, with ageing and a claim form PDF.',
    ],
  },
  {
    id: 'principals',
    title: 'Principals and brands',
    lede: 'For distributors who carry several manufacturers and report to each of them every month, or let them look for themselves.',
    items: [
      'Brand on every order, van sale and counter line, so every report groups by brand or principal.',
      'Principal scorecard: net sales, margin, returns, promotion cost, stock value and days of cover, outlets that bought, numeric distribution and open claims.',
      'Targets limited to one brand or one principal next to the overall target.',
      'Principal portal (switch per company): each brand owner gets a private login at /principal to its own sales, stock, promotions, claims and shelf counts. Never another brand\'s figures and never your cost or margin.',
      'Shop names stay hidden from principals by default: they see a code, the shop type and the area unless you choose to share names.',
    ],
  },
  {
    id: 'retail',
    title: 'Retail execution and visit proof',
    lede: 'What the rep saw in the shop, and evidence that the rep was there.',
    items: [
      'Perfect store checks by shop type: must-stock items, share of shelf against a target, yes or no questions and photos, scored 0 to 100.',
      'Surveys with yes or no, number, choice, photo, text and competitor price questions, once per shop or every visit.',
      'Shelf counts kept (switch per company): what the rep types in the Shelf box is saved, shown at the next visit and turned into the shop\'s sell-out. With two weeks of counts the suggested order can follow what the shop really sells.',
      'A visit trust score that flags fake GPS, impossible travel speed and the same photo used at two shops. Flagged visits do not count in KPIs.',
    ],
  },
  {
    id: 'managers',
    title: 'Managers, targets and incentives',
    lede: 'A cockpit on the manager\'s phone and the full picture in the back office.',
    items: [
      'Live GPS map of the team and route replay for any day.',
      'Phone cockpit for today, the week or the month: sales, orders, collections, deliveries, visits planned against done, strike rate and approvals waiting.',
      'Daily sales report (DSR) by email, KPIs by rep, route and territory, and performance with gross margin and cost to serve.',
      'Monthly targets on five measures with the pace needed to reach them, and commission plans with slabs per role.',
      'Points, badges, contests and a leaderboard, counted from what actually happened so a late sync lands in the right week.',
      'Supervisors and area managers (switch per company): give each team a leader who sees only his team\'s orders, visits, deliveries and money on the same phone app. An area manager switches between teams with one tap.',
      'Approvals routed by amount: small requests go to the supervisor, bigger ones to the area manager and the rest to the office. A request nobody answers moves up after a few hours, 4 by default.',
      'Ride-along notes: the supervisor rides with a rep, rates shelf, selling and money with three faces, and the rep gets the note on the phone.',
      'Ideas for managers (switch per company): six night jobs look for shops slipping away, van load changes, unusual discounts, returns or cash, who to chase for money, a one-line brief per shop for tomorrow and data to tidy. Each idea gives its reason from your own numbers, and nothing changes until a manager taps Do it. Not now asks why, and the same idea does not come back. They work without AI; with AI set up, AI only rewords the reason.',
    ],
  },
  {
    id: 'shop-app',
    title: 'Shop self-order app',
    lede: 'Shops reorder between visits from a link, without installing anything.',
    items: [
      'Their usual order with the reason, offers, a minimum order amount and their own prices.',
      'Standing orders made the day before the visit, which the shop can pause.',
      'Balance, overdue amount, open invoices, last orders and a statement PDF, with the rep\'s call and WhatsApp buttons.',
      'Order tracking in four steps (received, confirmed, on the van, delivered) with about how many stops are before the shop today.',
      'Returns asked from the shop with up to 3 photos, which the route rep sees on the stop, and problem reports for missing, damaged or wrong goods that go to the right person as a to do.',
      'Pay now on each open invoice, when pay by phone is switched on.',
      'Shops that order by themselves (switch per company): mark a route, a shop or one stop. The rep stops visiting, and the van only comes when there is a delivery.',
      'A self-order confirms by itself only when it passes credit, stock, the shop licence, your price and offer rules and a check for an order much bigger than usual. Anything else waits for the rep or supervisor with the reason written on the order.',
      'Cut-off times per company or route set the delivery day, and the shop app shows it. A WhatsApp reminder can go out before the cut-off with Send my usual and Not today buttons, through a Meta utility template on your own account.',
      'After the cut-off, next-day delivery trips for those routes are drafted by themselves. A person releases them.',
    ],
  },
  {
    id: 'stock',
    title: 'Buying and depot stock',
    lede: 'The van can only sell what the depot holds.',
    items: [
      'A depot reorder plan from real sales, lead time and safety days, with optional seasonality, supplier minimums and multiples, and the reason on each line.',
      'One draft purchase order per supplier from the plan, defaulting to the principal as supplier.',
      'Stock counted as depot plus vans plus incoming, minus what is already promised.',
      'Bought vs sold, in the free purchase bridge: what you received from each principal next to what you sold to shops, month by month, with the share of what was bought that was sold.',
    ],
  },
  {
    id: 'integrations',
    title: 'WhatsApp, API and webhooks',
    lede: 'Messages to shops on WhatsApp and a clean way in for your ERP, e-shop or BI tool. Each is off until you switch it on.',
    items: [
      'WhatsApp Business messages from your own number: order confirmed, out for delivery, delivered, payment received, a monthly statement and overdue reminders.',
      'Shops reply with buttons: Reorder my usual, My balance or Talk to my rep. A reorder becomes a draft order for the rep, never confirmed by itself.',
      'Only shops that said yes get messages: yes or no on the phone, in the shop app or by replying START, and STOP always ends it. Test mode keeps every message without sending it, so you can check the templates first.',
      'WhatsApp needs your own Meta WhatsApp Business account, message templates approved by Meta, and Meta\'s fee per message, which Meta bills to you. A free bridge lets it share one number with our WhatsApp Connector.',
      'REST API with its own key per integration: scopes, calls per minute, allowed addresses, an expiry date and a call log. Only a hash of each key is stored, and only administrators can make one.',
      'Read shops, products, prices, stock, orders, invoices, payments and visits, and send orders with safe retries. Your price list always wins, and no answer contains your cost or margin. An OpenAPI file and a docs page are built in.',
      'MCP server (switch per company) so an AI assistant such as Claude or ChatGPT can read the same reports, shops, stock and orders with a REST API key. With a draft scope it can make draft orders, notes and ideas; it never confirms anything.',
      'Signed webhooks to your ERP, BI tool or n8n for orders, deliveries, payments, visits and trips, with retries and a pause after repeated failures.',
    ],
  },
  {
    id: 'ai',
    title: 'AI helpers, optional',
    lede: 'Off by default, and everything else on this page works without them. You use your own AI key or a local model; we charge no AI fees. AI only proposes: nothing is confirmed without a person or the rule checks.',
    items: [
      'Photo of an order list (switch per company): the rep photographs the shop\'s written or printed list. The server reads it in the background with a vision AI model while the rep keeps working, and our own matcher finds the products, cartons and local names.',
      'Every line read from a photo is shown in amber to check, and nothing enters the cart until the rep taps Add to order. Without AI or without signal, the photo stays beside an empty list and the rep picks the products by hand.',
      'Suggested local names (switch per company): at night, AI suggests how shops write each product in Urdu, Arabic and Roman Urdu. A manager approves them before they are used.',
      'Orders by WhatsApp text or voice note: our matcher reads the lines first and AI is asked only about lines it does not know. The shop gets the order back as a list, nothing is ordered until it taps Yes, send it, and by default a person still checks it.',
      'Ask your data: type a question such as "sales this month by rep" in English, Urdu, Roman Urdu, Arabic or French. It is answered from 12 fixed reports, run with the user\'s own access, so a supervisor sees only his team. No free SQL.',
      'Shelf photo hint: at night a vision AI looks at store check photos for your brands, rough facings and empty space. It is a hint for the manager, never a score.',
      'AI works with your own key (Groq, Google Gemini, OpenAI and others) or a local Ollama on a machine with a graphics card or Apple silicon. An administrator can cap the number of AI calls a month.',
    ],
  },
  {
    id: 'industry',
    title: 'Industry features, off until you switch them on',
    lede: 'Four switches per company, so a snacks distributor never sees cylinder screens.',
    items: [
      'Returnable containers: crates, bottles, kegs and gas cylinders with a deposit on the sale, empties collected on the phone, a deposit ledger per customer and empties on the van.',
      'Expiry dates, oldest first: lots on the van and the counter, FEFO picking, GS1 barcode scan, near-expiry alerts, unsold bread or milk taken back and returns held in quarantine.',
      'Shop equipment: fridges and freezers placed at shops with a QR label, a contract, checks for temperature and own-brand-only stock, and service jobs for a technician.',
      'Tax receipts: the Saudi ZATCA QR code on receipts, credit notes and invoices, and gapless receipt numbers per van, offline included.',
    ],
  },
  {
    id: 'global',
    title: 'Any country, any company size',
    lede: 'One database for several companies, each with its own settings, currency and language.',
    items: [
      'Multi-company end to end: separate vans, routes, cash and customers per company, checked on every screen and every sync.',
      'A country preset for the weekend, kilometres or miles, kilograms or pounds and prices with or without tax, and cash denominations for 61 currencies.',
      'Built and tested for fleets of 200 vans, with more than 1,300 automated tests on each release.',
      'Every new feature has its own switch per company and stays off until you turn it on, so a new release does not change a working day by surprise.',
      'Setup assistant (country, logo, products and shops from Excel, routes, staff, vans, receipt printer), a health check with one-click fixes, and settings a distribution manager can change without being an administrator.',
    ],
  },
];

/** Not in the product today. Shown on both pages so nobody buys on a guess. */
export const VAN_LIMITS = [
  'No app in the Apple App Store. On iPhone it installs from the browser to the home screen; on Android there is also an APK.',
  'WhatsApp messages need your own Meta WhatsApp Business account, templates approved by Meta and Meta\'s fee per message. Until the account is saved, nothing is sent. It is tested in test mode; the live connection is made with each customer\'s own Meta account. Reading orders typed or spoken on WhatsApp is off by default, and an order is placed only after the shop taps Yes, send it.',
  'Pay by phone works through a payment provider set up in your Odoo. Local wallets such as JazzCash or Easypaisa need a provider module for them; the free payment bridge does not add one.',
  'Arrival times on delivery trips are worked out from straight-line distance, a road factor and an average speed, not from live traffic.',
  'A supervisor sees only his team on the phone, but the live map and the route profit and collection screens still show the whole company.',
  'Tax receipts are live for Saudi Arabia (ZATCA QR). Pakistan FBR, Kenya eTIMS, Egypt ETA and Tunisia TEIF are prepared but need credentials and certification from each authority before they send anything.',
  'AI is optional and off by default, and we charge no AI fees. It uses your own key (Groq, Google Gemini, OpenAI and others) or a local Ollama on a machine with a graphics card or Apple silicon; a local model on a plain processor without one is too slow. AI only proposes: nothing is confirmed without a person or the rule checks, and everything works with AI off and offline. Suggestions, risk and trust scores are plain rules you can read.',
  'Photo orders need a vision AI model and a signal to send the photo. How well a list is read depends on the model and the writing: printed lists read better than handwriting, and Urdu handwriting most often needs fixing, which is why every line waits for the rep.',
  'The shelf photo hint shows brands seen, rough facings and empty space. It cannot tell exact products, sizes, counts, shelf position or prices.',
  'Ask your data answers only what its 12 fixed reports cover. Ideas are made once a night, not during the day.',
  'Without WhatsApp, the reminder before the cut-off is only the line in the shop app; there is no push notification.',
];
