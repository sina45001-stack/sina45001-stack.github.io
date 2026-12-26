# Willow & Stone — All UK Massage Spas & Service-to-Location Booking

Responsive luxury static website showcasing **all 4 UK massage spas on one page**, ready for **GitHub Pages** (`https://sina45001-stack.github.io/`).

## How the Booking Flow Works
1. **All 4 UK spas are always visible** side by side (`#houses`) with distinct photography, mood, full street address, postcode, hours, phone, **Book**, and **WhatsApp** buttons.
2. **Click any massage service** (`#treatments`) to **expand every spa location offering that service right underneath** — showing exact full address, opening hours, phone, distinct GBP (`£`) price, **`Book at [Spa]`**, and **`WhatsApp [CODE]`**.
3. **2-Step Booking Modal**:
   - Step 1: Choose spa location (with full addresses & prices) when clicking generic *Book a Massage* or Ritual cards.
   - Step 2: Confirm service, duration, date, time, pressure, and guest details (locked to the exact chosen spa address).
   - Step 3: Confirmation generates a branch-coded reference (`MAY-XXXX`, `KNI-XXXX`, `MAN-XXXX`, `EDI-XXXX`) with **one-click WhatsApp, Email, and Copy Message** buttons clearly tagging the exact **spa name + branch code + full address**.

## How to Edit Your Real Spas, Addresses & WhatsApp Numbers
Update `LOCATIONS` and `SERVICES` at the top of [`script.js`](script.js):
- `name`, `fullName`, `city`, `shortAddress`, `hoursSummary`, `phoneDisplay`, `whatsappNumber` (country code digits only, e.g., `447700900123`), `email`, and `priceDelta`.
- In `SERVICES`, set `locations: ["mayfair", "knightsbridge", ...]` to control which spas offer each service.
