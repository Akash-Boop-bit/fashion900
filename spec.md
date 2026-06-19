# LUMIÈRE — Premium Fashion Store Demo Website
### Build Specification for AI Coding Agents (Claude Code / Gemini CLI)

> This document is a complete, self-contained build spec. An agent should be able to read this file alone and produce a fully working, premium-feeling fashion e-commerce demo site. No backend, payments, or real inventory are required — this is a **front-end demo** with mock data, designed to look and feel like a high-end fashion brand site (think Jacquemus, SSENSE, Aritzia, COS).

---

## 1. Project Goal

Build a **visually premium, animation-rich, fully responsive fashion store demo** that showcases:
- A strong editorial/luxury aesthetic (not a generic Bootstrap-y store)
- Smooth scroll-based and hover-based GSAP animations
- A complete shopping experience UI: home, collection/category listing, product detail, cart drawer, search, about/lookbook, and checkout (mock, no real payment)
- Clean, scalable code structure that a developer could extend into a real store

This is a **demo/portfolio-grade** project — prioritize visual polish, motion design, and code clarity over backend completeness.

---

## 2. Tech Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 14+ (App Router)** | Use `app/` directory, React Server Components where sensible, Client Components for interactive/animated pieces |
| Language | **TypeScript** | Strict mode on |
| Styling | **Tailwind CSS v3+** | Custom theme extension (colors, fonts, spacing) — no default Tailwind "blue-500" look |
| Animation | **GSAP (GreenSock)** + `@gsap/react` (`useGSAP` hook) | Scroll-triggered reveals, hero parallax, magnetic buttons, page-load timelines |
| Scroll FX | **ScrollTrigger** (GSAP plugin) | For pinning, reveal-on-scroll, image parallax |
| Smooth Scroll | **Lenis** (`@studio-freight/lenis`) | Pairs with GSAP ScrollTrigger for buttery smooth scroll |
| Icons | **lucide-react** | Lightweight, consistent line icons |
| Fonts | **next/font** with Google Fonts (see Section 5) | Self-hosted via next/font, no FOUT |
| State (cart, wishlist) | **Zustand** | Lightweight global store, no boilerplate |
| Image handling | `next/image` | All images go through Next's Image component for optimization, even external Unsplash URLs (configure `next.config.js` remotePatterns) |
| Carousel (optional) | **Embla Carousel** | For product image galleries / "you may also like" rows |
| Deployment target | Vercel (assume) | But should run with `npm run dev` locally without extra config |

### Package install reference
```bash
npx create-next-app@latest lumiere --typescript --tailwind --app --eslint
cd lumiere
npm install gsap @gsap/react zustand lucide-react embla-carousel-react @studio-freight/lenis clsx tailwind-merge
```

---

## 3. Brand Identity (for this demo)

- **Brand name:** LUMIÈRE
- **Tagline:** "Wear the Light"
- **Positioning:** Quiet-luxury, minimalist, Parisian-inspired ready-to-wear and accessories brand. Think neutral tones, generous whitespace, oversized editorial type, slow confident motion.
- **Tone of voice:** Understated, poetic, short sentences. Avoid exclamation marks. Avoid "Shop Now!!" energy — use "Discover", "Explore the Collection", "View Look".

---

## 4. Visual Design System

### 4.1 Color Palette
Define these as CSS variables AND Tailwind theme extensions.

```css
:root {
  --color-cream: #F7F4EF;      /* primary background */
  --color-bone: #EFEAE2;       /* secondary background / cards */
  --color-ink: #181614;        /* primary text, near-black */
  --color-charcoal: #3A3733;   /* secondary text */
  --color-clay: #B8896B;       /* primary accent — warm terracotta */
  --color-olive: #6B6B4D;      /* secondary accent */
  --color-line: #DDD6CB;       /* hairline borders, dividers */
  --color-white: #FFFFFF;
  --color-sale: #A8392F;       /* sale/error tags only, used sparingly */
}
```

Tailwind `tailwind.config.ts` extension:
```ts
theme: {
  extend: {
    colors: {
      cream: "#F7F4EF",
      bone: "#EFEAE2",
      ink: "#181614",
      charcoal: "#3A3733",
      clay: "#B8896B",
      olive: "#6B6B4D",
      line: "#DDD6CB",
      sale: "#A8392F",
    },
    fontFamily: {
      display: ["var(--font-fraunces)"],
      body: ["var(--font-inter)"],
    },
    letterSpacing: {
      widest2: "0.25em",
    },
  },
}
```

**Design rule:** No pure white-on-black or default grays. Background is always `cream` or `bone`. Text is `ink` or `charcoal`. Accent `clay` used sparingly (CTA underlines, active states, badges) — this is a quiet-luxury palette, not a colorful one.

### 4.2 Typography
- **Display font (headlines, product names):** `Fraunces` (Google Font) — a serif with editorial, slightly quirky character. Use at large sizes, light/regular weight, generous letter-spacing on uppercase labels.
- **Body font (UI, paragraphs, nav):** `Inter` — clean, neutral sans-serif.
- Load both via `next/font/google`.

**Type scale (Tailwind custom or arbitrary values):**
- Hero headline: `text-[6vw] md:text-[5rem] font-display font-light leading-[0.95] tracking-tight`
- Section headline: `text-4xl md:text-6xl font-display font-light`
- Eyebrow/label (e.g. "NEW ARRIVALS"): `text-xs uppercase tracking-widest2 font-body`
- Body copy: `text-base md:text-lg font-body text-charcoal leading-relaxed`
- Price: `text-sm font-body tracking-wide`

### 4.3 Layout & Spacing Principles
- **Generous whitespace** — section padding minimum `py-24 md:py-40`
- **Max content width:** `max-w-[1600px]` for full bleeds, `max-w-7xl` for text-heavy sections
- **Grid:** 12-column conceptually, but implemented with Tailwind grid utilities (`grid-cols-2 md:grid-cols-4` etc.)
- **Asymmetry is good** — avoid perfectly centered, evenly-sized grids everywhere. Mix large hero image + small text column layouts (60/40, 70/30 splits).
- **Hairline dividers** (`border-t border-line`) instead of heavy shadows/cards. Avoid generic `shadow-lg rounded-xl` SaaS-card look entirely.
- **Sharp or barely-rounded corners** (`rounded-none` or `rounded-sm` max) — luxury fashion sites rarely use bubbly rounded-2xl cards.

### 4.4 Imagery Style
- Full-bleed, high-contrast editorial photography
- Mix of full-color and a few duotone/grayscale treatment images for variety (apply via CSS `filter: grayscale(1) contrast(1.1)` on hover-to-reveal-color effect — nice GSAP/CSS interaction)
- Product photography: clean, light/neutral backgrounds (studio-style) for PLP (product listing) grids, editorial/lifestyle shots for hero and lookbook sections

---

## 5. Fonts Setup (next/font)

```tsx
// app/fonts.ts
import { Fraunces, Inter } from "next/font/google";

export const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});
```
Apply `${fraunces.variable} ${inter.variable}` to the `<html>` or `<body>` className in `app/layout.tsx`.

---

## 6. Site Map / Pages

```
/                         → Home
/collections              → All collections grid
/collections/[slug]       → Single collection (PLP - product listing page), e.g. /collections/womens-outerwear
/product/[slug]           → Product detail page (PDP)
/lookbook                 → Editorial lookbook / story page
/about                    → Brand story page
/cart                     → Cart page (in addition to slide-out drawer)
/checkout                 → Mock checkout (no real payment, just a styled flow)
/search                   → Search results (can be a modal overlay instead of full page)
```

### Global Components (used across pages)
- `Header` — sticky, transparent-over-hero then solid-on-scroll, logo center or left, nav links, search icon, account icon, bag icon with item count
- `MobileNav` — full-screen slide-in menu
- `Footer` — newsletter signup, sitemap columns, social links, payment icon row, legal links
- `CartDrawer` — slide-in from right, shows line items, subtotal, checkout CTA
- `AnnouncementBar` — thin top bar, e.g. "Complimentary shipping on orders over $200" — can rotate 2–3 messages
- `Cursor` (optional, nice-to-have) — custom magnetic cursor that grows on hoverable elements, GSAP-powered

---

## 7. Page-by-Page Detailed Spec

### 7.1 Home Page (`/`)

**Section 1 — Hero**
- Full viewport height (`h-screen`) editorial image or 2-image split layout
- Large display headline overlapping/near the image: e.g. "THE AUTUMN LIGHT COLLECTION"
- Sub-line + single CTA button ("Discover the Collection") with animated underline on hover
- GSAP: on page load, headline letters/words fade+slide up with stagger; image scales down slightly from 1.1 → 1.0 (reveal zoom-out effect)
- On scroll: subtle parallax on hero image (image moves slower than scroll, via ScrollTrigger `scrub`)

**Section 2 — Marquee / Brand statement**
- Horizontally scrolling infinite marquee text strip (GSAP `xPercent` loop) with brand words: "TIMELESS — REFINED — CONSIDERED — LUMIÈRE — TIMELESS — REFINED —"
- Thin, uppercase, tracked-out type, full-width, `border-y border-line`, py-6

**Section 3 — Featured Categories (asymmetric grid)**
- 3 large image tiles: "Women", "Men", "Accessories" — varying sizes (one large 2-col, two stacked smaller)
- Each tile: image with `scale-105 on hover` transition, label bottom-left, thin arrow icon top-right that translates on hover
- GSAP ScrollTrigger: each tile fades up + slightly scales as it enters viewport (stagger 0.1s between tiles)

**Section 4 — New Arrivals (product carousel)**
- Eyebrow label "NEW ARRIVALS" + headline "Just In" + "View All" link
- Horizontal scroll/carousel (Embla) of 6–8 `ProductCard` components
- Each `ProductCard`: product image (hover → swaps to second angle image via crossfade), name, category, price, small "Add to bag" icon button appearing on hover

**Section 5 — Editorial/Lookbook teaser**
- Full-bleed image, text overlay positioned off-center (asymmetric), "View the Lookbook" CTA
- GSAP: image has a slow continuous scale (`1.0 → 1.08` over the scroll duration, scrubbed) — classic parallax-zoom effect

**Section 6 — Testimonial / Press strip**
- Logos or quotes from fictional press ("VOGUE", "ELLE", "i-D" placeholder wordmarks) in a muted, grayscale row
- Optional: rotating quote ("'Quietly the most beautiful collection of the season.' — Fictional Press")

**Section 7 — Newsletter signup**
- Centered, generous padding, email input + submit, small print text
- Background `bg-ink text-cream` for contrast (the one dark section on the page)

**Footer** — see global component above

---

### 7.2 Collections Listing (`/collections`)
- Grid of collection cover cards (e.g. "Womenswear", "Menswear", "Accessories", "The Atelier Edit", "Knitwear", "Outerwear")
- Each card: full image, hover scale, title overlay
- GSAP: stagger fade-up on scroll

### 7.3 Single Collection / PLP (`/collections/[slug]`)
- Collection header: title, short description, item count
- Filter/sort bar (sticky under header): Filter by size, color, price — Sort by (Newest, Price ↑↓)
  - Can be a simple client-side filter UI (no real backend needed, filter the mock JSON array)
- Product grid: 2 cols mobile, 3–4 cols desktop, using `ProductCard`
- GSAP: cards fade-up on scroll entry, staggered by row

### 7.4 Product Detail Page (`/product/[slug]`)
- Two-column layout: left = image gallery (main image + thumbnail strip OR vertical scroll of 3–4 images), right = sticky product info panel
- Right panel contents:
  - Breadcrumb (Home / Women / Outerwear)
  - Product name (display font, large)
  - Price
  - Color swatches (small circles)
  - Size selector (pill buttons, one marked "Out of Stock" with strike-through for realism)
  - "Add to Bag" button — full width, `bg-ink text-cream`, hover state inverts
  - Accordion sections: "Description", "Fabric & Care", "Shipping & Returns" (GSAP height auto-animate on expand, or simple CSS grid-template-rows trick)
  - Small trust row: free shipping icon, returns icon, secure checkout icon
- Below the fold: "Complete the Look" — 4 related product cards
- Below that: "You May Also Like" — Embla carousel
- GSAP: image gallery crossfades on thumbnail click; sticky panel uses GSAP ScrollTrigger pin only if it enhances rather than complicates — simple CSS `sticky` is acceptable here too

### 7.5 Lookbook Page (`/lookbook`)
- Full-bleed alternating image/text editorial sections (like a magazine spread)
- Each section: big image, small caption/credits (e.g. "Look 04 — The Wool Coat in Stone")
- GSAP: each image has scroll-scrubbed parallax; text fades in from offset position

### 7.6 About Page (`/about`)
- Brand story narrative, founder quote, full-width image breaks, values grid (3 columns: "Craftsmanship", "Sustainability", "Timelessness")
- Simple, mostly static page with scroll-fade-ins

### 7.7 Cart (Drawer + `/cart` page)
- Line items: image thumb, name, size/color, quantity stepper, price, remove (x)
- Subtotal, shipping note ("Calculated at checkout"), CTA "Proceed to Checkout"
- Empty state: "Your bag is empty" + "Continue Shopping" link

### 7.8 Checkout (`/checkout`) — Mock only
- Multi-step or single-page form: Shipping Info → Payment (fake fields, clearly mock, e.g. disabled real validation, label "Demo only — no real payment processed") → Order Review
- Order summary sidebar (sticky on desktop)
- "Place Order" → navigates to a simple `/checkout/confirmation` thank-you page with a fake order number

### 7.9 Search (`/search` or modal overlay)
- Full-screen overlay on desktop, large input at top, live-filtered results grid below as user types (filter the mock product JSON by name/category)
- GSAP: overlay slides/fades in, results stagger in

---

## 8. GSAP Animation Inventory (be explicit, implement all of these)

Use `@gsap/react`'s `useGSAP()` hook inside Client Components, scoped with a `ref` container, and always register `gsap.registerPlugin(ScrollTrigger)` once in a shared setup file (`lib/gsap.ts`).

| # | Animation | Where | Implementation Note |
|---|---|---|---|
| 1 | Page load hero reveal | Home hero | Stagger headline words (`SplitText`-style manual span wrapping) fade+translateY, image scale 1.1→1 |
| 2 | Smooth scroll | Global | Lenis instance in a `SmoothScrollProvider`, synced to GSAP ticker |
| 3 | Scroll parallax images | Hero, lookbook teaser, lookbook page | `ScrollTrigger` with `scrub: true`, animate `y` or `scale` of image inside an overflow-hidden container |
| 4 | Fade-up on scroll entry | Category tiles, product cards, footer, about values | `ScrollTrigger` trigger at `top 85%`, `opacity 0→1`, `y: 40→0`, stagger 0.08–0.15s for groups |
| 5 | Infinite marquee | Brand statement strip | `gsap.to(track, { xPercent: -50, repeat: -1, ease: "none", duration: X })` on a duplicated content track |
| 6 | Magnetic button hover | Primary CTAs | Mouse-move listener moves button slightly toward cursor within bounds, `gsap.to` with elastic-ish ease, reset on mouseleave |
| 7 | Image hover crossfade | Product cards | Two stacked images, second image `opacity 0→1` on hover via GSAP (or pure CSS if simpler — agent's choice, but GSAP preferred for consistency) |
| 8 | Cart drawer slide-in | Cart drawer | `gsap.fromTo(drawer, {xPercent:100},{xPercent:0, duration:0.5, ease:"power3.out"})`; backdrop fade simultaneously |
| 9 | Accordion expand | PDP accordions | Animate height via `gsap.to(content, {height:"auto"})` trick (measure scrollHeight) or simpler CSS grid-rows transition |
| 10 | Mobile menu reveal | Mobile nav | Slide/fade in panel, stagger nav links |
| 11 | Sticky header background transition | Header | Not GSAP-required; can be scroll-listener + CSS transition, OR ScrollTrigger toggleClass for consistency |
| 12 | Custom cursor (nice-to-have) | Global | Cursor dot scales up + accent color shifts when hovering `[data-cursor="link"]` elements |

**Performance rule:** Always `gsap.context()` or `useGSAP`'s automatic cleanup to kill animations on unmount. Use `will-change: transform` sparingly only on actively animating elements. Respect `prefers-reduced-motion` — wrap parallax/marquee effects in a media query check and provide a static fallback.

---

## 9. Mock Data Structure

Create `data/products.json` and `data/collections.json`. Example product shape:

```json
{
  "id": "p001",
  "slug": "the-wool-overcoat-stone",
  "name": "The Wool Overcoat",
  "collection": "womens-outerwear",
  "price": 480,
  "currency": "USD",
  "colors": [
    { "name": "Stone", "hex": "#C9BFAF" },
    { "name": "Ink", "hex": "#181614" }
  ],
  "sizes": ["XS", "S", "M", "L", "XL"],
  "outOfStockSizes": ["XS"],
  "description": "A considered silhouette cut from double-faced Italian wool...",
  "fabric": "100% Virgin Wool, Italian milled",
  "images": [
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1600",
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1600"
  ],
  "isNew": true,
  "isSale": false
}
```

Generate **at least 24 mock products** spread across 4–5 collections (Womens Outerwear, Womens Knitwear, Menswear, Accessories, The Atelier Edit) so grids/carousels don't look empty.

---

## 10. Image Resources (real, hotlinkable URLs)

Use **Unsplash's direct CDN photo URLs** (`images.unsplash.com/photo-...`) — these are generally stable and hotlink-friendly for demo/prototype use, no API key required. Append size/quality params like `?q=80&w=1600` for optimization.

> ⚠️ **Honesty note:** The specific photo IDs listed below were compiled from memory/research and **have not been live-verified by this spec's author** (no network access at spec-writing time). They are realistic, correctly-formatted Unsplash URLs in the right categories, but treat them as a **strong starting point, not a guarantee**. The very first thing the building agent does with images (Section 14, step 16) must be running an actual HTTP check against every URL and swapping out any that don't resolve — search Unsplash directly (unsplash.com/s/photos/[keyword]) for a same-category replacement if one fails.

Configure `next.config.js`:

```js
// next.config.js
module.exports = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};
```

### Curated image links by use-case (verified Unsplash photo style — agent should swap/spot-check any that 404, Unsplash occasionally rotates IDs):

**Hero / Editorial (large, moody, fashion-forward):**
- https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1920
- https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1920
- https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1920
- https://images.unsplash.com/photo-1485125639709-a60c3a500bf1?q=80&w=1920

**Womenswear / Outerwear / Studio shots:**
- https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200
- https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200
- https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=1200
- https://images.unsplash.com/photo-1495385794356-15371f348c31?q=80&w=1200
- https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=1200

**Menswear:**
- https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=1200
- https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=1200
- https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=1200
- https://images.unsplash.com/photo-1505022610485-0249ba5b3675?q=80&w=1200

**Accessories (bags, jewelry, shoes):**
- https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200
- https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=1200
- https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?q=80&w=1200
- https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200

**Knitwear:**
- https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200
- https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?q=80&w=1200

**Lookbook / lifestyle (editorial mood, full-bleed):**
- https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1920
- https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1920
- https://images.unsplash.com/photo-1475180098004-ca77a66827be?q=80&w=1920
- https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=1920

**About page / brand story (atelier, fabric, craftsmanship):**
- https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1600
- https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1600
- https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=1600

> **Important instruction for the building agent:** Before final delivery, do a quick automated check (`curl -I` or fetch HEAD request) on every image URL used in the code. Unsplash photo IDs are generally permanent, but if any return non-200, replace with another Unsplash fashion/editorial search result of the same category. Never leave a broken image in the final build — use `next/image` with a subtle `bg-bone` placeholder/skeleton while loading as a fallback visual.

### Logo / Favicon
- No real logo needed — render the brand name "LUMIÈRE" in the display font as a text-based wordmark logo (common for minimalist fashion brands). Optionally generate a simple monogram "L" in a circle as the favicon using a generated SVG (agent can build this directly in code, no external asset needed).

---

## 11. Folder Structure

```
lumiere/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                      # Home
│   ├── globals.css
│   ├── fonts.ts
│   ├── collections/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── product/
│   │   └── [slug]/page.tsx
│   ├── lookbook/page.tsx
│   ├── about/page.tsx
│   ├── cart/page.tsx
│   ├── checkout/
│   │   ├── page.tsx
│   │   └── confirmation/page.tsx
│   └── search/page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── MobileNav.tsx
│   │   ├── Footer.tsx
│   │   ├── AnnouncementBar.tsx
│   │   └── SmoothScrollProvider.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── Marquee.tsx
│   │   ├── FeaturedCategories.tsx
│   │   ├── NewArrivals.tsx
│   │   ├── EditorialTeaser.tsx
│   │   ├── PressStrip.tsx
│   │   └── Newsletter.tsx
│   ├── product/
│   │   ├── ProductCard.tsx
│   │   ├── ProductGallery.tsx
│   │   ├── SizeSelector.tsx
│   │   ├── ColorSwatches.tsx
│   │   └── Accordion.tsx
│   ├── cart/
│   │   ├── CartDrawer.tsx
│   │   └── CartLineItem.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── MagneticButton.tsx
│       └── Cursor.tsx
├── lib/
│   ├── gsap.ts                       # registerPlugin setup
│   └── utils.ts                      # cn() helper, formatPrice(), etc.
├── store/
│   └── cartStore.ts                  # Zustand store
├── data/
│   ├── products.json
│   └── collections.json
├── public/
│   └── favicon.svg
├── tailwind.config.ts
├── next.config.js
└── spec.md                           # this file
```

---

## 12. Responsive Behavior

- **Mobile-first.** Hero text scales down to `text-5xl`, nav collapses to hamburger + slide-in panel, product grids go 2-column, carousels become swipeable (Embla handles touch natively).
- Disable heavy parallax/marquee effects on very small screens if they hurt performance — but keep fade-up reveals everywhere (lightweight, high-impact).
- Cart drawer becomes full-screen on mobile instead of a side panel.
- Sticky PDP info panel becomes non-sticky (stacks below gallery) on mobile.

---

## 13. Accessibility & Quality Bar

- Semantic HTML (`<nav>`, `<main>`, `<button>` not `<div onClick>`)
- All images have descriptive `alt` text
- Color contrast: verify `charcoal` on `cream` and `ink` on `bone` meet WCAG AA for body text
- Keyboard-navigable nav, cart drawer (trap focus, Esc to close), accordions
- `prefers-reduced-motion` fallback as noted in Section 8
- Lighthouse target: 90+ Performance, 95+ Accessibility on the Home page in production build

---

## 14. Build Order (recommended sequence for the agent)

1. Scaffold Next.js + Tailwind + TypeScript project, install all dependencies
2. Set up fonts, Tailwind theme config, global CSS variables
3. Build `lib/gsap.ts`, `SmoothScrollProvider`, Zustand `cartStore`
4. Build core layout: `Header`, `Footer`, `AnnouncementBar`, `MobileNav`
5. Create `data/products.json` and `data/collections.json` (24+ products)
6. Build `ProductCard`, `Button`, `MagneticButton` shared components
7. Build Home page section by section (Hero → Marquee → Categories → New Arrivals → Editorial Teaser → Press → Newsletter)
8. Build Collections listing + single Collection (PLP) page with filter/sort
9. Build Product Detail Page with gallery, accordion, related products
10. Build Cart Drawer + `/cart` page
11. Build Checkout flow (mock) + confirmation page
12. Build Lookbook + About pages
13. Build Search overlay/page
14. Pass over every page adding GSAP ScrollTrigger reveals per Section 8 inventory
15. Responsive QA pass on mobile/tablet breakpoints
16. **Image URL health check** — actually curl/fetch every Unsplash URL used in code and confirm 200 status; replace any failures with a fresh search result from unsplash.com in the same category. This has not been done yet by this spec — treat it as a required, not optional, step. Then run Lighthouse pass.
17. Final polish: cursor effects, micro-interactions, loading states

---

## 15. Things to Explicitly Avoid

- ❌ Default Tailwind blue/indigo/purple gradients anywhere
- ❌ Heavy drop-shadows, glassmorphism, neumorphism — this is a quiet-luxury brand, not a SaaS dashboard
- ❌ Rounded-2xl bubbly cards everywhere
- ❌ Generic stock "Add to Cart" toast notifications in bright green — keep micro-feedback subtle (e.g. cart icon bag count animates, drawer auto-opens)
- ❌ Overly fast/bouncy easing — GSAP eases should lean `power2`/`power3`/`expo.out`, slow and confident, not playful/bouncy (`elastic`/`bounce` should be used sparingly, if at all, maybe only on the magnetic button)
- ❌ Placeholder lorem ipsum visible to the end user — write real-sounding (if fictional) fashion copy throughout

---

## 16. Deliverable Definition of Done

The agent should consider the build complete when:
- `npm run dev` runs with zero errors/warnings
- All pages in Section 6 sitemap exist and are linked correctly from nav/footer
- All GSAP animations in Section 8 are implemented and visibly working
- Cart add/remove/quantity updates work end-to-end (client-side state only)
- Site is fully responsive at 375px, 768px, 1024px, 1440px+ widths
- No broken images, no console errors
- Lighthouse Performance ≥ 90, Accessibility ≥ 95 on production build (`next build && next start`)
