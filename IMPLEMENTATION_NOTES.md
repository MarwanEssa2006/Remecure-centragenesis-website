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
