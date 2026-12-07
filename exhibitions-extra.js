/* Incrementally added exhibitions (idempotent: skips ids already present). */
(function () {
  if (typeof exhibitions === "undefined") return;
  var existing = {};
  exhibitions.forEach(function (e) { existing[e.id] = true; });
  [
    {
      id: "cmeh-shenzhen-2026", name: "Shenzhen International Medical Devices Exhibition (CMEH) 2026", short: "CMEH Shenzhen 2026",
      category: "Healthcare & Medical", city: "Shenzhen", venue: "Shenzhen World Exhibition & Convention Center (Bao'an)",
      dateLabel: "Dec 9 – 11, 2026", start: "2026-12-09", end: "2026-12-11", confirmed: true, featured: true,
      description: "The 50th edition of this Greater Bay Area medical devices fair, themed 'High-end Healthcare, Innovative Manufacturing', covering medical imaging, IVD, consumables, rehabilitation and smart healthcare.",
      website: "http://www.shjtylexpo.com/", tags: ["medical devices", "healthcare", "IVD", "rehabilitation"]
    },
    {
      id: "sz-ivd-2026", name: "Shenzhen International Laboratory Medicine & IVD Expo 2026", short: "Shenzhen IVD Expo 2026",
      category: "Healthcare & Medical", city: "Shenzhen", venue: "Shenzhen World Exhibition & Convention Center (Bao'an)",
      dateLabel: "Dec 9 – 11, 2026", start: "2026-12-09", end: "2026-12-11", confirmed: true, featured: false,
      description: "A co-located specialist show covering laboratory medicine, in-vitro diagnostics reagents, POCT and testing equipment, running alongside the Shenzhen medical devices fair.",
      website: "http://www.shjtylexpo.com/", tags: ["IVD", "diagnostics", "laboratory", "POCT"]
    },
    {
      id: "sz-dental-2026", name: "Shenzhen Asia-Pacific Dental Medicine & Technology Expo 2026", short: "Shenzhen Dental Expo 2026",
      category: "Healthcare & Medical", city: "Shenzhen", venue: "Shenzhen World Exhibition & Convention Center (Bao'an)",
      dateLabel: "Dec 9 – 11, 2026", start: "2026-12-09", end: "2026-12-11", confirmed: true, featured: false,
      description: "A dental medicine and technology exhibition held alongside the Shenzhen medical devices fair, covering oral imaging, implants, materials and clinical equipment.",
      website: "http://www.shjtylexpo.com/", tags: ["dental", "oral care", "medical devices", "equipment"]
    },
    {
      id: "ep-power-2026", name: "China International Electric Power Equipment & Technology Exhibition (EP Power) 2026", short: "EP Power China 2026",
      category: "Energy & Materials", city: "Shanghai", venue: "Shanghai New International Expo Center (SNIEC)",
      dateLabel: "Dec 3 – 5, 2026", start: "2026-12-03", end: "2026-12-05", confirmed: true, featured: false,
      description: "A long-established power equipment fair co-located with CDCE, covering power generation, transmission, distribution and smart-grid technology.",
      website: "https://www.cdce.cn/", tags: ["power", "energy", "grid", "electrical equipment"]
    }
  ].forEach(function (e) { if (!existing[e.id]) exhibitions.push(e); });

  /* Make HubSpot's post-submit thank-you message readable on the white panel.
     HubSpot renders its success text in a near-white colour; force dark ink. */
  var css = [
    '.hubspot-form-slot .hs-submit-success,',
    '.hubspot-form-slot .hs-form-success,',
    '.hubspot-form-slot .hbspt-form-success,',
    '.hubspot-form-slot .hs-submit-success-message,',
    '.hubspot-form-slot [class*="submit-success"],',
    '.hubspot-form-slot [class*="form-success"] {',
    '  color:#1f1f1f !important; font-family:"DM Sans",sans-serif !important;',
    '  font-size:15px !important; font-weight:500 !important; line-height:1.6 !important;',
    '  text-align:center !important; padding:18px 4px !important; background:transparent !important;',
    '}',
    '.hubspot-form-slot [class*="submit-success"] * ,',
    '.hubspot-form-slot [class*="form-success"] * { color:#1f1f1f !important; }',
    '.hubspot-form-slot [class*="success"] a { color:#f44 !important; text-decoration:underline !important; }'
  ].join('\n');
  try {
    var st = document.createElement('style');
    st.setAttribute('data-hs-success-fix', '1');
    st.appendChild(document.createTextNode(css));
    (document.head || document.body).appendChild(st);
  } catch (e) {}
})();
