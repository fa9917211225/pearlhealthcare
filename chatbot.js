/*
 * Pearl chat assistant
 * A small FAQ assistant for the Pearl Healthcare and Pearl International websites.
 * It answers only from facts printed on the sites. It has no server, sends nothing
 * anywhere, and hands anything it does not know to the team by email.
 *
 * Use:  <script src="chatbot.js" data-site="healthcare" defer></script>
 *       <script src="chatbot.js" data-site="international" defer></script>
 *
 * To change an answer, edit its text in the SITES section below. To add a question,
 * add one intent(...) line: an id, a label, the words to listen for, and the answer.
 */
(function () {
  'use strict';

  var SCRIPT = (typeof document !== 'undefined' && document.currentScript) || null;
  var EMAIL = 'pearlnonwovens@gmail.com';
  var TEL = '+917252020252';
  var PHONE = '+91 72520 20252';
  var MAPS = 'https://www.google.com/maps/search/?api=1&query=29.142881,78.938813';
  var HEALTHCARE_URL = 'https://fa9917211225.github.io/pearlhealthcare/';
  var INTERNATIONAL_URL = 'https://pearlnonwovens.github.io/';

  /* ------------------------------------------------------------------ *
   * Helpers for writing intents
   *   id      short name, used by quick-reply buttons
   *   label   text of the quick-reply button
   *   p       words to listen for (regular-expression text, matched at the
   *           start of a word). Use [text, weight] for a stronger match.
   *   a       the answer. Plain lines are paragraphs, "- " lines are bullets.
   *   o       options: links, chips, mail, cap, w, short
   * ------------------------------------------------------------------ */
  function intent(id, label, p, a, o) {
    var x = o || {};
    x.id = id; x.label = label; x.p = p; x.a = a;
    return x;
  }

  /* ----------------- shared: greetings, thanks, help ----------------- */
  function common(chips) {
    return [
      intent('greet', 'Hello', ['hi+( |$)', 'hello', 'hey+( |$)', 'namaste', 'namaskar', 'good (morning|afternoon|evening)', 'hola'],
        ['Hello! Ask me a question, or choose one of the buttons below.'],
        { w: 3, short: 4, chips: chips, nolabel: true }),
      intent('help', 'What can you answer?', ['help', 'what can you', 'menu', 'options', 'topics', 'what do you know'],
        ['I can answer questions about what we make, how to get a quote or sample, where we are and how to reach us. If I do not know something, I will not guess: I will pass you to our team.'],
        { w: 2.5, chips: chips }),
      intent('thanks', 'Thanks', ['thank', 'thanx', 'thx', 'shukriya', 'dhanyavad', 'dhanyawad'],
        ['You are welcome. Is there anything else you would like to know?'],
        { w: 3, short: 6, chips: chips, nolabel: true }),
      intent('ok', 'OK', ['(ok|okay|k|fine|great|cool|nice|good|got it|alright|accha|theek hai|thik hai)( |$)'],
        ['Great. Is there anything else I can help with?'],
        { w: 3, short: 3, chips: chips, nolabel: true }),
      intent('bye', 'Bye', ['bye', 'goodbye', 'see you', 'alvida', 'take care'],
        ['Thank you for visiting. If you need a quote, you can write to us any time.'],
        { w: 3, short: 4, mail: true, nolabel: true })
    ];
  }

  /* ================================================================== *
   * PEARL HEALTHCARE  (Kashipur: masks, bed linen, personal care, bags)
   * ================================================================== */
  var healthcare = {
    id: 'healthcare',
    name: 'Pearl Healthcare',
    title: 'Tauri',
    sub: 'Pearl Healthcare assistant',
    nudge: 'May I help you?',
    greeting: 'Hello! I am Tauri, the Pearl Healthcare assistant. I can tell you about our masks, bed linen, personal care products and carry bags, and how to get a quote or a sample.',
    start: ['products', 'quote', 'sample', 'location'],
    mailSubject: 'Enquiry from the Pearl Healthcare website',
    theme: { accent: '#0C7580', dark: '#0E3A5C', soft: '#F1F8FA', line: '#D5E5EB', ink: '#1C2B36', muted: '#4E6576', warm: '#F4B740', font: 'Poppins, system-ui, -apple-system, Segoe UI, Roboto, sans-serif' },
    vocab: ['quotation', 'sample', 'sanitary', 'napkin', 'bedsheet', 'pillow', 'delivery', 'minimum', 'certificate', 'location', 'address', 'contact', 'careers', 'products', 'price', 'masks', 'surgical', 'amazon', 'hospital', 'waxing', 'curtain', 'quilt', 'payment', 'wholesale', 'recycling', 'founder', 'vacancy', 'disposable', 'enquiry', 'nursing', 'carry'],
    intents: [].concat(common(['products', 'quote', 'sample', 'location']), [
      intent('who_bot', 'Who is Tauri?', ['your name', 'who are you', 'what are you', 'are you (a )?(bot|robot|ai|human|real|person|machine)', 'who am i (talking|chatting)', 'tauri', 'name of (the )?bot', 'bot( |$)', 'robot', 'chatbot'],
        ['I am Tauri, the website assistant for Pearl Healthcare. I am an automatic program, not a person, and I answer from the information on this website.',
          'I am named after T Tauri, a very young star in the Milky Way. If you would like to speak to a person, please call or email our team.'],
        { w: 3.5, mail: true, chips: ['about', 'contact'], nolabel: false }),
      intent('n95', 'N95 masks', ['n ?95', 'kn ?95', 'ffp ?[123]', 'respirator'],
        ['The website does not list an N95 mask. Our masks are the 3-ply Type IIR, the 4-ply industrial and the 2-ply pollution mask.',
          'If you need something else, tell our team what you need and they will reply directly.'],
        { w: 3, mail: true, chips: ['masks', 'quote'] }),
      intent('mask_layers', 'Inside the 3-ply mask', ['layer', 'melt ?blown', 'filter', 'filtration', 'bfe', 'inside'],
        ['The 3-ply surgical mask, Type IIR, has three layers:',
          '- Outer layer: splash barrier',
          '- Middle layer: melt-blown filter',
          '- Inner layer: soft on skin',
          'Bacterial filtration is 98% or higher.'],
        { w: 2, links: [['See the mask layers', '#masks']], chips: ['masks', 'sample', 'quote'] }),
      intent('masks', 'Face masks', ['mask', 'ppe', 'surgical', 'type ?iir', '[234][ -]?ply', 'ear ?loop', 'pollution', 'dust'],
        ['We make three masks:',
          '- 3-ply surgical mask, Type IIR: spunbond, melt-blown and spunbond layers. Bacterial filtration 98% or higher, splash resistant.',
          '- 4-ply industrial mask: spunbond, active filter, melt-blown and spunbond layers. Built for industrial use.',
          '- 2-ply pollution mask: two spunbond layers for daily dust protection, with soft elastic ear loops.'],
        { cap: 1.2, links: [['See face masks', '#masks']], chips: ['mask_layers', 'sample', 'quote'] }),
      intent('linen', 'Disposable bed linen', ['bed ?sheet', 'bed ?linen', 'linen', 'pillow', 'quilt', 'curtain', 'disposable bed', 'berth', 'blanket', 'bed cover'],
        ['Disposable bed linen for hospitals, hotels, spas and trains:',
          '- Bedsheets: fluid-resistant bed covers that also act as a dust-mite barrier',
          '- Pillows and pillow covers: soft, breathable and kind to skin',
          '- Quilts and quilt covers: soft-touch quilting for overnight travel and isolation wards',
          '- Curtains: non-woven curtains for institutional use'],
        { cap: 1.2, links: [['See bed linen', '#linen']], chips: ['who', 'sample', 'quote'] }),
      intent('care', 'Personal care', ['sanitary', 'sanitry', 'napkin', 'pads?( |$)', 'period', 'maternity', 'breast', 'nursing', 'waxing', 'wax( |$)', 'personal care', 'hygiene product'],
        ['Personal care products:',
          '- Sanitary napkins: sizes S, M, L and XL, in normal day, overnight, heavy flow and maternity types',
          '- Nursing breast pads: sizes S, M, L and XL, curved, thin and breathable, with two anti-slip adhesive strips',
          '- Waxing strips: high tensile non-woven fabric that does not tear or stretch, single use'],
        { cap: 1.2, links: [['See personal care', '#care']], chips: ['sample', 'quote', 'who'] }),
      intent('bags', 'Carry bags', ['bags?( |$)', 'thaila', 'carry', 'w ?cut', 'd ?cut', 'loop handle', 'tote', 'shopping', 'gusset', 'bag builder'],
        ['We make non-woven carry bags in your size, weight and colour, printed with your brand:',
          '- W-cut bag: vest-style bag for grocery and daily retail',
          '- D-cut bag: punched handle and a flat face for printing',
          '- Loop handle bag: stitched or sealed handles with a gusset, for heavier goods',
          'The bag builder on the products page estimates how many bags you get from a kilogram of fabric.'],
        { cap: 1.2, links: [['Open the bag builder', '#bags']], chips: ['bag_rules', 'custom', 'quote'] }),
      intent('bag_rules', 'Bag rules (60 GSM)', ['60 ?gsm', 'gsm', 'plastic', 'ban( |$)', 'rules?( |$)', 'law', 'legal', 'notification', 'government', 'micron'],
        ['Under India\'s plastic waste rules, non-woven carry bags must be at least 60 GSM, so our bag builder starts at 60. Some states add their own limits.',
          'The Uttarakhand and Central Government notifications are linked in the Carry bags section of the products page.'],
        { w: 2.5, links: [['See the rules', '#bags']], chips: ['bags', 'quote'] }),
      intent('pp_price', 'Price trend', ['pp ?1350', '1350', 'iocl', 'plastemart', 'pp price', 'polypropylene price', 'raw material price', 'price (trend|history|list)', 'haridwar'],
        ['We publish a price trend for our spun bonded non woven fabric on the website. The prices are for Premium Plus Quality.',
          'The page shows the rate in rupees per tonne (MT), GST extra, with history. Please confirm the current rate with our team before you order.'],
        { w: 3.5, links: [['See the price trend', '#prices']], chips: ['fabric', 'quote'] }),
      intent('price', 'Prices', ['price', 'pricing', 'rates?( |$)', 'cost', 'how much', 'kitne', 'kitna', 'daam', 'dam( |$)', 'kimat', 'keemat', 'bhav', 'charges?', 'discount', 'cheap', 'rate list'],
        ['Prices depend on quantity, so we quote each order. Sizes, pack quantities and prices are confirmed with your quote.',
          'Tell us the product and how much you need: add items to your quote list on the Get a quote page, or email us.'],
        { w: 2, links: [['Get a quote', '#quote']], mail: true, chips: ['sample', 'moq', 'buy'] }),
      intent('moq', 'Minimum order', ['minimum', 'minimun', 'moq', 'min ?order', 'least', 'smallest', 'how many (pieces|pcs|units|cartons)', 'kam se kam', 'trial order'],
        ['The website does not state a minimum order quantity, and I do not want to guess one.',
          'Tell us the product and how much you need, and our team will confirm what is possible with your quote.'],
        { w: 3, mail: true, links: [['Get a quote', '#quote']], chips: ['buy', 'sample'] }),
      intent('sample', 'Ask for a sample', ['sample', 'namuna', 'trial', 'test (piece|pack|product)', 'try before'],
        ['Yes, you can ask for a sample to check the material and finish before you order.',
          'Use the Ask for a sample button, or email us with the product you want to check. I cannot say here whether samples are free, so our team will confirm that when they reply.'],
        { w: 2.5, mail: true, links: [['Ask for a sample', '#quote']], chips: ['quote', 'moq'] }),
      intent('quote', 'Get a quote', ['quot', 'enquir', 'inquir', 'order', 'bulk', 'wholesale', 'tender', 'requirement', 'rate list', 'rfq'],
        ['This is how ordering works:',
          '1. Tell us the product and quantity. Add items to your quote list, or call us.',
          '2. Ask for a sample to check the material and finish before you order.',
          '3. Get your price. Prices depend on quantity, so we quote each order.',
          'You can call us on ' + PHONE + ' or email ' + EMAIL + '.'],
        { w: 2, links: [['Get a quote', '#quote']], mail: true, chips: ['sample', 'moq', 'delivery'] }),
      intent('buy', 'Buy small packs', ['amazon', 'small pack', 'buy', 'purchase', 'online', 'retail', 'single (piece|pack)', 'one piece', 'few pieces', 'personal use', 'home use', 'for myself'],
        ['For small packs, buy on Amazon.in. Items marked On Amazon.in in our Amazon store page are paid for and tracked on Amazon.',
          'For anything else, or for bulk orders, ask us for a quote.'],
        { w: 2, links: [['See the Amazon store', '#store'], ['Get a quote', '#quote']], chips: ['quote', 'products'] }),
      intent('who', 'Who we supply', ['hospital', 'clinic', 'hotel', 'spa( |$)', 'factory', 'factories', 'salon', 'shop', 'brand', 'supply', 'customer', 'industr', 'who (buys|uses)', 'travel', 'train'],
        ['We supply:',
          '- Hospitals and clinics: surgical masks, bedsheets, pillow covers and quilt covers that are used once, so there is no laundry',
          '- Hotels, spas and travel: disposable bed linen, pillows and quilts for quick room and berth turnaround',
          '- Factories: 3-ply masks for food lines, packing floors and paper mills',
          '- Shops and brands: printed non-woven carry bags in your size, weight and colour',
          '- Salons: tear-resistant non-woven waxing strips'],
        { cap: 1.2, chips: ['quote', 'sample', 'products'] }),
      intent('custom', 'Custom printing', ['custom', 'private label', 'oem', 'own brand', 'your brand', 'logo', 'print', 'branding', 'personali[sz]'],
        ['Yes, for carry bags: we print them with your brand, in your size, weight and colour.',
          'For other products, tell us what you need and our team will say what is possible.'],
        { w: 2, mail: true, links: [['Open the bag builder', '#bags']], chips: ['bags', 'quote'] }),
      intent('certs', 'Certificates', ['certif', 'iso( |$)', 'bis( |$)', 'ce ?mark', 'fda', 'licen[cs]e', 'test report', 'nabl', 'sitra', 'approv', 'standard', 'complian', 'document'],
        ['I do not have certificate or test report details to share here, and I do not want to guess.',
          'Tell us the product and which document you need, and our team will reply directly.'],
        { w: 2.5, mail: true, chips: ['masks', 'quote'] }),
      intent('delivery', 'Delivery', ['deliver', 'delivary', 'delevery', 'shipping', 'ship( |$)', 'dispatch', 'lead time', 'transport', 'courier', 'freight', 'how long', 'pan india', 'all india', 'logistic', 'kab tak'],
        ['We do not list delivery times on the website, so I cannot promise one here.',
          'Tell us the product, the quantity and your city, and our team will confirm the delivery time with your quote.'],
        { w: 2.5, mail: true, links: [['Get a quote', '#quote']], chips: ['quote', 'moq'] }),
      intent('terms', 'Payment and other terms', ['payment', 'pay( |$)', 'credit', 'advance', 'upi', 'terms', 'invoice', 'gst', 'dealer', 'distribut', 'reseller', 'franchise', 'export', 'capacity', 'per month', 'working hours', 'timing', 'open (on|today|now)', 'sunday', 'holiday'],
        ['I do not have that detail on the website, and I do not want to guess.',
          'Please ask our team and they will answer directly.'],
        { w: 2.5, mail: true, chips: ['contact', 'quote'] }),
      intent('location', 'Where are you?', ['where are you', 'address', 'located', 'location', 'kahan', 'kaha( |$)', 'pata( |$)', 'map( |$)', 'visit', 'direction', 'factory address', 'plant', 'office', 'kashipur', 'uttarakhand'],
        ['Our unit is at Plot 402A, Shree Developer Industrial Area, Mahuakheraganj, Aliganj Road, Kashipur, Uttarakhand 244713.'],
        { w: 2, links: [['Open in Google Maps', MAPS]], chips: ['contact', 'quote'] }),
      intent('contact', 'Phone and email', ['phone', 'call( |$)', 'number', 'contact', 'e ?mail', 'mail( |$)', 'whatsapp', 'talk', 'speak', 'human', 'person', 'representative', 'salesman', 'sales', 'mobile', 'baat', 'sampark', 'reach you'],
        ['You can reach us here:',
          '- Phone: ' + PHONE,
          '- Email: ' + EMAIL,
          'The website does not list a WhatsApp number, so please call or email.'],
        { w: 2, mail: true, links: [['Call ' + PHONE, 'tel:' + TEL]], chips: ['location', 'quote'] }),
      intent('careers', 'Careers', ['career', 'job', 'vacanc', 'hiring', 'recruit', 'resume', 'cv( |$)', 'opening', 'naukri', 'internship', 'trainee', 'apply', 'work (for|with|at)'],
        ['Current openings are listed on the Careers page. To apply, email your resume to ' + EMAIL + ' with the role in the subject line.'],
        { w: 3, links: [['See openings', '#careers']], chips: ['about', 'contact'], applyMail: true }),
      intent('about', 'About us', ['about', 'founder', 'owner', 'rafat', 'history', 'since', 'start( |ed)', 'began', 'establish', 'founded', 'proprietor', 'company', 'story', 'woman', 'women', 'mission', 'values'],
        ['Pearl Healthcare is a privately owned proprietorship in Kashipur, Uttarakhand. It began in 2021 and is led by its founder, Smt. Rafat Abrar, a woman entrepreneur.',
          'We make non-woven products for healthcare, hygiene, hospitality and packaging.'],
        { w: 2, links: [['Read about us', '#about']], chips: ['products', 'contact'] }),
      intent('fabric', 'Fabric and Pearl International', ['fabric', 'raw material', 'pearl international', 'spun ?bond', 'polypropylene', 'non ?woven'],
        ['Pearl International makes the polypropylene non-woven fabric. Pearl Healthcare converts it into finished goods.'],
        { cap: 1.5, links: [['Visit Pearl International', INTERNATIONAL_URL]], chips: ['recycling', 'products'] }),
      intent('recycling', 'Recycling', ['recycl', 'scrap', 'pellet', 'environment', 'sustainab', 'eco ?friendly', 'reprocess', 'waste'],
        ['Clean trimmings go back to be reprocessed into pellets, and we keep looking for ways to waste less.',
          'You can watch how it is made in the videos on the products page.'],
        { w: 2.5, links: [['See how it is made', '#products']], chips: ['fabric', 'products'] }),
      intent('products', 'What we make', ['product', 'what do you (make|sell|have|offer|manufacture)', 'range', 'catalog', 'list of', 'kya banate', 'kya bechte', 'items?( |$)', 'manufactur', 'saman'],
        ['We make four product lines at our unit in Kashipur:',
          '- Face masks: 3-ply Type IIR, 4-ply industrial and 2-ply pollution masks',
          '- Disposable bed linen: bedsheets, pillows, pillow covers, quilts, quilt covers and curtains',
          '- Personal care: sanitary napkins, nursing breast pads and waxing strips',
          '- Carry bags: W-cut, D-cut and loop handle bags, printed with your brand'],
        { w: 1.5, links: [['See all products', '#products']], chips: ['masks', 'linen', 'care', 'bags'] })
    ]),
    fallback: ['I do not have an answer to that on the website, and I would rather not guess.',
      'Our team can answer it directly. You can also try one of these:']
  };

  /* ================================================================== *
   * PEARL INTERNATIONAL  (Kashipur: PP spun bonded non woven fabric)
   * ================================================================== */
  var international = {
    id: 'international',
    name: 'Pearl International',
    title: 'Tauri',
    sub: 'Pearl International assistant',
    nudge: 'May I help you?',
    greeting: 'Hello! I am Tauri, the Pearl International assistant. I can tell you about our non woven fabric and bags, the widths and weights we make, and how to ask for a quote.',
    start: ['products', 'specs', 'quote', 'location'],
    mailSubject: 'Enquiry from the Pearl International website',
    theme: { accent: '#1220E0', dark: '#0B1535', soft: '#F3F6FB', line: '#CFD8E8', ink: '#0B1535', muted: '#44557A', warm: '#E9A91F', font: '"Instrument Sans", system-ui, -apple-system, Segoe UI, Roboto, sans-serif' },
    vocab: ['quotation', 'sample', 'fabric', 'hydrophilic', 'hydrophobic', 'laminated', 'packaging', 'industrial', 'delivery', 'minimum', 'certificate', 'location', 'address', 'contact', 'products', 'price', 'width', 'weight', 'colour', 'wholesale', 'enquiry', 'tote'],
    intents: [].concat(common(['products', 'specs', 'quote', 'location']), [
      intent('who_bot', 'Who is Tauri?', ['your name', 'who are you', 'what are you', 'are you (a )?(bot|robot|ai|human|real|person|machine)', 'who am i (talking|chatting)', 'tauri', 'name of (the )?bot', 'bot( |$)', 'robot', 'chatbot'],
        ['I am Tauri, the website assistant for Pearl International. I am an automatic program, not a person, and I answer from the information on this website.',
          'I am named after T Tauri, a very young star in the Milky Way. If you would like to speak to a person, please call or email our team.'],
        { w: 3.5, mail: true, chips: ['about', 'contact'], nolabel: false }),
      intent('hydro', 'Hygiene fabric', ['hydrophilic', 'hydrophobic', 'hygiene', 'absorb', 'water[ -]?(repel|proof|resist)', 'diaper', 'napkin', 'sanitary'],
        ['We make hygiene fabric in two types:',
          '- Hydrophilic: water-absorbing',
          '- Hydrophobic: water-repelling'],
        { w: 2.5, links: [['See hygiene fabric', 'hygiene-non-woven-fabric.html']], chips: ['specs', 'quote'] }),
      intent('industrial', 'Industrial fabric', ['industrial', 'filter', 'car seat', 'seat cover', 'handle'],
        ['Industrial fabric for filters, car seat covers and bag handles, from a 10 mm strip to a 63 inch roll.'],
        { w: 2, cap: 2, links: [['See industrial widths', 'industrial-non-woven-fabric.html']], chips: ['specs', 'quote'] }),
      intent('packaging', 'Packaging fabric', ['packag', 'ready[ -]?cut', 'cut sheet', 'wrap'],
        ['Packaging fabric for wrapping and packing goods: plain or film-laminated fabric, and ready-cut sheets.'],
        { w: 2, cap: 2, links: [['See packaging fabric', 'packaging-non-woven-fabric.html']], chips: ['specs', 'quote'] }),
      intent('bags', 'Non woven bags', ['bags?( |$)', 'thaila', 'd ?cut', 'w ?cut', 'box tote', 'tote', 'carry', 'hand ?made', 'machine ?made', ['bag.*size|size.*bag', 3]],
        ['We make non woven bags in D-cut, W-cut and box tote styles, hand made or machine made.',
          'There are ten standard D-cut bag sizes.'],
        { w: 1.5, cap: 3, links: [['See bags', 'non-woven-bags.html']], chips: ['specs', 'quote'] }),
      intent('specs', 'Widths and weights', ['width', 'size', 'gsm', 'weight', 'thick', 'colou?r', 'roll', 'inch', 'mm( |$)', 'spec', 'laminat', 'film'],
        ['What we make, as listed on the website:',
          '- Widths: 10 mm to 63 inches',
          '- Weights: 15 to 135 GSM',
          '- Form: rolls and sheets, plain or film-laminated',
          '- Colours: selected by the customer'],
        { w: 2, cap: 2.5, links: [['See fabric rolls', 'non-woven-fabric-rolls.html']], chips: ['products', 'quote'] }),
      intent('moq', 'Minimum order', ['minimum', 'minimun', 'moq', 'min ?order', 'least', 'smallest', 'how many (kg|tons?|tonnes?|rolls)', 'kam se kam'],
        ['The website does not state a minimum order quantity, and I do not want to guess one.',
          'Tell us the fabric, width, weight and quantity, and our team will confirm what is possible.'],
        { w: 3, mail: true, chips: ['quote', 'specs'] }),
      intent('price', 'Prices', ['price', 'pricing', 'rates?( |$)', 'cost', 'how much', 'kitne', 'kitna', 'daam', 'kimat', 'bhav', 'charges?', 'discount', 'cheap'],
        ['Prices are not listed on the website. Tell us the fabric, width, weight (GSM) and quantity, and we will send you a quote.'],
        { w: 2, mail: true, links: [['Request a quote', 'contact.html']], chips: ['specs', 'moq'] }),
      intent('sample', 'Samples', ['sample', 'namuna', 'trial', 'test (piece|roll)'],
        ['The website does not say whether samples are available, so I cannot promise one here.',
          'Tell us the fabric, width, weight (GSM) and the quantity you want to check, and our team will reply.'],
        { w: 2.5, mail: true, links: [['Contact page', 'contact.html']], chips: ['quote', 'specs'] }),
      intent('quote', 'Get a quote', ['quot', 'enquir', 'inquir', 'order', 'buy', 'purchase', 'bulk', 'wholesale', 'tender', 'requirement', 'rfq'],
        ['To get a quote, tell us the fabric or bag you need, the width, the weight (GSM) and the quantity. The Contact page builds a message that you send by email.',
          'You can also call us on ' + PHONE + ' or email ' + EMAIL + '.'],
        { w: 2, mail: true, links: [['Request a quote', 'contact.html']], chips: ['specs', 'moq', 'delivery'] }),
      intent('certs', 'Certificates', ['certif', 'iso( |$)', 'bis( |$)', 'test report', 'nabl', 'approv', 'standard', 'complian', 'quality'],
        ['I do not have certificate or test report details to share here, and I do not want to guess.',
          'Tell us the product and which document you need, and our team will reply directly.'],
        { w: 2.5, mail: true, chips: ['quote', 'contact'] }),
      intent('delivery', 'Delivery', ['deliver', 'delivary', 'delevery', 'shipping', 'ship( |$)', 'dispatch', 'lead time', 'transport', 'courier', 'freight', 'how long', 'logistic', 'export'],
        ['We do not list delivery times or shipping terms on the website, so I cannot promise any here.',
          'Tell us the product, the quantity and your location, and our team will confirm with your quote.'],
        { w: 2.5, mail: true, chips: ['quote', 'moq'] }),
      intent('terms', 'Payment and other terms', ['payment', 'pay( |$)', 'credit', 'advance', 'upi', 'terms', 'invoice', 'dealer', 'distribut', 'reseller', 'capacity', 'per month', 'working hours', 'timing', 'sunday', 'holiday'],
        ['I do not have that detail on the website, and I do not want to guess.',
          'Please ask our team and they will answer directly.'],
        { w: 2.5, mail: true, chips: ['contact', 'quote'] }),
      intent('gst', 'GST and IEC numbers', ['gst', 'gstin', 'iec', 'import export', 'tax id'],
        ['GSTIN: 05AAJFP2138F1ZH', 'Import Export Code (IEC): 0507010795', 'These are the numbers shown in the footer of this website.'],
        { w: 3, chips: ['contact', 'location'] }),
      intent('healthcare', 'Masks and bed linen', ['mask', 'bed ?sheet', 'bed ?linen', 'pillow', 'quilt', 'hospital', 'sanitary', 'napkin', 'waxing', 'finished (goods|product)'],
        ['Finished goods such as masks, disposable bed linen, personal care products and printed carry bags are made by Pearl Healthcare, which turns our fabric into finished goods.'],
        { w: 1.6, cap: 2, links: [['Visit Pearl Healthcare', HEALTHCARE_URL]], chips: ['products', 'quote'] }),
      intent('location', 'Where are you?', ['where are you', 'address', 'located', 'location', 'kahan', 'kaha( |$)', 'pata( |$)', 'map( |$)', 'visit', 'direction', 'factory', 'plant', 'office', 'kashipur', 'uttarakhand'],
        ['Our factory and office are at Plot No 33, Nand Nagar Industrial Estate, Mahuwakhera Gunj, Aliganj Road, Kashipur 244713, Uttarakhand, India.'],
        { w: 2, links: [['Contact page', 'contact.html']], chips: ['contact', 'quote'] }),
      intent('contact', 'Phone and email', ['phone', 'call( |$)', 'number', 'contact', 'e ?mail', 'mail( |$)', 'whatsapp', 'talk', 'speak', 'human', 'person', 'representative', 'sales', 'mobile', 'baat', 'sampark', 'reach you'],
        ['You can reach us here:',
          '- Phone: ' + PHONE,
          '- Email: ' + EMAIL,
          'The website does not list a WhatsApp number, so please call or email.'],
        { w: 2, mail: true, links: [['Call ' + PHONE, 'tel:' + TEL], ['Contact page', 'contact.html']], chips: ['location', 'quote'] }),
      intent('careers', 'Careers', ['career', 'job', 'vacanc', 'hiring', 'recruit', 'resume', 'cv( |$)', 'opening', 'naukri', 'internship', 'trainee', 'apply', 'work (for|with|at)'],
        ['No job openings are listed on this website. Pearl Healthcare, which turns our fabric into finished goods, lists its current openings on its Careers page.'],
        { w: 3, links: [['See Pearl Healthcare careers', HEALTHCARE_URL + '#careers']], chips: ['contact'] }),
      intent('about', 'About us', ['about', 'history', 'since', 'start( |ed)', 'began', 'establish', 'founded', 'company', 'story', 'experience', 'years'],
        ['Pearl International is a manufacturer of non woven fabric and bags in Kashipur, Uttarakhand, India. We have been manufacturing since 2006.'],
        { w: 2, links: [['About us', 'about.html']], chips: ['products', 'contact'] }),
      intent('trader', 'Manufacturer or trader?', ['trader', 'manufacturer or', 'are you (a )?manufactur', 'maker', 'direct from', 'middleman'],
        ['We are the manufacturer. Questions about weight, width or colour go to the people who make it, and you can buy the roll, the sheet or the finished bag from the same supplier.'],
        { w: 3, chips: ['products', 'quote'] }),
      intent('whatis', 'What is non woven fabric?', ['what is (a |the )?(non ?woven|pp|spun)', 'spun ?bond', 'polypropylene', 'loom', 'how is it made', 'how (do|are) you make'],
        ['Non woven fabric is a cloth-like sheet made from plastic fibres. The fibres are laid down in a web and joined with heat, instead of being woven on a loom. We use polypropylene, and the process is called spun bonding.',
          'It is light but strong for its weight, it does not fray, and it comes in many weights and colours. You choose how it behaves with water: it can soak water in, push it away, or be sealed with a film.'],
        { w: 3, chips: ['products', 'hydro'] }),
      intent('industries', 'Where is it used?', ['industr', 'who uses', 'where is it used', 'applications?', 'use case', 'used for', 'used in', 'automotive', 'filtration', 'retail'],
        ['Our fabric goes into hygiene products, packaging, filters (RO and air filters), car seat covers, bag handles, and carry bags for shops.'],
        { w: 2, links: [['See industries', 'industries.html']], chips: ['products', 'quote'] }),
      intent('products', 'What we make', ['product', 'what do you (make|sell|have|offer|manufacture)', 'range', 'catalog', 'list of', 'kya banate', 'kya bechte', 'fabric', 'non ?woven', 'pp( |$)', 'polypropylene', 'spun ?bond', 'items?( |$)', 'manufactur', 'saman'],
        ['We make PP (polypropylene) spun bonded non woven fabric and bags:',
          '- Fabric in rolls and sheets, plain or film-laminated',
          '- Hygiene fabric, water-absorbing (hydrophilic) and water-repelling (hydrophobic)',
          '- Packaging fabric and ready-cut sheets',
          '- Industrial fabric for filters, car seat covers and bag handles',
          '- Non woven bags: D-cut, W-cut and box tote, hand made or machine made'],
        { w: 1.5, cap: 2, links: [['See all products', 'products.html']], chips: ['specs', 'hydro', 'bags', 'quote'] })
    ]),
    fallback: ['I do not have an answer to that on the website, and I would rather not guess.',
      'Our team can answer it directly. You can also try one of these:']
  };

  var SITES = { healthcare: healthcare, international: international };

  /* ------------------------------------------------------------------ *
   * Matching engine
   * ------------------------------------------------------------------ */
  function norm(s) {
    return ' ' + String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  }

  function compile(site) {
    if (site._ready) return site;
    site.byId = {};
    site.intents.forEach(function (it, i) {
      it.idx = i;
      site.byId[it.id] = it;
      var w = it.w || 1;
      it.re = it.p.map(function (p) {
        var pat = typeof p === 'string' ? p : p[0];
        return { rx: new RegExp('(?:^| )(?:' + pat + ')'), w: typeof p === 'string' ? w : p[1] };
      });
      it.cap = it.cap || 4;
    });
    site._ready = true;
    return site;
  }

  function lev(a, b) {
    var m = a.length, n = b.length, i, j, prev, cur, t;
    if (Math.abs(m - n) > 2) return 9;
    prev = []; for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur = [i];
      for (j = 1; j <= n; j++) {
        t = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + t);
      }
      prev = cur;
    }
    return prev[n];
  }

  function fixTypos(site, n) {
    var changed = false;
    var out = n.trim().split(' ').map(function (w) {
      if (w.length < 5) return w;
      var best = null, bd = 9;
      site.vocab.forEach(function (v) {
        var lim = v.length >= 8 ? 2 : 1;
        var d = lev(w, v);
        if (d > 0 && d <= lim && d < bd) { best = v; bd = d; }
      });
      if (best) { changed = true; return best; }
      return w;
    });
    return changed ? ' ' + out.join(' ') + ' ' : n;
  }

  function rank(site, n) {
    var nw = n.trim().split(' ').filter(Boolean).length, res = [];
    site.intents.forEach(function (it) {
      if (it.short && nw > it.short) return;
      var s = 0;
      it.re.forEach(function (r) { if (r.rx.test(n)) s += r.w; });
      if (s > 0) res.push({ it: it, s: Math.min(s, it.cap), idx: it.idx });
    });
    res.sort(function (a, b) { return (b.s - a.s) || (a.idx - b.idx); });
    return res;
  }

  /* returns { it: intent | null, second: intent | null } */
  function match(site, text) {
    compile(site);
    var n = norm(text.slice(0, 300));
    var r = rank(site, n);
    if (!r.length || r[0].s < 1) {
      var n2 = fixTypos(site, n);
      if (n2 !== n) r = rank(site, n2);
    }
    if (!r.length || r[0].s < 1) return { it: null, second: null };
    var second = null;
    for (var i = 1; i < r.length; i++) {
      if (r[i].s >= 1 && !r[i].it.nolabel) { second = r[i].it; break; }
    }
    return { it: r[0].it, second: second };
  }

  /* ------------------------------------------------------------------ *
   * Exports for testing in Node
   * ------------------------------------------------------------------ */
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SITES: SITES, match: match, compile: compile };
    return;
  }
  if (typeof document === 'undefined') return;

  /* ------------------------------------------------------------------ *
   * Widget (runs in the browser only)
   * ------------------------------------------------------------------ */
  var CSS = [
    ':host{all:initial;font-family:var(--f);color:var(--ink)}',
    '*,*::before,*::after{box-sizing:border-box}',
    '.fab{position:fixed;right:10px;bottom:0;z-index:90;width:112px;height:118px;padding:0;border:0;background:transparent;cursor:pointer;filter:drop-shadow(0 5px 7px rgba(11,21,53,.28));transform-origin:50% 100%;transition:transform .15s}',
    '.fab .st,.fab .sp{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}',
    '.fab .st{background:var(--av-full) center bottom/contain no-repeat;transition:opacity .25s}',
    '.fab .sp{overflow:hidden;opacity:0;transition:opacity .25s}',
    '.fab .sp i{position:absolute;left:0;top:0;height:100%;width:3000%;background:var(--sprite) 0 0/100% 100% no-repeat}',
    '.fab.play .st{opacity:0;transition:none}',
    '.fab.play .sp{opacity:1;transition:none}',
    '.fab.play .sp i{animation:sprite 3s steps(29) 1 forwards}',
    '.fab.play.out .st{opacity:1;transition:opacity .3s}',
    '.fab.play.out .sp{opacity:0;transition:opacity .3s}',
    '@keyframes sprite{from{transform:translateX(0)}to{transform:translateX(-96.6667%)}}',
    '.fab:hover{transform:scale(1.07)}',
    '.fab:active{transform:scale(.97)}',
    '.fab:focus-visible{border-radius:18px}',
    '.fab.wave{animation:wave 1.2s ease 1}',
    '@keyframes wave{0%,100%{transform:rotate(0)}15%{transform:rotate(-14deg)}35%{transform:rotate(12deg)}55%{transform:rotate(-9deg)}75%{transform:rotate(6deg)}}',
    'button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid var(--warm);outline-offset:2px}',
    '.panel{position:fixed;right:16px;bottom:126px;z-index:90;width:380px;max-width:calc(100vw - 24px);height:min(600px,calc(100vh - 150px));height:min(600px,calc(100dvh - 150px));display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:0 18px 50px rgba(14,58,92,.3);overflow:hidden;transform-origin:bottom right;animation:pop .18s ease-out}',
    '.panel[hidden]{display:none}',
    '@keyframes pop{from{opacity:0;transform:scale(.96) translateY(8px)}to{opacity:1;transform:none}}',
    '.top{display:flex;align-items:center;gap:11px;padding:13px 14px;background:var(--dark);color:#fff}',
    '.av{flex:none;width:48px;height:48px;border-radius:50%;background:#fff var(--av-head) center/cover no-repeat;border:2px solid #fff}',
    '.tt{flex:1;min-width:0}',
    '.tt b{display:block;font-weight:700;font-size:17px;line-height:1.2}',
    '.tt span{display:block;font-size:12px;opacity:.85;line-height:1.3}',
    '.x{flex:none;width:36px;height:36px;border:0;border-radius:50%;background:transparent;color:#fff;font-size:22px;line-height:1;cursor:pointer;display:grid;place-items:center}',
    '.x:hover{background:rgba(255,255,255,.16)}',
    '.log{flex:1;overflow-y:auto;padding:14px;background:var(--soft);display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth}',
    '.m{max-width:92%;padding:10px 13px;border-radius:14px;font-size:14.5px;line-height:1.5;overflow-wrap:anywhere}',
    '.m.b{position:relative;align-self:flex-start;max-width:calc(100% - 50px);margin-left:40px;background:#fff;border:1px solid var(--line);border-bottom-left-radius:4px}',
    '.m.b::before,.dots::before{content:"";position:absolute;left:-40px;top:0;width:30px;height:30px;border-radius:50%;background:#fff var(--av-head) center/cover no-repeat;border:1px solid var(--line)}',
    '.m.u{align-self:flex-end;background:var(--dark);color:#fff;border-bottom-right-radius:4px}',
    '.m p{margin:0 0 7px}',
    '.m p:last-child,.m ul:last-child,.m ol:last-child{margin-bottom:0}',
    '.m ul,.m ol{margin:2px 0 8px;padding-left:19px}',
    '.m li{margin:0 0 4px}',
    '.acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}',
    'a.btn{display:inline-flex;align-items:center;min-height:34px;padding:7px 13px;border-radius:999px;border:1.5px solid var(--accent);background:#fff;color:var(--accent);font:600 13px/1.2 var(--f);text-decoration:none}',
    'a.btn:hover{background:var(--soft)}',
    'a.btn.pri{background:var(--accent);color:#fff}',
    'a.btn.pri:hover{background:var(--dark);border-color:var(--dark)}',
    '.chips{align-self:flex-start;display:flex;flex-wrap:wrap;gap:6px;margin-left:40px}',
    'button.chip{min-height:34px;padding:7px 13px;border:1px solid var(--line);border-radius:999px;background:#fff;color:var(--dark);font:500 13px/1.2 var(--f);cursor:pointer}',
    'button.chip:hover{border-color:var(--accent);background:var(--soft)}',
    '.dots{position:relative;margin-left:40px;align-self:flex-start;display:flex;gap:4px;padding:12px 14px;background:#fff;border:1px solid var(--line);border-radius:14px;border-bottom-left-radius:4px}',
    '.dots i{width:7px;height:7px;border-radius:50%;background:var(--muted);opacity:.45;animation:blink 1s infinite}',
    '.dots i:nth-child(2){animation-delay:.15s}.dots i:nth-child(3){animation-delay:.3s}',
    '@keyframes blink{0%,60%,100%{opacity:.3}30%{opacity:1}}',
    'form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid var(--line);background:#fff}',
    'input{flex:1;min-width:0;height:44px;padding:0 15px;border:1.5px solid var(--line);border-radius:999px;font:16px/1.3 var(--f);color:var(--ink);background:#fff}',
    'input::placeholder{color:#5d7384}',
    'input:focus{border-color:var(--accent);outline:none}',
    'input:focus-visible{outline:3px solid var(--warm);outline-offset:1px}',
    '.send{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:var(--accent);color:#fff;cursor:pointer;display:grid;place-items:center}',
    '.send:hover{background:var(--dark)}',
    '.send svg{width:20px;height:20px}',
    '.foot{margin:0;padding:0 14px 10px;background:#fff;text-align:center;font-size:11.5px;line-height:1.4;color:var(--muted)}',
    '.nudge{position:fixed;right:116px;bottom:56px;z-index:90;max-width:220px;padding:10px 15px;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:0 8px 24px rgba(14,58,92,.24);font-size:15px;font-weight:600;line-height:1.3;color:var(--dark);animation:pop .2s ease-out}',
    '.nudge::after{content:"";position:absolute;right:-7px;bottom:15px;width:12px;height:12px;background:#fff;border-right:1px solid var(--line);border-top:1px solid var(--line);transform:rotate(45deg)}',
    '.nudge[hidden]{display:none}',
    '.nudge button.go{all:unset;cursor:pointer;display:block;color:inherit;font:inherit}',
    '@media (max-width:520px){.panel{left:8px;right:8px;width:auto;max-width:none;bottom:104px;height:min(78vh,calc(100vh - 124px));height:min(78vh,calc(100dvh - 124px))}.fab{right:4px;bottom:0;width:92px;height:97px}.nudge{right:92px;bottom:46px}}',
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}',
    '@media print{:host{display:none}}'
  ].join('\n');

  var ICON_SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>';

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function boot(site) {
    compile(site);
    var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var COARSE = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    var KEY = 'pearl-chat-v1-' + site.id;
    var state = { log: [], asked: [] };
    try { state = JSON.parse(sessionStorage.getItem(KEY)) || state; } catch (e) { }
    function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { } }

    var host = document.createElement('div');
    host.id = 'pearl-chat';
    host.setAttribute('data-nosnippet', '');
    var t = site.theme;
    host.style.cssText = '--accent:' + t.accent + ';--dark:' + t.dark + ';--soft:' + t.soft + ';--line:' + t.line + ';--ink:' + t.ink + ';--muted:' + t.muted + ';--warm:' + t.warm + ';--f:' + t.font;
    var root = host.attachShadow({ mode: 'open' });
    root.innerHTML =
      '<style>:host{--av-head:url("' + IMG.head + '");--av-full:url("' + IMG.full + '")}' + CSS + '</style>' +
      '<div class="nudge" hidden><button class="go" type="button">' + esc(site.nudge) + '</button></div>' +
      '<section class="panel" id="panel" role="dialog" aria-label="' + esc(site.title + ', the ' + site.sub) + '" hidden>' +
      '<div class="top"><div class="av" aria-hidden="true"></div>' +
      '<div class="tt"><b>' + esc(site.title) + '</b><span>' + esc(site.sub) + '</span></div>' +
      '<button class="x" type="button" aria-label="Close chat">&times;</button></div>' +
      '<div class="log" role="log" aria-live="polite" aria-relevant="additions"></div>' +
      '<form autocomplete="off"><input type="text" maxlength="300" placeholder="Type your question" aria-label="Type your question"><button class="send" type="submit" aria-label="Send">' + ICON_SEND + '</button></form>' +
      '<p class="foot">Automatic assistant. Answers come from this website. Your chat is not sent anywhere.</p>' +
      '</section>' +
      '<button class="fab" type="button" aria-controls="panel" aria-expanded="false" aria-label="Chat with Tauri" title="Chat with Tauri"><span class="st" aria-hidden="true"></span><span class="sp" aria-hidden="true"><i></i></span></button>';
    document.body.appendChild(host);

    var $ = function (s) { return root.querySelector(s); };
    var fab = $('.fab'), panel = $('.panel'), log = $('.log'), form = $('form'), input = $('input'), nudge = $('.nudge');
    var typingEl = null;

    /* Tauri's welcome animation: a sprite strip (tauri-sprite.webp, next to this file) that is
       loaded after the page has finished, then played once on arrival, whenever the
       "May I help you?" bubble shows, and when the pointer moves onto him. At rest he
       stands as the embedded still, so the page works the same if the strip cannot load. */
    var base = (function () { var u = (SCRIPT && SCRIPT.src) || ((document.querySelector('script[src*="chatbot.js"]') || {}).src) || ''; return u.replace(/[^\/]*$/, ''); })();
    var spriteReady = false, playing = false, spTimer = null, lastPlay = 0, HI = 'pearl-chat-hi';
    function playSprite() {
      if (!spriteReady || playing || RM) return false;
      playing = true; lastPlay = Date.now();
      fab.classList.remove('out'); fab.classList.add('play');
      clearTimeout(spTimer); spTimer = setTimeout(endSprite, 3150);
      return true;
    }
    function endSprite() {
      if (!playing) return;
      fab.classList.add('out');
      spTimer = setTimeout(function () { fab.classList.remove('play', 'out'); playing = false; }, 350);
    }
    function stopSprite() { clearTimeout(spTimer); fab.classList.remove('play', 'out'); playing = false; }
    function hello() {
      var seen = false;
      try { seen = !!sessionStorage.getItem(HI); } catch (e) { }
      if (seen) return;
      setTimeout(function () {
        if (!panel.hidden || help.opened) return;
        if (playSprite()) { try { sessionStorage.setItem(HI, '1'); } catch (e) { } }
      }, 500);
    }
    function loadSprite() {
      var im = new Image();
      im.onload = function () {
        host.style.setProperty('--sprite', 'url("' + base + 'tauri-sprite.webp")');
        spriteReady = true; hello();
      };
      im.src = base + 'tauri-sprite.webp';
    }
    if (!RM && base) {
      if (document.readyState === 'complete') setTimeout(loadSprite, 1200);
      else window.addEventListener('load', function () { setTimeout(loadSprite, 1200); });
    }
    fab.addEventListener('mouseenter', function () { if (Date.now() - lastPlay > 8000) playSprite(); });

    function scroll() { log.scrollTop = log.scrollHeight; }
    function clearChips() { var c = log.querySelector('.chips'); if (c) c.remove(); }

    function mailHref(subject) {
      var lines = ['Hello ' + site.name + ' team,', '', 'I was chatting on your website. I would like help with:'];
      var asked = state.asked.slice(-5);
      if (asked.length) asked.forEach(function (q) { lines.push('- ' + q); }); else lines.push('- ');
      lines.push('', 'Product and quantity:', 'My name:', 'Company:', 'Phone:', 'City:', '');
      var body = lines.join('\n');
      if (body.length > 1200) body = body.slice(0, 1200);
      return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject || site.mailSubject) + '&body=' + encodeURIComponent(body);
    }

    function btn(text, href, pri) {
      var a = document.createElement('a');
      a.className = 'btn' + (pri ? ' pri' : '');
      a.textContent = text;
      a.href = href;
      if (/^https?:/i.test(href) && href.indexOf(location.origin) !== 0) { a.target = '_blank'; a.rel = 'noopener'; }
      else if (!/^(mailto|tel):/i.test(href)) a.setAttribute('data-int', '1');
      return a;
    }

    function renderText(box, lines) {
      var list = null, kind = null;
      lines.forEach(function (ln) {
        var b = /^- (.*)$/.exec(ln), n = /^\d+\. (.*)$/.exec(ln);
        if (b || n) {
          var k = b ? 'ul' : 'ol';
          if (!list || kind !== k) { list = document.createElement(k); kind = k; box.appendChild(list); }
          var li = document.createElement('li'); li.textContent = (b || n)[1]; list.appendChild(li);
        } else {
          list = null; kind = null;
          var p = document.createElement('p'); p.textContent = ln; box.appendChild(p);
        }
      });
    }

    function addUser(text, silent) {
      clearChips();
      var m = document.createElement('div');
      m.className = 'm u'; m.textContent = text;
      log.appendChild(m);
      if (!silent) { state.log.push({ r: 'u', t: text }); state.asked.push(text); save(); }
      scroll();
    }

    function chipsFor(it, second) {
      var ids = [];
      if (second && second.id !== it.id) ids.push(second.id);
      (it.chips || []).forEach(function (id) { if (id !== it.id && ids.indexOf(id) < 0) ids.push(id); });
      return ids.filter(function (id) { return site.byId[id] && !site.byId[id].nolabel; }).slice(0, 4);
    }

    function addChips(ids) {
      clearChips();
      if (!ids.length) return;
      var wrap = document.createElement('div');
      wrap.className = 'chips';
      ids.forEach(function (id) {
        var c = document.createElement('button');
        c.type = 'button'; c.className = 'chip'; c.textContent = site.byId[id].label;
        c.addEventListener('click', function () { ask(site.byId[id].label, id); });
        wrap.appendChild(c);
      });
      log.appendChild(wrap);
      scroll();
    }

    function addBot(entry, silent) {
      var it = entry.id === 'fallback' ? null : site.byId[entry.id];
      var m = document.createElement('div');
      m.className = 'm b';
      var acts = document.createElement('div'); acts.className = 'acts';
      var ids;
      if (it) {
        renderText(m, it.a);
        (it.links || []).forEach(function (l) { acts.appendChild(btn(l[0], l[1], false)); });
        if (it.applyMail) acts.appendChild(btn('Email your resume', mailHref('Application: '), true));
        else if (it.mail) acts.appendChild(btn('Email our team', mailHref(), true));
        ids = chipsFor(it, entry.s ? site.byId[entry.s] : null);
      } else {
        renderText(m, site.fallback);
        acts.appendChild(btn('Email our team', mailHref(), true));
        acts.appendChild(btn('Call ' + PHONE, 'tel:' + TEL, false));
        ids = ['products', 'quote', 'contact'].filter(function (id) { return site.byId[id]; });
      }
      if (acts.children.length) m.appendChild(acts);
      log.appendChild(m);
      if (!silent) { state.log.push({ r: 'b', id: entry.id, s: entry.s || '' }); save(); }
      addChips(ids);
      scroll();
    }

    function showTyping() {
      if (RM) return;
      typingEl = document.createElement('div');
      typingEl.className = 'dots'; typingEl.setAttribute('aria-hidden', 'true');
      typingEl.innerHTML = '<i></i><i></i><i></i>';
      log.appendChild(typingEl); scroll();
    }
    function hideTyping() { if (typingEl) { typingEl.remove(); typingEl = null; } }

    function respond(text, forcedId) {
      var entry;
      if (forcedId) entry = { id: forcedId, s: '' };
      else {
        var r = match(site, text);
        entry = r.it ? { id: r.it.id, s: r.second ? r.second.id : '' } : { id: 'fallback', s: '' };
      }
      showTyping();
      setTimeout(function () { hideTyping(); addBot(entry); }, RM ? 0 : 420);
    }

    function ask(text, forcedId) {
      text = String(text).replace(/\s+/g, ' ').trim().slice(0, 300);
      if (!text) return;
      addUser(text);
      respond(text, forcedId);
    }

    function restore() {
      if (!state.log.length) {
        var g = document.createElement('div');
        g.className = 'm b'; g.textContent = site.greeting;
        log.appendChild(g);
        addChips(site.start);
        return;
      }
      state.log.forEach(function (e) {
        if (e.r === 'u') addUser(e.t, true); else addBot(e, true);
      });
    }

    /* "May I help you?" appears when the visitor scrolls (up or down), at most
       once every 25 seconds and 5 times a session, and never after they open the chat. */
    var HELP = 'pearl-chat-help', help = { n: 0, t: 0, opened: false }, hideTimer = null, moved = 0, lastY = window.pageYOffset;
    try { help = JSON.parse(sessionStorage.getItem(HELP)) || help; } catch (e) { }
    function saveHelp() { try { sessionStorage.setItem(HELP, JSON.stringify(help)); } catch (e) { } }
    function hideHelp() { nudge.hidden = true; fab.classList.remove('wave'); clearTimeout(hideTimer); }
    function showHelp() {
      var now = Date.now();
      if (!panel.hidden || help.opened || help.n >= 5 || now - help.t < 25000) return;
      help.n++; help.t = now; saveHelp();
      nudge.hidden = false;
      fab.classList.remove('wave');
      if (!playSprite() && !playing) { void fab.offsetWidth; fab.classList.add('wave'); }
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hideHelp, 5500);
    }
    window.addEventListener('scroll', function () {
      var y = window.pageYOffset;
      moved += Math.abs(y - lastY); lastY = y;
      if (moved >= 80) { moved = 0; showHelp(); }
    }, { passive: true });

    function openPanel() {
      panel.hidden = false; hideHelp(); stopSprite();
      help.opened = true; saveHelp();
      fab.setAttribute('aria-expanded', 'true');
      scroll();
      if (!COARSE) input.focus();
    }
    function closePanel(refocus) {
      panel.hidden = true;
      fab.setAttribute('aria-expanded', 'false');
      if (refocus) fab.focus();
    }

    fab.addEventListener('click', function () { if (panel.hidden) openPanel(); else closePanel(false); });
    $('.x').addEventListener('click', function () { closePanel(true); });
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { e.stopPropagation(); closePanel(true); } });
    form.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; ask(v); });
    panel.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-int]');
      if (a) setTimeout(function () { closePanel(false); }, 0);
    });
    nudge.querySelector('.go').addEventListener('click', openPanel);

    restore();

    window.PearlChat = { open: openPanel, close: function () { closePanel(false); }, ask: ask, play: function () { stopSprite(); return playSprite(); } };
  }

  /* Tauri's two pictures, embedded so the assistant stays one file. */
  var IMG = {
    head: 'data:image/webp;base64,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',
    full: 'data:image/webp;base64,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'
  };

  function start() {
    var s = SCRIPT || document.querySelector('script[src*="chatbot.js"]');
    var id = (s && s.getAttribute('data-site')) || 'healthcare';
    var site = SITES[id] || healthcare;
    if (document.getElementById('pearl-chat')) return;
    boot(site);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
