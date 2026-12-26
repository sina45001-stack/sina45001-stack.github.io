/**
 * Willow & Stone — Boutique UK Massage Spa
 * --------------------------------------------------------------------------
 * EASY EDIT CONFIG: Update your real spa name, address, phone, WhatsApp,
 * email, and treatment menu below. All sections on the page update automatically.
 */

const SITE_CONFIG = {
  brandName: "Willow & Stone",
  brandCity: "London",
  shortAddress: "14 Mount Street, Mayfair, London W1K 2TH",
  fullAddressHtml: "14 Mount Street, Mayfair<br />London W1K 2TH, United Kingdom",
  hoursSummary: "Open daily · 09:00 – 21:00",
  phoneDisplay: "+44 (0)20 7946 0821",
  phoneHref: "tel:+442079460821",
  whatsappHref: "https://wa.me/442079460821",
  emailDisplay: "hello@willowandstone.co.uk",
  emailHref: "mailto:hello@willowandstone.co.uk",
  footerTagline: "Boutique massage & bodywork sanctuary · United Kingdom.",
};

const TREATMENTS = [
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
      "A sensory, calming lymphatic massage using your choice of small-batch Cotswold lavender, eucalyptus, or bergamot oil.",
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
   Helpers
   -------------------------------------------------------------------------- */
const formatGBP = (amount) => `£${amount}`;

function applySiteConfig() {
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (key === "fullAddress") {
      el.innerHTML = SITE_CONFIG.fullAddressHtml;
    } else if (SITE_CONFIG[key]) {
      el.textContent = SITE_CONFIG[key];
    }
  });

  document.querySelectorAll("[data-bind-href]").forEach((el) => {
    const key = el.getAttribute("data-bind-href");
    if (SITE_CONFIG[key]) {
      el.setAttribute("href", SITE_CONFIG[key]);
    }
  });

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* --------------------------------------------------------------------------
   Treatment Menu Rendering & Filtering
   -------------------------------------------------------------------------- */
function renderMenu(filter = "all") {
  const container = document.getElementById("menu-list");
  if (!container) return;

  const filtered =
    filter === "all"
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === filter);

  container.innerHTML = filtered
    .map((item) => {
      const durations = item.options
        .map((opt) => opt.label.replace(" min", ""))
        .join(" / ");
      const lowestPrice = item.options[0].price;

      return `
        <article class="menu-row">
          <div class="menu-title-wrap">
            <div class="menu-title-line">
              <h3>${item.name}</h3>
              <span class="menu-tag">${item.tag}</span>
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

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      buttons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
      });
      renderMenu(filter);
    });
  });
}

/* --------------------------------------------------------------------------
   Header Scroll State & Mobile Drawer
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");

  const updateScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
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

    drawer.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }
}

/* --------------------------------------------------------------------------
   Booking Modal
   -------------------------------------------------------------------------- */
function initBookingModal() {
  const modal = document.getElementById("booking-modal");
  const closeBtn = document.getElementById("modal-close");
  const form = document.getElementById("booking-form");
  const formWrap = document.getElementById("booking-form-wrap");
  const confirmation = document.getElementById("booking-confirmation");
  const doneBtn = document.getElementById("confirmation-done");
  const treatmentSelect = document.getElementById("book-treatment");
  const durationSelect = document.getElementById("book-duration");
  const dateInput = document.getElementById("book-date");
  const summaryLabel = document.getElementById("summary-treatment-label");
  const summaryPrice = document.getElementById("summary-price");
  const errorEl = document.getElementById("booking-error");

  if (!modal || !form || !treatmentSelect || !durationSelect) return;

  // Populate treatment dropdown
  treatmentSelect.innerHTML = TREATMENTS.map(
    (t) => `<option value="${t.id}">${t.name}</option>`
  ).join("");

  // Set default date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const isoTomorrow = tomorrow.toISOString().split("T")[0];
  if (dateInput) {
    dateInput.min = new Date().toISOString().split("T")[0];
    dateInput.value = isoTomorrow;
  }

  const updateDurationOptions = () => {
    const selected =
      TREATMENTS.find((t) => t.id === treatmentSelect.value) || TREATMENTS[0];
    durationSelect.innerHTML = selected.options
      .map(
        (opt, idx) =>
          `<option value="${idx}">${opt.label} — ${formatGBP(opt.price)}</option>`
      )
      .join("");
    updateSummary();
  };

  const updateSummary = () => {
    const selected =
      TREATMENTS.find((t) => t.id === treatmentSelect.value) || TREATMENTS[0];
    const optIndex = Number(durationSelect.value) || 0;
    const chosen = selected.options[optIndex] || selected.options[0];
    if (summaryLabel) {
      summaryLabel.textContent = `${selected.name} · ${chosen.label}`;
    }
    if (summaryPrice) {
      summaryPrice.textContent = formatGBP(chosen.price);
    }
  };

  const openModal = (treatmentId) => {
    if (treatmentId && TREATMENTS.some((t) => t.id === treatmentId)) {
      treatmentSelect.value = treatmentId;
    }
    updateDurationOptions();
    if (formWrap) formWrap.hidden = false;
    if (confirmation) confirmation.hidden = true;
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.remove("is-error");
    }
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

  treatmentSelect.addEventListener("change", updateDurationOptions);
  durationSelect.addEventListener("change", updateSummary);

  document.addEventListener("click", (event) => {
    const triggerBook = event.target.closest("[data-open-booking]");
    if (triggerBook) {
      openModal();
      return;
    }
    const triggerTreatment = event.target.closest("[data-book-treatment]");
    if (triggerTreatment) {
      openModal(triggerTreatment.getAttribute("data-book-treatment"));
      return;
    }
    const triggerEnquiry = event.target.closest("[data-open-enquiry]");
    if (triggerEnquiry) {
      const topicSelect = document.getElementById("enq-topic");
      const nameInput = document.getElementById("enq-name");
      if (topicSelect) topicSelect.value = "Gift voucher";
      document.getElementById("visit")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => nameInput?.focus(), 450);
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

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("book-name")?.value.trim();
    const phone = document.getElementById("book-phone")?.value.trim();
    const email = document.getElementById("book-email")?.value.trim();
    const dateVal = dateInput?.value;
    const timeVal = document.getElementById("book-time")?.value;

    if (!name || !phone || !email || !email.includes("@") || !dateVal) {
      if (errorEl) {
        errorEl.textContent = "Please complete your name, phone, valid email, and preferred date.";
        errorEl.classList.add("is-error");
      }
      return;
    }

    const selected =
      TREATMENTS.find((t) => t.id === treatmentSelect.value) || TREATMENTS[0];
    const optIndex = Number(durationSelect.value) || 0;
    const chosen = selected.options[optIndex] || selected.options[0];
    const refNumber = `WS-${Math.floor(1000 + Math.random() * 9000)}`;

    const readableDate = new Date(`${dateVal}T12:00:00`).toLocaleDateString(
      "en-GB",
      { weekday: "long", day: "numeric", month: "long", year: "numeric" }
    );

    const confText = document.getElementById("confirmation-text");
    const confRef = document.getElementById("confirmation-ref");
    if (confText) {
      confText.textContent = `Thank you, ${name}. Your request for a ${chosen.label} ${selected.name} (${formatGBP(
        chosen.price
      )}) on ${readableDate} at ${timeVal} has been saved. Our reception will contact ${email} shortly.`;
    }
    if (confRef) confRef.textContent = refNumber;

    if (formWrap) formWrap.hidden = true;
    if (confirmation) confirmation.hidden = false;
    form.reset();
    if (dateInput) dateInput.value = isoTomorrow;
  });

  updateDurationOptions();
}

/* --------------------------------------------------------------------------
   Enquiry Form
   -------------------------------------------------------------------------- */
function initEnquiryForm() {
  const form = document.getElementById("enquiry-form");
  const feedback = document.getElementById("enquiry-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("enq-name")?.value.trim();
    const email = document.getElementById("enq-email")?.value.trim();
    const message = document.getElementById("enq-message")?.value.trim();

    if (!name || !email || !email.includes("@") || !message) {
      feedback.textContent = "Please fill in your name, a valid email address, and your message.";
      feedback.classList.add("is-error");
      return;
    }

    feedback.classList.remove("is-error");
    feedback.textContent = `Thank you, ${name}. Your message has been received (demo form — connect email or WhatsApp when live).`;
    form.reset();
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
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Init
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  renderMenu("all");
  initFilters();
  initHeader();
  initBookingModal();
  initEnquiryForm();
  initScrollReveal();
});
