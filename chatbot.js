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
      intent('pp_price', 'PP price list', ['pp ?1350', '1350', 'iocl', 'plastemart', 'pp price', 'polypropylene price', 'raw material price', 'price (trend|history|list)', 'haridwar'],
        ['We publish the price of PP 1350YG at Haridwar. It is the IOCL fibre and non-woven grade, the raw material for non-woven fabric.',
          'The page shows the basic price in rupees per tonne (MT), GST extra, with history, from IOCL price lists published on Plastemart. Please confirm the rate with your supplier before you buy.'],
        { w: 3.5, links: [['See the PP price', '#prices']], chips: ['fabric', 'quote'] }),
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
    '.fab{position:fixed;right:8px;bottom:4px;z-index:90;width:116px;height:116px;padding:0;border:0;background:transparent var(--av-full) center bottom/contain no-repeat;cursor:pointer;filter:drop-shadow(0 6px 8px rgba(11,21,53,.3));transform-origin:50% 100%;transition:transform .15s}',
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
    '.nudge{position:fixed;right:112px;bottom:64px;z-index:90;max-width:220px;padding:10px 15px;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:0 8px 24px rgba(14,58,92,.24);font-size:15px;font-weight:600;line-height:1.3;color:var(--dark);animation:pop .2s ease-out}',
    '.nudge::after{content:"";position:absolute;right:-7px;bottom:15px;width:12px;height:12px;background:#fff;border-right:1px solid var(--line);border-top:1px solid var(--line);transform:rotate(45deg)}',
    '.nudge[hidden]{display:none}',
    '.nudge button.go{all:unset;cursor:pointer;display:block;color:inherit;font:inherit}',
    '@media (max-width:520px){.panel{left:8px;right:8px;width:auto;max-width:none;bottom:104px;height:min(78vh,calc(100vh - 124px));height:min(78vh,calc(100dvh - 124px))}.fab{right:4px;bottom:2px;width:96px;height:96px}.nudge{right:94px;bottom:50px}}',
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
      '<button class="fab" type="button" aria-controls="panel" aria-expanded="false" aria-label="Chat with Tauri" title="Chat with Tauri"></button>';
    document.body.appendChild(host);

    var $ = function (s) { return root.querySelector(s); };
    var fab = $('.fab'), panel = $('.panel'), log = $('.log'), form = $('form'), input = $('input'), nudge = $('.nudge');
    var typingEl = null;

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
      fab.classList.remove('wave'); void fab.offsetWidth; fab.classList.add('wave');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hideHelp, 5500);
    }
    window.addEventListener('scroll', function () {
      var y = window.pageYOffset;
      moved += Math.abs(y - lastY); lastY = y;
      if (moved >= 80) { moved = 0; showHelp(); }
    }, { passive: true });

    function openPanel() {
      panel.hidden = false; hideHelp();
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

    window.PearlChat = { open: openPanel, close: function () { closePanel(false); }, ask: ask };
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
