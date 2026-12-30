# Niyatech Engineers Pvt Ltd — React + Vite website

Official website of **Niyatech Engineers Pvt Ltd** (Ghaziabad, U.P.) — manufacturer of continuous inkjet
printers, thermal inkjet printers, handheld inkjet printers, packaging machines, batch coding conveyors and
laser marking systems.

Built with **React 19 + Vite 8** (no extra dependencies — routing, smooth scrolling, modals, the enquiry
popup and the lightbox are all hand-written).

## Run it

```bash
npm install        # first time only
npm run dev        # development server  -> http://localhost:5173
npm run build      # production build    -> dist/
npm run preview    # serve the production build -> http://localhost:4173
npm run lint       # eslint
```

`vite.config.js` uses `base: './'` and the app uses **hash routing** (`#/`, `#/about`, `#/products`,
`#/gallery`, `#/contact`), so `dist/` can be hosted at a domain root, in any sub-folder, or on any static host
without server rewrites. (Serve it over http(s) — browsers block ES modules on `file://`.)

## Pages / routes

| Route | Page |
| --- | --- |
| `#/` | Home — hero slider, trust bar, Who We Are, product categories, featured products, gallery teaser, marketplaces, CTA |
| `#/about` | About Us — company overview, contact details + location map, CTA |
| `#/products` | All 29 products in 6 sections; `#/products/cij`, `#/products/thermal`, `#/products/handheld`, `#/products/packaging`, `#/products/coding`, `#/products/laser` jump straight to a category |
| `#/gallery` | Redesigned gallery — category filter chips, highlight banners and a photo grid, all opening in the lightbox |
| `#/contact` | Contact cards (address, GST, phone, e-mail) + Google Map ("Find Us") + enquiry form |

## What's inside

```
src/
  main.jsx                  entry (imports the global stylesheet)
  App.jsx                   hash router, page titles, scroll restoration, scroll-progress bar, back-to-top, scroll-fx observer, parallax
  data.js                   all real content: 29 products, 31 gallery images (+ categories/filter labels/tags), categories, marketplaces, company contact details + map links
  lib/
    scrollEngine.js         native-scroll helpers only: jumpTo(y) and scrollToY(y) (smooth unless prefers-reduced-motion)
    useModal.js             ref-counted body scroll lock + Escape-to-close shared by modals & lightbox
  components/
    Header.jsx  Footer.jsx  PageHero.jsx  SectionHead.jsx  CtaBand.jsx
    HeroSlider.jsx          auto-playing hero slider (arrows, dots, swipe, pause on hover)
    ProductCard.jsx         product card -> opens ProductModal on click / Enter; "Enquire →" opens EnquiryModal
    ProductModal.jsx        product details dialog (description, specs, price, "Enquire Now" -> EnquiryModal)
    EnquiryModal.jsx        on-page product enquiry popup, pre-filled with the product (name, message)
    LocationMap.jsx         office address + embedded Google Map + "Get Directions" (Contact & About)
    HScrollGallery.jsx      home gallery showcase strip (framed photo cards, floating arrows, progress bar; drag/swipe/keys) -> opens Lightbox
    Lightbox.jsx            full-screen image viewer (prev/next buttons, arrow keys, counter, Esc)
  pages/
    Home.jsx  About.jsx  Products.jsx  Gallery.jsx  Contact.jsx
  styles/
    site.css                orange & white theme, animations, responsive rules, modal/lightbox/enquiry/gallery/map styles
public/                     logo.png (orange "Speed | Precision | Technology" logo), favicon.png and all machine photos
```

## Behaviour notes

- **Logo** — `public/logo.png` is the orange *Niyatech — Speed | Precision | Technology* logo (transparent
  background, generated from the supplied image); `public/favicon.png` is the stopwatch mark cropped from it.
- **Scrolling** — 100% native browser scrolling. The earlier custom wheel engine (rAF loop + `preventDefault`
  on wheel) was removed completely, so the page scrolls freely past the home gallery strip to the sections
  below, all the way to the footer, and back up. `lib/scrollEngine.js` only wraps `window.scrollTo` for the
  back-to-top button and route/section jumps (`scrollToY` is smooth unless `prefers-reduced-motion` is set).
  The home gallery strip scrolls horizontally with touch, trackpad, shift+wheel, mouse drag and the arrow
  buttons (`scrollBy` ~80 % of the visible width, buttons disable at either end); vertical wheel over it keeps
  scrolling the page.
- **Home gallery showcase (redesigned)** — the teaser strip sits on a softly tinted, dotted "stage" with a
  subtle gradient. Each photo is a white framed card with a warm spotlight background, a category tag
  (CIJ Printer, TIJ Printer, Handheld, Packaging, Conveyor, Laser), a dark caption scrim with the machine name
  in white, and a zoom badge + light sweep on hover/focus. The first card (F 580) is wider as a feature card.
  Round arrow buttons float over the left/right stage edges; the native scrollbar is hidden and replaced by a
  slim progress bar under the stage whose thumb width mirrors the visible part of the strip. Keyboard: focus
  the strip and use ← / → to page, Home / End to jump to the ends. Clicking a card opens the lightbox with the
  6 teaser photos.
- **Gallery page (redesigned)** — filter chips with counts (All Photos 31, Highlights 4, Continuous Inkjet 5,
  Thermal Inkjet 8, Handheld Inkjet 9, Packaging Machines 2, Batch Coding & Conveyors 2, Laser Marking 1).
  "All Photos" shows the 4 highlight banners as wide cover cards followed by the 27 product photos in a
  responsive 4:3 grid; the other chips show only that category. Every photo has a category tag, zoom icon and
  caption. Clicking a photo opens the lightbox with exactly the photos currently visible (highlight cards
  first, then the grid), with prev/next arrows, ←/→ keys, an "n / total" counter and Esc / backdrop close.
  Filter results re-play a CSS entry animation (not the IntersectionObserver reveal, which only re-runs on
  route change).
- **Product enquiry popup** — "Enquire →" on a product card opens `EnquiryModal` right on the current page
  (no redirect to `#/contact`). It shows a "Product of interest" banner with the product photo, name and
  category, a read-only **Product** field holding the product name, and a **Message** pre-filled with
  "Hi, I would like to know more about {product} and request a quotation." Name and Email are required
  (native validation). "Enquire Now" inside the product details dialog closes the details and opens the same
  enquiry popup for that product in one step, keeping the page scroll locked. Submitting shows a success
  panel with the product name, a Call button and Done. Closes via ✕, backdrop click or `Esc`. Like the contact
  form, submission is simulated on the client (no backend).
- **Product details** — clicking any product card opens `ProductModal` with the image, category, description,
  specifications, price and *Enquire Now*. Closes via ✕, backdrop click or `Esc`.
- **Address, GST, phone & map** — `COMPANY` in `src/data.js` holds the official details: Niyatech Engineers Pvt
  Ltd, GROUND, 1ST & 2ND, AS-01, A-Block, Govindpuram Hapur Road, Ghaziabad, Uttar Pradesh - 201013, GST
  `09AAICN7661B1ZC`, Mo. `+91 84486 20357`. They are shown on the Contact page, the About page contact cards,
  the footer and the enquiry popup. The Contact page ("Find Us") and About page embed a keyless Google Map
  (`MAP.embed`) for the office plus "Get Directions" and "Open in Google Maps" links.
- **Scroll animations** — `data-fx="reveal | fade | slide-left | slide-right | zoom | parallax"` with optional
  `data-fx-delay` for staggering (observed with `IntersectionObserver`), plus a top scroll-progress bar, a
  floating back-to-top button, animated hero slider, pulsing trust dots, card/icon hover effects and animated
  category underline. `prefers-reduced-motion` is respected.
- **Content** — every product name, description, specification and price, all 31 gallery images, the phone
  number, e-mail and marketplace links are taken from the original Niyatech Engineers content (no invented
  copy). Only two tiny wording fixes were made: "Continous" → "Continuous" and "an 40m/min" → "a 40m/min".
  The head-office address, GST number and map were added on request; the old Patna branch office was removed
  on request — the site now lists only the Ghaziabad head office.
