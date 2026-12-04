/* ============================================================
   China Expo Guide — data + interactions
   ============================================================ */

const exhibitions = [
  /* ---------- DECEMBER 2026 ---------- */
  {
    id: "automechanika-shanghai", name: "Automechanika Shanghai 2026", short: "Automechanika Shanghai 2026",
    category: "Automotive & Mobility", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "Dec 2 – 5, 2026", start: "2026-12-02", end: "2026-12-05", confirmed: true, featured: true,
    description: "One of the world's largest automotive aftermarket trade fairs, covering parts, components, repair, diagnostics, connected mobility and service equipment across the full value chain.",
    website: "https://www.automechanika-shanghai.com/", tags: ["automotive", "aftermarket", "parts", "diagnostics"]
  },
  {
    id: "airshow-china-2026", name: "China International Aviation & Aerospace Exhibition (16th)", short: "Airshow China 2026",
    category: "Industrial & Manufacturing", city: "Zhuhai", venue: "Zhuhai International Airshow Center",
    dateLabel: "Dec 7 – 13, 2026", start: "2026-12-07", end: "2026-12-13", confirmed: true, featured: true,
    description: "The 30th-anniversary edition of China's flagship aerospace show expands to a three-zone format with more than 3,000 exhibits, including first displays and debut aircraft.",
    website: "https://www.airshow.com.cn/", tags: ["aviation", "aerospace", "defence", "UAV"]
  },
  {
    id: "dmp-2026", name: "DMP Greater Bay Area Industrial Expo 2026", short: "DMP Industrial Expo 2026",
    category: "Industrial & Manufacturing", city: "Shenzhen", venue: "Shenzhen World Exhibition & Convention Center (Bao'an)",
    dateLabel: "Dec 3 – 6, 2026", start: "2026-12-03", end: "2026-12-06", confirmed: true, featured: false,
    description: "A 120,000 sqm manufacturing showcase covering machine tools, moulds, automation and the industrial internet, with a strong focus on new energy, 3C electronics and semiconductors.",
    website: "https://www.dmp-expo.com/", tags: ["manufacturing", "moulds", "automation", "industrial internet"]
  },
  {
    id: "cdce-2026", name: "CDCE International Data Center & Cloud Computing Expo 2026", short: "CDCE 2026",
    category: "Electronics & Tech", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "Dec 3 – 5, 2026", start: "2026-12-03", end: "2026-12-05", confirmed: true, featured: false,
    description: "Four co-located shows covering data centres, power equipment, energy storage and hydrogen, built around the theme of green computing infrastructure.",
    website: "https://www.cdce.cn/", tags: ["data center", "cloud", "energy storage", "power"]
  },
  {
    id: "energy-storage-2026", name: "China International Energy Storage Exhibition 2026", short: "China Energy Storage Expo 2026",
    category: "Energy & Materials", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "Dec 9 – 11, 2026", start: "2026-12-09", end: "2026-12-11", confirmed: true, featured: false,
    description: "A large-scale storage industry event running alongside the light-storage-charging conference, covering cells, systems, EPC and grid applications.",
    website: "https://www.cnesa.org.cn/", tags: ["energy storage", "batteries", "grid", "renewables"]
  },
  {
    id: "nuclear-expo-2026", name: "China Nuclear Energy High-Quality Development Conference & Expo", short: "Shenzhen Nuclear Expo 2026",
    category: "Energy & Materials", city: "Shenzhen", venue: "Shenzhen Convention & Exhibition Center (Futian)",
    dateLabel: "Dec 8 – 10, 2026", start: "2026-12-08", end: "2026-12-10", confirmed: true, featured: false,
    description: "Around 800 exhibitors across 100,000 sqm covering nuclear power equipment, technology, services and the wider nuclear industry chain.",
    website: "https://www.sznuke.com/", tags: ["nuclear", "energy", "equipment", "technology"]
  },
  {
    id: "gz-design-week-2026", name: "Guangzhou Design Week 2026", short: "Guangzhou Design Week 2026",
    category: "Creative & Culture", city: "Guangzhou", venue: "Poly World Trade Center, Guangzhou",
    dateLabel: "Dec 4 – 7, 2026", start: "2026-12-04", end: "2026-12-07", confirmed: true, featured: false,
    description: "One of Asia's leading design events, bringing together architecture, interior design, furniture, lighting and lifestyle brands across a city-wide programme.",
    website: "https://www.gzdesignweek.com/", tags: ["design", "architecture", "interior", "lifestyle"]
  },
  {
    id: "aife-beijing-2026", name: "AIFE Asia (Beijing) International Food Expo 2026", short: "AIFE Beijing 2026",
    category: "Food & Beverage", city: "Beijing", venue: "China International Exhibition Center (Chaoyang)",
    dateLabel: "Dec 11 – 13, 2026", start: "2026-12-11", end: "2026-12-13", confirmed: true, featured: false,
    description: "A year-end food and beverage sourcing fair held for the holiday consumption season, focused on brand promotion, channel building and trade matching.",
    website: "https://www.aifechina.com/", tags: ["food", "beverage", "imports", "retail"]
  },
  {
    id: "sz-logistics-2026", name: "China (Shenzhen) International Logistics & Supply Chain Expo 2026", short: "Shenzhen Logistics Expo 2026",
    category: "Business & Services", city: "Shenzhen", venue: "Shenzhen Convention & Exhibition Center (Futian)",
    dateLabel: "Dec 2 – 4, 2026", start: "2026-12-02", end: "2026-12-04", confirmed: true, featured: false,
    description: "A major logistics and supply chain event covering freight forwarding, warehousing, cold chain, digital platforms and supply chain services.",
    website: "https://www.szscm.cn/", tags: ["logistics", "supply chain", "freight", "warehousing"]
  },
  {
    id: "cise-semiconductor-2026", name: "CISE Shanghai International Semiconductor Materials & Equipment Expo 2026", short: "CISE Semiconductor 2026",
    category: "Electronics & Tech", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "Dec 9 – 11, 2026", start: "2026-12-09", end: "2026-12-11", confirmed: true, featured: false,
    description: "A focused event for semiconductor materials, equipment and related technologies, useful for specialist suppliers targeting Chinese fabs.",
    website: "https://www.cise-sh.com/", tags: ["semiconductors", "materials", "equipment", "fab"]
  },

  /* ---------- JANUARY 2027 ---------- */
  {
    id: "ispo-beijing-2027", name: "ISPO Beijing — Asian Sporting Goods & Fashion Trade Show", short: "ISPO Beijing 2027",
    category: "Consumer Goods", city: "Beijing", venue: "China National Convention Center",
    dateLabel: "Jan 7 – 10, 2027", start: "2027-01-07", end: "2027-01-10", confirmed: true, featured: false,
    description: "The Asian edition of the global sports industry platform, covering outdoor, fitness, winter sports, apparel and active lifestyle brands.",
    website: "https://www.ispo.com.cn/", tags: ["sports", "outdoor", "fitness", "fashion"]
  },
  {
    id: "beijing-book-fair-2027", name: "China Book Ordering Conference / Beijing International Book Fair", short: "Beijing Book Fair 2027",
    category: "Creative & Culture", city: "Beijing", venue: "China International Exhibition Center (Chaoyang)",
    dateLabel: "Jan 8 – 10, 2027", start: "2027-01-08", end: "2027-01-10", confirmed: true, featured: false,
    description: "One of China's largest publishing industry gatherings, where publishers, distributors and libraries place orders and discuss copyright cooperation.",
    website: "https://www.bibf.net/", tags: ["publishing", "books", "copyright", "culture"]
  },

  /* ---------- FEBRUARY 2027 ---------- */
  {
    id: "pchi-2027", name: "PCHi — Personal Care & Homecare Ingredients Exhibition", short: "PCHi 2027",
    category: "Fashion & Beauty", city: "Guangzhou", venue: "China Import and Export Fair Complex, Pazhou",
    dateLabel: "Feb 24 – 26, 2027", start: "2027-02-24", end: "2027-02-26", confirmed: true, featured: false,
    description: "Confirmed for Guangzhou after Chinese New Year, this is the key ingredients show for cosmetics, personal care and homecare formulators.",
    website: "https://www.pchicosmetics.com/", tags: ["ingredients", "personal care", "cosmetics", "homecare"]
  },
  {
    id: "siof-2027", name: "SIOF — China International Optics Fair", short: "SIOF 2027",
    category: "Fashion & Beauty", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "Feb 23 – 25, 2027", start: "2027-02-23", end: "2027-02-25", confirmed: true, featured: false,
    description: "A long-running eyewear exhibition covering frames, lenses, optical instruments and equipment for the Chinese eyewear trade.",
    website: "https://www.siof.cn/", tags: ["optics", "eyewear", "frames", "lenses"]
  },
  {
    id: "sz-led-ad-2027", name: "Shenzhen International LED & Advertising New Technology Spring Expo", short: "Shenzhen LED & Ad Expo 2027",
    category: "Electronics & Tech", city: "Shenzhen", venue: "Shenzhen Convention & Exhibition Center (Futian)",
    dateLabel: "Feb 21 – 23, 2027", start: "2027-02-21", end: "2027-02-23", confirmed: true, featured: false,
    description: "A cluster of co-located spring fairs for LED displays, professional lighting, advertising, digital printing and signage.",
    website: "https://www.szledfair.com/", tags: ["LED", "display", "advertising", "signage"]
  },
  {
    id: "huashi-2027", name: "HuaShi Expo — China International Food & Catering Expo", short: "HuaShi Expo 2027",
    category: "Food & Beverage", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "Feb 25 – 27, 2027", start: "2027-02-25", end: "2027-02-27", confirmed: true, featured: false,
    description: "A major post-CNY food trade show spanning ingredients, processed foods, central kitchen equipment, hotpot and prepared dishes.",
    website: "https://www.huashiexpo.com/", tags: ["food", "catering", "prepared dishes", "equipment"]
  },
  {
    id: "sz-pet-2027", name: "Shenzhen International Pet Fair", short: "Shenzhen Pet Fair 2027",
    category: "Consumer Goods", city: "Shenzhen", venue: "Shenzhen Convention & Exhibition Center (Futian)",
    dateLabel: "Feb 25 – 28, 2027", start: "2027-02-25", end: "2027-02-28", confirmed: true, featured: false,
    description: "A fast-growing pet industry fair covering pet food, accessories, healthcare and retail concepts for the Greater Bay Area market.",
    website: "https://www.szpetfair.com/", tags: ["pet", "consumer", "retail", "food"]
  },

  /* ---------- MARCH 2027 ---------- */
  {
    id: "east-china-fair-2027", name: "East China Import & Export Commodity Fair", short: "East China Fair 2027",
    category: "General Trade", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "Mar 1 – 4, 2027", start: "2027-03-01", end: "2027-03-04", confirmed: true, featured: false,
    description: "One of China's oldest export fairs, strong in textiles, home goods, gifts and light industrial products, held ahead of the spring Canton Fair.",
    website: "https://www.ecf.org.cn/", tags: ["export", "textiles", "home goods", "gifts"]
  },
  {
    id: "cmes-shanghai-2027", name: "CMES China International Machine Tool & Automation Expo (Shanghai)", short: "CMES Shanghai 2027",
    category: "Industrial & Manufacturing", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "Mar 1 – 4, 2027", start: "2027-03-01", end: "2027-03-04", confirmed: true, featured: false,
    description: "A major spring machine tool event covering CNC equipment, automation, robotics and industrial tooling.",
    website: "https://www.cmes.org.cn/", tags: ["machine tools", "automation", "robotics", "CNC"]
  },
  {
    id: "dental-south-china-2027", name: "Dental South China International Exhibition", short: "Dental South China 2027",
    category: "Healthcare & Medical", city: "Guangzhou", venue: "China Import and Export Fair Complex, Pazhou",
    dateLabel: "Mar 3 – 6, 2027", start: "2027-03-03", end: "2027-03-06", confirmed: true, featured: false,
    description: "The first of China's three major dental shows, covering equipment, materials, implants and dental laboratory technology.",
    website: "https://www.dentalsouthchina.com/", tags: ["dental", "implants", "materials", "equipment"]
  },
  {
    id: "sinopack-2027", name: "Sino-Pack — China International Packaging Industry Exhibition", short: "Sino-Pack 2027",
    category: "Industrial & Manufacturing", city: "Guangzhou", venue: "China Import and Export Fair Complex, Pazhou",
    dateLabel: "Mar 4 – 6, 2027", start: "2027-03-04", end: "2027-03-06", confirmed: true, featured: false,
    description: "Packaging and printing machinery, materials, labels and smart packaging solutions for food, beverage and consumer goods.",
    website: "https://www.sinopackexpo.com/", tags: ["packaging", "printing", "labels", "machinery"]
  },
  {
    id: "design-shanghai-2027", name: "Design Shanghai", short: "Design Shanghai 2027",
    category: "Creative & Culture", city: "Shanghai", venue: "Shanghai Exhibition Centre",
    dateLabel: "Mar 4 – 7, 2027", start: "2027-03-04", end: "2027-03-07", confirmed: true, featured: false,
    description: "A leading international design event connecting architects, interior designers and brands across furniture, lighting, décor and materials.",
    website: "https://www.designshanghai.com/", tags: ["design", "architecture", "interior", "furniture"]
  },
  {
    id: "laser-world-2027", name: "Laser World of Photonics China", short: "Laser World Shanghai 2027",
    category: "Industrial & Manufacturing", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "Mar 8 – 10, 2027", start: "2027-03-08", end: "2027-03-10", confirmed: true, featured: false,
    description: "The Chinese edition of the global photonics exhibition, covering lasers, optics, precision engineering and industrial laser applications.",
    website: "https://www.laser-china.com/", tags: ["lasers", "photonics", "optics", "precision"]
  },
  {
    id: "chic-2027", name: "CHIC — China International Clothing & Accessories Fair (Spring)", short: "CHIC Spring 2027",
    category: "Fashion & Beauty", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "Mar 10 – 12, 2027", start: "2027-03-10", end: "2027-03-12", confirmed: true, featured: false,
    description: "China's flagship apparel trade fair for the spring season, covering menswear, womenswear, childrenswear and fashion accessories.",
    website: "https://www.chicfashion.com/", tags: ["fashion", "apparel", "accessories", "clothing"]
  },
  {
    id: "intertextile-2027", name: "Intertextile Shanghai Apparel Fabrics — Spring", short: "Intertextile Shanghai 2027",
    category: "Fashion & Beauty", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "Mar 10 – 12, 2027", start: "2027-03-10", end: "2027-03-12", confirmed: true, featured: false,
    description: "Asia's largest apparel fabrics and accessories trade fair, with zones for sustainable materials, denim and functional textiles.",
    website: "https://intertextile-shanghai-apparel-fabrics-spring.hk.messefrankfurt.com/", tags: ["textiles", "apparel", "fabrics", "fashion"]
  },
  {
    id: "awe-2027", name: "AWE — Appliance & Electronics World Expo China", short: "AWE 2027",
    category: "Electronics & Tech", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "Mar 17 – 20, 2027", start: "2027-03-17", end: "2027-03-20", confirmed: true, featured: false,
    description: "China's leading home appliance and consumer electronics exhibition, showcasing smart home, AI appliances and digital lifestyle products.",
    website: "https://www.awechina.cn/", tags: ["appliances", "consumer electronics", "smart home", "AI"]
  },
  {
    id: "cross-border-fuzhou-2027", name: "China Cross-Border E-Commerce Trade Fair", short: "Cross-Border E-Commerce Fair 2027",
    category: "Business & Services", city: "Fuzhou", venue: "Fuzhou Strait International Convention & Exhibition Center",
    dateLabel: "Mar 18 – 20, 2027", start: "2027-03-18", end: "2027-03-20", confirmed: true, featured: false,
    description: "A major cross-border e-commerce sourcing event connecting Chinese manufacturers with online sellers, platforms and service providers.",
    website: "https://www.cbecf.com/", tags: ["ecommerce", "cross-border", "sourcing", "platforms"]
  },
  {
    id: "ciff-guangzhou-2027", name: "China International Furniture Fair (Guangzhou)", short: "CIFF Guangzhou 2027",
    category: "Home & Lifestyle", city: "Guangzhou", venue: "China Import and Export Fair Complex, Pazhou",
    dateLabel: "Mar 18 – 21 & 28 – 31, 2027", start: "2027-03-18", end: "2027-03-31", confirmed: true, featured: false,
    description: "The 30th anniversary edition of one of the world's largest furniture fairs, split into a residential cycle and a commercial/office cycle.",
    website: "https://www.ciff-gz.com/", tags: ["furniture", "home", "interior", "design"]
  },
  {
    id: "semicon-china-2027", name: "SEMICON China", short: "SEMICON China 2027",
    category: "Electronics & Tech", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "Mar 24 – 26, 2027", start: "2027-03-24", end: "2027-03-26", confirmed: true, featured: false,
    description: "China's definitive semiconductor industry event for chip designers, equipment makers, materials suppliers and foundries.",
    website: "https://www.semiconchina.org/", tags: ["semiconductors", "chips", "equipment", "fab"]
  },

  /* ---------- APRIL 2027 ---------- */
  {
    id: "cmef-spring-2027", name: "China International Medical Equipment Fair (Spring)", short: "CMEF Spring 2027",
    category: "Healthcare & Medical", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "Apr 9 – 12, 2027", start: "2027-04-09", end: "2027-04-12", confirmed: false, featured: false,
    description: "One of the world's largest medical equipment exhibitions, covering imaging, diagnostics, hospital equipment, consumables and digital health.",
    website: "https://www.cmef.com.cn/", tags: ["medical devices", "healthcare", "diagnostics", "hospital"]
  },
  {
    id: "chinaplas-2027", name: "CHINAPLAS — International Plastics & Rubber Trade Fair", short: "CHINAPLAS 2027",
    category: "Energy & Materials", city: "Shenzhen", venue: "Shenzhen World Exhibition & Convention Center (Bao'an)",
    dateLabel: "Apr 13 – 16, 2027", start: "2027-04-13", end: "2027-04-16", confirmed: true, featured: true,
    description: "Asia's leading plastics and rubber show alternates between Shanghai and Shenzhen. Expect 4,700+ exhibitors across advanced materials, machinery, circular economy and low-carbon technology.",
    website: "https://www.chinaplasonline.com/", tags: ["plastics", "rubber", "materials", "machinery", "circular economy"]
  },
  {
    id: "canton-spring-2027", name: "China Import and Export Fair (141st Session, Spring)", short: "Canton Fair · Spring 2027",
    category: "General Trade", city: "Guangzhou", venue: "Canton Fair Complex, Pazhou",
    dateLabel: "Apr 15 – May 5, 2027", start: "2027-04-15", end: "2027-05-05", confirmed: true, featured: true,
    description: "The world's largest export-oriented trade fair, held twice a year since 1957. Three phases cover electronics, machinery, home goods, furniture, textiles and more.",
    website: "https://www.cantonfair.org.cn/en-US", tags: ["export", "sourcing", "electronics", "home goods", "textiles"]
  },
  {
    id: "cimt-2027", name: "CIMT — China International Machine Tool Show", short: "CIMT 2027",
    category: "Industrial & Manufacturing", city: "Beijing", venue: "China International Exhibition Center (Shunyi)",
    dateLabel: "April 2027", start: "2027-04-19", end: "2027-04-24", confirmed: false, featured: false,
    description: "The odd-year biennial machine tool show, one of the world's four major events of its kind, covering metal cutting, forming, tooling and measurement technology.",
    website: "https://www.cimtshow.com/", tags: ["machine tools", "manufacturing", "engineering", "biennial"]
  },
  {
    id: "auto-shanghai-2027", name: "Shanghai International Automobile Industry Exhibition (22nd)", short: "Auto Shanghai 2027",
    category: "Automotive & Mobility", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "Apr 23 – May 2, 2027", start: "2027-04-23", end: "2027-05-02", confirmed: true, featured: false,
    description: "The 22nd Shanghai auto show, an odd-year biennial and one of the world's largest, covering electric vehicles, components and mobility technology.",
    website: "https://www.autoshanghai.org/", tags: ["automotive", "EV", "mobility", "biennial"]
  },
  {
    id: "nepcon-china-2027", name: "NEPCON China", short: "NEPCON China 2027",
    category: "Electronics & Tech", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "April 2027", start: "2027-04-21", end: "2027-04-23", confirmed: false, featured: false,
    description: "A long-running showcase for electronics manufacturing and assembly — SMT lines, PCB technology, test and measurement, and smart factory solutions.",
    website: "https://www.nepconchina.com/", tags: ["electronics manufacturing", "SMT", "PCB", "assembly"]
  },
  {
    id: "cicpe-2027", name: "China International Consumer Products Expo", short: "Hainan Expo 2027",
    category: "Consumer Goods", city: "Haikou", venue: "Hainan International Convention & Exhibition Center",
    dateLabel: "April 2027", start: "2027-04-13", end: "2027-04-18", confirmed: false, featured: false,
    description: "China's only national-level exhibition themed around consumer goods, held on Hainan island and backed by the province's duty-free and free-trade-port policies.",
    website: "https://www.hainanexpo.org.cn/", tags: ["consumer goods", "retail", "duty free", "Hainan"]
  },

  /* ---------- MAY 2027 ---------- */
  {
    id: "china-sport-show-2027", name: "China International Sporting Goods Show", short: "China Sport Show 2027",
    category: "Consumer Goods", city: "Chengdu", venue: "China Western International Expo City",
    dateLabel: "May 13 – 16, 2027", start: "2027-05-13", end: "2027-05-16", confirmed: true, featured: false,
    description: "China's largest sporting goods and fitness exhibition moves to Chengdu in 2027, covering equipment, apparel, outdoor gear and sport services.",
    website: "https://www.chinasportshow.com/", tags: ["sports", "fitness", "outdoor", "retail"]
  },
  {
    id: "sial-china-2027", name: "SIAL China", short: "SIAL China 2027",
    category: "Food & Beverage", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "May 2027", start: "2027-05-18", end: "2027-05-20", confirmed: false, featured: false,
    description: "The China stop of the global SIAL network connects food and beverage producers, importers, distributors and retailers across Asia and beyond.",
    website: "https://www.sialchina.cn/", tags: ["food", "beverage", "imports", "retail"]
  },
  {
    id: "bakery-china-2027", name: "Bakery China", short: "Bakery China 2027",
    category: "Food & Beverage", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "May 2027", start: "2027-05-19", end: "2027-05-22", confirmed: false, featured: false,
    description: "The bakery and confectionery industry's flagship show in China, covering ingredients, production lines, packaging and retail concepts.",
    website: "https://www.bakerychina.com/", tags: ["bakery", "confectionery", "ingredients", "packaging"]
  },
  {
    id: "china-beauty-2027", name: "China Beauty Expo", short: "China Beauty Expo 2027",
    category: "Fashion & Beauty", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "May 2027", start: "2027-05-12", end: "2027-05-14", confirmed: false, featured: false,
    description: "Asia's leading beauty industry event, connecting cosmetics brands, retailers, distributors, packaging suppliers and professional beauty channels.",
    website: "https://www.chinabeautyexpo.com/", tags: ["beauty", "cosmetics", "retail", "packaging"]
  },
  {
    id: "domotex-2027", name: "DOMOTEX asia / CHINAFLOOR", short: "DOMOTEX asia 2027",
    category: "Home & Lifestyle", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "Late May 2027", start: "2027-05-27", end: "2027-05-29", confirmed: false, featured: false,
    description: "Asia-Pacific's largest flooring and surface covering trade fair, covering wood, carpet, resilient flooring and installation technology.",
    website: "https://www.domotexasia.com/", tags: ["flooring", "interior", "building", "materials"]
  },
  {
    id: "icif-2027", name: "China (Shenzhen) International Cultural Industries Fair", short: "ICIF 2027",
    category: "Creative & Culture", city: "Shenzhen", venue: "Shenzhen Convention & Exhibition Center",
    dateLabel: "May 2027", start: "2027-05-21", end: "2027-05-25", confirmed: false, featured: false,
    description: "A national-level cultural industries fair covering publishing, broadcasting, animation, gaming, design, arts and crafts, and cultural tourism.",
    website: "https://www.icif.cn/", tags: ["culture", "creative", "animation", "design"]
  },

  /* ---------- JUNE 2027 ---------- */
  {
    id: "snec-2027", name: "SNEC International Solar PV & Energy Storage Expo", short: "SNEC 2027",
    category: "Energy & Materials", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "Jun 2 – 4, 2027", start: "2027-06-02", end: "2027-06-04", confirmed: true, featured: false,
    description: "One of the world's largest solar and energy storage exhibitions, covering PV cells and modules, inverters, EPC, hydrogen and grid-scale storage systems.",
    website: "https://www.snec.org.cn/", tags: ["solar", "energy storage", "renewables", "hydrogen"]
  },
  {
    id: "sino-dental-2027", name: "Sino-Dental Beijing", short: "Sino-Dental 2027",
    category: "Healthcare & Medical", city: "Beijing", venue: "China National Convention Center",
    dateLabel: "Jun 9 – 12, 2027", start: "2027-06-09", end: "2027-06-12", confirmed: false, featured: false,
    description: "A major dental trade exhibition and congress covering equipment, materials, implants, orthodontics and oral care, with a strong international exhibitor presence.",
    website: "https://www.sino-dental.com/", tags: ["dental", "implants", "orthodontics", "oral care"]
  },
  {
    id: "gilf-2027", name: "Guangzhou International Lighting Exhibition", short: "GILF 2027",
    category: "Electronics & Tech", city: "Guangzhou", venue: "China Import and Export Fair Complex, Pazhou",
    dateLabel: "Jun 9 – 12, 2027", start: "2027-06-09", end: "2027-06-12", confirmed: true, featured: false,
    description: "The world's largest lighting and LED exhibition, covering decorative luminaires, architectural lighting, smart controls and professional solutions.",
    website: "https://www.lighting-guangzhou.com/", tags: ["lighting", "LED", "design", "smart controls"]
  },
  {
    id: "cphi-china-2027", name: "CPhI China — World Pharmaceutical Frontiers", short: "CPhI China 2027",
    category: "Healthcare & Medical", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "June 2027", start: "2027-06-16", end: "2027-06-18", confirmed: false, featured: false,
    description: "The leading pharmaceutical ingredients, excipients and packaging event in China, connecting API suppliers with finished-drug manufacturers.",
    website: "https://www.cphi-china.cn/", tags: ["pharmaceutical", "API", "ingredients", "packaging"]
  },
  {
    id: "mwc-shanghai-2027", name: "MWC Shanghai", short: "MWC Shanghai 2027",
    category: "Electronics & Tech", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "Late June 2027", start: "2027-06-28", end: "2027-06-30", confirmed: false, featured: false,
    description: "The Asian edition of the world mobile congress, covering telecommunications, 5G/6G, IoT and digital infrastructure.",
    website: "https://www.mwcshanghai.com/", tags: ["telecom", "5G", "IoT", "mobile"]
  },

  /* ---------- JULY 2027 ---------- */
  {
    id: "cisce-2027", name: "China International Supply Chain Expo", short: "CISCE 2027",
    category: "Business & Services", city: "Beijing", venue: "China National Convention Center",
    dateLabel: "Jul 22 – 26, 2027", start: "2027-07-22", end: "2027-07-26", confirmed: false, featured: false,
    description: "A full-industry-chain exhibition organised by CCPIT, covering advanced manufacturing, green agriculture, digital technology, healthy life, smart vehicles and clean energy.",
    website: "https://en.cisce.org.cn/", tags: ["supply chain", "manufacturing", "clean energy", "digital"]
  },
  {
    id: "ispo-shanghai-2027", name: "ISPO Shanghai", short: "ISPO Shanghai 2027",
    category: "Consumer Goods", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "Early July 2027", start: "2027-07-07", end: "2027-07-09", confirmed: false, featured: false,
    description: "The Shanghai edition of the sports and outdoor industry platform, covering active lifestyle, outdoor gear and sport fashion.",
    website: "https://www.ispo.com.cn/", tags: ["sports", "outdoor", "lifestyle", "fashion"]
  },

  /* ---------- AUGUST 2027 ---------- */
  {
    id: "pet-fair-asia-2027", name: "Pet Fair Asia", short: "Pet Fair Asia 2027",
    category: "Consumer Goods", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "August 2027", start: "2027-08-18", end: "2027-08-20", confirmed: false, featured: false,
    description: "Asia's leading pet industry trade show, covering pet food, accessories, healthcare, services and retail concepts for a fast-growing consumer segment.",
    website: "https://www.petfairasia.com/", tags: ["pet", "consumer", "retail", "food"]
  },
  {
    id: "intertextile-autumn-2027", name: "Intertextile Shanghai Apparel Fabrics — Autumn", short: "Intertextile Autumn 2027",
    category: "Fashion & Beauty", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "Late August 2027", start: "2027-08-25", end: "2027-08-27", confirmed: false, featured: false,
    description: "The autumn fabrics fair, timed for buyers preparing the next fashion season, with strong international pavilions and specialty zones.",
    website: "https://intertextile-shanghai-apparel-fabrics-autumn.hk.messefrankfurt.com/", tags: ["textiles", "fabrics", "fashion", "apparel"]
  },

  /* ---------- SEPTEMBER 2027 ---------- */
  {
    id: "ciff-shanghai-2027", name: "China International Furniture Fair (Shanghai)", short: "CIFF Shanghai 2027",
    category: "Home & Lifestyle", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "Early September 2027", start: "2027-09-05", end: "2027-09-08", confirmed: false, featured: false,
    description: "The Shanghai edition of CIFF focuses on contemporary furniture, design brands, office contracts and the trade side of the home furnishing industry.",
    website: "https://www.ciff-sh.com/", tags: ["furniture", "design", "office", "home"]
  },
  {
    id: "ciof-2027", name: "CIOF — China International Optics Fair (Beijing)", short: "CIOF 2027",
    category: "Healthcare & Medical", city: "Beijing", venue: "China National Convention Center",
    dateLabel: "Sep 7 – 9, 2027", start: "2027-09-07", end: "2027-09-09", confirmed: false, featured: false,
    description: "A core trade show for opticians and eyewear retailers, covering frames, lenses and ophthalmic equipment.",
    website: "https://www.ciof.cn/", tags: ["optics", "eyewear", "ophthalmic", "retail"]
  },
  {
    id: "cioe-2027", name: "CIOE — China International Optoelectronic Exposition", short: "CIOE 2027",
    category: "Electronics & Tech", city: "Shenzhen", venue: "Shenzhen World Exhibition & Convention Center (Bao'an)",
    dateLabel: "Sep 8 – 10, 2027", start: "2027-09-08", end: "2027-09-10", confirmed: false, featured: false,
    description: "A major optoelectronics show covering lasers, infrared, precision optics and optical communications, with a large laser pavilion.",
    website: "https://www.cioe.cn/", tags: ["optics", "lasers", "photonics", "communications"]
  },
  {
    id: "ciftis-2027", name: "China International Fair for Trade in Services", short: "CIFTIS 2027",
    category: "Business & Services", city: "Beijing", venue: "China National Convention Center",
    dateLabel: "Early September 2027", start: "2027-09-09", end: "2027-09-13", confirmed: false, featured: false,
    description: "Beijing's high-profile services trade platform covers logistics, supply chain, fintech, consulting, culture and tourism — as much about forums as exhibits.",
    website: "https://www.ciftis.org/", tags: ["services", "fintech", "logistics", "culture"]
  },
  {
    id: "cifit-2027", name: "China International Fair for Investment and Trade", short: "CIFIT 2027",
    category: "Business & Services", city: "Xiamen", venue: "Xiamen International Convention & Exhibition Center",
    dateLabel: "Sep 8 – 11, 2027", start: "2027-09-08", end: "2027-09-11", confirmed: false, featured: false,
    description: "Launched in 1997, CIFIT is a major platform for two-way investment promotion, matching overseas investors with Chinese provinces, cities and industrial parks.",
    website: "https://www.chinafair.org.cn/", tags: ["investment", "trade", "industrial parks"]
  },
  {
    id: "cisma-2027", name: "CISMA — China International Sewing Machinery & Accessories Show", short: "CISMA 2027",
    category: "Industrial & Manufacturing", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "Sep 16 – 19, 2027", start: "2027-09-16", end: "2027-09-19", confirmed: false, featured: false,
    description: "An odd-year biennial for sewing equipment and garment manufacturing machinery — the place to source production lines rather than fabrics.",
    website: "https://www.cisma.com.cn/", tags: ["sewing machines", "garment manufacturing", "machinery", "biennial"]
  },
  {
    id: "caexpo-2027", name: "China–ASEAN Expo", short: "CAEXPO 2027",
    category: "General Trade", city: "Nanning", venue: "Nanning International Convention & Exhibition Center",
    dateLabel: "Sep 17 – 21, 2027", start: "2027-09-17", end: "2027-09-21", confirmed: false, featured: false,
    description: "The flagship trade platform between China and ASEAN members, with country pavilions, commodity exhibitions and investment forums held annually in Guangxi.",
    website: "https://www.caexpo.org/", tags: ["ASEAN", "import export", "Southeast Asia"]
  },
  {
    id: "gdte-2027", name: "Global Digital Trade Expo", short: "GDTE 2027",
    category: "Electronics & Tech", city: "Hangzhou", venue: "Hangzhou International Expo Center",
    dateLabel: "Late September 2027", start: "2027-09-25", end: "2027-09-29", confirmed: false, featured: false,
    description: "China's only national-level international professional exhibition dedicated to digital trade, hosted in the heart of the country's e-commerce capital.",
    website: "https://www.gdte.org.cn/En/", tags: ["digital trade", "ecommerce", "AI", "data"]
  },

  /* ---------- OCTOBER 2027 ---------- */
  {
    id: "ciif-2027", name: "China International Industry Fair", short: "CIIF 2027",
    category: "Industrial & Manufacturing", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "October 2027", start: "2027-10-13", end: "2027-10-17", confirmed: false, featured: true,
    description: "A heavyweight industrial showcase spanning automation, robotics, new energy vehicles, aerospace and digital factory solutions — the place to talk production lines rather than pieces.",
    website: "https://www.ciif-expo.cn/", tags: ["automation", "robotics", "industry 4.0", "new energy"]
  },
  {
    id: "canton-autumn-2027", name: "China Import and Export Fair (142nd Session, Autumn)", short: "Canton Fair · Autumn 2027",
    category: "General Trade", city: "Guangzhou", venue: "Canton Fair Complex, Pazhou",
    dateLabel: "Oct 15 – Nov 4, 2027", start: "2027-10-15", end: "2027-11-04", confirmed: false, featured: false,
    description: "The autumn edition of the world's largest export fair, running in three phases across 54 product zones, with dates based on the established schedule.",
    website: "https://www.cantonfair.org.cn/en-US", tags: ["export", "sourcing", "wholesale", "manufacturing"]
  },
  {
    id: "yiwu-fair-2027", name: "Yiwu International Commodities Fair", short: "Yiwu Fair 2027",
    category: "Consumer Goods", city: "Yiwu", venue: "Yiwu International Expo Center",
    dateLabel: "October 2027", start: "2027-10-21", end: "2027-10-25", confirmed: false, featured: false,
    description: "A large small-commodities fair held in Zhejiang's wholesale capital, ideal for buyers sourcing everyday consumer products, gifts, hardware and household items.",
    website: "https://www.yiwufair.com/", tags: ["commodities", "wholesale", "gifts", "household"]
  },
  {
    id: "ciame-2027", name: "CIAME — China International Agricultural Machinery Exhibition", short: "CIAME 2027",
    category: "Industrial & Manufacturing", city: "Tianjin", venue: "National Convention and Exhibition Center (Tianjin)",
    dateLabel: "October 2027", start: "2027-10-20", end: "2027-10-22", confirmed: false, featured: false,
    description: "China's largest agricultural machinery exhibition, covering tractors, harvesters, crop-protection drones and irrigation equipment.",
    website: "https://www.ciame.com.cn/", tags: ["agriculture", "machinery", "drones", "irrigation"]
  },
  {
    id: "dentech-2027", name: "DenTech China — International Dental Equipment & Technology Exhibition", short: "DenTech China 2027",
    category: "Healthcare & Medical", city: "Shanghai", venue: "Shanghai World Expo Exhibition & Convention Center",
    dateLabel: "October 2027", start: "2027-10-20", end: "2027-10-22", confirmed: false, featured: false,
    description: "The third of China's major dental exhibitions, focused on equipment, digital dentistry and clinical technology.",
    website: "https://www.dentechina.com/", tags: ["dental", "digital dentistry", "equipment", "clinical"]
  },
  {
    id: "cpse-2027", name: "CPSE — China Public Security Expo", short: "CPSE 2027",
    category: "Electronics & Tech", city: "Shenzhen", venue: "Shenzhen Convention & Exhibition Center (Futian)",
    dateLabel: "Oct 28 – 31, 2027", start: "2027-10-28", end: "2027-10-31", confirmed: true, featured: false,
    description: "An odd-year biennial and one of the world's largest security exhibitions, covering video surveillance, access control and smart city systems.",
    website: "https://www.cpse.com.cn/", tags: ["security", "surveillance", "smart city", "biennial"]
  },

  /* ---------- NOVEMBER 2027 ---------- */
  {
    id: "ciie-2027", name: "China International Import Expo (9th Edition)", short: "CIIE 2027",
    category: "General Trade", city: "Shanghai", venue: "National Exhibition and Convention Center (NECC)",
    dateLabel: "Nov 5 – 10, 2027", start: "2027-11-05", end: "2027-11-10", confirmed: false, featured: true,
    description: "China's flagship import-focused expo puts foreign brands in front of Chinese distributors, retail platforms, hospital groups and government purchasing delegations.",
    website: "https://www.ciie.org/zbh/en/", tags: ["imports", "consumer goods", "medical devices", "services"]
  },
  {
    id: "fhc-china-2027", name: "FHC China — Shanghai International Food Exhibition", short: "FHC China 2027",
    category: "Food & Beverage", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "November 2027", start: "2027-11-09", end: "2027-11-11", confirmed: false, featured: false,
    description: "A leading foodservice and hospitality trade show for hotels, restaurants, cafés and caterers, with alongside events for wine, coffee and bakery.",
    website: "https://www.fhcchina.com/", tags: ["foodservice", "hospitality", "hotels", "coffee"]
  },
  {
    id: "chtf-2027", name: "China High-Tech Fair", short: "CHTF 2027",
    category: "Electronics & Tech", city: "Shenzhen", venue: "Shenzhen Convention & Exhibition Center",
    dateLabel: "Mid-November 2027", start: "2027-11-11", end: "2027-11-15", confirmed: false, featured: false,
    description: "Shenzhen's technology proving ground: high-tech electronics, IT, green tech and venture capital, with a especially lively startup presence.",
    website: "https://www.chtf.com/", tags: ["high-tech", "electronics", "startups", "venture capital"]
  },
  {
    id: "cips-pet-2027", name: "CIPS — China International Pet Show", short: "CIPS 2027",
    category: "Consumer Goods", city: "Guangzhou", venue: "China Import and Export Fair Complex, Pazhou",
    dateLabel: "November 2027", start: "2027-11-17", end: "2027-11-20", confirmed: false, featured: false,
    description: "Asia's largest pet industry exhibition, covering food, accessories, aquatics, veterinary equipment and grooming at the Canton Fair venue.",
    website: "https://www.cipscom.com/", tags: ["pet", "food", "veterinary", "aquatics"]
  },
  {
    id: "dmp-dongguan-2027", name: "DMP Greater Bay Area Industrial Expo", short: "DMP Industrial Expo 2027",
    category: "Industrial & Manufacturing", city: "Dongguan", venue: "Dongguan International Trade & Exhibition Center",
    dateLabel: "November 2027", start: "2027-11-18", end: "2027-11-21", confirmed: false, featured: false,
    description: "A manufacturing-focused expo in the heart of the Pearl River Delta, strong in moulds, plastics, machine tools, automation and industrial internet applications.",
    website: "https://www.dmp-expo.com/", tags: ["moulds", "industrial", "automation", "Greater Bay Area"]
  },
  {
    id: "auto-guangzhou-2027", name: "Auto Guangzhou (25th Edition)", short: "Auto Guangzhou 2027",
    category: "Automotive & Mobility", city: "Guangzhou", venue: "China Import and Export Fair Complex, Pazhou",
    dateLabel: "Late Nov – early Dec 2027", start: "2027-11-25", end: "2027-12-04", confirmed: false, featured: false,
    description: "One of China's largest auto shows, held at year end and covering new vehicles, components and aftermarket services.",
    website: "https://www.autoguangzhou.com.cn/", tags: ["automotive", "new vehicles", "components", "aftermarket"]
  },

  /* ---------- DECEMBER 2027 ---------- */
  {
    id: "marintec-2027", name: "Marintec China 2027", short: "Marintec China 2027",
    category: "Industrial & Manufacturing", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
    dateLabel: "December 2027", start: "2027-12-07", end: "2027-12-10", confirmed: false, featured: false,
    description: "An odd-year biennial maritime exhibition covering shipbuilding, marine equipment, offshore engineering and port technology.",
    website: "https://www.marintecchina.com/", tags: ["maritime", "shipbuilding", "offshore", "ports", "biennial"]
  }
];

/* ---------- constants & helpers ---------- */
const CATEGORIES = [...new Set(exhibitions.map(e => e.category))].sort();
const CITIES = [...new Set(exhibitions.map(e => e.city))].sort();
const MONTHS = [...new Set(exhibitions.map(e => new Date(e.start + "T00:00:00").getMonth()))].sort((a,b)=>a-b)
  .map(m => ({ num: m, name: new Date(2027, m, 1).toLocaleString("en-US", { month: "long" }) }));

const ICONS = {
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20.5S3.5 15 3.5 9.2A4.7 4.7 0 0 1 12 6.8a4.7 4.7 0 0 1 8.5 2.4c0 5.8-8.5 11.3-8.5 11.3Z"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'
};

const state = {
  query: "",
  category: "All",
  city: "All",
  month: "All",
  sort: "date",
  savedOnly: false,
  visible: 9,
  saved: new Set(JSON.parse(localStorage.getItem("ce-saved") || "[]"))
};

const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

function persistSaved() {
  localStorage.setItem("ce-saved", JSON.stringify([...state.saved]));
}

function filteredExhibitions() {
  const q = state.query.trim().toLowerCase();
  let list = exhibitions.filter(e => {
    if (state.category !== "All" && e.category !== state.category) return false;
    if (state.city !== "All" && e.city !== state.city) return false;
    if (state.month !== "All" && new Date(e.start + "T00:00:00").getMonth() !== Number(state.month)) return false;
    if (state.savedOnly && !state.saved.has(e.id)) return false;
    if (q) {
      const haystack = [e.name, e.short, e.category, e.city, e.venue, e.description, ...e.tags].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  list.sort((a, b) => {
    if (state.sort === "name") return a.name.localeCompare(b.name);
    if (state.sort === "city") return a.city.localeCompare(b.city) || a.start.localeCompare(b.start);
    return a.start.localeCompare(b.start);
  });
  return list;
}

function statusBadge(e) {
  return e.confirmed
    ? '<span class="status-badge">Confirmed</span>'
    : '<span class="status-badge estimated">Expected</span>';
}

/* ---------- rendering ---------- */
function renderFeatured() {
  const picks = ["automechanika-shanghai", "canton-spring-2027", "ciie-2027"];
  $("#featuredGrid").innerHTML = picks.map((id, i) => {
    const e = exhibitions.find(x => x.id === id);
    const d = new Date(e.start + "T00:00:00");
    const month = d.toLocaleString("en-US", { month: "short" }).toUpperCase();
    return `
      <button class="feature-card" data-id="${e.id}">
        <div class="feature-visual">
          <span class="feature-month">${month}<small>${d.getFullYear()}</small></span>
          <span class="feature-mark">0${i + 1}</span>
        </div>
        <div class="feature-body">
          <span class="feature-tag">${e.category}</span>
          <h3>${e.short}</h3>
          <p>${e.description}</p>
          <div class="feature-meta">
            <span>${ICONS.pin}${e.city}</span>
            <span>${ICONS.cal}${e.dateLabel}</span>
          </div>
        </div>
      </button>`;
  }).join("");
}

function renderIndustries() {
  const main = ["General Trade", "Consumer Goods", "Electronics & Tech", "Industrial & Manufacturing",
    "Automotive & Mobility", "Healthcare & Medical", "Food & Beverage", "Home & Lifestyle",
    "Fashion & Beauty", "Energy & Materials", "Business & Services", "Creative & Culture"];
  $("#industryGrid").innerHTML = main.map((c, i) => `
    <button class="industry-chip" data-industry="${c}">
      <span class="ico">${String(i + 1).padStart(2, "0")}</span>
      <span>${c}</span>
    </button>`).join("");
}

function renderCards() {
  const list = filteredExhibitions();
  const shown = list.slice(0, state.visible);
  $("#expoGrid").innerHTML = shown.map((e, i) => `
    <article class="expo-card" data-id="${e.id}">
      <div class="card-top">
        <span class="card-category">${e.category}</span>
        <button class="save-btn ${state.saved.has(e.id) ? "is-saved" : ""}" data-save="${e.id}" aria-label="${state.saved.has(e.id) ? "Remove from saved" : "Save this fair"}">${ICONS.heart}</button>
      </div>
      <h3>${e.short}</h3>
      <div class="card-meta">${ICONS.pin}<span>${e.city} · ${e.venue}</span></div>
      <div class="card-meta">${ICONS.cal}<span>${e.dateLabel} ${statusBadge(e)}</span></div>
      <p class="card-desc">${e.description}</p>
      <div class="card-footer">
        <button class="text-link" data-detail="${e.id}">View details ${ICONS.arrow}</button>
        <span class="card-idx">${String(i + 1).padStart(2, "0")}</span>
      </div>
    </article>`).join("");

  $("#resultCount").textContent = list.length
    ? `Showing ${shown.length} of ${list.length} exhibition${list.length === 1 ? "" : "s"}`
    : "No exhibitions match your filters";
  $("#emptyState").hidden = list.length !== 0;
  $("#loadMore").hidden = shown.length >= list.length;
  $("#savedCount").textContent = state.saved.size;
  const hasFilters = state.query || state.category !== "All" || state.city !== "All" || state.month !== "All" || state.savedOnly;
  $("#clearFilters").hidden = !hasFilters;
}

function renderAll() { renderCards(); }

/* ---------- modal ---------- */
function openModal(id) {
  const e = exhibitions.find(x => x.id === id);
  if (!e) return;
  $("#modalContent").innerHTML = `
    <div class="modal-hero">
      <span class="modal-tag">${e.category}</span>
      <h2 id="modalTitle">${e.name}</h2>
      <div class="modal-sub">${e.city}, China · ${e.dateLabel}</div>
    </div>
    <div class="modal-body">
      <div class="modal-facts">
        <div class="fact"><div class="fact-label">Dates</div><div class="fact-value">${e.dateLabel} ${statusBadge(e)}</div></div>
        <div class="fact"><div class="fact-label">Venue</div><div class="fact-value">${e.venue}</div></div>
        <div class="fact"><div class="fact-label">City</div><div class="fact-value">${e.city}</div></div>
        <div class="fact"><div class="fact-label">Industry</div><div class="fact-value">${e.category}</div></div>
      </div>
      <h4>About this fair</h4>
      <p class="modal-desc">${e.description}</p>
      <h4>Good for</h4>
      <div class="modal-tags">${e.tags.map(t => `<span>${t}</span>`).join("")}</div>
      <div class="modal-actions">
        <a class="pill-btn pill-btn-solid" href="${e.website}" target="_blank" rel="noopener noreferrer">Official website ${ICONS.external}</a>
        <button class="pill-btn pill-btn-outline" id="addCalendar">Add to calendar ${ICONS.cal}</button>
        <button class="pill-btn pill-btn-outline" id="modalSave">${state.saved.has(e.id) ? "♥ Saved" : "♡ Save fair"}</button>
      </div>
      <p class="modal-note">Dates marked “Expected” follow the organiser's usual schedule — confirm on the official site before booking travel.</p>
    </div>`;

  $("#modalOverlay").hidden = false;
  document.body.style.overflow = "hidden";
  $("#modalClose").focus();

  $("#addCalendar").addEventListener("click", () => downloadICS(e));
  $("#modalSave").addEventListener("click", () => {
    toggleSave(e.id);
    $("#modalSave").textContent = state.saved.has(e.id) ? "♥ Saved" : "♡ Save fair";
  });
}

function closeModal() {
  $("#modalOverlay").hidden = true;
  document.body.style.overflow = "";
}

function downloadICS(e) {
  const fmt = s => s.replace(/-/g, "");
  const nextDay = new Date(e.end + "T00:00:00");
  nextDay.setDate(nextDay.getDate() + 1);
  const end = nextDay.toISOString().slice(0, 10).replace(/-/g, "");
  const content = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//China Expo Guide//EN", "BEGIN:VEVENT",
    `UID:${e.id}@chinaexpo.guide`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
    `DTSTART;VALUE=DATE:${fmt(e.start)}`, `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${e.name}`, `LOCATION:${e.venue}, ${e.city}, China`,
    `DESCRIPTION:${e.description.replace(/\n/g, " ")}`,
    `URL:${e.website}`, "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${e.id}.ics`;
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ---------- actions ---------- */
function toggleSave(id) {
  if (state.saved.has(id)) state.saved.delete(id);
  else state.saved.add(id);
  persistSaved();
  renderCards();
}

function applyQuery(value) {
  state.query = value;
  $("#searchInput").value = value;
  $("#heroSearchInput").value = value;
  state.visible = 9;
  renderCards();
  $("#discover").scrollIntoView({ behavior: "smooth" });
}

function setCategory(value) {
  state.category = state.category === value ? "All" : value;
  $("#categoryFilter").value = state.category;
  state.visible = 9;
  renderCards();
  $("#discover").scrollIntoView({ behavior: "smooth" });
}

function setCity(value) {
  state.city = state.city === value ? "All" : value;
  $("#cityFilter").value = state.city;
  state.visible = 9;
  renderCards();
  $("#discover").scrollIntoView({ behavior: "smooth" });
}

function clearFilters() {
  state.query = ""; state.category = "All"; state.city = "All"; state.month = "All";
  state.sort = "date"; state.savedOnly = false; state.visible = 9;
  $("#searchInput").value = ""; $("#heroSearchInput").value = "";
  $("#categoryFilter").value = "All"; $("#cityFilter").value = "All";
  $("#monthFilter").value = "All"; $("#sortFilter").value = "date";
  $("#savedToggle").setAttribute("aria-pressed", "false");
  renderCards();
}

/* ---------- init ---------- */
function init() {
  // populate selects
  $("#categoryFilter").insertAdjacentHTML("beforeend", CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join(""));
  $("#cityFilter").insertAdjacentHTML("beforeend", CITIES.map(c => `<option value="${c}">${c}</option>`).join(""));
  $("#monthFilter").insertAdjacentHTML("beforeend", MONTHS.map(m => `<option value="${m.num}">${m.name}</option>`).join(""));

  // dynamic stats
  const stats = $$(".hero-stats strong");
  if (stats[0]) stats[0].textContent = exhibitions.length;
  if (stats[1]) stats[1].textContent = CITIES.length;
  if (stats[2]) stats[2].textContent = CATEGORIES.length;

  renderFeatured();
  renderIndustries();
  renderCards();

  // hero search
  $("#heroSearchForm").addEventListener("submit", ev => { ev.preventDefault(); applyQuery($("#heroSearchInput").value); });
  $("#headerSearch").addEventListener("click", () => {
    $("#heroSearchInput").focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  $$(".tag").forEach(btn => btn.addEventListener("click", () => applyQuery(btn.dataset.tag)));

  // filters
  $("#searchInput").addEventListener("input", ev => { state.query = ev.target.value; state.visible = 9; renderCards(); });
  $("#categoryFilter").addEventListener("change", ev => { state.category = ev.target.value; state.visible = 9; renderCards(); });
  $("#cityFilter").addEventListener("change", ev => { state.city = ev.target.value; state.visible = 9; renderCards(); });
  $("#monthFilter").addEventListener("change", ev => { state.month = ev.target.value; state.visible = 9; renderCards(); });
  $("#sortFilter").addEventListener("change", ev => { state.sort = ev.target.value; renderCards(); });
  $("#savedToggle").addEventListener("click", () => {
    state.savedOnly = !state.savedOnly;
    $("#savedToggle").setAttribute("aria-pressed", String(state.savedOnly));
    state.visible = 9;
    renderCards();
  });
  $("#loadMore").addEventListener("click", () => { state.visible += 9; renderCards(); });
  $("#clearFilters").addEventListener("click", clearFilters);
  $("#emptyClear").addEventListener("click", clearFilters);

  // delegated card / chip clicks
  document.addEventListener("click", ev => {
    const saveBtn = ev.target.closest("[data-save]");
    if (saveBtn) { ev.stopPropagation(); toggleSave(saveBtn.dataset.save); return; }
    const detail = ev.target.closest("[data-detail], .feature-card");
    if (detail) { openModal(detail.dataset.detail || detail.dataset.id); return; }
    const industry = ev.target.closest("[data-industry]");
    if (industry) { setCategory(industry.dataset.industry); return; }
    const city = ev.target.closest("[data-city]");
    if (city) { setCity(city.dataset.city); return; }
    const footerTag = ev.target.closest("[data-footer-tag]");
    if (footerTag) { ev.preventDefault(); applyQuery(footerTag.dataset.footerTag); }
  });

  // card keyboard access
  $("#expoGrid").addEventListener("keydown", ev => {
    if (ev.key === "Enter" && ev.target.classList.contains("expo-card")) openModal(ev.target.dataset.id);
  });

  // modal
  $("#modalClose").addEventListener("click", closeModal);
  $("#modalOverlay").addEventListener("click", ev => { if (ev.target.id === "modalOverlay") closeModal(); });
  document.addEventListener("keydown", ev => { if (ev.key === "Escape" && !$("#modalOverlay").hidden) closeModal(); });

  // newsletter
  $("#newsletterForm").addEventListener("submit", ev => {
    ev.preventDefault();
    $("#formNote").textContent = "Thanks — you're on the list. See you in your inbox.";
    ev.target.querySelector("input").value = "";
  });

  // mobile nav
  $("#menuToggle").addEventListener("click", () => {
    const nav = $("#mainNav");
    nav.classList.toggle("open");
    $("#menuToggle").setAttribute("aria-expanded", String(nav.classList.contains("open")));
  });
  $$("#mainNav a").forEach(a => a.addEventListener("click", () => $("#mainNav").classList.remove("open")));
}

document.addEventListener("DOMContentLoaded", init);
