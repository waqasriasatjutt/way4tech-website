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
      title: 'What is new in 20.0.11',
      intro: 'One price, everything included. The base app and Van Sales come with it, it runs on Odoo 20 Community, and Odoo Enterprise is not needed. Below is what changed in the Odoo 20 build since 20.0.5.',
      items: [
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
        'Built in on Odoo 20, switch on when needed: dairy and fresh routes, beverages with returnable crates, water and gas delivery, ice cream with freezers at shops, and countries that need tax receipts with a QR code.',
        'Not a fit today: Pharma distribution and building materials such as cement. They need batch and licence controls or truck and weight planning that are not part of this product.',
        'Good to know: Buying from your suppliers is Odoo Purchase, and the free Demand to Purchase bridge drafts the purchase orders from what you sell. On Odoo 19 the module is at 19.0.5; the industry features and the other changes above are in the Odoo 20 build.',
      ],
    },
  },
  'wt-sale-distributor': { note: ENTERPRISE_NOTE, demo: VAN_SALES_DEMO },
  'wt-sale-distributor-van': { note: ENTERPRISE_NOTE, demo: VAN_SALES_DEMO },
  'wt-sale-distributor-purchase': {
    note: {
      title: 'Free with Van Sales Enterprise',
      body: 'This bridge installs by itself when Van Sales Enterprise and Odoo Purchase are both on the database.',
      href: '/products/wt-sale-distributor-enterprise/',
      label: 'See Van Sales Enterprise',
    },
  },
};
