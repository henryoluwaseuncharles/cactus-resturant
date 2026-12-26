# Cactus Restaurant — Unofficial Website Concept

A responsive React + Vite + JavaScript prototype built independently as a **client pitch** for
**Cactus Restaurant, 20/24 Ozumba Mbadiwe Avenue, Victoria Island, Lagos, Nigeria**.

> **This is not an official or authorised website.** It is not affiliated with Cactus Restaurant.
> It keeps a `noindex, nofollow` tag and an unofficial footer notice until management approves it.

## Run locally (VS Code)

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Project structure

| What | File |
| --- | --- |
| Contacts, hours, ratings, WhatsApp switch, public review excerpts | `src/data/business.js` |
| Sample homepage cards and publicly listed menu items/prices | `src/data/menu.js` |
| Homepage (matches supplied 1536×1024 design mockup) | `src/pages/Home.jsx` |
| Supporting pages | `src/pages/{Menu,Gallery,Reservations,Reviews,Contact}.jsx` |
| Header, navigation, booking modal | `src/components/Layout.jsx`, `Modal.jsx` |
| Demo reservation form and validation | `src/components/ReservationForm.jsx`, `src/services/{validate,reservations}.js` |
| Styles (desktop sizes scale from mockup pixels) | `src/styles.css` |
| Reference mockup | `reference/homepage.png` |
| Images | `public/images/*.webp` (mockup crops), `public/images/public-cactus/*.jpg` (public listing photos) |

## Verified business facts and sources (checked 26 Dec 2026)

| Fact | Source |
| --- | --- |
| Address: 20/24 Ozumba Mbadiwe Ave, Victoria Island, Lagos 106104 | [Instagram @cactuslagos](https://www.instagram.com/cactuslagos/), [Google Maps](https://www.google.com/maps/place/?q=place_id:ChIJfyR3h9_0OxARNedg3NyriY0), [Visit Lagos City](https://www.visitlagoscity.com/place/cactus-restaurant-2/), [Tripadvisor](https://www.tripadvisor.com/Restaurant_Review-g304026-d1091596-Reviews-Cactus_Restaurant-Lagos_Lagos_State.html) |
| Restaurant: 0802 777 7666 (+234 802 777 7666); alt. 0805 877 7666; Bakery: 0818 177 7666; Reservations: 0807 377 7666 | [Instagram bio](https://www.instagram.com/cactuslagos?), [Campidu](https://campidu.com/biz/cactus-restaurant), [Visit Lagos City](https://www.visitlagoscity.com/place/cactus-restaurant-2/) |
| Email: cactus.lagos@hotmail.com | [Visit Lagos City](https://www.visitlagoscity.com/place/cactus-restaurant-2/), [Tripadvisor](https://www.tripadvisor.com/Restaurant_Review-g304026-d1091596-Reviews-Cactus_Restaurant-Lagos_Lagos_State.html), [Facebook](https://www.facebook.com/CactusBakery) |
| WhatsApp link published for +234 802 777 7666 (`wa.me/+2348027777666`); reservations line +234 807 377 7666 also listed for WhatsApp | [iDOFF](https://idoff.net/places/cactus-restaurant-victoria-island-lagos-state-nigeria), [Campidu](https://campidu.com/biz/cactus-restaurant) |
| Bakery, international kitchen, catering, buffet, children's playground; waterfront/lagoon views, outdoor terrace, kids menu, high chairs, parking, vegan/vegetarian/gluten-free options, reservations, delivery | [Facebook](https://www.facebook.com/CactusBakery), [Visit Lagos City](https://www.visitlagoscity.com/place/cactus-restaurant-2/), [Tripadvisor](https://www.tripadvisor.com/Restaurant_Review-g304026-d1091596-Reviews-Cactus_Restaurant-Lagos_Lagos_State.html), [menuweb FAQ](https://menuweb.menu/restaurants/lagos-1/cactus-2), [@cactuslagos delivery post](https://www.instagram.com/p/C8tT7I8oSq5) |
| Public ratings: Google 4.4/5 from 6,718 reviews (5 Nov 2026); Tripadvisor 4.0/5 from 372 reviews (26 Dec 2026); Facebook 98% recommend from 412 reviews | [Google Maps](https://www.google.com/maps/place/?q=place_id:ChIJfyR3h9_0OxARNedg3NyriY0), [Tripadvisor](https://www.tripadvisor.com/Restaurant_Review-g304026-d1091596-Reviews-Cactus_Restaurant-Lagos_Lagos_State.html), [Facebook](https://www.facebook.com/CactusBakery/reviews) |
| Public review excerpts with author attribution (TayoZubair, Adetola O, Adebayo R) | [Tripadvisor](https://www.tripadvisor.com/Restaurant_Review-g304026-d1091596-Reviews-Cactus_Restaurant-Lagos_Lagos_State.html), [Wanderlog Google review index](https://wanderlog.com/place/details/40747/cactus-restaurant) |
| Menu categories and dishes with public prices (e.g. Fish and Chips ₦26,000, English Breakfast ₦19,000, Molten Chocolate Cake ₦14,000, Jollof Rice side ₦5,000) | [FlavorQueste public menu (updated 23 Aug 2026)](https://flavorqueste.com/restaurants/intercontinental/cactus-restaurant/menu), [Legit.ng (26 Jun 2025)](https://www.legit.ng/ask-legit/guides/1660026-cactus-restaurant-lagos-menu-price-list-what-expect), restaurant-linked menu host [ezshoppers.co/cactus/menu](https://ezshoppers.co/cactus/menu/) |

## Unverified facts requiring restaurant approval

- **Opening hours (sources disagree).** Google, Tripadvisor, Campidu and Skip Menu say 7:30 AM–10:00 PM Sun–Thu and 7:30 AM–10:30 PM Fri–Sat. Visit Lagos City lists Friday as closing at 10:00 PM; Trip.com says 7:00 AM opening; the supplied design mockup said 7 AM–11 PM. The prototype shows the majority listing and flags it as unconfirmed.
- **Which number monitors WhatsApp.** `wa.me/+2348027777666` is published by a third-party directory, and the reservations line `+2348073777666` by another. The button uses the restaurant's main published line `2348027777666` with the requested prefilled message; management should confirm the intended WhatsApp number.
- **Homepage strip claims:** "Freshly Baked Daily", "Local & International Dishes", "Family-Friendly" — publicly supported in general but should be approved as exact marketing copy.
- **The four homepage food cards** (Grilled Chicken, Jollof Rice, Chocolate Cake, Fresh Pastries) are sample labels with illustrative crops from the mockup, not verified menu items or photographs of Cactus dishes.
- **Menu prices and availability.** Public third-party menu listings disagree across dates (e.g. 2024 vs 2025 vs 2026 prices). Every price shown is marked as a public listing requiring confirmation. No prices are shown for bakery items.
- **Logo.** The cactus mark in `src/components/Icons.jsx` is a drawn stand-in, not the restaurant's corporate logo.
- **Photography and permissions.** `public/images/*.webp` are crops of the supplied design mockup (illustrative only, low resolution). `public/images/public-cactus/*.jpg` are public photos from the Visit Lagos City listing included with attribution for this pitch; obtain the restaurant's permission before publishing.
- **Guest review excerpts.** Reproduced with attribution and source links from public platforms; ask management before publishing third-party review text. No review quotes or names were invented for this concept.
- **Catering, events, conference halls, buffet and delivery** are mentioned in public listings/social posts but service details need confirmation.

## Replacing placeholder images

1. Put approved, high-resolution photos in `public/images/` using the same names:
   `hero`, `table`, `terrace`, `waterfront`, `grilled-chicken`, `jollof-rice`, `chocolate-cake`, `fresh-pastries` (`.webp`).
2. Update the `concept-tag` and alt text in `src/pages/Home.jsx`, the notices in `src/pages/Gallery.jsx`, and the footer in `src/components/Layout.jsx`.
3. For genuine Cactus photos in `src/pages/Gallery.jsx`, add entries to `PHOTOS` with the correct category and credit.

## Adding approved menu prices

In `src/data/menu.js`, add or edit an item in `PUBLIC_MENU` with an approved `price` (naira) and `source: null` once management approves it, or remove the "public listing, confirm" note in `src/pages/Menu.jsx`.

## Turning WhatsApp on or off

In `src/data/business.js`: `WHATSAPP_ENABLED`, `WHATSAPP_NUMBER` (international digits, no `+`), and `WHATSAPP_MESSAGE`. When disabled, the button explains that no message will be sent instead of opening a chat.

## Connecting the real reservation workflow

`src/services/reservations.js` is a demo only (`submitReservation` waits briefly and returns `{ demo: true }`). To go live, replace its body with a call to the restaurant's confirmed booking system or a server-side form endpoint, then update the demo-only message in `src/components/ReservationForm.jsx`. Say **“request received”**, never “confirmed”, until the restaurant confirms. Keep secrets server-side and validate on the server too.

## Before going public

Keep `noindex, nofollow` in `index.html` and the unofficial concept notice until Cactus Restaurant's management approves the design, copy, photography, menu prices, hours and review excerpts.
