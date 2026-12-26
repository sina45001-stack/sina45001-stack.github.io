# Willow & Stone — Multi-Location UK Massage Sanctuaries

Ultra-luxury responsive static website for **4 distinctive UK massage spa locations**, hosted on **GitHub Pages** (`https://sina45001-stack.github.io/`).

## Distinctive UK Houses (each with its own visual theme, photo, menu & branch code)
| House | Code | Visual Mood | Direct Share Link |
| --- | --- | --- | --- |
| **Mayfair** (London W1K) | `MAY` | Warm Georgian Linen & Woodland Sage | `?location=mayfair` |
| **Knightsbridge** (London SW1X) | `KNI` | Nocturnal Espresso & Champagne Gold | `?location=knightsbridge` |
| **Manchester** (Spinningfields M3) | `MAN` | Warm Travertine & Terracotta Bronze | `?location=manchester` |
| **Edinburgh** (New Town EH2) | `EDI` | Highland Slate & Forest Pine | `?location=edinburgh` |

## Branch-Tagged Appointments (Never Miss Which Spa!)
Every WhatsApp click, enquiry, email subject, and booking confirmation automatically includes:
- Exact spa house name & city (e.g., `Willow & Stone — Knightsbridge (London SW1X)`)
- Unique branch-coded reference (e.g., `KNI-4821`, `MAN-7319`, `EDI-2045`, `MAY-5512`)
- One-click **Send on WhatsApp**, **Send via Email**, and **Copy Message** buttons

## How to update your real spa locations & WhatsApp numbers
Edit the `LOCATIONS` and `BASE_TREATMENTS` objects at the top of [`script.js`](script.js):
- Update `whatsappNumber` (country code digits only, e.g., `447700900123`)
- Update `name`, `fullName`, `city`, `shortAddress`, `phoneDisplay`, `email`, and prices
- Add or remove houses inside `LOCATIONS` and `LOCATION_ORDER`
