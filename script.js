/**
 * Willow & Stone — All UK Spas on One Website
 * --------------------------------------------------------------------------
 * Flow:
 *   1. All 4 UK spas are ALWAYS visible on the page with photos & addresses.
 *   2. Clicking ANY service expands all spa locations offering it — showing
 *      full street address, postcode, hours, phone, and exact GBP price.
 *   3. Clicking "Book at [Spa]" opens the booking modal pre-locked to that
 *      exact service + exact spa address.
 *   4. Clicking "Book a Massage" opens a 2-step modal:
 *        Step 1: Choose Spa Location (with full addresses & prices)
 *        Step 2: Pick service, date/time, guest info
 *        Step 3: Branch-tagged WhatsApp / Email / Copy confirmation
 *
 * EASY EDIT: Update your real spa names, addresses, phones & WhatsApp numbers below.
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
    tagline:
      "Sunlit Georgian townhouse with limewash walls, oak beams, and English lavender botanical oils.",
    shortAddress: "14 Mount Street, Mayfair, London W1K 2TH",
    hoursSummary: "Daily · 09:00 – 21:00",
    phoneDisplay: "+44 (0)20 7946 0821",
    phoneHref: "tel:+442079460821",
    whatsappNumber: "442079460821",
    email: "mayfair@willowandstone.co.uk",
    priceDelta: 0,
  },
  knightsbridge: {
    id: "knightsbridge",
    code: "KNI",
    name: "Knightsbridge",
    fullName: "Willow & Stone — Knightsbridge",
    city: "London SW1X",
    styleLabel: "Nocturnal Candlelight",
    swatch: "#c9a774",
    heroImage: "assets/knightsbridge-spa.jpg",
    heroImageAlt: "Candlelit evening massage suite in Knightsbridge, London",
    tagline:
      "Intimate dark-plaster evening sanctuary lit by beeswax sconces, open late until 22:30.",
    shortAddress: "28 Cadogan Place, Knightsbridge, London SW1X 9RY",
    hoursSummary: "Daily · 10:00 – 22:30",
    phoneDisplay: "+44 (0)20 7946 0942",
    phoneHref: "tel:+442079460942",
    whatsappNumber: "442079460821",
    email: "knightsbridge@willowandstone.co.uk",
    priceDelta: 15,
  },
  manchester: {
    id: "manchester",
    code: "MAN",
    name: "Manchester",
    fullName: "Willow & Stone — Manchester",
    city: "Spinningfields M3",
    styleLabel: "Warm Travertine & Timber",
    swatch: "#7a462f",
    heroImage: "assets/manchester-spa.jpg",
    heroImageAlt: "Warm travertine arches and walnut massage suite in Manchester",
    tagline:
      "Sculpted travertine arches, slatted walnut paneling, and sunlit remedial recovery suites.",
    shortAddress: "9 Hardman Square, Spinningfields, Manchester M3 3EB",
    hoursSummary: "Daily · 09:00 – 21:00",
    phoneDisplay: "+44 (0)161 496 0418",
    phoneHref: "tel:+441614960418",
    whatsappNumber: "442079460821",
    email: "manchester@willowandstone.co.uk",
    priceDelta: -10,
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
    heroImageAlt: "Slate-moss Georgian townhouse massage suite in Edinburgh New Town",
    tagline:
      "Muted slate-moss townhouse overlooking New Town with forest pine and heather rituals.",
    shortAddress: "42 Queen Street, New Town, Edinburgh EH2 3NH",
    hoursSummary: "Daily · 09:30 – 20:30",
    phoneDisplay: "+44 (0)131 496 0275",
    phoneHref: "tel:+441314960275",
    whatsappNumber: "442079460821",
    email: "edinburgh@willowandstone.co.uk",
    priceDelta: -5,
  },
};

const LOCATION_ORDER = ["mayfair", "knightsbridge", "manchester", "edinburgh"];

/**
 * Services across all 4 spas.
 * `locations`: array of location IDs where this service is available.
 * Price at each spa = option.price + LOCATIONS[locId].priceDelta (unless fixedPrice: true).
 */
const SERVICES = [
  {
    id: "signature-restore",
    name: "Signature Full-Body Massage",
    category: "signature",
    tag: "Most requested",
    description:
      "Slow, flowing Swedish and myofascial strokes tailored to your preferred pressure with warm botanical oil.",
    locations: ["mayfair", "knightsbridge", "manchester", "edinburgh"],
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
    locations: ["mayfair", "knightsbridge", "manchester", "edinburgh"],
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
    locations: ["mayfair", "knightsbridge", "manchester", "edinburgh"],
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
    locations: ["mayfair", "knightsbridge", "manchester", "edinburgh"],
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
    locations: ["mayfair", "knightsbridge", "manchester", "edinburgh"],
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
    locations: ["mayfair", "knightsbridge", "manchester", "edinburgh"],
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
    locations: ["mayfair", "knightsbridge", "manchester", "edinburgh"],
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
      "Private couples suite with heated basalt stones, aromatherapy oil blending, and unhurried lounge tea afterwards.",
    locations: ["mayfair", "knightsbridge", "manchester", "edinburgh"],
    options: [
      { label: "90 min", price: 265 },
      { label: "120 min", price: 335 },
    ],
  },
  {
    id: "mayfair-georgian-calm",
    name: "Mayfair Georgian Botanical Reset",
    category: "exclusive",
    tag: "Mayfair Only · MAY",
    fixedPrice: true,
    description:
      "Warm rosemary linen compresses, slow myofascial back work, and Cotswold lavender scalp therapy.",
    locations: ["mayfair"],
    options: [
      { label: "75 min", price: 135 },
      { label: "105 min", price: 175 },
    ],
  },
  {
    id: "knightsbridge-amber-candle",
    name: "Midnight Amber Candle Massage",
    category: "exclusive",
    tag: "Knightsbridge Only · KNI",
    fixedPrice: true,
    description:
      "Warm melted shea and beeswax candle oil infused with amber, vetiver, and frankincense in soft candlelight.",
    locations: ["knightsbridge"],
    options: [
      { label: "90 min", price: 165 },
      { label: "120 min", price: 215 },
    ],
  },
  {
    id: "manchester-cedar-recovery",
    name: "Travertine Warm Cedar & Recovery",
    category: "exclusive",
    tag: "Manchester Only · MAN",
    fixedPrice: true,
    description:
      "Deep remedial myofascial bodywork paired with warm cedarwood compressions and leg mobility stretching.",
    locations: ["manchester"],
    options: [
      { label: "60 min", price: 100 },
      { label: "90 min", price: 138 },
    ],
  },
  {
    id: "edinburgh-highland-heather",
    name: "Highland Slate & Heather Immersion",
    category: "exclusive",
    tag: "Edinburgh Only · EDI",
    fixedPrice: true,
    description:
      "Warm Scottish river stones, wild heather and pine needle oil, and slow strokes to melt cold-weather tension.",
    locations: ["edinburgh"],
    options: [
      { label: "75 min", price: 118 },
      { label: "105 min", price: 158 },
    ],
  },
];

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */
let activeMoodId = "mayfair";
let activeFilter = "all";
let expandedServiceId = null;

const formatGBP = (amount) => `£${amount}`;

function getPriceOptionsFor(service, locId) {
  const loc = LOCATIONS[locId] || LOCATIONS.mayfair;
  const delta = service.fixedPrice ? 0 : loc.priceDelta;
  return service.options.map((opt) => ({
    label: opt.label,
    price: Math.max(55, opt.price + delta),
  }));
}

function getLowestPriceAcross(service) {
  const prices = service.locations.map((locId) => getPriceOptionsFor(service, locId)[0].price);
  return Math.min(...prices);
}

function buildWhatsAppUrl(loc, text) {
  return `https://wa.me/${loc.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function buildServiceWhatsAppUrl(loc, service) {
  const firstOpt = getPriceOptionsFor(service, loc.id)[0];
  const msg = [
    `Hello, I would like to book this service:`,
    ``,
    `Spa: ${loc.fullName} [${loc.code}]`,
    `Address: ${loc.shortAddress}`,
    `Service: ${service.name}`,
    `Starting Price: ${formatGBP(firstOpt.price)} (${firstOpt.label})`,
    ``,
    `Please share your available times.`,
  ].join("\n");
  return buildWhatsAppUrl(loc, msg);
}

function buildGeneralWhatsAppUrl(loc) {
  const msg = [
    `Hello, I would like to enquire/book at:`,
    ``,
    `Spa: ${loc.fullName} [${loc.code}]`,
    `Address: ${loc.shortAddress}`,
    `Hours: ${loc.hoursSummary}`,
  ].join("\n");
  return buildWhatsAppUrl(loc, msg);
}

/* --------------------------------------------------------------------------
   Hero Ambient Mood Switcher (Keeps ALL 4 Spas Visible)
   -------------------------------------------------------------------------- */
function renderHeroMoodSwitcher() {
  const container = document.getElementById("hero-switcher");
  if (!container) return;

  container.innerHTML = LOCATION_ORDER.map((id) => {
    const l = LOCATIONS[id];
    const active = id === activeMoodId ? "is-active" : "";
    return `<button type="button" class="switcher-btn ${active}" data-mood="${l.id}">${l.name} <span>${l.code}</span></button>`;
  }).join("");
}

function applyMoodTheme(locId) {
  if (!LOCATIONS[locId]) return;
  activeMoodId = locId;
  const loc = LOCATIONS[locId];
  document.documentElement.setAttribute("data-location", loc.id);

  const heroImg = document.getElementById("hero-image");
  if (heroImg && heroImg.getAttribute("src") !== loc.heroImage) {
    heroImg.classList.add("is-switching");
    setTimeout(() => {
      heroImg.src = loc.heroImage;
      heroImg.alt = loc.heroImageAlt;
      heroImg.classList.remove("is-switching");
    }, 170);
  }
  renderHeroMoodSwitcher();
}

/* --------------------------------------------------------------------------
   All 4 Spas Grid (Always Visible!)
   -------------------------------------------------------------------------- */
function renderHousesGrid() {
  const grid = document.getElementById("houses-grid");
  if (!grid) return;

  grid.innerHTML = LOCATION_ORDER.map((id) => {
    const l = LOCATIONS[id];
    return `
      <article class="house-card reveal is-visible">
        <div class="house-media">
          <img src="${l.heroImage}" alt="${l.heroImageAlt}" />
          <div class="house-badge-row">
            <span class="house-code">${l.code} · ${l.city}</span>
            <span class="house-mood-tag">${l.styleLabel}</span>
          </div>
          <span class="house-swatch" style="background:${l.swatch};" aria-hidden="true"></span>
        </div>
        <div class="house-body">
          <h3>${l.name}</h3>
          <p class="house-city">${l.city} &middot; ${l.hoursSummary}</p>
          <p class="house-tagline">${l.tagline}</p>
          <div class="house-details">
            <div><strong>Address:</strong> ${l.shortAddress}</div>
            <div><strong>Phone:</strong> <a href="${l.phoneHref}">${l.phoneDisplay}</a></div>
          </div>
          <div class="house-actions">
            <button type="button" class="btn btn-primary" data-book-direct="${l.id}">
              Book ${l.name}
            </button>
            <button type="button" class="btn btn-outline" data-mood="${l.id}" data-scroll-hero="true">
              Preview Look
            </button>
            <a class="house-wa-link" href="${buildGeneralWhatsAppUrl(l)}" target="_blank" rel="noopener noreferrer">
              WhatsApp &rarr;
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* --------------------------------------------------------------------------
   Expandable Service Menu (Click Service -> Shows Spa Addresses & Book!)
   -------------------------------------------------------------------------- */
function renderServicesMenu() {
  const container = document.getElementById("menu-list");
  if (!container) return;

  const filtered =
    activeFilter === "all"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeFilter);

  container.innerHTML = filtered
    .map((service) => {
      const isOpen = expandedServiceId === service.id;
      const isExclusive = service.category === "exclusive";
      const availText =
        service.locations.length === LOCATION_ORDER.length
          ? "All 4 UK Spas"
          : `${LOCATIONS[service.locations[0]].name} [${LOCATIONS[service.locations[0]].code}]`;
      const lowestPrice = getLowestPriceAcross(service);

      const locationsCards = service.locations
        .map((locId) => {
          const loc = LOCATIONS[locId];
          const firstOpt = getPriceOptionsFor(service, locId)[0];
          const waHref = buildServiceWhatsAppUrl(loc, service);

          return `
            <div class="service-loc-card" style="--swatch:${loc.swatch};">
              <div class="slc-top">
                <img src="${loc.heroImage}" alt="${loc.name} spa room" />
                <div class="slc-info">
                  <div class="slc-code-row">
                    <span class="slc-code">${loc.code} · ${loc.city}</span>
                    <span class="slc-price">${formatGBP(firstOpt.price)}</span>
                  </div>
                  <h4>${loc.fullName}</h4>
                  <p class="slc-addr">${loc.shortAddress}</p>
                  <p class="slc-hours">${loc.hoursSummary} &middot; ${loc.phoneDisplay}</p>
                </div>
              </div>
              <div class="slc-actions">
                <button type="button" class="btn btn-primary" data-book-pair="${loc.id}|${service.id}">
                  Book at ${loc.name}
                </button>
                <a class="btn btn-outline" href="${waHref}" target="_blank" rel="noopener noreferrer">
                  WhatsApp ${loc.code}
                </a>
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <article class="service-item ${isOpen ? "is-open" : ""}" id="service-${service.id}">
          <button
            type="button"
            class="service-trigger"
            aria-expanded="${isOpen}"
            aria-controls="panel-${service.id}"
            data-toggle-service="${service.id}"
          >
            <div class="menu-title-wrap">
              <div class="menu-title-line">
                <h3>${service.name}</h3>
                <span class="menu-tag ${isExclusive ? "is-exclusive" : ""}">${service.tag}</span>
              </div>
              <p>${service.description}</p>
            </div>
            <span class="service-avail">${availText}</span>
            <span class="menu-price">From ${formatGBP(lowestPrice)}</span>
            <span class="service-cta-pill">
              ${isOpen ? "Hide Locations" : "See Addresses & Book"}
              <span class="chevron" aria-hidden="true">&#9662;</span>
            </span>
          </button>

          <div class="service-locations-panel" id="panel-${service.id}">
            <p class="panel-heading">
              Available at ${service.locations.length === 1 ? "1 UK sanctuary" : `${service.locations.length} UK sanctuaries`} &mdash; choose your preferred address to book:
            </p>
            <div class="service-loc-grid">${locationsCards}</div>
          </div>
        </article>
      `;
    })
    .join("");
}

/* --------------------------------------------------------------------------
   All 4 Addresses Directory + Footer + Floating WhatsApp Menu
   -------------------------------------------------------------------------- */
function renderDirectoriesAndMenus() {
  const dir = document.getElementById("address-directory");
  const enqSelect = document.getElementById("enq-location");
  const footerHouses = document.getElementById("footer-houses");
  const conciergeList = document.getElementById("concierge-menu-list");

  if (dir) {
    dir.innerHTML = LOCATION_ORDER.map((id) => {
      const l = LOCATIONS[id];
      return `
        <article class="dir-card" style="--swatch:${l.swatch};">
          <span class="dir-code">${l.code} · ${l.city}</span>
          <h3>${l.name}</h3>
          <p class="dir-addr">${l.shortAddress}</p>
          <p class="dir-meta">${l.hoursSummary}<br />${l.phoneDisplay}</p>
          <div class="dir-links">
            <button type="button" data-book-direct="${l.id}">Book</button>
            <a href="${buildGeneralWhatsAppUrl(l)}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </article>
      `;
    }).join("");
  }

  if (enqSelect) {
    enqSelect.innerHTML = LOCATION_ORDER.map((id) => {
      const l = LOCATIONS[id];
      return `<option value="${l.id}">${l.fullName} — ${l.city} [${l.code}]</option>`;
    }).join("");
  }

  if (footerHouses) {
    footerHouses.innerHTML = LOCATION_ORDER.map((id) => {
      const l = LOCATIONS[id];
      return `<button type="button" class="footer-house-btn" data-book-direct="${l.id}">Book ${l.name} (${l.code})</button>`;
    }).join("");
  }

  if (conciergeList) {
    conciergeList.innerHTML = LOCATION_ORDER.map((id) => {
      const l = LOCATIONS[id];
      return `
        <a class="concierge-item" href="${buildGeneralWhatsAppUrl(l)}" target="_blank" rel="noopener noreferrer">
          <strong>${l.name}</strong>
          <span>${l.code} &rarr;</span>
        </a>
      `;
    }).join("");
  }
}

/* --------------------------------------------------------------------------
   2-Step Service-to-Location Booking Modal
   -------------------------------------------------------------------------- */
function initBookingModal() {
  const modal = document.getElementById("booking-modal");
  const closeBtn = document.getElementById("modal-close");
  const stepEyebrow = document.getElementById("modal-step-eyebrow");
  const modalTitle = document.getElementById("booking-modal-title");
  const stepLocation = document.getElementById("booking-step-location");
  const stepLocationIntro = document.getElementById("step-location-intro");
  const locationsList = document.getElementById("modal-locations-list");
  const stepForm = document.getElementById("booking-step-form");
  const confirmation = document.getElementById("booking-confirmation");
  const changeLocBtn = document.getElementById("change-location-btn");
  const form = document.getElementById("booking-form");
  const treatmentSelect = document.getElementById("book-treatment");
  const durationSelect = document.getElementById("book-duration");
  const dateInput = document.getElementById("book-date");
  const errorEl = document.getElementById("booking-error");
  const doneBtn = document.getElementById("confirmation-done");

  if (!modal || !form || !treatmentSelect || !durationSelect) return;

  let modalSelectedLocId = null;
  let modalPreselectedServiceId = null;
  let latestFormattedMessage = "";

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const isoTomorrow = tomorrow.toISOString().split("T")[0];
  if (dateInput) {
    dateInput.min = new Date().toISOString().split("T")[0];
    dateInput.value = isoTomorrow;
  }

  const getServicesAvailableAt = (locId) =>
    SERVICES.filter((s) => s.locations.includes(locId));

  const showStep1 = (serviceId = null) => {
    modalPreselectedServiceId = serviceId;
    const preSvc = serviceId ? SERVICES.find((s) => s.id === serviceId) : null;
    const allowedLocs = preSvc ? preSvc.locations : LOCATION_ORDER;

    if (stepEyebrow) stepEyebrow.textContent = "Step 1 of 2 · Choose Spa Location";
    if (modalTitle) {
      modalTitle.textContent = preSvc ? preSvc.name : "Select your spa";
    }
    if (stepLocationIntro) {
      stepLocationIntro.textContent = preSvc
        ? `Choose which spa address you'd like to book for ${preSvc.name}:`
        : "Compare all four UK spa addresses below and choose where you'd like to book:";
    }

    if (locationsList) {
      locationsList.innerHTML = allowedLocs
        .map((locId) => {
          const l = LOCATIONS[locId];
          const priceLine = preSvc
            ? formatGBP(getPriceOptionsFor(preSvc, locId)[0].price)
            : `From ${formatGBP(75 + l.priceDelta)}`;
          return `
            <button type="button" class="modal-loc-option" style="--swatch:${l.swatch};" data-modal-pick-loc="${l.id}">
              <img src="${l.heroImage}" alt="${l.name}" />
              <div class="modal-loc-text">
                <span>${l.code} · ${l.city}</span>
                <strong>${l.fullName}</strong>
                <small>${l.shortAddress} &middot; ${l.hoursSummary}</small>
              </div>
              <div class="modal-loc-price">
                <strong>${priceLine}</strong>
                <span>Select &rarr;</span>
              </div>
            </button>
          `;
        })
        .join("");
    }

    if (stepLocation) stepLocation.hidden = false;
    if (stepForm) stepForm.hidden = true;
    if (confirmation) confirmation.hidden = true;
  };

  const updateDurations = () => {
    const svc = SERVICES.find((s) => s.id === treatmentSelect.value) || SERVICES[0];
    const opts = getPriceOptionsFor(svc, modalSelectedLocId || "mayfair");
    durationSelect.innerHTML = opts
      .map((opt, idx) => `<option value="${idx}">${opt.label} — ${formatGBP(opt.price)}</option>`)
      .join("");
    updateSummary();
  };

  const updateSummary = () => {
    const loc = LOCATIONS[modalSelectedLocId] || LOCATIONS.mayfair;
    const svc = SERVICES.find((s) => s.id === treatmentSelect.value) || SERVICES[0];
    const opts = getPriceOptionsFor(svc, loc.id);
    const chosen = opts[Number(durationSelect.value) || 0] || opts[0];
    const label = document.getElementById("summary-treatment-label");
    const price = document.getElementById("summary-price");
    const houseLabel = document.getElementById("summary-house-label");
    if (houseLabel) houseLabel.textContent = `${loc.name} [${loc.code}] · Estimated total`;
    if (label) label.textContent = `${svc.name} · ${chosen.label}`;
    if (price) price.textContent = formatGBP(chosen.price);
  };

  const showStep2 = (locId, serviceId = null) => {
    modalSelectedLocId = locId;
    const loc = LOCATIONS[locId];
    if (!loc) return;

    if (stepEyebrow) stepEyebrow.textContent = `Step 2 of 2 · Booking for ${loc.name} [${loc.code}]`;
    if (modalTitle) modalTitle.textContent = "Complete your appointment";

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

    const available = getServicesAvailableAt(locId);
    treatmentSelect.innerHTML = available
      .map((s) => `<option value="${s.id}">${s.name}</option>`)
      .join("");
    if (serviceId && available.some((s) => s.id === serviceId)) {
      treatmentSelect.value = serviceId;
    }
    updateDurations();

    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.remove("is-error");
    }
    if (stepLocation) stepLocation.hidden = true;
    if (stepForm) stepForm.hidden = false;
    if (confirmation) confirmation.hidden = true;
  };

  const openModal = () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const copyFb = document.getElementById("confirm-copy-feedback");
    if (copyFb) copyFb.textContent = "";
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  treatmentSelect.addEventListener("change", updateDurations);
  durationSelect.addEventListener("change", updateSummary);
  changeLocBtn?.addEventListener("click", () => showStep1(modalPreselectedServiceId));
  closeBtn?.addEventListener("click", closeModal);
  doneBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });

  // Global delegated click handlers
  document.addEventListener("click", (event) => {
    // Expand/collapse service locations inline
    const svcToggle = event.target.closest("[data-toggle-service]");
    if (svcToggle) {
      const svcId = svcToggle.getAttribute("data-toggle-service");
      expandedServiceId = expandedServiceId === svcId ? null : svcId;
      renderServicesMenu();
      return;
    }

    // Book exact spa + service pair from expanded service panel
    const pairBtn = event.target.closest("[data-book-pair]");
    if (pairBtn) {
      const [locId, svcId] = pairBtn.getAttribute("data-book-pair").split("|");
      modalPreselectedServiceId = svcId;
      showStep2(locId, svcId);
      openModal();
      return;
    }

    // Open Step 1 location picker specifically for a Ritual card
    const pickForBtn = event.target.closest("[data-pick-location-for]");
    if (pickForBtn) {
      showStep1(pickForBtn.getAttribute("data-pick-location-for"));
      openModal();
      return;
    }

    // Direct booking for a specific spa house
    const directLocBtn = event.target.closest("[data-book-direct]");
    if (directLocBtn) {
      showStep2(directLocBtn.getAttribute("data-book-direct"));
      openModal();
      return;
    }

    // Step 1 -> Step 2 modal location card pick
    const modalPick = event.target.closest("[data-modal-pick-loc]");
    if (modalPick) {
      showStep2(modalPick.getAttribute("data-modal-pick-loc"), modalPreselectedServiceId);
      return;
    }

    // Generic "Book a Massage" button -> Step 1
    if (event.target.closest("[data-open-booking]")) {
      showStep1(null);
      openModal();
      return;
    }

    // Mood switcher
    const moodBtn = event.target.closest("[data-mood]");
    if (moodBtn) {
      applyMoodTheme(moodBtn.getAttribute("data-mood"));
      if (moodBtn.getAttribute("data-scroll-hero") === "true") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  });

  // Form submit -> Step 3 Confirmation
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const loc = LOCATIONS[modalSelectedLocId] || LOCATIONS.mayfair;
    const name = document.getElementById("book-name")?.value.trim();
    const phone = document.getElementById("book-phone")?.value.trim();
    const email = document.getElementById("book-email")?.value.trim();
    const notes = document.getElementById("book-notes")?.value.trim();
    const pressure = document.getElementById("book-pressure")?.value;
    const dateVal = dateInput?.value;
    const timeVal = document.getElementById("book-time")?.value;

    if (!name || !phone || !email || !email.includes("@") || !dateVal) {
      if (errorEl) {
        errorEl.textContent = "Please complete your name, phone, valid email, and preferred date.";
        errorEl.classList.add("is-error");
      }
      return;
    }

    const svc = SERVICES.find((s) => s.id === treatmentSelect.value) || SERVICES[0];
    const opts = getPriceOptionsFor(svc, loc.id);
    const chosen = opts[Number(durationSelect.value) || 0] || opts[0];
    const refNumber = `${loc.code}-${Math.floor(1000 + Math.random() * 9000)}`;
    const readableDate = new Date(`${dateVal}T12:00:00`).toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const lines = [
      `NEW APPOINTMENT REQUEST [${loc.code} · ${loc.name.toUpperCase()}]`,
      `--------------------------------`,
      `Spa: ${loc.fullName}`,
      `City / Area: ${loc.city}`,
      `Address: ${loc.shortAddress}`,
      `Ref: ${refNumber}`,
      `Service: ${svc.name} (${chosen.label})`,
      `Price: ${formatGBP(chosen.price)}`,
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
    if (stepEyebrow) stepEyebrow.textContent = `Confirmed · ${loc.name} [${loc.code}]`;
    if (modalTitle) modalTitle.textContent = "Send to spa desk";
    setText("confirmation-branch-tag", `${loc.code} · ${loc.name.toUpperCase()}`);
    setText("confirmation-house-sub", `${loc.fullName} (${loc.city})`);
    setText("confirmation-house-addr", loc.shortAddress);
    setText("confirmation-ref", refNumber);
    setText("confirmation-preview", latestFormattedMessage);

    const waBtn = document.getElementById("confirm-whatsapp-btn");
    if (waBtn) {
      waBtn.setAttribute("href", buildWhatsAppUrl(loc, latestFormattedMessage));
      waBtn.textContent = `Send to ${loc.name} on WhatsApp`;
    }
    const emailBtn = document.getElementById("confirm-email-btn");
    if (emailBtn) {
      const subject = `[${loc.code} · ${loc.name}] New Appointment (${refNumber}) — ${svc.name}`;
      emailBtn.setAttribute(
        "href",
        `mailto:${loc.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(latestFormattedMessage)}`
      );
    }

    if (stepForm) stepForm.hidden = true;
    if (confirmation) confirmation.hidden = false;
  });

  document.getElementById("confirm-copy-btn")?.addEventListener("click", async () => {
    const fb = document.getElementById("confirm-copy-feedback");
    if (!latestFormattedMessage) return;
    try {
      await navigator.clipboard.writeText(latestFormattedMessage);
      if (fb) fb.textContent = "Appointment message copied — ready to paste!";
    } catch {
      if (fb) fb.textContent = "Please copy the preview text above.";
    }
  });
}

/* --------------------------------------------------------------------------
   Filters, Header, Floating Concierge & Enquiry
   -------------------------------------------------------------------------- */
function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-filter") || "all";
      expandedServiceId = null;
      buttons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
      });
      renderServicesMenu();
    });
  });
}

function initHeaderAndConcierge() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const conciergeBtn = document.getElementById("concierge-toggle");
  const conciergeMenu = document.getElementById("concierge-menu");

  const updateScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 40);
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
    drawer.addEventListener("click", (e) => {
      if (e.target.closest(".mobile-link")) closeMenu();
    });
  }

  if (conciergeBtn && conciergeMenu) {
    conciergeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = conciergeBtn.getAttribute("aria-expanded") !== "true";
      conciergeBtn.setAttribute("aria-expanded", String(open));
      conciergeMenu.setAttribute("aria-hidden", String(!open));
      conciergeMenu.classList.toggle("is-open", open);
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#concierge-wrap")) {
        conciergeBtn.setAttribute("aria-expanded", "false");
        conciergeMenu.setAttribute("aria-hidden", "true");
        conciergeMenu.classList.remove("is-open");
      }
    });
  }
}

function initEnquiryForm() {
  const select = document.getElementById("enq-location");
  const label = document.getElementById("enq-destination-label");
  const form = document.getElementById("enquiry-form");
  const feedback = document.getElementById("enquiry-feedback");

  const syncLabel = () => {
    const loc = LOCATIONS[select?.value] || LOCATIONS.mayfair;
    if (label) label.textContent = `${loc.fullName} [${loc.code}]`;
  };
  select?.addEventListener("change", syncLabel);
  syncLabel();

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const loc = LOCATIONS[select?.value] || LOCATIONS.mayfair;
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
      `Spa: ${loc.fullName}`,
      `Address: ${loc.shortAddress}`,
      `Topic: ${topic}`,
      `Name: ${name}`,
      `Contact: ${contact}`,
      `Message: ${message}`,
    ].join("\n");

    const waUrl = buildWhatsAppUrl(loc, formatted);
    if (feedback) {
      feedback.classList.remove("is-error");
      feedback.innerHTML = `Tagged for <strong>${loc.name} [${loc.code}]</strong>. <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">Open WhatsApp &rarr;</a>`;
    }
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });
}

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

  renderHeroMoodSwitcher();
  renderHousesGrid();
  renderServicesMenu();
  renderDirectoriesAndMenus();
  initFilters();
  initHeaderAndConcierge();
  initBookingModal();
  initEnquiryForm();
  initScrollReveal();
});
