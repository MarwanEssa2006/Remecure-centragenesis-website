# IMPLEMENTATION_NOTES.md

## Overview

Implemented the complete 4-route corporate product showcase for **CENTRAGENESIS** inside the existing Next.js 16 (`App Router`) + React 19 + TypeScript + Tailwind CSS v4 + Lucide React project.

The website functions strictly as a corporate product showcase with zero e-commerce clutter (no shopping cart, checkout, pricing, online ordering, or user accounts).

---

## Implemented Routes

| Route | Purpose | Rendering |
| :--- | :--- | :--- |
| `/` | Homepage: Hero, 3-Product Collection Grid, Side-by-Side Comparison Matrix, Brand Philosophy, 4-Pillar Value Grid, Quality & Formulation Standards, Corporate Inquiries (`#contact`), and Asymmetric Footer | Static (`○`) |
| `/products/centra-genesis-kids` | Dedicated Product Detail Page for **Centra Genesis Kids** | SSG (`●`) via `generateStaticParams` |
| `/products/ferro-genesis-kids` | Dedicated Product Detail Page for **Ferro Genesis Kids** | SSG (`●`) via `generateStaticParams` |
| `/products/grow-genesis-kids` | Dedicated Product Detail Page for **Grow Genesis Kids** | SSG (`●`) via `generateStaticParams` |
| `/not-found` | Custom branded 404 fallback linking back to `/` and all 3 products | Static |

---

## Verified Asset Mapping

Only verified company brand and product image files were copied into `public/images/` (excluding unrelated screenshots):

- `Artboard 1@4x.png` (`1024×724`, transparent PNG) → `public/images/brand/centragenesis-logo.png`
- `CentraGenesis Kids Supplement Packaging.png` (`1024×841`, JPEG) → `public/images/products/centra-genesis-kids.jpg`
- `Ferro Genesis Kids 100 ML Mockup.png` (`1024×841`, JPEG) → `public/images/products/ferro-genesis-kids.jpg`
- `Grow Genesis Kids 100 ML Mockup.png` (`1024×841`, JPEG) → `public/images/products/grow-genesis-kids.jpg`

---

## Architecture & Key Files

- **Data Layer (`src/data/`)**
  - `src/data/brand.ts`: Brand identity constants, navigation links, verified value pillars, quality highlights, and configuration-gated `contact` fields (`null` until confirmed).
  - `src/data/products.ts`: Strictly typed tuple of the exact three products (`PRODUCTS`) populated directly from the three source product PDFs, with `getProductBySlug` and `getRelatedProducts`.
- **Design System (`src/app/globals.css`, `src/app/layout.tsx`)**
  - Clean white (`#FFFFFF`) and warm off-white (`#F7F5F2`) alternating editorial bands anchored by Deep Forest Green (`#093628`) and Metallic Gold (`#D4A437`), with product-specific accents (Cyan `#00D2E8` / AA `#007B8A` for Centra, Magenta `#F5007A` / AA `#B8005C` for Ferro, Amber `#FDB913` / AA `#946800` for Grow).
  - Typography loaded via `next/font/google`: `Plus Jakarta Sans` (display/headings) and `Inter` (body/UI).
  - Scroll-reveal transitions (`src/components/ui/Reveal.tsx`) and smooth scrolling respect `@media (prefers-reduced-motion: reduce)`.
- **Navigation & Shared Layout (`src/components/layout/`)**
  - `SiteHeader.tsx`: Sticky header featuring primary `centragenesis-logo.png`, accessible `Products` dropdown menu listing all 3 PDPs, scroll-spy section highlights on `/`, and Escape/outside-click handling.
  - `MobileNavDrawer.tsx`: Focus-trapped slide-over drawer with `aria-modal`, `Escape` support, body scroll lock, direct links to all 3 PDPs, and section anchors.
  - `CorporateFooter.tsx`: Asymmetric 2-column corporate footer with product quick links, oversized `"Healthy Kids, Brighter Tomorrows."` lockup, and verbatim regulatory supplement notice.
- **Homepage & PDP Modules (`src/components/home/`, `src/components/product/`)**
  - Reusable PDP template renders `ProductHero`, `BenefitCards`, `SpecificationsTable`, `DisclaimerBox`, and `CrossProductNav` (closed loop linking to the other two products).

---

## Source-Truth & Compliance Safeguards Applied

1. **Centra Genesis Kids PDF Authority:** All copy and technical specifications use `100 mg` water-soluble Coenzyme Q10 and `10 mg` Natural Vitamin E antioxidant support from `Centra_Genesis_Kids_content.pdf`. Disputed front-label packaging claims (*"Supports Healthy Joints & Active Growth"*, *"Height Growth"*, *"Brain Development"*, *"Immunity Support"*) are completely omitted from site copy, and a neutral confirmation note accompanies the packshot on its PDP.
2. **Ferro Genesis Kids Terminology:** Uses `microencapsulated iron (Lipofer®)` and `Iron Support for Blood Health, Energy & Immunity` per `Ferro_Genesis_Kids_content (3).docx n.pdf` without introducing unverified `"Multivitamin"` or `"Liposomal"` text claims.
3. **Origin Scope Control:** `"Manufactured in Spain for RemeCure"` is attributed exclusively to `Ferro Genesis Kids` where documented, and never generalized to `Centra Genesis Kids` or `Grow Genesis Kids`.
4. **No Fabricated Quantities or Details:** Missing amounts for `Grow Genesis Kids` secondary actives explicitly render as *"Not specified in source sheet"*; missing dosage (mL), age ranges, storage, certifications, and contact channels are omitted or cleanly documented as pending.
5. **Next.js 16 Compatibility:** `cacheComponents: true` in `next.config.ts` works directly with `generateStaticParams` and `notFound()` without deprecated segment config exports.

---

## Reference-fidelity pass (2026-11-29) — holavitamins.com

The site was re-measured against the live reference (holavitamins.com, a single-page Wix site) and rebuilt section by section with our own brand, copy and products. No reference copy, logos or imagery are used.

### Measured design system (reference @ 1024 px)
- Fonts: **Questrial** 400 display (uppercase, −0.05em tracking, 62–68 px H2/H1, 78 px footer lockup) and **Space Grotesk** body (20/26 lede, 17/22 secondary, 26–32 px uppercase sublines).
- Canvas: `#000` 60 px sticky header · `#F6F6F6` page · `#F3EBE3` warm bands · `#FFFFFF` "why choose" band · dark-green ink. Active nav = accent + underline (reference pink → our gold `#D4A437`).
- Section order/heights: hero 1071 → seal + format band 598 → collection → statement 868 → philosophy 868 → why-choose 979 → follow/explore 870 → footer 718.

### Motion (reproduced with native CSS, no new dependencies)
| Effect | Reference timing | Implementation |
| :--- | :--- | :--- |
| Seal spin | 360° Y-flip in 44% of 5.5 s, infinite, overshoot easing | `.seal-flip` keyframes |
| Heading float-in / subline fade-in | 1.2 s, `cubic-bezier(.445,.05,.55,.95)`, −60 px X | `<Reveal variant="float-in" | "fade">` |
| Gallery tiles | fade 1.1 / 1.2 / 1.3 s per column, ease-in | `<Reveal durationMs easing="ease-in">` |
| Hero & explore backgrounds | vertical parallax over `cover` range | `.sd-parallax-y` (view timeline) |
| Statement & philosophy backgrounds | −7% → 7% horizontal drift | `.sd-parallax-x` |
| Pillar orbs | translateY(−20vh) scale(1.7) → rest, cover −4px → 50% | `.sd-orb-in` |
| Explore card | 3D tumble-in, cover −150px → 50% | `.sd-tumble-in` |
| Philosophy card | 3D tumble-out, cover 50% → 100% | `.sd-tumble-out` |

Scroll-driven effects are wrapped in `@supports (animation-timeline: view())`; other browsers show the resting layout. All motion is disabled under `prefers-reduced-motion`.

### New / derived assets
- `public/images/brand/centragenesis-logo-trim.png` (cropped colour logo) and `centragenesis-logo-white.png` (white silhouette for the black header), derived from the supplied logo.
- `public/images/products/{ferro,grow}-genesis-kids-cutout.png` — transparent-background versions of the supplied mockups.
- Centra Genesis Kids continues to use a neutral bottle stand-in (`CentraNeutralVisual`) because its carton artwork conflicts with the product sheet.
- Lifestyle photography is **not available**: hero, philosophy and explore scenes are painted with CSS (`StudioBackdrop`) and should be swapped for brand photos when supplied.

### Other changes
- `/products/[slug]` sets `export const instant = false` (all slugs are prerendered; resolves the Next 16 "URL data during prerendering" dev error).
- `next/image` `priority` (deprecated in Next 16) replaced by `loading="eager"`.
- Retail-channel and social links from the reference are intentionally omitted until real URLs are provided.

---

## Customer-first product pages (2026-11-29)

`/products/[slug]` now reads: **Hero** (packshot, name, one-line promise, two-sentence summary, "Made for", quick facts) → **Highlights** (3–4 cards) → **Key ingredients** (amounts only where the sheet states them) → **Product details** (at-a-glance facts; full ingredient list and every active amount in collapsed `<details>`) → disclaimer → other products.

- Plain-language copy lives in `product.customer` (`src/data/products.ts`); each line rewords a verified fact already in the record — no new claims, amounts, ages or doses.
- Removed from display: SEO tag chips, long ingredient notes, brand/chemical terms in the main copy (kept in the collapsed details), and the internal `artworkNote` / `terminologyNote` status notes (still in data and `PENDING_CONFIRMATIONS.md`).
- Directions for use, serving size and age range are intentionally absent — not documented in any source (see `PENDING_CONFIRMATIONS.md` §6).
- Replaced `BenefitCards` / `SpecificationsTable` with `ProductHighlights`, `KeyIngredients`, `ProductDetails`.
