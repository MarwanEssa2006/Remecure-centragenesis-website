# PENDING_CONFIRMATIONS.md

> **Status:** Tracking all unresolved data conflicts, missing specifications, missing corporate/legal details, and missing visual assets identified across the source documents (`WEBSITE_BLUEPRINT.md`, `DATA_GAPS.md`, and the 7 uploaded company files).
> **Policy:** None of these items were guessed, fabricated, or silently resolved during implementation.

---

## P0 — Critical Blockers (Require Client Resolution Before Public Launch)

### 1. Centra Genesis Kids: Packaging Claims vs. Product PDF Conflict
- **Conflict:**
  - `Centra_Genesis_Kids_content.pdf` specifies **Coenzyme Q10 (100 mg) & Natural Vitamin E (10 mg) Antioxidant Support** (*Cellular Support*, *Antioxidant Support*, *Easy to Take*).
  - `CentraGenesis Kids Supplement Packaging.png` prints **`SUPPORTS HEALTHY JOINTS & ACTIVE GROWTH`** and displays icons for **`Height Growth`**, **`Brain Development`**, and **`Immunity Support`**.
- **Current Website Handling:** All copy and specifications use the authoritative PDF (`CoQ10 & Vitamin E Antioxidant Support`). A neutral note on `/products/centra-genesis-kids` indicates packaging artwork is pending final visual confirmation.
- **Required Decision:** Confirm which source is accurate and supply a corrected `Centra Genesis Kids` packshot mockup if the printed carton artwork is an outdated draft.

### 2. Corporate Entity, Legal Relationship & Naming Consistency (`CENTRAGENESIS` vs. `RemeCure`)
- **Conflict / Gap:**
  - Brand logo (`Artboard 1@4x.png`) and all 3 packaging mockups feature **`CENTRAGENESIS`**.
  - `Ferro_Genesis_Kids_content (3).docx n.pdf` states `"manufactured in Spain for RemeCure"` and includes `RemeCure` in tags. Neither `Centra_Genesis_Kids_content.pdf` nor `Grow_Genesis_Kids_content (1).pdf` mentions `RemeCure`.
  - Naming spacing varies (`CENTRAGENESIS` vs. `Centra Genesis Kids` vs. `CentraGenesis`), and regulatory wording mixes `Food Supplement` (carton front) with `dietary supplement` (side disclaimer).
- **Current Website Handling:** Displays `CENTRAGENESIS` for the corporate showcase header/footer, uses spaced product titles (`Centra Genesis Kids`, `Ferro Genesis Kids`, `Grow Genesis Kids`), displays `Food Supplement` on product badges and the verbatim side-panel disclaimer in compliance boxes, and omits any unconfirmed corporate relationship with `RemeCure`.
- **Required Decision:** Confirm the exact legal entity name for the copyright footer, clarify the relationship between `CENTRAGENESIS` and `RemeCure`, and standardize naming/category terminology.

### 3. Official Corporate Contact Information & Social Links
- **Gap:** No official email, phone number, headquarters address, inquiry form endpoint, distributor contact, or official social media URLs were provided.
- **Current Website Handling:** `BRAND.contact` in `src/data/brand.ts` sets `email`, `phone`, `address`, and `inquiryFormEndpoint` to `null`. The `#contact` section displays a clean corporate notice and directs visitors to the three product sheets.
- **Required Decision:** Supply official corporate email, address/phone (if public), inquiry routing endpoint, and verified social media URLs.

---

## P1 — High Priority Missing & Conflicting Product Specifications

### 4. Manufacturing Origin for Centra Genesis Kids & Grow Genesis Kids
- **Gap:** `Ferro_Genesis_Kids_content (3).docx n.pdf` states `"manufactured in Spain for RemeCure"`, while `Centra_Genesis_Kids_content.pdf` and `Grow_Genesis_Kids_content (1).pdf` contain no origin statement.
- **Current Website Handling:** `"Manufactured in Spain for RemeCure"` is displayed only on `Ferro Genesis Kids` and explicitly scoped in the homepage comparison table and `#quality` section.
- **Required Decision:** Confirm whether `Centra Genesis Kids` and `Grow Genesis Kids` are also manufactured in Spain for `RemeCure`.

### 5. Ferro Genesis Kids: Iron Formulation & Category Wording
- **Conflict:** Packaging (`Ferro Genesis Kids 100 ML Mockup.png`) prints **`MULTIVITAMIN WITH LIPOSOMAL IRON`**, whereas `Ferro_Genesis_Kids_content (3).docx n.pdf` positions it as **`Iron Support for Blood Health, Energy & Immunity`** with **`microencapsulated iron (Lipofer®)`** and never uses `"Multivitamin"` or `"Liposomal"`.
- **Current Website Handling:** Uses `microencapsulated iron (Lipofer®)` and `Iron Support` per the PDF, with a neutral alignment note on `/products/ferro-genesis-kids`.
- **Required Decision:** Confirm approved terminology (`microencapsulated iron (Lipofer®)` vs. `liposomal iron`, and whether `"Multivitamin"` should be used).

### 6. Serving Size, Age Range, Directions, Storage, Shelf Life & SKUs (All 3 Products)
- **Gap:** PDFs state active amounts *"in every dose"* without defining:
  - Daily dose volume in mL (e.g., `5 mL` / `10 mL`) and servings per `100 mL` bottle
  - Intended child age range
  - Directions for use (shaking, timing with food, measuring device)
  - Storage conditions & opened shelf life
  - `% NRV` / `% Daily Value`
  - Product SKUs / barcodes
  - Verified allergen or "free-from" claims (e.g., gluten-free, sugar-free, dairy-free)
- **Current Website Handling:** Included an explicit footnote in `SpecificationsTable.tsx` explaining that these specifications are not stated in the supplied source documentation; zero guessed values are shown.
- **Required Decision:** Provide official approved product label / Supplement Facts tables for all three products.

### 7. Exact Nutrient Quantities for Grow Genesis Kids Secondary Actives
- **Gap:** `Grow_Genesis_Kids_content (1).pdf` documents `500 mg` for `L-Lysine`, while omitting numeric `mg`/`µg` amounts for `Inulin`, `Zinc Bisglycinate`, `Vitamin C`, `Omega-3 Powder`, `L-Arginine`, `Vitamin D3`, `Vitamin B1`, `Vitamin B6`, and `Vitamin B12`.
- **Current Website Handling:** `L-Lysine` displays `500 mg`; all secondary actives explicitly show `"Not specified in source sheet"`.
- **Required Decision:** Supply verified numeric quantities (and `% NRV`) for every active ingredient in `Grow Genesis Kids`.

---

## P2 — Medium Priority Brand, Quality & Visual Asset Gaps

### 8. Official Company Profile, Quality Certifications & Brand Style Guide
- **Gap:** Missing company overview/history, mission/vision/values, official HEX/Pantone/font guide, and verifiable quality certifications (`GMP`, `ISO`, `HACCP`, EU notifications).
- **Current Website Handling:** Philosophy and Quality sections present strictly verified formulation and packaging facts; HEX values used in `globals.css` / `products.ts` are visual estimates from the PNG/JPG artwork.

### 9. Missing Visual Assets
- **Vector Logos (`.svg`)**: Standalone Primary (Green/Gold) and Inverse White/Gold SVGs (current implementation uses `centragenesis-logo.png` on light surfaces).
- **Homepage Hero 3-Product Group Visual**: Dedicated `16:9` composite/lifestyle shot (currently composed cleanly using the 3 individual studio mockups side-by-side).
- **Back-of-Box / Supplement Facts Panel Images**: Secondary PDP gallery thumbnails and label verification.
- **Brand Lifestyle Photography**: Needed if an editorial photo-split Philosophy section is desired later.
- **Custom Brand Icons / Quality Certificates**: Only to be added after official certification verification.
