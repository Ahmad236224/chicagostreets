# Chicago Street — website demo

A single-page, high-end restaurant website for **Chicago Street** (deep-dish pizza & burgers, DHA Phase 1, Lahore), built by Quishub as a pitch demo.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (fully static)
npm start
```

Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Motion (Framer Motion) · Lucide.

## Sections (one page)

Nav → Hero slider (Deep Dish slice-pull / Molten Lava / Loaded Fries plate) → Explore strip → Burger collection → Signatures ("Five to start with") → Full menu (sticky search + scroll-spy category chips, tap-to-customise) → Google reviews → "Craving something big?" → Footer with live Google Map and all branches.

**Ordering stays on the site:** cart drawer (saved in the browser), product sheet with sizes/add-ons, checkout (delivery/pickup, branch, contact, cash on delivery) and an order summary. The checkout is a clearly-labelled **demo** — nothing is sent to the restaurant and no payment is taken. To go live, connect `submit` in `components/CartDrawer.tsx` to the restaurant's order system (API, POS or WhatsApp Business).

Design: Fraunces (display) + Plus Jakarta Sans (text); turquoise `#1abac1`, white, deep teal `#0b4f52`.

## Data — where it comes from

- `lib/menu.ts` — every item, price, size and add-on, taken from the restaurant's own ordering site <https://now.menu/chicagostreet> on 2 Dec 2026. Size prices on that platform are **add-ons** (e.g. Medium 7" = `+ Rs 700`), so totals are base + add-on. That platform has no item descriptions.
- `lib/site.ts` — address, phone, hours and coordinates (now.menu); branch addresses (Google Maps) cross-checked against the phone numbers in the Instagram bio; Google rating 4.1 from 572 reviews; review excerpts are genuine public Google reviews.
- Ingredient descriptions and the Firehouse / Mama Mia photos come from Chicago Street's Foodpanda listing (descriptions only — never Foodpanda prices).

## Images

`public/images/*` are the restaurant's own photos from now.menu (resized). `public/images/cut/*` are background-removed versions (made locally with `rembg`). `firehouse.jpg` and `mama-mia.jpg` come from the Foodpanda listing (Foodpanda reuses the Smoke House photo for the Firehouse — ask the client for a real one). Drink photos (`cold-drink`, `water`, `mint-margarita`, `oreo-shake`) are AI-generated representative images — replace with real shots. `plain-fries.jpg` is cropped from the restaurant's Chicken Crispers photo, `half-half.jpg` combines two of their deep-dish photos, and `sauces.jpg` is cropped from their Loaded Fries photo. Sauces use colour swatches; masala and garlic-mayo fries use lettered tiles.

**Before going live:** get Chicago Street's written permission to use their photography and brand, and ask them for higher-resolution interior/storefront photos (the only interior image available is 767px).

## Editing

- Change prices/items in `lib/menu.ts` only — every section reads from it.
- Brand colours live in `app/globals.css` (`--color-teal: #21bcc1`, sampled from the original logo).
