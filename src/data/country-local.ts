/*
 * Capitals and main business cities, per market, for the "Odoo in <city>"
 * section of /countries/<slug>/.
 *
 * Why this file exists: the country hubs listed their cities as chips and
 * nothing else, so a buyer searching "odoo riyadh" or "odoo karachi" landed on
 * a page that named the city once. Round 5 rule: no page per city (doorway
 * risk, 206 pages were noindexed once). Cities are covered here, as a real
 * section inside the one indexable hub per market.
 *
 * What goes in a note: where the city sits (province, emirate, state), the
 * statutory or practical difference that changes the Odoo build there (which
 * tax authority, which payroll rule, port or free zone, invoice language), and
 * what a project there usually has to configure first. No clients, no counts,
 * no rates that are not already sourced in country-detail.ts. Time zones and
 * working weeks are stated relative to Lahore (PKT, UTC+5, no daylight saving).
 *
 * `href` links only to pages that exist in this repo (guides, products, the
 * Lahore page). The build's link check fails on a dead one.
 */

export interface LocalCity {
  name: string;
  note: string;
  href?: string;
  linkLabel?: string;
}

export interface CountryLocal {
  /** Capital city. May or may not be in the COUNTRIES city list. */
  capital: string;
  /** Time zone and the difference from Lahore, plain words. */
  time: string;
  workWeek: string;
  languages: string;
  /** One paragraph on why the city matters to the build in this market. */
  intro: string;
  cities: LocalCity[];
}

export const COUNTRY_LOCAL: Record<string, CountryLocal> = {
  'saudi-arabia': {
    capital: 'Riyadh',
    time: 'Arabia Standard Time, UTC+3, no daylight saving. Riyadh is two hours behind Lahore, so a 9:00 start in Riyadh is 11:00 for us and the whole Saudi working day sits inside ours.',
    workWeek: 'Sunday to Thursday in government and much of the private sector. Friday and Saturday are the weekend.',
    languages: 'Arabic is the official language and the language of the invoice. English is common in business and in ERP training.',
    intro: 'ZATCA rules are national, so the e-invoicing build is the same in every Saudi city. What changes from city to city is the shape of the business: head offices and government buyers in Riyadh, importers in Jeddah, contractors in the Eastern Province.',
    cities: [
      { name: 'Riyadh', note: 'The capital and the seat of most head offices, ministries and government buyers. Projects here usually start with ZATCA Phase 2 clearance, bilingual Arabic and English invoice layouts, and multi-company books for groups with branches across the Kingdom.', href: '/odoo-guides/zatca-e-invoicing-odoo-community/', linkLabel: 'ZATCA Phase 2 on Odoo 19 Community' },
      { name: 'Jeddah', note: 'The Red Sea port city in Makkah Province and the main entry point for imported goods. Trading and distribution companies here need landed costs on purchase receipts, foreign currency vendor bills and warehouse routes that start at the port.' },
      { name: 'Dammam', note: 'The Eastern Province capital and its main port. Contractors and service companies around the oil and gas sector need project costing, equipment maintenance schedules and timesheets that roll into invoices.' },
      { name: 'Khobar', note: 'Next to Dammam and Dhahran, with a high share of service, trading and retail firms. A Khobar company often shares one Odoo database with a Dammam warehouse, so stock transfers between the two are part of the setup.' },
      { name: 'Makkah', note: 'Hospitality, food service and retail that run to the pilgrimage calendar. Point of sale, hotel and restaurant flows have to handle sharp peaks, with simplified tax invoices raised at the counter.' },
      { name: 'Madinah', note: 'Hotels, restaurants and retail serving visitors year round. The same simplified invoice rules apply at the point of sale as in Makkah, so POS and ZATCA reporting are usually configured together.' },
      { name: 'Jubail', note: 'An industrial city on the Gulf coast built around petrochemicals. Maintenance contractors and manufacturers here use Odoo Manufacturing, Maintenance and Quality, with Saudization tracking on a mostly contract workforce.' },
      { name: 'Tabuk', note: 'The northwest. Companies based here often run branches far from their suppliers, so courier choice and inter-warehouse transfers matter more than in the big three cities.' },
    ],
  },

  uae: {
    capital: 'Abu Dhabi',
    time: 'Gulf Standard Time, UTC+4, no daylight saving. The UAE is one hour behind Lahore, which gives near full overlap with a Dubai or Abu Dhabi office day.',
    workWeek: 'Monday to Friday for the federal government since 2022, with a shorter Friday. Private sector weeks vary by company.',
    languages: 'Arabic is official. English is the working language of most businesses, and tax invoices are commonly issued in both.',
    intro: 'VAT, Corporate Tax and the 2027 e-invoicing timetable are federal. The differences that change an Odoo build are mostly about the emirate and the zone: free zone or mainland licence, and which pension rules apply to UAE nationals on the payroll.',
    cities: [
      { name: 'Abu Dhabi', note: 'The capital, with a large share of government, energy and infrastructure work. Payroll for UAE nationals follows Abu Dhabi\'s own pension contribution split rather than the one used in the other emirates, so the salary rules differ by emirate.' },
      { name: 'Dubai', note: 'The commercial centre, with mainland companies and free zone entities such as those in JAFZA, DMCC and DIFC side by side. Free zone versus mainland decides tax treatment, and DIFC employers run the DEWS savings scheme in payroll.', href: '/odoo-guides/uae-wps-sif-file-odoo/', linkLabel: 'The UAE WPS SIF file from Odoo' },
      { name: 'Sharjah', note: 'Industrial areas and free zones next to Dubai, with manufacturers, traders and workshops. Bills of materials, inter-company sales to a Dubai sister company and labour accommodation are common requirements.', href: '/odoo-guides/odoo-labour-camp-management/', linkLabel: 'Labour camp management in Odoo' },
      { name: 'Ajman', note: 'Smaller trading and manufacturing companies, many with an Ajman Free Zone licence. These projects are usually a lean Sales, Inventory and Accounting setup with VAT returns from day one.' },
      { name: 'Ras Al Khaimah', note: 'Industry and free zone companies in the north. Manufacturing, quality checks and export documents to GCC neighbours are the usual scope.' },
      { name: 'Al Ain', note: 'Inside the emirate of Abu Dhabi, so the Abu Dhabi pension rules apply here too. Education, healthcare and agriculture businesses are common.' },
      { name: 'Fujairah', note: 'The east coast port, with shipping, bunkering and logistics firms. Odoo builds here lean on multi-currency purchasing and voyage or job costing.' },
    ],
  },

  qatar: {
    capital: 'Doha',
    time: 'Arabia Standard Time, UTC+3, no daylight saving. Doha is two hours behind Lahore.',
    workWeek: 'Sunday to Thursday. Friday and Saturday are the weekend.',
    languages: 'Arabic is official. English is widely used in business.',
    intro: 'Almost all of Qatar\'s commercial activity sits in and around Doha, so the city list is short. The build questions are national: the WPS Salary Information File, Qatarization reporting and the bilingual layout.',
    cities: [
      { name: 'Doha', note: 'The capital and the business centre, including the Qatar Financial Centre, whose entities follow their own regulator. Most projects need the WPS salary file through the employer\'s bank and Arabic and English documents.' },
      { name: 'Al Rayyan', note: 'The municipality west of Doha, home to Education City and a large residential base. Schools, training providers and service businesses are common Odoo buyers here.' },
      { name: 'Lusail', note: 'The newer planned city north of Doha with real estate, retail and offices. Property management, rental contracts and recurring invoicing come up often.' },
      { name: 'Al Wakrah', note: 'South of Doha toward Hamad Port. Logistics, import and trading firms need landed costs and warehouse routes from the port.' },
    ],
  },

  kuwait: {
    capital: 'Kuwait City',
    time: 'Arabia Standard Time, UTC+3, no daylight saving. Kuwait is two hours behind Lahore.',
    workWeek: 'Sunday to Thursday. Friday and Saturday are the weekend.',
    languages: 'Arabic is official and expected on documents. English is common in business.',
    intro: 'There is no national VAT or e-invoicing regime in Kuwait yet, so a Kuwaiti Odoo project spends its compliance effort on payroll: PIFSS for Kuwaiti nationals and the WPS salary file. Card payments run on KNET.',
    cities: [
      { name: 'Kuwait City', note: 'The capital and the centre of government, banking and head offices. Arabic first templates, PIFSS contributions for Kuwaiti staff and KNET at the online checkout are the usual first items.' },
      { name: 'Hawalli', note: 'A dense commercial governorate next to the capital, with retail, clinics and service companies. Multi-branch point of sale and appointment booking are frequent requests.' },
      { name: 'Salmiya', note: 'A retail and restaurant district in Hawalli governorate. Restaurant POS, delivery orders and loyalty programmes are the typical scope.' },
      { name: 'Farwaniya', note: 'Close to the airport, with trading, light industry and logistics. Warehouse management and van sales for distributors fit here.' },
      { name: 'Al Ahmadi', note: 'The oil sector governorate. Contractors and suppliers to the energy industry need project costing, maintenance and tender management.' },
    ],
  },

  oman: {
    capital: 'Muscat',
    time: 'Gulf Standard Time, UTC+4, no daylight saving. Oman is one hour behind Lahore.',
    workWeek: 'Sunday to Thursday. Friday and Saturday are the weekend.',
    languages: 'Arabic is official. English is widely used in business.',
    intro: 'VAT and Omanisation reporting are national. Outside Muscat, the economy clusters around ports and free zones, which shapes what an Odoo project has to cover first.',
    cities: [
      { name: 'Muscat', note: 'The capital and the main business centre. Head offices, government suppliers and retail chains need VAT returns, PASI social security for Omani staff and bilingual documents.' },
      { name: 'Salalah', note: 'The Dhofar capital in the south, with a deep water port and a free zone. Shipping, logistics and trading firms need landed costs, multi-currency and port based warehouse routes.' },
      { name: 'Sohar', note: 'The industrial port and free zone on the Batinah coast. Manufacturers and processors use Odoo Manufacturing, Quality and Maintenance.' },
      { name: 'Nizwa', note: 'The interior, in Ad Dakhiliyah. Trading, retail and tourism businesses are typically smaller and start with Sales, Inventory and Accounting.' },
      { name: 'Sur', note: 'On the east coast in Ash Sharqiyah, near the LNG industry. Contractors and service companies need project costing and equipment tracking.' },
    ],
  },

  bahrain: {
    capital: 'Manama',
    time: 'Arabia Standard Time, UTC+3, no daylight saving. Bahrain is two hours behind Lahore.',
    workWeek: 'Sunday to Thursday. Friday and Saturday are the weekend.',
    languages: 'Arabic is official. English is the common business language.',
    intro: 'Bahrain is small enough that one Odoo database usually covers every site. The compliance items are national: NBR VAT, SIO contributions and the WPS file for the LMRA portal.',
    cities: [
      { name: 'Manama', note: 'The capital and a regional financial centre regulated by the Central Bank of Bahrain. Financial services, professional firms and retail need VAT, SIO and WPS payroll and English first templates.' },
      { name: 'Muharraq', note: 'Home to Bahrain International Airport, with logistics, aviation services and trading. Warehouse routes, customs costs and courier labels come up first.' },
      { name: 'Riffa', note: 'A large residential and retail area in the south. Retail, clinics and service businesses use POS and appointments.' },
      { name: 'Isa Town', note: 'Central, with education providers and smaller trading firms. Lean Sales, Inventory and Accounting setups are common.' },
    ],
  },

  pakistan: {
    capital: 'Islamabad',
    time: 'Pakistan Standard Time, UTC+5, no daylight saving. We are in Lahore, so a Pakistani client works in our own time zone and meetings in person are a short trip.',
    workWeek: 'Monday to Friday in government. Many private companies, traders and factories also work Saturday.',
    languages: 'Urdu and English. Invoices, contracts and ERP screens are normally in English; training often runs in Urdu.',
    intro: 'Federal sales tax on goods and income tax are national, run by FBR. Sales tax on services is provincial, so the same company can file with PRA in Punjab, SRB in Sindh and KPRA in Khyber Pakhtunkhwa, and Islamabad has its own rules. Social security is provincial too. That is why the city matters to an Odoo build in Pakistan more than in most markets.',
    cities: [
      { name: 'Lahore', note: 'Our own city, in Punjab, so PRA sales tax on services and PESSI social security apply. Textiles, retail, restaurants, pharma distribution and software firms are all here. Meetings at our office are by appointment.', href: '/odoo-lahore/', linkLabel: 'Odoo developers in Lahore' },
      { name: 'Karachi', note: 'Pakistan\'s largest city and main port, in Sindh, so services sales tax goes to SRB and social security to SESSI. Importers and distributors need landed costs on goods arriving through the port, and online sellers need courier booking with cash on delivery settlement.', href: '/odoo-guides/odoo-pakistan-courier-integration/', linkLabel: 'Pakistani couriers in Odoo' },
      { name: 'Islamabad', note: 'The federal capital, in the Islamabad Capital Territory rather than a province. Head offices, NGOs, consultancies and software houses are common, and services sales tax follows the Capital Territory\'s own law instead of PRA\'s.' },
      { name: 'Rawalpindi', note: 'Islamabad\'s twin city, but in Punjab. A company with an Islamabad office and a Rawalpindi warehouse deals with two jurisdictions for services sales tax, which is set up as two fiscal positions, not one.' },
      { name: 'Faisalabad', note: 'Punjab\'s textile and garment manufacturing centre. Spinning, weaving and stitching units use Odoo Manufacturing with multi-step routes, work centres and by-products. There is no textile-specific Odoo app, so the industry steps are configured or customised on standard Manufacturing.' },
      { name: 'Multan', note: 'South Punjab, with agriculture, cotton, fertiliser and pesticide distribution. Distributors here need van sales, credit limits per dealer and route planning across rural markets.' },
      { name: 'Peshawar', note: 'The Khyber Pakhtunkhwa capital, so services sales tax goes to KPRA. Wholesale and trading companies need multi-warehouse stock, credit customers and cash heavy point of sale.' },
      { name: 'Sialkot', note: 'An export manufacturing city known for sports goods, surgical instruments and leather. Exporters need foreign currency sales, export documents and outbound DHL or FedEx shipping from Odoo.' },
    ],
  },

  india: {
    capital: 'New Delhi',
    time: 'India Standard Time, UTC+5:30, no daylight saving. India is thirty minutes ahead of Lahore, so the working days match almost exactly.',
    workWeek: 'Monday to Friday in most offices. Many businesses and factories work Saturday.',
    languages: 'Hindi and English nationally, plus each state\'s own language. ERP screens and invoices are normally in English.',
    intro: 'GST registration is state by state. A company with branches in Maharashtra and Karnataka holds a GSTIN in each, and inter-state sales attract IGST instead of CGST and SGST. Professional Tax is also set by each state, and some states do not levy it. Those are the city level decisions in an Indian Odoo build.',
    cities: [
      { name: 'Mumbai', note: 'Maharashtra, India\'s financial and trading capital. Head offices, importers and distributors need multi-GSTIN setups, e-way bills on goods movements and Maharashtra Professional Tax on payroll.' },
      { name: 'Delhi', note: 'The National Capital Territory, with trading, services and head offices. Delhi does not levy Professional Tax while Maharashtra and Karnataka do, so a payroll covering Delhi and Mumbai staff runs different deductions in the same company.' },
      { name: 'Bangalore', note: 'Karnataka, the main technology and startup city. Service companies need timesheets, project billing and subscription invoicing, with Karnataka Professional Tax on payroll.' },
      { name: 'Hyderabad', note: 'Telangana, with technology, pharmaceuticals and life sciences. Pharma manufacturers need batch and expiry tracking and quality checks.' },
      { name: 'Chennai', note: 'Tamil Nadu, with automotive manufacturing and a major port. Manufacturers use bills of materials, work orders and subcontracting; exporters need IRN e-invoices on export invoices.' },
      { name: 'Pune', note: 'Maharashtra, with engineering, automotive suppliers and IT. Same state GSTIN as Mumbai, so a Pune plant and a Mumbai office are often one GST registration with two warehouses.' },
      { name: 'Ahmedabad', note: 'Gujarat, with textiles, chemicals and trading. Manufacturers and traders need inter-state IGST billing to buyers across India.' },
      { name: 'Kolkata', note: 'West Bengal, the business centre of eastern India, with trading, jute and engineering. West Bengal levies Professional Tax, which goes into the payroll rules.' },
    ],
  },

  bangladesh: {
    capital: 'Dhaka',
    time: 'Bangladesh Standard Time, UTC+6, no daylight saving. Dhaka is one hour ahead of Lahore.',
    workWeek: 'Sunday to Thursday. Friday and Saturday are the weekend.',
    languages: 'Bangla is official. English is used in business, exports and ERP screens.',
    intro: 'VAT and the Mushak forms are national. The city detail that matters is where the factories are, because garment exporters around Dhaka run on bonded warehouses, export orders and buyer specific compliance.',
    cities: [
      { name: 'Dhaka', note: 'The capital and the centre of government, banking, head offices and buying houses. Projects here combine NBR VAT setup with multi-company books for groups that own factories in Gazipur or Narayanganj.' },
      { name: 'Chattogram', note: 'The main seaport. Importers, shipping agents and export processors need landed costs, foreign currency and port based warehouse routes.' },
      { name: 'Gazipur', note: 'One of the main ready made garment factory belts north of Dhaka. Manufacturers need production orders by style and size, piece rate payroll and export documents.' },
      { name: 'Narayanganj', note: 'Knitwear and garment factories and river ports south of Dhaka. Same manufacturing needs as Gazipur, with more emphasis on yarn and fabric stock.' },
      { name: 'Sylhet', note: 'The northeast, with tea estates and trading. Agricultural producers need crop or estate costing and simple distribution.' },
      { name: 'Khulna', note: 'The southwest, near Mongla port, with shrimp and food processing. Batch and expiry tracking and export shipping come first.' },
    ],
  },

  egypt: {
    capital: 'Cairo',
    time: 'Eastern European Time, UTC+2, with daylight saving back since 2023 (UTC+3 in summer). Cairo is three hours behind Lahore in winter and two in summer.',
    workWeek: 'Sunday to Thursday. Friday and Saturday are the weekend.',
    languages: 'Arabic. English is used in larger companies and in technical work.',
    intro: 'ETA e-invoicing and the e-receipt are national. Greater Cairo holds most head offices; the industrial zones and Alexandria\'s port shape the manufacturing and import projects.',
    cities: [
      { name: 'Cairo', note: 'The capital and the main business centre. Head offices need ETA e-invoicing, Arabic first documents and multi-company books.' },
      { name: 'Alexandria', note: 'Egypt\'s main Mediterranean port. Importers, exporters and manufacturers need landed costs, foreign currency and customs costs on receipts.' },
      { name: 'Giza', note: 'Part of Greater Cairo, with services, tourism and light industry. Retail and hospitality businesses need POS with the ETA e-receipt.' },
      { name: 'New Cairo', note: 'The newer eastern district with offices, schools and retail. Service companies and education providers are common buyers.' },
      { name: '6th of October City', note: 'A large industrial city west of Cairo. Manufacturers need bills of materials, work orders and quality checks.' },
      { name: 'Mansoura', note: 'The Nile Delta, with agriculture, food processing and trade. Distribution and batch tracking come first.' },
    ],
  },

  jordan: {
    capital: 'Amman',
    time: 'Jordan has stayed on UTC+3 all year since 2022. Amman is two hours behind Lahore.',
    workWeek: 'Sunday to Thursday. Friday and Saturday are the weekend.',
    languages: 'Arabic is official. English is common in business.',
    intro: 'JoFotara e-invoicing, sales tax and SSC contributions are national. Aqaba is the exception that changes the tax setup.',
    cities: [
      { name: 'Amman', note: 'The capital and the centre of most commercial activity. Projects need JoFotara e-invoicing, SSC payroll and bilingual documents.' },
      { name: 'Zarqa', note: 'Industrial and logistics companies east of Amman. Manufacturing and warehouse management are the usual scope.' },
      { name: 'Irbid', note: 'The north, with education, trading and agriculture. Smaller businesses start with Sales, Inventory and Accounting.' },
      { name: 'Aqaba', note: 'Jordan\'s only port and the Aqaba Special Economic Zone, where supplies carry their own zero-rating. In Odoo that is a fiscal position and tax mapping job for sales into and out of the zone.' },
    ],
  },

  turkey: {
    capital: 'Ankara',
    time: 'Türkiye stays on UTC+3 all year since 2016. Istanbul is two hours behind Lahore.',
    workWeek: 'Monday to Friday.',
    languages: 'Turkish. Invoices, the e-document XML and the official reports are in Turkish.',
    intro: 'e-Fatura, e-Arşiv, e-İrsaliye and the uniform chart of accounts are national. This is the one market outside Pakistan where we publish our own localization modules, with Turkish guides and a Turkish page.',
    cities: [
      { name: 'Istanbul', note: 'The commercial centre, with head offices, importers, e-commerce and textiles. Projects need e-Fatura and e-Arşiv routing, withholding (tevkifat) and multi-currency.', href: '/odoo-guides/odoo-e-fatura-e-arsiv/', linkLabel: 'e-Fatura and e-Arşiv in Odoo 19' },
      { name: 'Ankara', note: 'The capital, with government buyers, defence and engineering suppliers. Public sector invoices follow the kamu scenario in e-Fatura.' },
      { name: 'Izmir', note: 'The Aegean port, with exporters, agriculture and food processing. Export invoices and the e-İrsaliye delivery note come first.', href: '/odoo-guides/odoo-e-irsaliye/', linkLabel: 'e-İrsaliye in Odoo 19' },
      { name: 'Bursa', note: 'Automotive suppliers and textile manufacturers. Manufacturing with e-İrsaliye on every despatch is the typical build.' },
      { name: 'Antalya', note: 'Tourism and hotels on the Mediterranean coast, plus agriculture. Hotel, restaurant and POS flows with e-Arşiv for B2C.' },
      { name: 'Konya', note: 'Machinery, agriculture and food. Manufacturers and distributors need bills of materials and dealer credit limits.' },
      { name: 'Gaziantep', note: 'Textiles, food and exports to the Middle East. Multi-currency export sales and withholding on subcontracted work.' },
    ],
  },

  'united-kingdom': {
    capital: 'London',
    time: 'GMT, UTC+0 in winter and BST, UTC+1 in summer. London is five hours behind Lahore in winter and four in summer, so our afternoon is the UK morning.',
    workWeek: 'Monday to Friday.',
    languages: 'English.',
    intro: 'MTD VAT and RTI payroll are UK wide, but income tax is not: Scotland sets its own bands and Wales its own rates, carried by the S and C tax code prefixes. A payroll that covers staff across the nations has to read the prefix.',
    cities: [
      { name: 'London', note: 'The capital and the largest market for professional services, e-commerce and wholesale. Projects need MTD VAT returns, RTI payroll and pension auto-enrolment.' },
      { name: 'Manchester', note: 'The North West\'s business centre, with e-commerce, logistics and manufacturing. Warehouse management and courier integration come up first.' },
      { name: 'Birmingham', note: 'The West Midlands, with manufacturing and automotive suppliers. Bills of materials, subcontracting and CIS for construction subcontractors.' },
      { name: 'Leeds', note: 'Yorkshire, with financial services, retail and manufacturing. Multi-company and consolidation for groups with several entities.' },
      { name: 'Glasgow', note: 'Scotland, so employees carry S tax codes and Scottish income tax bands apply in payroll.' },
      { name: 'Edinburgh', note: 'Scotland\'s capital, with finance, tourism and education. Same Scottish tax codes as Glasgow on the payroll side.' },
      { name: 'Bristol', note: 'The South West, with aerospace, engineering and creative firms. Project costing and timesheet billing are common.' },
      { name: 'Liverpool', note: 'A major port, with logistics, import and distribution. Landed costs and warehouse routes from the port.' },
    ],
  },

  germany: {
    capital: 'Berlin',
    time: 'CET, UTC+1 in winter and CEST, UTC+2 in summer. Germany is four hours behind Lahore in winter and three in summer.',
    workWeek: 'Monday to Friday.',
    languages: 'German. Invoices, the DATEV handover and training material are expected in German.',
    intro: 'GoBD, the E-Rechnung obligation and DATEV are national. Payroll has a state level detail: church tax is lower in Bavaria and Baden-Württemberg than in the other states, so the employee\'s state feeds the payslip.',
    cities: [
      { name: 'Berlin', note: 'The capital, with startups, services and e-commerce. Subscription billing, timesheets and E-Rechnung for business customers.' },
      { name: 'Munich', note: 'Bavaria, with engineering, automotive and technology. Manufacturing, quality and the Bavarian church tax rate in payroll.' },
      { name: 'Frankfurt', note: 'Hesse and the financial centre. Professional and financial service firms need multi-company books and the DATEV export for the tax adviser.' },
      { name: 'Hamburg', note: 'Germany\'s largest port, with trade and logistics. Import costs, multi-currency and warehouse routes.' },
      { name: 'Cologne', note: 'North Rhine-Westphalia, with media, trade fairs and manufacturing. Event, project and inventory work.' },
      { name: 'Stuttgart', note: 'Baden-Württemberg, with automotive and machinery suppliers. Manufacturing with subcontracting, and the lower church tax rate of the state.' },
      { name: 'Düsseldorf', note: 'The North Rhine-Westphalia capital, with trade, fashion and many international subsidiaries. Inter-company and multi-currency setups.' },
    ],
  },

  france: {
    capital: 'Paris',
    time: 'CET, UTC+1 in winter and CEST, UTC+2 in summer. France is four hours behind Lahore in winter and three in summer.',
    workWeek: 'Monday to Friday.',
    languages: 'French. Invoices, the FEC and the accountant\'s exports are in French.',
    intro: 'The PCG chart, the FEC and the e-invoicing reform are national, so the build is the same in every French city. The cities differ in industry, which decides the modules.',
    cities: [
      { name: 'Paris', note: 'The capital and the centre of services, retail and head offices. Multi-company books, the FEC for the auditor and e-invoicing readiness.' },
      { name: 'Lyon', note: 'Auvergne-Rhône-Alpes, with chemicals, pharma and manufacturing. Batch tracking and quality checks.' },
      { name: 'Marseille', note: 'France\'s main Mediterranean port. Import, logistics and distribution with landed costs.' },
      { name: 'Toulouse', note: 'Occitanie and the aerospace industry. Manufacturing with serial numbers and supplier quality.' },
      { name: 'Lille', note: 'Hauts-de-France, close to Belgium, with retail, distribution and cross-border trade. Sales to Belgian customers need the intra-EU VAT treatment and the EC sales list.' },
      { name: 'Bordeaux', note: 'Wine, food and tourism. Lot tracking, excise documents and export sales.' },
      { name: 'Nantes', note: 'Western France, with food processing, shipbuilding and digital firms. Manufacturing and project costing.' },
    ],
  },

  poland: {
    capital: 'Warsaw',
    time: 'CET, UTC+1 in winter and CEST, UTC+2 in summer. Poland is four hours behind Lahore in winter and three in summer.',
    workWeek: 'Monday to Friday.',
    languages: 'Polish. KSeF invoices and JPK files are in Polish structures.',
    intro: 'KSeF and the JPK files are national. Several Polish cities host large shared service centres, which shapes the projects there toward multi-company and multi-currency accounting.',
    cities: [
      { name: 'Warsaw', note: 'The capital, with head offices, finance and services. KSeF e-invoicing, JPK files and multi-company books.' },
      { name: 'Krakow', note: 'Lesser Poland, with shared service centres and technology firms. Multi-currency accounting and timesheet billing.' },
      { name: 'Wroclaw', note: 'Lower Silesia, with manufacturing, electronics and service centres. Manufacturing with KSeF on every sales invoice.' },
      { name: 'Poznan', note: 'Greater Poland, with logistics, food and automotive. Warehouse management and distribution.' },
      { name: 'Gdansk', note: 'The Baltic port, with shipping, logistics and technology. Import costs and port warehouses.' },
      { name: 'Lodz', note: 'Textiles, logistics and e-commerce fulfilment. Warehouse routes and courier labels.' },
      { name: 'Katowice', note: 'Silesia, with heavy industry and engineering. Maintenance, manufacturing and project costing.' },
    ],
  },

  belgium: {
    capital: 'Brussels',
    time: 'CET, UTC+1 in winter and CEST, UTC+2 in summer. Belgium is four hours behind Lahore in winter and three in summer.',
    workWeek: 'Monday to Friday.',
    languages: 'Dutch in Flanders, French in Wallonia, both in Brussels, and German in the east. The language of the invoice follows the region, so Odoo runs the documents in more than one language.',
    intro: 'Peppol e-invoicing and the VAT return are federal. The regional language decides the document templates, and the ports and logistics hubs decide the warehouse setup.',
    cities: [
      { name: 'Brussels', note: 'The capital, bilingual, with EU institutions, services and head offices. Dutch and French templates and Peppol invoices.' },
      { name: 'Antwerp', note: 'Flanders and one of Europe\'s largest ports. Import, distribution and chemicals, with landed costs and Dutch documents.' },
      { name: 'Ghent', note: 'Flanders, with port industry, manufacturing and technology. Manufacturing and Peppol on every B2B invoice.' },
      { name: 'Bruges', note: 'West Flanders, near the port of Zeebrugge, with food, tourism and logistics.' },
      { name: 'Liege', note: 'Wallonia, with logistics and air cargo. French templates and warehouse management.' },
      { name: 'Leuven', note: 'Flemish Brabant, with the university, life sciences and technology spin-offs. Project costing and grant tracking.' },
    ],
  },

  'united-states': {
    capital: 'Washington, D.C.',
    time: 'Six main time zones. Eastern Time (New York, Atlanta, Miami) is ten hours behind Lahore in winter and nine in summer; Pacific Time (Los Angeles, Seattle, San Francisco) is thirteen hours behind in winter. We cover the US morning from our evening.',
    workWeek: 'Monday to Friday.',
    languages: 'English. Spanish appears on some customer documents in the South and West.',
    intro: 'Sales tax is set by each state and many local jurisdictions, which is why Avalara or TaxJar sits beside Odoo in most US builds. Payroll is also state by state: Texas, Florida and Washington have no state income tax, while California and New York do.',
    cities: [
      { name: 'New York', note: 'Finance, retail, wholesale and professional services. New York State and New York City income tax in payroll, and sales tax nexus across the states you ship to.' },
      { name: 'Los Angeles', note: 'California, with e-commerce, apparel, import and entertainment. California sales tax districts and state payroll taxes.' },
      { name: 'Chicago', note: 'Illinois, with distribution, manufacturing and food. Warehouse management and multi-state sales tax.' },
      { name: 'Houston', note: 'Texas, with energy, petrochemicals and logistics. No state income tax in payroll; field service and equipment maintenance.' },
      { name: 'Miami', note: 'Florida, with import and export to Latin America. Multi-currency sales and no state income tax in payroll.' },
      { name: 'Dallas', note: 'Texas, with distribution, finance and head offices. Multi-company and consolidation.' },
      { name: 'Atlanta', note: 'Georgia, with logistics hubs and head offices. Warehouse routes and ACH vendor payments.' },
      { name: 'San Francisco', note: 'California, with technology and subscription businesses. Recurring invoicing, revenue recognition and multi-state sales tax.' },
      { name: 'Seattle', note: 'Washington State, with technology, e-commerce and trade through the port. No state income tax, but Washington\'s own business taxes.' },
    ],
  },

  canada: {
    capital: 'Ottawa',
    time: 'Six time zones. Toronto, Ottawa and Montreal are on Eastern Time, ten hours behind Lahore in winter. Calgary and Edmonton are on Mountain Time, Vancouver on Pacific Time.',
    workWeek: 'Monday to Friday.',
    languages: 'English and French. In Quebec, French is required on commercial documents.',
    intro: 'Sales tax is a provincial question in Canada. Ontario charges a single HST, British Columbia adds its PST alongside the federal GST, Quebec adds QST, and Alberta charges GST alone. The province of each customer decides the tax line on the invoice.',
    cities: [
      { name: 'Toronto', note: 'Ontario and the largest business centre. HST on sales, T4 payroll slips and multi-company books.' },
      { name: 'Vancouver', note: 'British Columbia and the Pacific port. GST plus BC PST, and import costs through the port.' },
      { name: 'Montreal', note: 'Quebec. GST plus QST on invoices, French language documents and Quebec\'s own payroll deductions.' },
      { name: 'Calgary', note: 'Alberta, with energy and head offices. GST only on sales; field service and equipment maintenance.' },
      { name: 'Ottawa', note: 'The capital, in Ontario, with government suppliers and technology. HST and project billing.' },
      { name: 'Edmonton', note: 'Alberta, with energy services, construction and distribution. GST only, and project costing.' },
    ],
  },

  australia: {
    capital: 'Canberra',
    time: 'Three main time zones. Sydney and Melbourne are five hours ahead of Lahore in winter and six in the southern summer; Brisbane stays five hours ahead all year; Perth is three hours ahead. Our morning is the Australian afternoon.',
    workWeek: 'Monday to Friday.',
    languages: 'English.',
    intro: 'GST, BAS and Single Touch Payroll are national. Payroll tax is not: each state sets its own threshold and rate, so a company with staff in New South Wales and Victoria files payroll tax twice.',
    cities: [
      { name: 'Sydney', note: 'New South Wales and the largest business centre. GST, BAS, STP Phase 2 and NSW payroll tax.' },
      { name: 'Melbourne', note: 'Victoria, with manufacturing, retail and services. Victorian payroll tax and SuperStream contributions.' },
      { name: 'Brisbane', note: 'Queensland, with construction, mining services and logistics. No daylight saving, so the time gap stays the same all year.' },
      { name: 'Perth', note: 'Western Australia, with mining and resources. The closest Australian city to Lahore by time, three hours ahead. Maintenance and field service.' },
      { name: 'Adelaide', note: 'South Australia, with defence, wine and manufacturing. Lot tracking and project costing.' },
      { name: 'Gold Coast', note: 'Queensland, with tourism, retail and construction. POS and hospitality flows.' },
    ],
  },

  malaysia: {
    capital: 'Kuala Lumpur',
    time: 'Malaysia Time, UTC+8, no daylight saving. Malaysia is three hours ahead of Lahore.',
    workWeek: 'Monday to Friday in most states. A few states keep a Friday and Saturday weekend, so check the branch calendar.',
    languages: 'Malay is official. English is common in business, and Chinese and Tamil appear on customer documents.',
    intro: 'MyInvois e-invoicing and SST are federal, but Sarawak also levies its own state sales tax, and East Malaysia has its own labour ordinances. A group with a Kuching branch has more to configure than one based only on the peninsula.',
    cities: [
      { name: 'Kuala Lumpur', note: 'The capital and the main business centre. MyInvois e-invoicing, SST and multi-company books.' },
      { name: 'Petaling Jaya', note: 'Selangor, next to Kuala Lumpur, with head offices, technology and manufacturing.' },
      { name: 'Johor Bahru', note: 'Johor, on the border with Singapore. Cross-border trade means SGD and MYR pricing in the same company.' },
      { name: 'Penang', note: 'An electronics and semiconductor manufacturing centre. Serial numbers, quality and export documents.' },
      { name: 'Shah Alam', note: 'Selangor\'s capital, with automotive and industrial estates. Manufacturing and warehouse management.' },
      { name: 'Ipoh', note: 'Perak, with manufacturing, food and trade. Lean Sales, Inventory and Accounting setups.' },
      { name: 'Kuching', note: 'Sarawak, so the Sarawak state sales tax and the Sarawak labour ordinance apply on top of the federal rules.' },
    ],
  },
};
