const PAGE_DATA = {
  home: ["Your Purchasing Department in China", "Source products, negotiate with suppliers, inspect quality, consolidate cargo, and ship worldwide through one experienced team in Yiwu."],
  about: ["Your China-Based Buying Team", "Atlantic gives international buyers reliable local support in China, from supplier search and negotiation to inspection, consolidation, and delivery."],
  services: ["Complete China Sourcing and Export Support", "From supplier search to loading supervision and final delivery, Atlantic manages the critical steps of your China purchasing process."],
  categories: ["Products We Source and Export", "We help buyers source the right products from Yiwu markets and direct factories across China."],
  inspection: ["Quality Inspection Before Shipment", "Check quality, quantity, specifications, packaging, labels, and carton condition before your goods leave China."],
  shipping: ["Multiple Suppliers. One Shipment. Lower Costs.", "We receive goods from different suppliers, check and consolidate them, then coordinate sea or door-to-door air freight."],
  quote: ["Request a Sourcing Quote", "Tell us what you need, your quantity, and your destination. Our Yiwu team will review your request and reply with the next steps."],
  contact: ["Start Your China Sourcing Project", "Share your product requirements, destination, and shipping preference. Our team will help you plan the next step."]
};

const NAV = [
  ["home", "Home", "index.html"],
  ["about", "About", "about.html"],
  ["services", "Services", "services.html"],
  ["categories", "Products", "categories.html"],
  ["inspection", "Inspection", "inspection.html"],
  ["shipping", "Consolidation", "shipping.html"],
  ["contact", "Contact", "contact.html"]
];

const SERVICES = [
  ["01", "Product Sourcing", "Find suitable products and suppliers based on your specifications, order quantity, target price, and destination market."],
  ["02", "Supplier Verification", "Review supplier credentials, production capability, communication quality, and commercial reliability before you place an order."],
  ["03", "Supplier Negotiation", "Negotiate prices, payment terms, production details, packaging requirements, and delivery timelines with local market support."],
  ["04", "Quality Inspection", "Check product quality, quantity, dimensions, packaging, labels, and visible workmanship before shipment."],
  ["05", "Warehouse Consolidation", "Receive goods from multiple suppliers in Yiwu, inspect arrivals, store them, and combine them into one shipment."],
  ["06", "Sea Freight", "Coordinate full-container and consolidated sea freight for larger, heavier, or cost-sensitive shipments."],
  ["07", "Door-to-Door Air Freight", "Arrange faster delivery for urgent, smaller, or higher-value shipments from China to your destination."],
  ["08", "Loading Supervision", "Check container condition, carton quantities, loading sequence, and sealing, with photo documentation."],
  ["09", "Procurement Support", "Manage quotations, samples, order follow-up, supplier payments, production schedules, and export documents."]
];

const CATEGORIES = [
  ["Construction Materials", "Building materials, hardware, plumbing supplies, sanitary ware, and project purchasing support."],
  ["Furniture and Home Goods", "Furniture, home decor, kitchenware, storage products, and household items for retail or wholesale."],
  ["Electrical Products", "Lighting, cables, switches, sockets, electrical accessories, and commercial electrical supplies."],
  ["Hardware and Tools", "Hand tools, power-tool accessories, industrial hardware, workshop equipment, and spare parts."],
  ["Hotel and Commercial Supplies", "Hotel equipment, restaurant supplies, commercial furniture, and hospitality procurement solutions."],
  ["Textiles and Fabrics", "Fabrics, home textiles, curtains, upholstery materials, garment accessories, and custom textile sourcing."],
  ["Consumer Goods", "Toys, gifts, stationery, seasonal products, retail merchandise, and everyday consumer items."],
  ["Mixed Container Consolidation", "Combine products from different suppliers into one organized container shipment."]
];

const MARKETS = ["Brazil", "UAE", "Senegal", "Mali", "Congo", "United Kingdom"];
const currentPage = document.body.dataset.page || "home";

function brand() {
  return `<a class="brand" href="index.html" aria-label="Atlantic Global Import and Export home">
    <span class="brand-mark"><img src="assets/atlantic-logo-mark.png" alt=""></span>
    <span>ATLANTIC<small>Global Import & Export</small></span>
  </a>`;
}

function header() {
  return `<a class="skip-link" href="#main">Skip to content</a>
    <div class="topbar"><div class="container">
      <span>Established 2018 <b>|</b> Based in Yiwu, China</span>
      <div class="topbar-note"><span>sales@atlanticglobalimportexport.com</span><span>Procurement, inspection & worldwide shipping</span></div>
    </div></div>
    <header class="site-header"><nav class="nav container" aria-label="Main navigation">
      ${brand()}
      <div class="nav-links" id="nav-links">${NAV.map(([id,label,url]) => `<a class="${currentPage === id ? "active" : ""}" href="${url}">${label}</a>`).join("")}</div>
      <a class="btn btn-blue btn-sm" href="quote.html">Request a Quote</a>
      <button class="menu-toggle" type="button" aria-controls="nav-links" aria-expanded="false" aria-label="Open menu"><span></span></button>
    </nav></header>`;
}

function footer() {
  return `<section class="cta-band"><div class="container">
      <div><span class="cta-kicker">Start your next order</span><h2>Need a reliable purchasing team in China?</h2></div>
      <div class="cta-actions"><a class="btn btn-gold" href="quote.html">Request a Quote</a><a class="btn btn-outline" href="contact.html">Contact Us</a></div>
    </div></section>
    <footer class="site-footer"><div class="container">
      <div class="footer-grid">
        <div>${brand()}<p class="footer-about">Your China-based purchasing partner for sourcing, supplier negotiation, inspection, warehouse consolidation, and worldwide shipping.</p></div>
        <div><div class="footer-title">Company</div><ul class="footer-links"><li><a href="about.html">About Atlantic</a></li><li><a href="services.html">Our Services</a></li><li><a href="categories.html">Product Categories</a></li><li><a href="contact.html">Contact Us</a></li></ul></div>
        <div><div class="footer-title">Procurement</div><ul class="footer-links"><li><a href="services.html">Product Sourcing</a></li><li><a href="inspection.html">Quality Inspection</a></li><li><a href="shipping.html">Supplier Consolidation</a></li><li><a href="shipping.html">Sea and Air Freight</a></li></ul></div>
        <div><div class="footer-title">Contact</div><ul class="footer-links"><li>Yiwu City, Zhejiang, China</li><li><a href="mailto:sales@atlanticglobalimportexport.com">sales@atlanticglobalimportexport.com</a></li><li><a href="https://atlanticglobalimportexport.com">atlanticglobalimportexport.com</a></li><li>Serving buyers worldwide</li></ul></div>
      </div>
      <div class="footer-bottom"><span>&copy; ${new Date().getFullYear()} Atlantic Global Import & Export.</span><span>Your Purchasing Department in China</span></div>
    </div></footer>
    <a class="whatsapp-float" href="https://wa.me/8613160964899" target="_blank" rel="noopener" aria-label="Chat with Atlantic on WhatsApp">WhatsApp Us</a>`;
}

function pageHero(page) {
  const [title, description] = PAGE_DATA[page];
  const label = NAV.find(item => item[0] === page)?.[1] || "Quotation";
  return `<section class="page-hero"><div class="container"><div class="breadcrumb"><a href="index.html">Home</a> / ${label}</div><h1>${title}</h1><p>${description}</p></div></section>`;
}

function serviceCards() {
  return SERVICES.map(([number,title,text]) => `<article class="card service-card"><div class="card-icon">${number}</div><h3>${title}</h3><p>${text}</p><a class="card-link" href="quote.html">Discuss this service <span aria-hidden="true">&rarr;</span></a></article>`).join("");
}

function categoryCards() {
  return CATEGORIES.map(([title,text], index) => `<article class="category-card"><div class="card-icon">${String(index + 1).padStart(2,"0")}</div><h3>${title}</h3><p>${text}</p></article>`).join("");
}

function productCategoriesSection() {
  return `<section class="section product-categories-section"><div class="container"><div class="section-heading center"><div class="eyebrow">Product categories</div><h2>Products We Source and Export</h2><p>From Yiwu markets to direct factories across China.</p></div><div class="grid-4 categories-grid">${categoryCards()}</div></div></section>`;
}

function checklist(items) {
  return `<ul class="check-list">${items.map(item => `<li>${item}</li>`).join("")}</ul>`;
}

function trustStats() {
  return `<section class="trust-stats"><div class="container stats">
    <div class="stat"><strong>8+</strong><span>Years Experience</span></div>
    <div class="stat"><strong>100+</strong><span>Global Customers</span></div>
    <div class="stat"><strong>1000+</strong><span>Verified Suppliers</span></div>
    <div class="stat"><strong>200+</strong><span>Containers Shipped Annually</span></div>
    <div class="stat"><strong>Air and Sea</strong><span>Door-to-Door Freight</span></div>
  </div></section>`;
}

function quoteForm() {
  const fields = [
    ["name","Name","text",true],["company","Company","text",true],["country","Country","text",true],
    ["whatsapp","WhatsApp","tel",true],["email","Email","email",true],["product","Product Required","text",true],
    ["quantity","Quantity","text",true],["destination","Destination","text",true]
  ];
  return `<form class="lead-form" data-form><div class="field-grid">
    ${fields.map(([name,label,type,required]) => `<div class="field"><label for="${name}">${label}${required ? " *" : ""}</label><input id="${name}" name="${name}" type="${type}" ${required ? "required" : ""}></div>`).join("")}
    <div class="field full"><label for="shipping-method">Shipping Method *</label><select id="shipping-method" name="shipping-method" required><option value="">Select a shipping method</option><option>Sea Freight</option><option>Door-to-Door Air Freight</option><option>Not Sure - Please Advise</option></select></div>
  </div><button class="btn btn-blue" type="submit">Send Request</button>
  <p class="form-note">Your details are used only to review and respond to this sourcing request.</p>
  <div class="form-status" role="status">Thank you. Your request is ready for submission. Connect the form to your email or CRM before publishing.</div></form>`;
}

function processSection() {
  const steps = [
    ["Send Inquiry","Share your product requirements, quantity, destination, and preferred shipping method."],
    ["Product Sourcing","We search, compare, and shortlist suitable products and suppliers in China."],
    ["Supplier Negotiation","Atlantic negotiates pricing, payment terms, samples, production details, and delivery timelines."],
    ["Inspection","We check product quality, quantity, packaging, labels, and visible condition before shipment."],
    ["Consolidation","Goods from multiple suppliers are received, checked, stored, and combined into one shipment."],
    ["Shipping","Choose sea freight or door-to-door air freight based on cost, cargo size, and urgency."],
    ["Delivery","Your goods are dispatched to the agreed destination with clear shipment follow-up."]
  ];
  return `<section class="section section-dark"><div class="container"><div class="section-heading center"><div class="eyebrow">Our process</div><h2>Seven Steps From Inquiry to Delivery</h2><p>A clear procurement workflow gives you visibility at every important decision point.</p></div><div class="process-grid">${steps.map(([title,text],i) => `<article class="process-step"><span>${String(i+1).padStart(2,"0")}</span><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></div></section>`;
}

function consolidationSection() {
  return `<section class="section consolidation-section"><div class="container grid-2">
    <div><div class="eyebrow">Supplier consolidation</div><h2>Multiple Suppliers. One Shipment. Lower Costs.</h2><p>Buy from different factories across China without managing separate international shipments. Atlantic receives each supplier order, checks the cargo, and prepares one coordinated shipment.</p>
    ${checklist(["Collect products from multiple Chinese suppliers","Check quantities, cartons, labels, and shipping marks","Store goods while remaining orders arrive","Combine cargo for more efficient sea or air shipping","Provide one coordinated handover and shipping plan"])}
    <a class="btn btn-gold" href="shipping.html">Explore Consolidation</a></div>
    <div class="consolidation-visual" aria-label="Three suppliers consolidated into one shipment"><div class="supplier-nodes"><span>Supplier A</span><span>Supplier B</span><span>Supplier C</span></div><div class="flow-lines">&darr;</div><div class="warehouse-box">ATLANTIC<br><small>Inspect & Consolidate</small></div><div class="flow-lines">&darr;</div><div class="shipment-box">One Shipment<br><small>Sea or Air</small></div></div>
  </div></section>`;
}

function warehouseSection() {
  return `<section class="section warehouse-section"><div class="container grid-2">
    <div class="warehouse-visual" aria-label="Atlantic warehouse workflow in Yiwu"><span>RECEIVE</span><span>INSPECT</span><span>CONSOLIDATE</span><span>PREPARE</span><strong>YIWU<br>WAREHOUSE</strong></div>
    <div><div class="eyebrow">Our warehouse in Yiwu</div><h2>Control Your Goods Before They Leave China</h2><p>Our Yiwu warehouse gives international buyers one controlled receiving point for orders from different suppliers. We record arrivals, check cartons and quantities, coordinate inspection, and hold goods until the full shipment is ready.</p>
    ${checklist(["Receive products from suppliers across China","Check cartons, quantities, labels, and visible condition","Store orders while remaining goods arrive","Consolidate cartons to reduce duplicated shipping costs","Prepare shipping marks, packing details, and final dispatch"])}
    <a class="btn btn-blue" href="contact.html">Plan Your Shipment</a></div>
  </div></section>`;
}

function yiwuAdvantageSection() {
  return `<section class="section section-cloud"><div class="container"><div class="section-heading center"><div class="eyebrow">Strategic location</div><h2>Yiwu and Futian Market Advantage</h2><p>Atlantic is based near Yiwu International Trade Market, also known as Futian Market, one of the world's largest wholesale markets for small commodities.</p></div>
  <div class="grid-3"><article class="reason-card"><span>01</span><h3>Faster Product Discovery</h3><p>Direct market access helps us compare products, suppliers, samples, packaging, and prices efficiently.</p></article><article class="reason-card"><span>02</span><h3>Broader Supplier Access</h3><p>Our location connects buyers with Yiwu vendors and manufacturing regions across China.</p></article><article class="reason-card"><span>03</span><h3>Better Order Control</h3><p>Local sourcing, follow-up, warehouse receiving, and inspection keep each order easier to manage.</p></article></div>
  </div></section>`;
}

function buyThroughAtlanticSection() {
  const benefits = [
    ["01","Direct Factory Sourcing","Find suitable manufacturers and products based on your target price, quality level, quantity, and destination market."],
    ["02","Supplier Negotiation","Negotiate pricing, payment terms, production details, packaging, and delivery timelines with local support."],
    ["03","Quality Inspection","Check products, cartons, quantities, labels, and visible condition before goods are released for shipment."],
    ["04","Multi-Supplier Consolidation","Receive, organize, store, and combine goods from different suppliers into one coordinated shipment."],
    ["05","Door-to-Door Logistics","Move goods from China to your destination through sea freight or air freight options."],
    ["06","Local Market Support","Get help with product search, supplier follow-up, market comparison, and order control inside China."]
  ];
  return `<section class="section buy-through-section"><div class="container"><div class="section-heading center"><div class="eyebrow">Buyer advantage</div><h2>Why Buy From China Through Atlantic?</h2><p>Atlantic gives international buyers local execution in China, reducing sourcing risk and making each order easier to manage.</p></div><div class="grid-3">${benefits.map(([number,title,text]) => `<article class="reason-card benefit-card"><span>${number}</span><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></div></section>`;
}

function whyAtlantic() {
  const reasons = [
    ["8+","Years Experience","International trade and procurement experience since 2018."],
    ["100+","Global Customers","Sourcing and logistics support for buyers across international markets."],
    ["1000+","Verified Suppliers","Access to suppliers across Yiwu and major manufacturing regions in China."],
    ["200+","Containers Shipped Annually","Container loading, consolidation, sea freight planning, and shipment follow-up."],
    ["AIR","Door-to-Door Air Freight","Fast delivery support for urgent, smaller, or higher-value shipments."],
    ["SEA","Door-to-Door Sea Freight","Cost-focused freight support for larger, heavier, and regular shipments."]
  ];
  return `<section class="section section-cloud"><div class="container"><div class="section-heading center"><div class="eyebrow">Why choose Atlantic</div><h2>A Purchasing Department Built for International Buyers</h2><p>We combine China-side execution with clear communication and practical market support.</p></div><div class="grid-3">${reasons.map(([icon,title,text]) => `<article class="reason-card"><span>${icon}</span><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></div></section>`;
}

function shipmentProofSection(isCompact = false) {
  const photos = [
    ["assets/shipment-gallery/container-loaded-open-01.jpg", "Loaded container documented before final closure"],
    ["assets/shipment-gallery/container-loaded-open-02.jpg", "Cartons checked and arranged for sea freight"],
    ["assets/shipment-gallery/container-sealed-bmou4370725.jpg", "Container sealed after loading supervision"],
    ["assets/shipment-gallery/container-sealed-supervision.jpg", "Final container check before dispatch"]
  ];
  return `<section class="section shipment-proof-section${isCompact ? " compact" : ""}"><div class="container">
    <div class="section-heading center"><div class="eyebrow">Container shipment proof</div><h2>Real Container Shipments Loaded and Supervised by Atlantic Global Import & Export</h2><p>Photo documentation from actual loading, sealing, and dispatch supervision helps buyers confirm that goods are handled properly before leaving China.</p></div>
    <div class="shipment-gallery">${photos.map(([src,caption]) => `<figure class="shipment-photo"><img src="${src}" alt="${caption}"><figcaption>${caption}</figcaption></figure>`).join("")}</div>
  </div></section>`;
}

function homePage() {
  return `<main id="main">
    <section class="hero"><div class="container"><div class="hero-copy">
      <div class="eyebrow">Atlantic Global Import & Export | Yiwu, China</div>
      <div class="hero-slogan">Sourcing &bull; Inspection &bull; Consolidation &bull; Shipping</div>
      <h1>Your Purchasing Department <span>in China</span></h1>
      <p>Atlantic Global Import & Export helps businesses source products, negotiate with suppliers, inspect quality, consolidate cargo, and ship worldwide from Yiwu, China.</p>
      <div class="hero-actions"><a class="btn btn-gold" href="quote.html">Request a Quote</a><a class="btn btn-outline" href="https://wa.me/8613160964899" target="_blank" rel="noopener">Chat on WhatsApp</a></div>
      <div class="hero-proof"><div class="proof-item"><strong>Since 2018</strong><span>International trade experience</span></div><div class="proof-item"><strong>Own Warehouse</strong><span>Receiving and consolidation in Yiwu</span></div><div class="proof-item"><strong>Worldwide</strong><span>Middle East, Africa, Europe, and South America</span></div></div>
    </div></div></section>
    <section class="trust-strip"><div class="container trust-grid"><div class="trust-item"><span class="trust-icon">01</span>Supplier sourcing</div><div class="trust-item"><span class="trust-icon">02</span>Price negotiation</div><div class="trust-item"><span class="trust-icon">03</span>Product inspection</div><div class="trust-item"><span class="trust-icon">04</span>One consolidated shipment</div></div></section>
    <section class="section"><div class="container"><div class="section-heading center"><div class="eyebrow">China sourcing company</div><h2>Complete Procurement Support From China</h2><p>Atlantic manages every practical step between your product requirement and final delivery.</p></div><div class="services-grid">${serviceCards()}</div></div></section>
    ${productCategoriesSection()}
    ${consolidationSection()}
    ${shipmentProofSection(true)}
    ${warehouseSection()}
    ${yiwuAdvantageSection()}
    ${buyThroughAtlanticSection()}
    ${whyAtlantic()}
    ${processSection()}
    ${trustStats()}
    <section class="section markets-section"><div class="container"><div class="section-heading center"><div class="eyebrow">Representative markets</div><h2>Local Market Representatives</h2></div><div class="market-grid">${MARKETS.map(market => `<div>${market}</div>`).join("")}</div></div></section>
  </main>`;
}

function aboutPage() {
  return `<main id="main">${pageHero("about")}${trustStats()}
    <section class="section"><div class="container grid-2"><div><div class="eyebrow">Atlantic in China</div><h2>We Work Like Your Local Buying Office</h2><p>Atlantic Global Import & Export is a sourcing and export support company based in Yiwu, China. For more than eight years, we have helped importers, wholesalers, distributors, construction companies, and traders buy from China with more control.</p><p>We do more than arrange freight. We help you find products, compare factories, negotiate prices, inspect quality, coordinate multiple suppliers, and ship your goods worldwide.</p>${checklist(["Direct China-side supplier communication","Commercial negotiation and order coordination","Inspection before shipping","Multi-supplier consolidation","Sea and door-to-door air freight support"])}</div><div class="about-visual"><div class="globe">A<div class="route"></div></div><div class="experience-badge"><strong>Yiwu</strong><span>Your purchasing department in China</span></div></div></div></section>
    ${whyAtlantic()}
    <section class="section section-dark"><div class="container grid-2"><div><div class="eyebrow">Who we serve</div><h2>Built for Businesses That Import</h2><p>We support both first-time buyers and experienced purchasing teams.</p></div>${checklist(["Importers and trading companies","Wholesalers and distributors","Retailers and e-commerce sellers","Construction and project companies","Regional representatives and buying offices"])}</div></section>
  </main>`;
}

function servicesPage() {
  return `<main id="main">${pageHero("services")}
    <section class="section service-intro"><div class="container grid-2"><div><div class="eyebrow">End-to-end procurement</div><h2>One Partner From Product Search to Delivery</h2><p>Use Atlantic for a single service or for the full purchasing process. Our Yiwu team coordinates sourcing, negotiation, inspection, warehousing, and shipping under one clear workflow.</p></div>${checklist(["Sourcing and commercial support","Quality and supplier control","Warehouse and consolidation","International freight and delivery"])}</div></section>
    <section class="section section-cloud"><div class="container"><div class="section-heading center"><div class="eyebrow">Nine core services</div><h2>Choose the Support Your Order Needs</h2><p>Each service is designed to reduce risk, improve visibility, and make buying from China easier.</p></div><div class="services-grid">${serviceCards()}</div></div></section>
    ${warehouseSection()}${consolidationSection()}${processSection()}
  </main>`;
}

function categoriesPage() {
  return `<main id="main">${pageHero("categories")}
    ${productCategoriesSection()}
    <section class="section section-cloud"><div class="container grid-2"><div><div class="eyebrow">Prepare your request</div><h2>Information That Helps Us Source Accurately</h2><p>Send whatever details you already have. Our team can help organize and complete the requirements before contacting suppliers.</p></div>${checklist(["Product photos, links, drawings, or physical samples","Required materials, dimensions, colors, and functions","Estimated order quantity and buying frequency","Branding, packaging, barcode, and labeling needs","Target price, deadline, and shipping destination","Destination market compliance requirements"])}</div></section>
  </main>`;
}

function inspectionPage() {
  return `<main id="main">${pageHero("inspection")}
    <section class="section"><div class="container grid-2"><div><div class="eyebrow">China quality control</div><h2>Reduce Import Risk Before Payment and Shipment</h2><p>Atlantic checks goods against your order details, specifications, approved samples, and packaging instructions. You receive clear photo documentation before shipment approval.</p>${checklist(["Quantity and assortment verification","Workmanship and visible defect checks","Dimensions, weight, color, and basic function checks","Packaging, labeling, barcode, and shipping-mark checks","Photo evidence and clear issue reporting"])}</div>
    <div class="inspection-panel"><h3>Inspection Control Points</h3><div class="feature-row"><span class="feature-number">01</span><div><h3>Pre-Production</h3><p>Confirm materials, samples, components, and production readiness.</p></div></div><div class="feature-row"><span class="feature-number">02</span><div><h3>During Production</h3><p>Identify issues early enough for the supplier to correct them.</p></div></div><div class="feature-row"><span class="feature-number">03</span><div><h3>Pre-Shipment</h3><p>Check finished goods before release, balance payment, or loading.</p></div></div><div class="feature-row"><span class="feature-number">04</span><div><h3>Loading Supervision</h3><p>Document carton quantities, container condition, and loading completion.</p></div></div></div></div></section>
  </main>`;
}

function shippingPage() {
  return `<main id="main">${pageHero("shipping")}
    ${consolidationSection()}
    ${shipmentProofSection()}
    <section class="section section-cloud"><div class="container"><div class="section-heading center"><div class="eyebrow">Delivery options</div><h2>Choose Shipping Based on Cost, Size, and Urgency</h2></div><div class="grid-2 freight-grid">
      <article class="freight-card"><span>SEA</span><h3>Sea Freight Solutions</h3><p>Best for large, heavy, regular, or cost-sensitive shipments.</p>${checklist(["Full-container and consolidated cargo support","Container loading coordination","Shipping documentation assistance","Cost-focused planning for bulk orders"])}</article>
      <article class="freight-card gold-card"><span>AIR</span><h3>Door-to-Door Air Freight</h3><p>Best for urgent, smaller, lighter, or higher-value shipments.</p>${checklist(["Fast international delivery","Door-to-door coordination where available","Suitable for samples and urgent replenishment","Clear shipment and destination planning"])}</article>
    </div></div></section>
  </main>`;
}

function quotePage() {
  return `<main id="main">${pageHero("quote")}
    <section class="section"><div class="container form-wrap"><aside class="contact-sidebar"><div class="contact-card"><span>Step 1</span><strong>We review your request</strong><p>Our team checks the product, quantity, destination, and details provided.</p></div><div class="contact-card"><span>Step 2</span><strong>We clarify requirements</strong><p>We contact you within one business day to confirm important details.</p></div><div class="contact-card"><span>Step 3</span><strong>We begin sourcing</strong><p>Once the scope is clear, we research suppliers and prepare options.</p></div><div class="contact-card"><span>WhatsApp</span><strong>+86 131 6096 4899</strong><p>Send product photos, links, or buying lists directly.</p></div></aside><div class="form-panel"><h2>Request a Quote</h2><p>Complete the form and our Yiwu team will review your request.</p>${quoteForm()}</div></div></section>
  </main>`;
}

function contactPage() {
  return `<main id="main">${pageHero("contact")}
    <section class="section"><div class="container form-wrap"><aside class="contact-sidebar"><div class="contact-card"><span>Company</span><strong>Atlantic Global Import & Export</strong></div><div class="contact-card"><span>Email</span><strong><a href="mailto:sales@atlanticglobalimportexport.com">sales@atlanticglobalimportexport.com</a></strong></div><div class="contact-card"><span>Website</span><strong>atlanticglobalimportexport.com</strong></div><div class="contact-card"><span>Location</span><strong>Yiwu City, Zhejiang Province, China<br>Near Futian Market</strong></div><div class="contact-card"><span>Serving</span><strong>Middle East, Africa, Europe, and South America</strong></div></aside><div class="form-panel"><h2>Tell Us What You Need</h2><p>Share your product and shipping requirements. Atlantic will reply with practical next steps.</p>${quoteForm()}</div></div></section>
  </main>`;
}

const renderers = { home: homePage, about: aboutPage, services: servicesPage, categories: categoriesPage, inspection: inspectionPage, shipping: shippingPage, quote: quotePage, contact: contactPage };
document.body.innerHTML = `${header()}${renderers[currentPage]()}${footer()}`;

const menuButton = document.querySelector(".menu-toggle");
menuButton?.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

document.querySelectorAll("[data-form]").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    form.querySelector(".form-status")?.classList.add("show");
    form.reset();
  });
});
