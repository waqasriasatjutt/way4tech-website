/*
 * Hand-written additions to a few /products/<slug>/ pages, on top of what the
 * catalogue (modules-catalog.ts, generated from the store manifests) carries.
 * Used where a newer Odoo 20 build has moved ahead of the text the catalogue
 * takes from the 19.0 listing. Prices are never typed here.
 */

export interface ExtraShot { src: string; alt: string; caption: string; w: number; h: number; phone?: boolean }
export interface ProductExtra {
  /** "What is new" block, newest release first. */
  whatsNew?: { title: string; intro: string; items: { version: string; title: string; body: string[]; shots?: ExtraShot[] }[] };
  /** A short pointer to another module, for example the edition that includes this one. */
  note?: { title: string; body: string; href: string; label: string };
  /** Live demo for this module. No logins here: those are on /demos/. */
  demo?: { url: string; note: string };
  shots?: ExtraShot[];
  /** Replaces the bullets of a catalogue section with the same heading. */
  sectionsReplace?: Record<string, string[]>;
}

const s = (src: string, alt: string, caption: string, w: number, h: number, phone = false): ExtraShot => ({ src, alt, caption, w, h, phone });

const VAN_SALES_DEMO = {
  url: 'https://distributor-demo.way4tech.com/',
  note: 'Van Sales Enterprise on Odoo 20 with sample routes, shops, vans and the industry features switched on in a second company.',
};

const ENTERPRISE_NOTE = {
  title: 'On Odoo 20? Van Sales Enterprise includes this module',
  body: 'Van Sales Enterprise for Odoo 20 is one module at one price with the base app and Van Sales included. It adds the offline phone app, GPS tracking, multi-company, Arabic and the industry features, and runs on Odoo 20 Community.',
  href: '/products/wt-sale-distributor-enterprise/',
  label: 'See Van Sales Enterprise',
};

export const PRODUCT_EXTRAS: Record<string, ProductExtra> = {
  'wt-sale-distributor-enterprise': {
    whatsNew: {
      title: 'What is new in 20.0.13',
      intro: 'One price, everything included. The base app and Van Sales come with it, it runs on Odoo 20 Community, and Odoo Enterprise is not needed. Below is what changed in the Odoo 20 build since 20.0.5.',
      items: [
        { version: '20.0.13', title: 'Photo orders, shops that order by themselves, and ideas for managers', body: [
          'Photo orders: the rep photographs the shop\'s order list and keeps working while the server reads it in the background with a vision AI model. Our own matcher finds the products, every line waits in amber for the rep, and nothing enters the cart until Add to order. Without AI the photo sits beside an empty list for hand-picking.',
          'Local product names work offline with "Save today for offline". At night, AI can suggest Urdu, Arabic and Roman Urdu spellings, used only after a manager approves them.',
          'Shops that order by themselves: mark a route, shop or stop and the rep stops visiting. A self-order confirms by itself only after credit, stock, licence, offer rules and a bigger than usual check; anything else waits for a person with the reason on the order. Cut-off times set the delivery day, a WhatsApp reorder reminder goes out through a Meta utility template, and next-day trips are drafted for a person to release.',
          'WhatsApp text and voice orders: our matcher reads them first and AI is asked only about unknown lines. The shop gets the list back, nothing is ordered until it taps Yes, send it, and by default a person still checks it.',
          'Faster entry without AI: same as last time, a big number pad, usual products first and burst scanning.',
          'Ideas for managers: six night jobs (shops slipping away, van loads, unusual numbers, collections, a morning brief and tidy-up), each with a plain reason from your numbers. The manager taps Do it or Not now. They work without AI; AI only rewords.',
          'Ask your data: questions answered from 12 fixed reports with the user\'s own access, so a supervisor sees only his team. No free SQL. An MCP server lets an AI assistant such as Claude or ChatGPT read the same reports with a REST API key; it can make drafts and never confirms.',
          'Shelf photo hint: a vision AI looks at store check photos for your brands, rough facings and empty space. A hint, never a score.',
          'About AI: optional and off by default, and we charge no AI fees. It uses your own key (Groq, Google Gemini, OpenAI and others) or a local Ollama on a machine with a graphics card or Apple silicon; a local model on a plain processor is too slow. AI only proposes, nothing is confirmed without a person or the rule checks, and everything works with AI off and offline.',
        ], shots: [
          s('/suites/distribution/phone-photo-order.webp', 'Check the order sheet on the phone with the photo of a handwritten list beside the lines read from it, each waiting in amber for the rep, and an Add to order button', 'A photo order to check.', 390, 844, true),
          s('/suites/distribution/phone-photo-no-ai.webp', 'Check the order sheet without AI: the photo of the list stays beside an empty list and the rep adds the products by hand', 'No AI: pick by hand.', 390, 844, true),
          s('/suites/distribution/phone-number-pad.webp', 'Big number pad on the phone with the shop usual quantities as quick picks and a Unit or Carton switch', 'The big number pad.', 390, 844, true),
          s('/suites/distribution/phone-self-order-stops.webp', 'Route stops on the phone with a shop marked Orders by itself next to its order and balance', 'Shops that order by themselves.', 390, 844, true),
          s('/suites/distribution/phone-shop-app-cutoff.webp', 'Shop app with the next delivery day set by the cut-off time above the usual order', 'Cut-off and delivery day.', 390, 844, true),
          s('/suites/distribution/phone-ideas.webp', 'Ideas for today on a supervisor phone: van load changes and who to chase for money, each with Do it and Not now buttons', 'Ideas with Do it or Not now.', 390, 844, true),
          s('/suites/distribution/phone-ask-your-data.webp', 'Ask your data on the phone: a Roman Urdu question about last week collections answered with a table per rep and the report it used', 'Ask your data in Roman Urdu.', 390, 844, true),
          s('/suites/distribution/whatsapp-order-read-back.webp', 'WhatsApp messages in Odoo where a shop typed an order and got it back as a list with Yes, send it, Change and Talk to my rep buttons', 'A WhatsApp order read back to the shop.', 1000, 600),
          s('/suites/distribution/shop-order-to-check.webp', 'Shop order to check in Odoo with the reasons it waits: short stock and read from a WhatsApp message, a person checks it', 'A self-order waiting with its reason.', 1000, 600),
          s('/suites/distribution/ideas-inbox.webp', 'Ideas board in Odoo grouped by van load changes, odd numbers, who to chase for money and tidy-up, each idea with its numbers', 'Ideas for managers, with the numbers.', 1000, 600),
          s('/suites/distribution/shelf-photo-hint.webp', 'Shelf photo check in Odoo: brands seen, rough facings and empty space read from a store check photo, marked as a hint and not a score', 'Shelf photo hint, never a score.', 1000, 600),
        ] },
        { version: '20.0.12', title: 'Supervisors, delivery trips, a principal portal and WhatsApp', body: [
          'Supervisors and area managers: give each team a leader who sees only his team\'s orders, visits, deliveries and money on the same phone app. An area manager switches between teams with one tap.',
          'Approvals routed by amount: small requests go to the supervisor, bigger ones to the area manager and the rest to the office. A request nobody answers moves up after a few hours, 4 by default. Ride-along notes rate shelf, selling and money with three faces.',
          'Delivery trips: plan tomorrow\'s trucks in one click by weight, volume and number of drops, with what did not fit listed and why. Stops in driving order with arrival times, morning or afternoon delivery chosen by the shop in its app, a load sheet PDF, and the driver works the trip on the phone, also without signal.',
          'Principal portal at /principal: each brand owner gets a private login to its own sales, stock, promotions, claims and shelf counts. Never another brand, never your cost or margin, and shop names hidden unless you share them.',
          'Shelf counts are kept, shown at the next visit and turned into shop sell-out; with two weeks of counts the suggested order can follow them. Bought vs sold per principal is in the free purchase bridge.',
          'WhatsApp Business notices to shops (order confirmed, out for delivery, delivered, payment received, statement, overdue) and reply buttons: Reorder my usual, My balance, Talk to my rep. Needs your own Meta WhatsApp Business account, templates approved by Meta and Meta\'s fee per message. Test mode by default.',
          'REST API with a hashed key per integration, scopes, rate limits, allowed addresses, expiry and a call log, an OpenAPI file and a docs page, and signed webhooks for orders, deliveries, payments, visits and trips.',
          'Shop licence check: no sale to a shop whose licence is missing or ended, on every channel, offline included. Cold chain: the driver confirms the cold box and the temperature on delivery.',
          'Every new feature has its own switch per company and is off until you turn it on.',
        ], shots: [
          s('/suites/distribution/phone-supervisor-team.webp', 'Supervisor home on the phone with sales, collections, drops and visits for his team of two only', 'A supervisor sees his team.', 390, 844, true),
          s('/suites/distribution/phone-ride-along.webp', 'Ride-along note on the phone rating a rep on shelf, selling and collecting money with three faces', 'Ride-along note for a rep.', 390, 844, true),
          s('/suites/distribution/delivery-trip.webp', 'Delivery trip form in Odoo with truck, driver, how full by weight, volume and drops, and stops with delivery windows and arrival times', 'A planned delivery trip.', 1000, 600),
          s('/suites/distribution/phone-driver-trips.webp', 'Driver home on the phone with a planned trip card showing the truck, start time, drops and a Start trip button', 'The driver starts his trip.', 390, 844, true),
          s('/suites/distribution/phone-principal-portal.webp', 'Principal portal on a phone with a brand owner scorecard: sales to shops, shops buying, days of stock and promotion spend', 'Principal portal scorecard.', 390, 844, true),
          s('/suites/distribution/phone-shelf-count.webp', 'Suggested order on the phone with a Shelf box on each line and the last shelf count with its date', 'Shelf counts kept per visit.', 390, 844, true),
          s('/suites/distribution/whatsapp-messages.webp', 'WhatsApp messages list in Odoo in test mode with order, delivery and statement notices per shop and the reason when one was not sent', 'WhatsApp notices in test mode.', 1000, 600),
          s('/suites/distribution/phone-licence-whatsapp.webp', 'Shop screen on the phone blocking the sale because the licence ended, with Update licence and a WhatsApp yes or no choice', 'Licence check and WhatsApp opt-in.', 390, 844, true),
          s('/suites/distribution/api-docs.webp', 'Built-in Van Sales API documentation page with scopes, error codes and endpoints', 'The built-in API docs page.', 1000, 700),
        ] },
        { version: '20.0.11', title: 'Offers without signal, sell more, voice orders and pay by phone', body: [
          'One set of offer rules for the office and the phone: the driver sees the same offers and the same total the invoice will show, even without signal. Cartons count in units toward an offer.',
          'An offline van sale with an offer and cash is never refused: if the office total comes out lower, the extra cash is kept as the shop\'s credit, with one plain reason that managers see before closing the van day.',
          'Offer approvals by a manager, and offers given only to some channels: van, order taker, counter, shop app, call list or office.',
          'A smarter suggested order: offers the shop can reach, what similar shops buy, stock to clear and items it missed last time, each with a short why. Lost sales are recorded, and out of stock the phone offers up to 3 substitutes.',
          'Shop app: returns with photos, problem reports and order tracking in four steps.',
          'Pay by phone with a link or QR code, through a payment provider you already use in Odoo and the free payment bridge. Marked paid only when the provider confirms.',
          'Voice orders: the rep says the order and checks the list before it goes in the cart. Works with the phone\'s own speech recognition and no AI; an optional AI connector with your own key is off by default.',
          'Each new feature has its own switch per company and stays off until you turn it on. Offers without signal are on from the start.',
        ], shots: [
          s('/suites/distribution/phone-offer-offline.webp', 'Van sale on the phone with a 5% offer applied to 12 juices and a hint to add more for the next offer step', 'Offers worked out on the phone.', 390, 844, true),
          s('/suites/distribution/phone-offer-changed.webp', 'Check what changed screen on the phone: the office worked out the offer differently and the extra cash was kept as the shop credit', 'Extra cash kept as shop credit.', 390, 844, true),
          s('/suites/distribution/offer-differences.webp', 'Offer Differences list in Odoo with the order, customer, van, reason and the totals on the phone and in the office', 'Offer differences for the manager.', 1100, 660),
          s('/suites/distribution/phone-substitutes.webp', 'Not enough stock sheet on the phone offering two similar products instead, or ordering only what the warehouse has', 'Substitutes when stock is short.', 390, 844, true),
          s('/suites/distribution/phone-voice-order.webp', 'Voice order check list on the phone with each spoken line matched to a product, quantity and carton or units', 'A voice order to check.', 390, 844, true),
          s('/suites/distribution/phone-pay-by-phone.webp', 'Pay by phone sheet with the amount, a QR code for the shop to scan and a Send on WhatsApp button, in test mode', 'Pay by phone with a QR code.', 390, 844, true),
          s('/suites/distribution/phone-shop-tracking.webp', 'Shop app account page with balance, overdue amount and each order tracked in four steps', 'Order tracking in the shop app.', 390, 844, true),
        ] },
        { version: '20.0.10', title: 'Ready for large fleets', body: [
          'Each phone and each offline record carries its own id, so nothing is saved twice, and the server checks that a user may act on a shop, van or order before it accepts a change.',
          'The catalogue is built once per price list, so a large range loads fast.',
          'The phone app comes in English and eight more languages: Arabic, Urdu, French, Spanish, Portuguese, Turkish, Indonesian and German.',
        ] },
        { version: '20.0.9', title: 'Easy to set up and easy to use', body: [
          'Setup assistant: country, logo, products and shops from Excel, routes made from your areas, staff with their job, vans, cash and the receipt printer.',
          'Health check with one-click fixes, and sign-in on the phone by scanning a QR code.',
          'Settings a distribution manager can change without being an administrator.',
          'Help in plain words on every screen and every setting, a "?" on the phone, tips, read aloud, a big confirm button, undo and sounds.',
        ], shots: [
          s('/suites/distribution/setup-assistant.webp', 'Setup assistant in Odoo with steps for country, logo, products and shops from Excel, routes, staff, vans and the receipt printer', 'The setup assistant.', 1440, 900),
          s('/suites/distribution/health-check.webp', 'Health check listing what stops the team from working, with a button to fix each item', 'The health check with one-click fixes.', 1440, 600),
          s('/suites/distribution/phone-welcome.webp', 'Welcome screen on the phone greeting a van driver by name and job', 'A welcome for each new user.', 390, 782, true),
          s('/suites/distribution/phone-help.webp', 'Phone help sheet explaining the van day in three short steps, with Listen and Show me buttons', 'Help on every phone screen.', 390, 782, true),
          s('/suites/distribution/phone-tip.webp', 'A tip on the phone pointing at the next shop card', 'Tips that point at the screen.', 390, 782, true),
          s('/suites/distribution/phone-confirm-sale.webp', 'Big confirm screen on the phone showing the shop and the amount before the sale is saved', 'A big confirm before each sale.', 390, 782, true),
        ] },
        { version: '20.0.8', title: 'Industry features built in, each off until you switch it on', body: [
          'Returnable crates and bottles with deposits, and empties counted on the phone.',
          'Fresh goods with expiry dates: the oldest goes out first and the phone shows what to sell first.',
          'Shop equipment such as fridges, freezers and stands, with QR labels, technician checks and repairs.',
          'Tax receipts with a QR code for your country, for example Saudi ZATCA, with receipt numbers per van.',
        ] },
        { version: '20.0.7', title: 'A simpler phone and better visits', body: [
          'Phone home with at most six tiles and the next shop on top.',
          'Visit plan (weekly, every 2 or 4 weeks, monthly) and a call list for shops that were missed.',
          'Push messages, a trust score on each visit and short surveys in the shop.',
          'A self-order link for shops, standing orders, product variants with a size grid, credit risk per company and better offline work.',
          'Free Demand to Purchase bridge: draft purchase orders per vendor from what you sell.',
        ] },
        { version: '20.0.6', title: 'Many companies, regions and languages', body: [
          'Every setting per company, a company switch on the phone and money in each company\'s currency.',
          'A one-click region preset, and per company the weekend, km or miles, kg or lb, and prices with or without tax.',
          'Eight phone themes including dark, and Arabic with a right to left layout.',
        ] },
      ],
    },
    demo: VAN_SALES_DEMO,
    shots: [
      s('/suites/distribution/industry-settings.webp', 'Van Sales Enterprise settings in Odoo 20 with the four industry features', 'Industry features in Settings.', 1440, 900),
      s('/suites/distribution/phone-themes.webp', 'The field app home screen in four phone themes, one of them dark', 'Phone themes, light and dark.', 1600, 846),
      s('/suites/distribution/phone-next-shop.webp', 'Field app showing the next stop with a Start visit button', 'The next shop on top.', 390, 844, true),
      s('/suites/distribution/phone-arabic-home.webp', 'Field app home screen in Arabic with a right to left layout', 'Arabic, right to left.', 390, 844, true),
      s('/suites/distribution/phone-tax-receipt-qr.webp', 'Simplified tax invoice receipt with a QR code', 'A tax receipt with a QR code.', 390, 844, true),
      s('/suites/distribution/phone-returnables.webp', 'Empties screen on the phone with crates given out and taken back', 'Returnable crates.', 390, 844, true),
      s('/suites/distribution/phone-shop-app.webp', 'Shop self-order page with the usual order', 'The shop app.', 390, 844, true),
      s('/suites/distribution/phone-equipment-check.webp', 'Fridge check on the phone with the temperature', 'A fridge check.', 390, 844, true),
    ],
    sectionsReplace: {
      'Who It Is For': [
        'Good fit today: FMCG and consumer goods distributors, food and beverage, wholesale distribution, van sales and pre-sales companies, and cash and carry with a trade counter.',
        'Built in on Odoo 20, switch on when needed: dairy and fresh routes, beverages with returnable crates, water and gas delivery, ice cream with freezers at shops, chilled goods with a temperature check on delivery, shops that need a valid licence, and countries that need tax receipts with a QR code.',
        'Check with us first: pharma distribution and building materials such as cement. Odoo 20 has expiry dates, a shop licence check and delivery trips planned by truck weight, but the product is built around shop routes, so try your own rules and loads on the demo.',
        'Good to know: Buying from your suppliers is Odoo Purchase, and the free Demand to Purchase bridge drafts the purchase orders from what you sell. On Odoo 19 the module is at 19.0.5; the industry features and the other changes above are in the Odoo 20 build.',
      ],
    },
  },
  'wt-sale-distributor': { note: ENTERPRISE_NOTE, demo: VAN_SALES_DEMO },
  'wt-sale-distributor-van': { note: ENTERPRISE_NOTE, demo: VAN_SALES_DEMO },
  'wt-sale-distributor-purchase': {
    whatsNew: {
      title: 'What is new in 20.0.1.3',
      intro: 'Free with Van Sales Enterprise on Odoo 20, released with Enterprise 20.0.12.',
      items: [
        { version: '20.0.1.3', title: 'Bought vs sold', body: [
          'What you received from each principal next to what you sold to shops, month by month, per brand and product.',
          'Bought and sold quantity and value, the stock change, and the share of what was bought that was sold.',
          'In Purchase, Reporting, Bought vs Sold as a pivot, graph or list, and a Bought vs Sold button on the principal\'s contact.',
        ], shots: [
          s('/suites/distribution/bought-vs-sold.webp', 'Bought vs Sold pivot in Odoo Purchase with bought quantity, sold quantity, sold of bought percent and sold value per principal', 'Bought vs sold per principal.', 1000, 600),
        ] },
      ],
    },
    note: {
      title: 'Free with Van Sales Enterprise',
      body: 'This bridge installs by itself when Van Sales Enterprise and Odoo Purchase are both on the database.',
      href: '/products/wt-sale-distributor-enterprise/',
      label: 'See Van Sales Enterprise',
    },
  },
};
