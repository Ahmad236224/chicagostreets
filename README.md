# Chicago Street — website demo

A single-page, high-end restaurant website for **Chicago Street** (deep-dish pizza & burgers, DHA Phase 1, Lahore), built by Quishub as a pitch demo.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (fully static)
npm start
```

Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Motion (Framer Motion) · GSAP ScrollTrigger · Lucide.

## Sections (one page)

Nav → Hero slider (Deep Dish / Molten Lava / Loaded Fries) → marquee → Explore our food → Deep Dish Experience (GSAP pinned scroll, desktop) → Molten Lava → Burger collection → Full interactive menu (search, filters, item modal with sizes/add-ons) → Atmosphere gallery → Google reviews → Instagram gallery → Final CTA → Footer with live Google Map and all branches. Mobile gets a sticky Order/Call bar.

## Data — where it comes from

- `lib/menu.ts` — every item, price, size and add-on, taken from the restaurant's own ordering site <https://now.menu/chicagostreet> on 2 Dec 2026. Size prices on that platform are **add-ons** (e.g. Medium 7" = `+ Rs 700`), so totals are base + add-on. The platform has no item descriptions, so none were invented.
- `lib/site.ts` — address, phone, hours and coordinates (now.menu); branch addresses (Google Maps) cross-checked against the phone numbers in the Instagram bio; Google rating 4.1 from 572 reviews; review excerpts are genuine public Google reviews.
- All ordering CTAs deep-link to the matching product on now.menu; checkout happens there.

## Images

`public/images/*` are the restaurant's own photos from now.menu (resized). `public/images/cut/*` are background-removed versions (made locally with `rembg`). The Firehouse, Mama Mia, plain/masala/garlic-mayo fries, drinks, sauces and Half & Half have no photo on the platform, so they use typographic tiles.

**Before going live:** get Chicago Street's written permission to use their photography and brand, and ask them for higher-resolution interior/storefront photos (the only interior image available is 767px).

## Editing

- Change prices/items in `lib/menu.ts` only — every section reads from it.
- Brand colours live in `app/globals.css` (`--color-teal: #21bcc1`, sampled from the original logo).
