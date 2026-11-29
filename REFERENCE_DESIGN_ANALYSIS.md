# REFERENCE_DESIGN_ANALYSIS.md

> **Sources Analyzed:** All 6 supplied reference screenshots (`media_1795391667287_83e59482.jpg`, `media_1795391669310_da379813.jpg`, `media_1795391670942_e7f0760a.jpg`, `media_1795391673520_7a89b0d6.jpg`, `media_1795391676049_5c747676.jpg`, `media_1795391680129_3a1b1e82.jpg`) and screen recording (`20261122-2129-14.3357892.mp4`, `00:00`–`00:08`).
> **Purpose:** Exact visual and structural specification extracted prior to redesigning the CENTRAGENESIS showcase.

---

## Global Visual Language Observed

- **Canvas Rhythm:** Full-bleed horizontal bands alternating strictly across bright architectural/lifestyle photo scenes, warm beige (`#F3EEE8` est.), and pure gallery white (`#FFFFFF`).
- **Typography Tone:** Clean geometric sans-serif (`Plus Jakarta Sans` / `Inter` class), characterized by **regular/medium uppercase display headings** (`font-weight: 400–500`) in editorial bands, transitioning to an **oversized bold sentence-case lockup** (`font-weight: 700`) exclusively on the right side of the footer.
- **Border & Surface Restraint:** Frosted translucent glass cards (`backdrop-blur`, soft subtle shadows or borderless blur), zero heavy card boxes around product bottles, and generous open whitespace throughout.
- **No E-Commerce Clutter:** Zero prices, zero carts, zero star ratings, zero CTA button walls.

---

## Section-by-Section Reference Specification

### 0. Sticky Top Header (`Screenshot 1`, `Video 00:00–00:08`)
1. **Section Name:** Persistent Top Navigation Bar
2. **Vertical Order:** Position `0` (sticky top across full scroll)
3. **Background Color:** Solid `#000000` (adapted for CENTRAGENESIS to Deep Forest Green `#093628`)
4. **Container Width & Alignment:** Full-width bar; inner content spanning full horizontal width with generous side padding (`~40px` desktop)
5. **Columns:** Single horizontal flex row (Left brand cluster / Right link cluster)
6. **Relative Column Proportions:** Logo pinned left; 3 flat navigation items pinned right
7. **Image Position & Dimensions:** Small compact logo at left (`~32–36px` tall); for CENTRAGENESIS, placed inside a clean compact white rounded plate (`#FFFFFF`) so the green/gold/red crest stays clear against `#093628`
8. **Text Position & Hierarchy:** 3 compact single-line links right-aligned (`Collection`, `Philosophy`, `Contact Us`, `~13px` regular weight)
9. **Spacing & Padding:** `~56–60px` header height; `~28–36px` horizontal gap between nav links
10. **Buttons & Visible Interactions:** Scroll-spy highlights active link with brand accent color + thin `2px` bottom underline (`Collection` over product showcase, `Philosophy` over philosophy split, neutral over value pillars & social banner, `Contact Us` over footer)
11. **Distinctive Visual Details:** Minimalist, zero search bar, zero announcement bar, zero CTA button pill in header

---

### 1. Full-Bleed Studio Hero Banner (`Screenshot 1`)
1. **Section Name:** Hero Banner with Centered Frosted Glass Card
2. **Vertical Order:** Section `1` (immediately below sticky header)
3. **Background Color:** Bright sunlit Mediterranean-inspired studio scene (warm travertine stone pedestals left/right + crisp airy sky blue-white center/right)
4. **Container Width & Alignment:** Full-bleed viewport width (`100%`), `min-height: ~560px` desktop
5. **Columns:** Full-bleed visual stage with single centered foreground glass card
6. **Relative Column Proportions:** Left & right ~30% flanks frame pedestal bottles; center ~40% holds the frosted overlay card
7. **Image Position & Dimensions:** Flanking studio product bottles standing on sunlit stone blocks at left and right edges, framing the central card
8. **Text Position & Hierarchy:** Centered inside frosted card:
   - 3-line uppercase display `H1` (`~38–44px`, medium weight `500`, tight line-height `1.08`, `#000000`)
   - Single-line uppercase subheadline (`~13–14px`, regular `400`, `#111111`, generous top margin)
   - Bottom 2-line caption: Line 1 bold (`~12px`, `#111111`), Line 2 regular (`~12px`, `#222222`)
9. **Spacing & Padding:** Frosted card `~480–520px` wide, generous internal padding (`~48px`), clean `8px` corner radius
10. **Buttons & Visible Interactions:** None — pure editorial visual intro with zero buttons or badges
11. **Distinctive Visual Details:** Frosted blurred glass panel (`backdrop-blur-2xl` over warm/cool background colors) with zero harsh dark shadow

---

### 2. Overlapping Scalloped Seal & Warm Beige Collection Intro (`Screenshot 2`)
1. **Section Name:** Collection Intro Band
2. **Vertical Order:** Section `2` (directly below Hero, straddling seam)
3. **Background Color:** Full-bleed warm beige `#F3EEE8` (est.)
4. **Container Width & Alignment:** Full-bleed background; centered single-column content (`~680px` max)
5. **Columns:** 1 centered column
6. **Relative Column Proportions:** `100%` centered axis
7. **Image Position & Dimensions:** 12-lobe scalloped circular badge (`~164px` diameter) centered horizontally and pulled upward (`-82px` negative top margin) so its upper half overlaps the bottom edge of the Hero image
8. **Text Position & Hierarchy:**
   - Inside seal: stacked bold uppercase tagline (`~15–17px`) in accent + white
   - Below seal: Uppercase medium heading (`~28–32px`, `#111111`), followed closely by muted uppercase sublabel (`~13–14px`, `#4B5563`)
9. **Spacing & Padding:** `~72–80px` bottom padding below sublabel
10. **Buttons & Visible Interactions:** Static brand transition element
11. **Distinctive Visual Details:** The scalloped circular seal visually bridges the Hero photograph and the warm beige band

---

### 3. Frameless 3-Column Product Studio Grid (`Screenshot 3` & `Video 00:00–00:01`)
1. **Section Name:** Product Collection Grid (`#collection`)
2. **Vertical Order:** Section `3`
3. **Background Color:** Pure `#FFFFFF`
4. **Container Width & Alignment:** Centered gallery container (`~1140px` max width), generous horizontal margins
5. **Columns:** 3 equal columns (`repeat(3, 1fr)`)
6. **Relative Column Proportions:** `33.3% / 33.3% / 33.3%`
7. **Image Position & Dimensions:** Centered front-facing studio packshots (`~260–320px` wide visual presence inside `6:5` / `4:5` clean uncropped white space) with generous open margins between columns (`~56–64px` gap)
8. **Text Position & Hierarchy:** In the reference, products sit completely borderless on `#FFFFFF`; for CENTRAGENESIS, preserve the exact frameless studio look on `#FFFFFF` with minimal centered product name + 1-line subtitle beneath each packshot so all 3 products remain distinguishable and accessible
9. **Spacing & Padding:** `~80–112px` vertical section padding; wide gallery gutters
10. **Buttons & Visible Interactions:** Subtle row opacity fade-in on scroll entry (`Video 00:00–00:01`), clickable product tiles linking to each dedicated PDP
11. **Distinctive Visual Details:** Zero outer card borders, zero gray card backgrounds, zero prices, zero cart buttons—pure white gallery elegance

---

### 4. Warm Beige Formulation Statement Band (`Video 00:02`)
1. **Section Name:** Editorial Formulation Statement Band
2. **Vertical Order:** Section `4` (between White Product Grid and Lifestyle Split)
3. **Background Color:** Full-bleed warm beige `#F3EEE8` (est.)
4. **Container Width & Alignment:** Full-bleed band; centered single column (`~760px` max width)
5. **Columns:** 1 centered column
6. **Relative Column Proportions:** `100%` centered
7. **Image Position & Dimensions:** Typography-only band (no images)
8. **Text Position & Hierarchy:**
   - Large uppercase medium heading (`~32–38px`, `font-weight: 500`, `#111111`)
   - Lighter uppercase subhead (`~16–18px`, `#333333`)
   - Centered primary paragraph (`~14–15px`, `#222222`, `max-width: ~620px`) + muted secondary line (`~13px`, `#666666`)
9. **Spacing & Padding:** Generous `~96–120px` vertical padding
10. **Buttons & Visible Interactions:** Static editorial transition band (`Collection` stays active in sticky header per `Video 00:02`)
11. **Distinctive Visual Details:** High vertical breathing room contrasting the white grid above and photographic split below

---

### 5. Full-Bleed Philosophy Split-Overlay Banner (`Screenshot 4` & `Video 00:03`)
1. **Section Name:** Brand Philosophy Split (`#philosophy`)
2. **Vertical Order:** Section `5`
3. **Background Color:** Warm sunlit architectural stone left (`~45%`) transitioning into open sunlit backdrop & product showcase right (`~55%`)
4. **Container Width & Alignment:** Full-bleed horizontal band (`min-height: ~500px`), inner positioning relative to centered `~1200px` axis
5. **Columns:** Asymmetric horizontal composition (left vertical frosted card / right sunlit photography & products)
6. **Relative Column Proportions:** Frosted card occupies `~28–32%` width positioned left-of-center (`left: ~12–16%`); visual subject fills right `~55–60%`
7. **Image Position & Dimensions:** Right-side lifestyle/product presentation rising softly along the bottom/right edge
8. **Text Position & Hierarchy:** Inside vertical translucent white card (`bg-white/90`, subtle `4px` radius, `p-8`):
   - 3-line left-aligned uppercase heading (`~28–34px`, `font-weight: 500`, `#111111`)
   - Short uppercase subhead (`~12px`, `#333333`)
   - Two concise left-aligned paragraphs (`~12.5px` primary + `~11.5px` muted)
9. **Spacing & Padding:** Internal card padding `~32–36px`; balanced top/bottom margin inside band (`~48–64px`)
10. **Buttons & Visible Interactions:** Activates `Philosophy` link in sticky header (`Video 00:03`)
11. **Distinctive Visual Details:** Crisp rectangular translucent overlay card floating over the left bright area while leaving the right visual unobstructed

---

### 6. 4-Column Pearl Orb Value Pillars (`Screenshot 6` & `Video 00:04`)
1. **Section Name:** Why Choose Grid (`#why-choose`)
2. **Vertical Order:** Section `6`
3. **Background Color:** Pure `#FFFFFF` canvas; pillar caption boxes use soft off-white `#F9F8F6` (est.)
4. **Container Width & Alignment:** Centered container (`~1040px` max width)
5. **Columns:** 4 equal columns (`repeat(4, 1fr)`)
6. **Relative Column Proportions:** `25% / 25% / 25% / 25%`
7. **Image Position & Dimensions:** Large standalone circular pearlescent 3D orb (`~120–130px` diameter) centered in each column above—with a **clear ~28–32px open white gap**—the rectangular text box below
8. **Text Position & Hierarchy:**
   - Section Heading: Centered uppercase `WHY CHOOSE ...?` (`~24–26px`, regular/medium, `#111111`)
   - Inside each `#F9F8F6` rounded box (`8px` radius): Bold centered title (`~15–16px`, `#093628`) + 2–3 line centered regular description (`~13px`, `#4B5563`)
9. **Spacing & Padding:** `~88–112px` vertical padding; `~32–40px` column gap
10. **Buttons & Visible Interactions:** Scroll-linked subtle scale-down entrance on orbs (`Video 00:04`), header returns to neutral (no nav item underlined)
11. **Distinctive Visual Details:** Glossy circular orbs sit completely separate above the `#F9F8F6` boxes—never overlapping the card borders

---

### 7. Full-Bleed Sunlit Transparency Banner (`Screenshot 5` Top & `Video 00:05`)
1. **Section Name:** Center Overlay Exploration Banner (`#transparency`)
2. **Vertical Order:** Section `7`
3. **Background Color:** High-key bright sunlit neutral backdrop (`#F4F5F6` with soft diagonal architectural shadow geometry)
4. **Container Width & Alignment:** Full-bleed horizontal band (`min-height: ~420–460px`), centered square-ish frosted card (`~360–380px` wide)
5. **Columns:** Single centered overlay card over full-bleed background
6. **Relative Column Proportions:** Center card `~370px` centered vertically & horizontally
7. **Image Position & Dimensions:** Full-bleed subtle architectural shadow & bright wall composition
8. **Text Position & Hierarchy:** Centered inside frosted card (`bg-white/80 backdrop-blur-xl`):
   - 3-line uppercase heading (`~26–30px`, `font-weight: 500`, `#000000`)
   - Uppercase subhead (`~11–12px`, `#333333`)
   - 2-line concise description (`~12px`, `#222222`)
   - Bottom centered compact 3-item icon/product link strip
9. **Spacing & Padding:** Card padding `~36–40px`; clean minimal vertical cadence
10. **Buttons & Visible Interactions:** Direct links to explore each of the 3 product detail sheets; header remains neutral (`Video 00:05`)
11. **Distinctive Visual Details:** Mirrors Screenshot 5's compact centered translucent card with tight vertical typography and minimal centered icon row

---

### 8. Asymmetric Pure White Corporate Footer (`Screenshot 5` Bottom & `Video 00:06–00:08`)
1. **Section Name:** Asymmetric Typographic Footer (`#contact`)
2. **Vertical Order:** Section `8` (bottom of page)
3. **Background Color:** Pure `#FFFFFF`
4. **Container Width & Alignment:** Centered wide container (`~1200px` max width)
5. **Columns:** 2 asymmetric columns (`~42%` left / `~58%` right)
6. **Relative Column Proportions:** `5 / 12` left, `7 / 12` right
7. **Image Position & Dimensions:** Large corporate brand logo anchored at bottom-left (`~80–96px` tall), matching `Video 00:06–00:08`
8. **Text Position & Hierarchy:**
   - **Left top:** Small uppercase section label (`PRODUCTS`), sublabel (`100 ML ORAL SYRUPS`), clean 3-item bullet list (`· Centra Genesis Kids`, `· Ferro Genesis Kids`, `· Grow Genesis Kids`) + discreet pending corporate contact notice
   - **Right top:** Oversized bold display tagline (`~54–64px`, `font-weight: 700`, tight tracking, `#093628`) followed by lighter medium subline (`~26–28px`, `#111111`) and muted product line summary
   - **Right bottom:** Compact muted legal/disclaimer line (`~11px`, `#777777`)
9. **Spacing & Padding:** `~72–88px` vertical padding; generous vertical gap between left top info and left bottom logo
10. **Buttons & Visible Interactions:** Activates `Contact Us` link in sticky header (`Video 00:06–00:08`)
11. **Distinctive Visual Details:** Oversized editorial typography on right balanced by spacious left-column vertical separation

---

## Undetermined Details & Conservative Decisions

1. **Mobile & Tablet Responsive Reflow:** Only the `16:9` widescreen desktop layout was visible in the screenshots and `20261122-2129-14.3357892.mp4`. Conservative decision: collapse 3-col / 4-col grids cleanly (`grid-cols-1 md:grid-cols-2 lg:...`), keep hero/split frosted cards readable with stacked layout below `768px`, and use a dark `#093628` slide-over drawer on mobile (`< 768px`).
2. **Product Detail Pages (PDPs):** Not captured in the newly attached screenshots/video. Conservative decision: harmonize `/products/[slug]` to the exact reference typography, `#FFFFFF` / `#F3EEE8` alternating band cadence, and frameless studio packshot presentation while preserving all verified PDF data, tables, disclaimers, and cross-product navigation.
3. **Centra Genesis Kids Visual Conflict:** The original `CentraGenesis Kids Supplement Packaging.png` prints disputed claims (`Healthy Joints & Active Growth`, `Height Growth`, `Brain Development`, `Immunity Support`). Conservative decision: render a clean neutral temporary studio stand-in card for Centra Genesis Kids on `/` and `/products/centra-genesis-kids` until approved packaging artwork is provided, while keeping `Ferro` and `Grow` original packshots intact.
