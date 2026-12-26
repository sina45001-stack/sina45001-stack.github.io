/**
 * Willow & Stone — Multi-Location UK Massage Sanctuary Collection
 * --------------------------------------------------------------------------
 * EASY EDIT CONFIG:
 * Edit your real spa names, addresses, UK phone numbers, WhatsApp numbers
 * (country code digits only, e.g. 447700900123), emails, and pricing below.
 *
 * Every booking confirmation, WhatsApp message, email subject, and enquiry
 * automatically tags the EXACT spa house name + branch code so you always
 * know which location the appointment came from.
 *
 * Direct shareable links work automatically too:
 *   ?location=mayfair
 *   ?location=knightsbridge
 *   ?location=manchester
 *   ?location=edinburgh
 */

const LOCATIONS = {
  mayfair: {
    id: "mayfair",
    code: "MAY",
    name: "Mayfair",
    fullName: "Willow & Stone — Mayfair",
    city: "London W1K",
    styleLabel: "Georgian Quiet Luxury",
    swatch: "#25362c",
    heroImage: "assets/hero-spa.jpg",
    heroImageAlt: "Sunlit Georgian townhouse massage suite in Mayfair, London",
    heroEyebrow: "Mayfair, London W1K · Georgian Quiet Luxury",
    heroTitle: "Restorative massage, unhurried and deeply quiet.",
    heroLead:
      "A sunlit Georgian townhouse sanctuary dedicated exclusively to therapeutic massage, warm basalt stones, and small-batch Cotswold botanical oils.",
    philosophyEyebrow: "The Mayfair House · Est. 2019",
    philosophyTitle: "Designed around touch, stillness, and time.",
    philosophyLead:
      "We focus exclusively on restorative bodywork. No crowded thermal queues, no rushed turnover — just limewashed rooms, heated organic linen tables, and therapists who listen closely.",
    philosophyBody:
      "Every appointment begins with an unhurried consultation to calibrate pressure and botanical blend, followed by chamomile and nettle tea in our quiet lounge.",
    philosophyCaption:
      "Mayfair quiet lounge — complimentary herbal infusion served before and after every session.",
    moodSummary: "Sunlit limewash plaster, oak beams & English lavender oils.",
    shortAddress: "14 Mount Street, Mayfair, London W1K 2TH",
    fullAddressHtml:
      "14 Mount Street, Mayfair<br />London W1K 2TH, United Kingdom",
    directions:
      "A five-minute walk from Bond Street and Green Park stations. Please ring the brass bell beside the courtyard door on arrival.",
    hoursSummary: "Daily · 09:00 – 21:00",
    hoursHtml:
      "Mon – Fri: 09:00 – 21:00<br />Sat – Sun: 10:00 – 20:00",
    phoneDisplay: "+44 (0)20 7946 0821",
    phoneHref: "tel:+442079460821",
    whatsappNumber: "442079460821", // Replace with your real WhatsApp number
    email: "mayfair@willowandstone.co.uk",
    priceDelta: 0,
    exclusiveTreatment: {
      id: "mayfair-georgian-calm",
      name: "Mayfair Georgian Botanical Reset",
      category: "exclusive",
      tag: "Mayfair Exclusive",
      exclusiveFor: "mayfair",
      description:
        "Our flagship Mount Street ritual combining warm rosemary linen compresses, slow myofascial back work, and Cotswold lavender scalp therapy.",
      options: [
        { label: "75 min", price: 135 },
        { label: "105 min", price: 175 },
      ],
    },
    quotes: [
      {
        text: "The calmest hour I’ve spent in London all year. My therapist found every knot in my upper back without ever feeling rushed.",
        author: "Hannah Whitaker",
        area: "Marylebone",
      },
      {
        text: "Quiet Georgian elegance at its best. The warm lavender compress and tea afterwards make Mayfair my monthly ritual.",
        author: "Oliver Brooks",
        area: "Canary Wharf",
      },
      {
        text: "Immaculate rooms, genuine therapeutic skill, and effortless booking via WhatsApp straight to the Mayfair desk.",
        author: "Claire Bennett",
        area: "Chelsea",
      },
    ],
  },

  knightsbridge: {
    id: "knightsbridge",
    code: "KNI",
    name: "Knightsbridge",
    fullName: "Willow & Stone — Knightsbridge",
    city: "London SW1X",
    styleLabel: "Nocturnal Candlelight Suite",
    swatch: "#c9a774",
    heroImage: "assets/knightsbridge-spa.jpg",
    heroImageAlt: "Moody candlelit evening massage suite in Knightsbridge, London",
    heroEyebrow: "Knightsbridge, London SW1X · Nocturnal Candlelight",
    heroTitle: "Candlelit stillness after dark in SW1X.",
    heroLead:
      "An intimate evening sanctuary wrapped in espresso Venetian plaster, smoked oak beams, and amber oil alchemy designed for deep evening rest.",
    philosophyEyebrow: "The Knightsbridge House · Evening Sanctuary",
    philosophyTitle: "Rich warmth, hushed light, deep sleep.",
    philosophyLead:
      "Tailored for late-evening unwinds after long flights or demanding weeks. Every suite is softly lit by beeswax taper sconces and warmed to your preference.",
    philosophyBody:
      "Choose our amber, frankincense, and sandalwood evening blends before drifting into slow, enveloping strokes that quiet the nervous system.",
    philosophyCaption:
      "Private waiting salon — warm spiced chamomile poured on arrival during evening sessions.",
    moodSummary: "Espresso Venetian plaster, beeswax sconces & amber sandalwood.",
    shortAddress: "28 Cadogan Place, Knightsbridge, London SW1X 9RY",
    fullAddressHtml:
      "28 Cadogan Place, Knightsbridge<br />London SW1X 9RY, United Kingdom",
    directions:
      "Moments from Sloane Square and Knightsbridge Underground. Private courtyard entrance opens until 22:30 for late bookings.",
    hoursSummary: "Daily · 10:00 – 22:30",
    hoursHtml:
      "Mon – Sat: 10:00 – 22:30<br />Sun: 11:00 – 21:00",
    phoneDisplay: "+44 (0)20 7946 0942",
    phoneHref: "tel:+442079460942",
    whatsappNumber: "442079460821", // Replace with branch or central WhatsApp number
    email: "knightsbridge@willowandstone.co.uk",
    priceDelta: 15,
    exclusiveTreatment: {
      id: "knightsbridge-amber-candle",
      name: "Midnight Amber Candle Massage",
      category: "exclusive",
      tag: "Knightsbridge Exclusive",
      exclusiveFor: "knightsbridge",
      description:
        "Warm melted shea and beeswax candle oil infused with amber, vetiver, and frankincense — poured slowly along the spine in candlelight.",
      options: [
        { label: "90 min", price: 165 },
        { label: "120 min", price: 215 },
      ],
    },
    quotes: [
      {
        text: "Stepping into the candlelit Knightsbridge suite at 8pm felt like leaving London entirely. I slept straight through for nine hours.",
        author: "Amira Al-Mansoor",
        area: "Belgravia",
      },
      {
        text: "The amber candle massage is extraordinary — richer and darker in mood than Mayfair, genuinely five-star private luxury.",
        author: "Edward Thornton",
        area: "South Kensington",
      },
      {
        text: "Discreet, quiet, and deeply restorative. Late opening hours until 22:30 make it unmatched in West London.",
        author: "Priya & James Patel",
        area: "Richmond",
      },
    ],
  },

  manchester: {
    id: "manchester",
    code: "MAN",
    name: "Manchester",
    fullName: "Willow & Stone — Manchester",
    city: "Spinningfields M3",
    styleLabel: "Warm Timber & Travertine",
    swatch: "#7a462f",
    heroImage: "assets/manchester-spa.jpg",
    heroImageAlt: "Warm travertine arches and slatted walnut massage suite in Manchester",
    heroEyebrow: "Spinningfields, Manchester M3 · Warm Travertine",
    heroTitle: "Architectural warmth built for deep recovery.",
    heroLead:
      "Sculpted travertine arches, slatted walnut walls, and sunlit limestone suites pairing clinical sports recovery with boutique Northern calm.",
    philosophyEyebrow: "The Manchester House · Spinningfields",
    philosophyTitle: "Sunlight, raw stone, and serious bodywork.",
    philosophyLead:
      "Our Manchester flagship blends architectural Mediterranean warmth with precision deep-tissue and myofascial recovery for athletes, travellers, and busy founders.",
    philosophyBody:
      "Warm cedarwood and sweet orange botanicals fill our arched suites as therapists tailor pressure from gentle decompression to firm remedial release.",
    philosophyCaption:
      "Sunlit stone courtyard — fresh herbal infusion served beside warm travertine seating.",
    moodSummary: "Travertine arches, terracotta plaster & slatted walnut.",
    shortAddress: "9 Hardman Square, Spinningfields, Manchester M3 3EB",
    fullAddressHtml:
      "9 Hardman Square, Spinningfields<br />Manchester M3 3EB, United Kingdom",
    directions:
      "Six minutes from Deansgate and St Peter’s Square Metrolink. Step through the glass courtyard archway off Hardman Street.",
    hoursSummary: "Daily · 09:00 – 21:00",
    hoursHtml:
      "Mon – Fri: 09:00 – 21:00<br />Sat – Sun: 09:30 – 20:00",
    phoneDisplay: "+44 (0)161 496 0418",
    phoneHref: "tel:+441614960418",
    whatsappNumber: "442079460821", // Replace with branch or central WhatsApp number
    email: "manchester@willowandstone.co.uk",
    priceDelta: -10,
    exclusiveTreatment: {
      id: "manchester-cedar-recovery",
      name: "Travertine Warm Cedar & Recovery",
      category: "exclusive",
      tag: "Manchester Exclusive",
      exclusiveFor: "manchester",
      description:
        "Deep remedial myofascial bodywork paired with warm cedarwood compressions and targeted leg & lower-back mobility stretching.",
      options: [
        { label: "60 min", price: 100 },
        { label: "90 min", price: 138 },
      ],
    },
    quotes: [
      {
        text: "The arches and golden afternoon light make you feel like you’re in a boutique retreat abroad, right in the middle of Spinningfields.",
        author: "Daniel Hughes",
        area: "Ancoats",
      },
      {
        text: "Best sports deep tissue I’ve had in Manchester — zero clinical vibe, just thoughtful hands and calm warm stone.",
        author: "Maya Shah",
        area: "Didsbury",
      },
      {
        text: "Booked for my partner’s birthday and the Manchester team prepared herbal tea and handwritten cards waiting on arrival.",
        author: "Tom Gallagher",
        area: "Deansgate",
      },
    ],
  },

  edinburgh: {
    id: "edinburgh",
    code: "EDI",
    name: "Edinburgh",
    fullName: "Willow & Stone — Edinburgh",
    city: "New Town EH2",
    styleLabel: "Highland Stone & Pine",
    swatch: "#223b37",
    heroImage: "assets/edinburgh-spa.jpg",
    heroImageAlt: "Serene Scottish Georgian townhouse massage suite in Edinburgh New Town",
    heroEyebrow: "New Town, Edinburgh EH2 · Highland Stone & Pine",
    heroTitle: "Quiet Nordic-Scottish calm in the New Town.",
    heroLead:
      "Muted slate-moss walls, tall heritage sash windows, and forest pine botanicals inside a restored Edinburgh townhouse sanctuary.",
    philosophyEyebrow: "The Edinburgh House · New Town",
    philosophyTitle: "Crisp light, honed slate, slow heat.",
    philosophyLead:
      "Inspired by the Scottish Highlands, our EH2 house uses cool mineral tones, deep forest pine drapery, and slow stone warmth to melt winter chill and travel fatigue.",
    philosophyBody:
      "Expect small-batch Scottish heather, birch, and eucalyptus oils paired with unhurried thermal towel compresses and wild mint tea.",
    philosophyCaption:
      "Quiet townhouse salon — overlooking the Georgian stone terraces of New Town.",
    moodSummary: "Slate-moss limewash, forest pine linen & Scottish heather oil.",
    shortAddress: "42 Queen Street, New Town, Edinburgh EH2 3NH",
    fullAddressHtml:
      "42 Queen Street, New Town<br />Edinburgh EH2 3NH, United Kingdom",
    directions:
      "An eight-minute walk from Edinburgh Waverley station and Princes Street tram stop. Ground floor townhouse entrance with brass plaque.",
    hoursSummary: "Daily · 09:30 – 20:30",
    hoursHtml:
      "Mon – Fri: 09:30 – 20:30<br />Sat – Sun: 10:00 – 19:30",
    phoneDisplay: "+44 (0)131 496 0275",
    phoneHref: "tel:+441314960275",
    whatsappNumber: "442079460821", // Replace with branch or central WhatsApp number
    email: "edinburgh@willowandstone.co.uk",
    priceDelta: -5,
    exclusiveTreatment: {
      id: "edinburgh-highland-heather",
      name: "Highland Slate & Heather Immersion",
      category: "exclusive",
      tag: "Edinburgh Exclusive",
      exclusiveFor: "edinburgh",
      description:
        "Warm Scottish river stones, wild heather and pine needle oil, and slow draining strokes designed to lift deep cold-weather tension.",
      options: [
        { label: "75 min", price: 118 },
        { label: "105 min", price: 158 },
      ],
    },
    quotes: [
      {
        text: "Peaceful, understated, and utterly restorative on a rainy Edinburgh afternoon. The pine and heather oil smells incredible.",
        author: "Fiona MacLeod",
        area: "Stockbridge",
      },
      {
        text: "So lovely how each Willow & Stone house has its own character — Edinburgh feels calm, crisp, and deeply grounding.",
        author: "Callum Fraser",
        area: "Morningside",
      },
      {
        text: "Loved that the WhatsApp booking automatically tagged EDI New Town so the reception team had our room warmed and ready.",
        author: "Rachel Kerr",
        area: "Leith",
      },
    ],
  },
};

const LOCATION_ORDER = ["mayfair", "knightsbridge", "manchester", "edinburgh"];

const BASE_TREATMENTS = [
  {
    id: "signature-restore",
    name: "Signature Full-Body Massage",
    category: "signature",
    tag: "Most requested",
    description:
      "Slow, flowing Swedish and myofascial strokes tailored to your preferred pressure with warm botanical oil.",
    options: [
      { label: "60 min", price: 95 },
      { label: "90 min", price: 135 },
      { label: "120 min", price: 175 },
    ],
  },
  {
    id: "deep-tissue",
    name: "Deep Tissue & Sports Recovery",
    category: "therapeutic",
    tag: "Targeted relief",
    description:
      "Focused therapeutic pressure working through stubborn tension in the neck, shoulders, lower back, and legs.",
    options: [
      { label: "60 min", price: 105 },
      { label: "90 min", price: 145 },
    ],
  },
  {
    id: "aromatherapy",
    name: "Bespoke Aromatherapy",
    category: "signature",
    tag: "Botanical",
    description:
      "A calming lymphatic massage using your choice of small-batch lavender, eucalyptus, or bergamot oil.",
    options: [
      { label: "60 min", price: 100 },
      { label: "90 min", price: 140 },
    ],
  },
  {
    id: "hot-stone",
    name: "Warm Basalt Stone Ritual",
    category: "signature",
    tag: "Deep warmth",
    description:
      "Heated volcanic basalt stones glide slowly along the spine and shoulders to melt fatigue and restore circulation.",
    options: [
      { label: "75 min", price: 120 },
      { label: "105 min", price: 160 },
    ],
  },
  {
    id: "back-neck-shoulder",
    name: "Back, Neck & Shoulder De-Stress",
    category: "therapeutic",
    tag: "Express",
    description:
      "Concentrated release for desk posture, tight trapezii, and tension headaches. Ideal as a midday reset.",
    options: [
      { label: "45 min", price: 75 },
      { label: "60 min", price: 95 },
    ],
  },
  {
    id: "indian-head",
    name: "Indian Head & Scalp Massage",
    category: "therapeutic",
    tag: "Restorative",
    description:
      "Rhythmic pressure across the scalp, temples, jaw, and upper shoulders to quiet a busy mind and ease eye strain.",
    options: [
      { label: "45 min", price: 72 },
      { label: "60 min", price: 92 },
    ],
  },
  {
    id: "couples-sanctuary",
    name: "Couples Sanctuary Suite",
    category: "couples",
    tag: "For two",
    description:
      "Side-by-side bespoke massages in our private double suite, including warm towel foot cleansing and herbal tea service.",
    options: [
      { label: "90 min", price: 240 },
      { label: "120 min", price: 310 },
    ],
  },
  {
    id: "couples-stone",
    name: "Couples Warm Stone & Tea",
    category: "couples",
    tag: "Signature pair",
    description:
      "Our private suite with heated basalt stones, aromatherapy oil blending, and unhurried lounge tea afterwards.",
    options: [
      { label: "90 min", price: 265 },
      { label: "120 min", price: 335 },
    ],
  },
];

/* --------------------------------------------------------------------------
   State & Helpers
   -------------------------------------------------------------------------- */
let activeLocationId = "mayfair";
let activeFilter = "all";

const formatGBP = (amount) => `£${amount}`;
const getActiveLocation = () => LOCATIONS[activeLocationId] || LOCATIONS.mayfair;

function getTreatmentsForLocation(locId) {
  const loc = LOCATIONS[locId] || LOCATIONS.mayfair;
  const adjustedBase = BASE_TREATMENTS.map((item) => ({
    ...item,
    options: item.options.map((opt) => ({
      label: opt.label,
      price: Math.max(55, opt.price + loc.priceDelta),
    })),
  }));
  return [loc.exclusiveTreatment, ...adjustedBase];
}

function buildWhatsAppUrl(loc, messageText) {
  return `https://wa.me/${loc.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
}

function buildGeneralWhatsAppUrl(loc) {
  const msg = `Hello, I would like to book an appointment at:\n\nSpa: ${loc.fullName} [${loc.code}]\nLocation: ${loc.city}\nAddress: ${loc.shortAddress}\n\nPlease share your available slots.`;
  return buildWhatsAppUrl(loc, msg);
}

function getInitialLocation() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = (params.get("location") || "").toLowerCase();
  if (LOCATIONS[fromQuery]) return fromQuery;

  const fromHash = window.location.hash.replace("#", "").toLowerCase();
  if (LOCATIONS[fromHash]) return fromHash;

  return "mayfair";
}

function updateUrlForLocation(locId) {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("location", locId);
    window.history.replaceState({}, "", url.toString());
  } catch {
    // Ignore on restricted file:// contexts
  }
}

/* --------------------------------------------------------------------------
   Render Location-Dependent UI
   -------------------------------------------------------------------------- */
function renderSwitcherAndNavControls() {
  const heroSwitcher = document.getElementById("hero-switcher");
  const mobilePills = document.getElementById("mobile-location-pills");
  const footerHouses = document.getElementById("footer-houses");
  const enqSelect = document.getElementById("enq-location");
  const bookSelect = document.getElementById("book-location");

  if (heroSwitcher) {
    heroSwitcher.innerHTML = LOCATION_ORDER.map((id) => {
      const l = LOCATIONS[id];
      const active = id === activeLocationId ? "is-active" : "";
      return `
        <button type="button" class="switcher-btn ${active}" role="tab" aria-selected="${id === activeLocationId}" data-select-location="${l.id}">
          ${l.name} <span>${l.code}</span>
        </button>
      `;
    }).join("");
  }

  if (mobilePills) {
    mobilePills.innerHTML = LOCATION_ORDER.map((id) => {
      const l = LOCATIONS[id];
      const active = id === activeLocationId ? "is-active" : "";
      return `<button type="button" class="mobile-loc-btn ${active}" data-select-location="${l.id}"><strong>${l.name}</strong> · ${l.code}</button>`;
    }).join("");
  }

  if (footerHouses) {
    footerHouses.innerHTML = LOCATION_ORDER.map((id) => {
      const l = LOCATIONS[id];
      const active = id === activeLocationId ? "is-active" : "";
      return `<button type="button" class="footer-house-btn ${active}" data-select-location="${l.id}" data-scroll-top="true">${l.name} (${l.code})</button>`;
    }).join("");
  }

  const optionsHtml = LOCATION_ORDER.map((id) => {
    const l = LOCATIONS[id];
    return `<option value="${l.id}">${l.fullName} — ${l.city} [${l.code}]</option>`;
  }).join("");

  if (enqSelect && enqSelect.options.length === 0) {
    enqSelect.innerHTML = optionsHtml;
  }
  if (enqSelect) enqSelect.value = activeLocationId;

  if (bookSelect && bookSelect.options.length === 0) {
    bookSelect.innerHTML = optionsHtml;
  }
  if (bookSelect) bookSelect.value = activeLocationId;
}

function renderHousesGrid() {
  const grid = document.getElementById("houses-grid");
  if (!grid) return;

  grid.innerHTML = LOCATION_ORDER.map((id) => {
    const l = LOCATIONS[id];
    const isActive = id === activeLocationId;
    const waHref = buildGeneralWhatsAppUrl(l);

    return `
      <article class="house-card ${isActive ? "is-active" : ""}">
        <div class="house-media">
          <img src="${l.heroImage}" alt="${l.heroImageAlt}" />
          <div class="house-badge-row">
            <span class="house-code">${l.code} · ${l.city}</span>
            ${isActive ? `<span class="house-active-tag">Viewing Now</span>` : ""}
          </div>
          <span class="house-swatch" style="background:${l.swatch};" aria-hidden="true"></span>
        </div>
        <div class="house-body">
          <div class="house-meta">
            <span>${l.styleLabel}</span>
            <span>${l.hoursSummary}</span>
          </div>
          <h3>${l.name}</h3>
          <p class="house-tagline">${l.heroLead}</p>
          <p class="house-address">${l.shortAddress}</p>
          <div class="house-actions">
            <button type="button" class="btn ${isActive ? "btn-primary" : "btn-outline"}" data-select-location="${l.id}" data-scroll-top="true">
              ${isActive ? "Active House" : "Explore House"}
            </button>
            <button type="button" class="btn btn-primary" data-open-booking data-book-location="${l.id}">
              Book ${l.name}
            </button>
            <a class="house-wa-link" href="${waHref}" target="_blank" rel="noopener noreferrer">
              WhatsApp &rarr;
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderMenu() {
  const container = document.getElementById("menu-list");
  if (!container) return;

  const treatments = getTreatmentsForLocation(activeLocationId);
  const filtered =
    activeFilter === "all"
      ? treatments
      : treatments.filter((item) => item.category === activeFilter);

  container.innerHTML = filtered
    .map((item) => {
      const durations = item.options
        .map((opt) => opt.label.replace(" min", ""))
        .join(" / ");
      const lowestPrice = item.options[0].price;
      const exclusiveClass = item.category === "exclusive" ? "is-exclusive" : "";

      return `
        <article class="menu-row">
          <div class="menu-title-wrap">
            <div class="menu-title-line">
              <h3>${item.name}</h3>
              <span class="menu-tag ${exclusiveClass}">${item.tag}</span>
            </div>
            <p>${item.description}</p>
          </div>
          <span class="menu-duration">${durations} min</span>
          <span class="menu-price">From ${formatGBP(lowestPrice)}</span>
          <button type="button" class="menu-book-btn" data-book-treatment="${item.id}">
            Book
          </button>
        </article>
      `;
    })
    .join("");
}

function renderQuotes(loc) {
  const grid = document.getElementById("quotes-grid");
  if (!grid) return;

  grid.innerHTML = loc.quotes
    .map(
      (q) => `
        <figure class="quote-item reveal is-visible">
          <blockquote>&ldquo;${q.text}&rdquo;</blockquote>
          <figcaption>&mdash; ${q.author}, <span>${q.area}</span></figcaption>
        </figure>
      `
    )
    .join("");
}

function updateEnquiryDestination(locId) {
  const loc = LOCATIONS[locId] || getActiveLocation();
  const label = document.getElementById("enq-destination-label");
  if (label) {
    label.textContent = `${loc.fullName} [${loc.code}]`;
  }
}

function applyLocation(locId, { scrollTop = false } = {}) {
  if (!LOCATIONS[locId]) locId = "mayfair";
  activeLocationId = locId;
  const loc = LOCATIONS[locId];

  // Switch page CSS theme
  document.documentElement.setAttribute("data-location", loc.id);
  document.title = `${loc.fullName} — Boutique Massage Sanctuary`;
  updateUrlForLocation(loc.id);

  // Header
  const brandSub = document.getElementById("brand-house-label");
  const headerBookHouse = document.getElementById("header-book-house");
  if (brandSub) brandSub.textContent = `${loc.code} · ${loc.city}`;
  if (headerBookHouse) headerBookHouse.textContent = loc.name;

  // Hero smooth crossfade
  const heroImg = document.getElementById("hero-image");
  if (heroImg && heroImg.getAttribute("src") !== loc.heroImage) {
    heroImg.classList.add("is-switching");
    setTimeout(() => {
      heroImg.src = loc.heroImage;
      heroImg.alt = loc.heroImageAlt;
      heroImg.classList.remove("is-switching");
    }, 180);
  } else if (heroImg) {
    heroImg.alt = loc.heroImageAlt;
  }

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  const setHtml = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };

  setText("hero-code", loc.code);
  setText("hero-eyebrow", loc.heroEyebrow);
  setText("hero-title", loc.heroTitle);
  setText("hero-lead", loc.heroLead);
  setText("hero-cta-name", loc.name);
  setText("hero-hours", loc.hoursSummary);
  const heroPhone = document.getElementById("hero-phone");
  if (heroPhone) {
    heroPhone.textContent = loc.phoneDisplay;
    heroPhone.setAttribute("href", loc.phoneHref);
  }

  // Philosophy
  setText("philosophy-eyebrow", loc.philosophyEyebrow);
  setText("philosophy-title", loc.philosophyTitle);
  setText("philosophy-lead", loc.philosophyLead);
  setText("philosophy-body", loc.philosophyBody);
  setText("philosophy-caption", loc.philosophyCaption);
  setText("fact-2-desc", loc.moodSummary);
  setText("fact-branch-code", loc.code);

  // Menu headers & Ritual prices
  setText("menu-house-name", loc.name);
  setText("menu-city-note", `${loc.name}, ${loc.city}`);
  setText("gift-house-name", loc.name);
  setText("ritual-price-stone", `From ${formatGBP(120 + loc.priceDelta)}`);
  setText("ritual-price-aroma", `From ${formatGBP(100 + loc.priceDelta)}`);
  setText("ritual-price-couples", `From ${formatGBP(240 + loc.priceDelta)}`);

  // Quotes
  setText("quotes-house-name", loc.name);
  renderQuotes(loc);

  // Visit
  setText("visit-code", loc.code);
  setText("visit-eyebrow", `Visit ${loc.name}`);
  setText("visit-title", `Find us in ${loc.name}.`);
  setText("visit-directions", loc.directions);
  setHtml("visit-address", loc.fullAddressHtml);
  setHtml("visit-hours", loc.hoursHtml);
  setText("visit-book-house", loc.name);

  const visitPhone = document.getElementById("visit-phone");
  if (visitPhone) {
    visitPhone.textContent = loc.phoneDisplay;
    visitPhone.setAttribute("href", loc.phoneHref);
  }
  const visitEmail = document.getElementById("visit-email");
  if (visitEmail) {
    visitEmail.textContent = loc.email;
    visitEmail.setAttribute("href", `mailto:${loc.email}`);
  }
  const visitWa = document.getElementById("visit-whatsapp");
  if (visitWa) {
    visitWa.setAttribute("href", buildGeneralWhatsAppUrl(loc));
  }

  // Floating Concierge Pill
  const floatingWa = document.getElementById("floating-whatsapp");
  if (floatingWa) {
    floatingWa.setAttribute("href", buildGeneralWhatsAppUrl(loc));
  }
  setText("floating-house-name", `${loc.name} [${loc.code}]`);

  // Footer
  setText("footer-active-note", `Viewing: ${loc.name}, ${loc.city} · Branch Code ${loc.code}`);

  // Update dynamic sections
  renderSwitcherAndNavControls();
  renderHousesGrid();
  renderMenu();
  updateEnquiryDestination(loc.id);

  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

/* --------------------------------------------------------------------------
   Filters & Header
   -------------------------------------------------------------------------- */
function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-filter") || "all";
      buttons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
      });
      renderMenu();
    });
  });
}

function initHeader() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");

  const updateScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
    document.body.classList.toggle("show-concierge", window.scrollY > 280);
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  if (toggle && drawer && header) {
    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
      drawer.classList.remove("is-open");
      header.classList.remove("is-menu-open");
    };

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      drawer.classList.toggle("is-open", open);
      header.classList.toggle("is-menu-open", open);
    });

    drawer.addEventListener("click", (event) => {
      if (event.target.closest(".mobile-link") || event.target.closest("[data-select-location]")) {
        closeMenu();
      }
    });
  }
}

/* --------------------------------------------------------------------------
   Booking Modal (Branch-Tagged WhatsApp + Email + Copy)
   -------------------------------------------------------------------------- */
function initBookingModal() {
  const modal = document.getElementById("booking-modal");
  const closeBtn = document.getElementById("modal-close");
  const form = document.getElementById("booking-form");
  const formWrap = document.getElementById("booking-form-wrap");
  const confirmation = document.getElementById("booking-confirmation");
  const doneBtn = document.getElementById("confirmation-done");
  const locSelect = document.getElementById("book-location");
  const treatmentSelect = document.getElementById("book-treatment");
  const durationSelect = document.getElementById("book-duration");
  const dateInput = document.getElementById("book-date");
  const errorEl = document.getElementById("booking-error");

  if (!modal || !form || !locSelect || !treatmentSelect || !durationSelect) return;

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const isoTomorrow = tomorrow.toISOString().split("T")[0];
  if (dateInput) {
    dateInput.min = new Date().toISOString().split("T")[0];
    dateInput.value = isoTomorrow;
  }

  const updateModalBranchBanner = (locId) => {
    const loc = LOCATIONS[locId] || getActiveLocation();
    const thumb = document.getElementById("modal-branch-thumb");
    if (thumb) {
      thumb.src = loc.heroImage;
      thumb.alt = loc.heroImageAlt;
    }
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setText("modal-branch-code", `${loc.code} · ${loc.city.toUpperCase()}`);
    setText("modal-branch-name", loc.fullName);
    setText("modal-branch-addr", loc.shortAddress);
    setText("summary-house-label", `${loc.name} [${loc.code}] · Estimated total`);
  };

  const populateTreatments = (locId, preferredTreatmentId) => {
    const treatments = getTreatmentsForLocation(locId);
    treatmentSelect.innerHTML = treatments
      .map((t) => `<option value="${t.id}">${t.name}</option>`)
      .join("");
    if (preferredTreatmentId && treatments.some((t) => t.id === preferredTreatmentId)) {
      treatmentSelect.value = preferredTreatmentId;
    }
    updateDurations();
  };

  const updateDurations = () => {
    const treatments = getTreatmentsForLocation(locSelect.value);
    const selected = treatments.find((t) => t.id === treatmentSelect.value) || treatments[0];
    durationSelect.innerHTML = selected.options
      .map((opt, idx) => `<option value="${idx}">${opt.label} — ${formatGBP(opt.price)}</option>`)
      .join("");
    updateSummary();
  };

  const updateSummary = () => {
    const treatments = getTreatmentsForLocation(locSelect.value);
    const selected = treatments.find((t) => t.id === treatmentSelect.value) || treatments[0];
    const optIndex = Number(durationSelect.value) || 0;
    const chosen = selected.options[optIndex] || selected.options[0];
    const label = document.getElementById("summary-treatment-label");
    const price = document.getElementById("summary-price");
    if (label) label.textContent = `${selected.name} · ${chosen.label}`;
    if (price) price.textContent = formatGBP(chosen.price);
  };

  const openModal = ({ locId, treatmentId } = {}) => {
    const targetLoc = locId && LOCATIONS[locId] ? locId : activeLocationId;
    locSelect.value = targetLoc;
    updateModalBranchBanner(targetLoc);
    populateTreatments(targetLoc, treatmentId);
    if (formWrap) formWrap.hidden = false;
    if (confirmation) confirmation.hidden = true;
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.remove("is-error");
    }
    const copyFb = document.getElementById("confirm-copy-feedback");
    if (copyFb) copyFb.textContent = "";

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    treatmentSelect.focus();
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  locSelect.addEventListener("change", () => {
    updateModalBranchBanner(locSelect.value);
    populateTreatments(locSelect.value);
  });
  treatmentSelect.addEventListener("change", updateDurations);
  durationSelect.addEventListener("change", updateSummary);

  // Global delegated click handling
  document.addEventListener("click", (event) => {
    const locBtn = event.target.closest("[data-select-location]");
    if (locBtn && !locBtn.closest("#booking-modal")) {
      const targetId = locBtn.getAttribute("data-select-location");
      const shouldScroll = locBtn.getAttribute("data-scroll-top") === "true";
      applyLocation(targetId, { scrollTop: shouldScroll });
      return;
    }

    const openBookBtn = event.target.closest("[data-open-booking]");
    if (openBookBtn) {
      const explicitLoc = openBookBtn.getAttribute("data-book-location");
      openModal({ locId: explicitLoc || activeLocationId });
      return;
    }

    const treatBtn = event.target.closest("[data-book-treatment]");
    if (treatBtn) {
      openModal({
        locId: activeLocationId,
        treatmentId: treatBtn.getAttribute("data-book-treatment"),
      });
      return;
    }

    const enqBtn = event.target.closest("[data-open-enquiry]");
    if (enqBtn) {
      const topicSelect = document.getElementById("enq-topic");
      const enqLoc = document.getElementById("enq-location");
      if (topicSelect) topicSelect.value = "Gift voucher";
      if (enqLoc) {
        enqLoc.value = activeLocationId;
        updateEnquiryDestination(activeLocationId);
      }
      document.getElementById("visit")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("enq-name")?.focus(), 450);
    }
  });

  closeBtn?.addEventListener("click", closeModal);
  doneBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  let latestFormattedMessage = "";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const loc = LOCATIONS[locSelect.value] || getActiveLocation();
    const name = document.getElementById("book-name")?.value.trim();
    const phone = document.getElementById("book-phone")?.value.trim();
    const email = document.getElementById("book-email")?.value.trim();
    const notes = document.getElementById("book-notes")?.value.trim();
    const pressure = document.getElementById("book-pressure")?.value;
    const dateVal = dateInput?.value;
    const timeVal = document.getElementById("book-time")?.value;

    if (!name || !phone || !email || !email.includes("@") || !dateVal) {
      if (errorEl) {
        errorEl.textContent =
          "Please complete your name, phone, valid email, and preferred date.";
        errorEl.classList.add("is-error");
      }
      return;
    }

    const treatments = getTreatmentsForLocation(loc.id);
    const selected = treatments.find((t) => t.id === treatmentSelect.value) || treatments[0];
    const optIndex = Number(durationSelect.value) || 0;
    const chosen = selected.options[optIndex] || selected.options[0];
    const refNumber = `${loc.code}-${Math.floor(1000 + Math.random() * 9000)}`;

    const readableDate = new Date(`${dateVal}T12:00:00`).toLocaleDateString(
      "en-GB",
      { weekday: "long", day: "numeric", month: "long", year: "numeric" }
    );

    const lines = [
      `NEW APPOINTMENT REQUEST [${loc.code} · ${loc.name.toUpperCase()}]`,
      `--------------------------------`,
      `Spa House: ${loc.fullName}`,
      `City / Area: ${loc.city}`,
      `Address: ${loc.shortAddress}`,
      `Reference: ${refNumber}`,
      `Treatment: ${selected.name} (${chosen.label})`,
      `Estimated Price: ${formatGBP(chosen.price)}`,
      `Pressure: ${pressure}`,
      `Date: ${readableDate}`,
      `Time: ${timeVal}`,
      `Guest Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
    ];
    if (notes) lines.push(`Notes: ${notes}`);
    latestFormattedMessage = lines.join("\n");

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setText("confirmation-branch-tag", `${loc.code} · ${loc.name.toUpperCase()}`);
    setText("confirmation-house-sub", `${loc.fullName} (${loc.city})`);
    setText("confirmation-ref", refNumber);
    setText("confirmation-preview", latestFormattedMessage);

    const waBtn = document.getElementById("confirm-whatsapp-btn");
    if (waBtn) {
      waBtn.setAttribute("href", buildWhatsAppUrl(loc, latestFormattedMessage));
      waBtn.textContent = `Send to ${loc.name} on WhatsApp`;
    }

    const emailBtn = document.getElementById("confirm-email-btn");
    if (emailBtn) {
      const subject = `[${loc.code} · ${loc.name}] New Appointment (${refNumber}) — ${selected.name}`;
      emailBtn.setAttribute(
        "href",
        `mailto:${loc.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(latestFormattedMessage)}`
      );
    }

    if (formWrap) formWrap.hidden = true;
    if (confirmation) confirmation.hidden = false;
  });

  document.getElementById("confirm-copy-btn")?.addEventListener("click", async () => {
    const feedback = document.getElementById("confirm-copy-feedback");
    if (!latestFormattedMessage) return;
    try {
      await navigator.clipboard.writeText(latestFormattedMessage);
      if (feedback) feedback.textContent = "Appointment message copied — ready to paste!";
    } catch {
      if (feedback) feedback.textContent = "Please copy the preview text above.";
    }
  });
}

/* --------------------------------------------------------------------------
   Enquiry Form (Branch-Tagged WhatsApp Handoff) & Direct Link Copy
   -------------------------------------------------------------------------- */
function initEnquiryAndShare() {
  const enqSelect = document.getElementById("enq-location");
  const form = document.getElementById("enquiry-form");
  const feedback = document.getElementById("enquiry-feedback");
  const copyBtn = document.getElementById("copy-house-link");
  const copyFeedback = document.getElementById("copy-link-feedback");

  enqSelect?.addEventListener("change", () => {
    updateEnquiryDestination(enqSelect.value);
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const loc = LOCATIONS[enqSelect?.value] || getActiveLocation();
    const name = document.getElementById("enq-name")?.value.trim();
    const topic = document.getElementById("enq-topic")?.value;
    const contact = document.getElementById("enq-email")?.value.trim();
    const message = document.getElementById("enq-message")?.value.trim();

    if (!name || !contact || !message) {
      if (feedback) {
        feedback.textContent = "Please complete your name, contact info, and message.";
        feedback.classList.add("is-error");
      }
      return;
    }

    const formatted = [
      `SPA ENQUIRY [${loc.code} · ${loc.name.toUpperCase()}]`,
      `Spa House: ${loc.fullName}`,
      `City / Area: ${loc.city}`,
      `Topic: ${topic}`,
      `Name: ${name}`,
      `Contact: ${contact}`,
      `Message: ${message}`,
    ].join("\n");

    const waUrl = buildWhatsAppUrl(loc, formatted);
    if (feedback) {
      feedback.classList.remove("is-error");
      feedback.innerHTML = `Tagged for <strong>${loc.name} [${loc.code}]</strong>. <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">Open WhatsApp now &rarr;</a>`;
    }
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  copyBtn?.addEventListener("click", async () => {
    const loc = getActiveLocation();
    const shareUrl = `${window.location.origin}${window.location.pathname}?location=${loc.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      if (copyFeedback) {
        copyFeedback.textContent = `Direct ${loc.name} link copied: ?location=${loc.id}`;
      }
    } catch {
      if (copyFeedback) {
        copyFeedback.textContent = `Share link: ${shareUrl}`;
      }
    }
  });
}

/* --------------------------------------------------------------------------
   Subtle Scroll Reveal
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Init
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initFilters();
  initHeader();
  initBookingModal();
  initEnquiryAndShare();
  applyLocation(getInitialLocation());
  initScrollReveal();
});
