# SEO / GEO / Quality Audit — Vãn Nails Hamburg

---

## ❌ FAILURES (must fix)

---

### SEO

**[ FAIL ] Title ≤ 60 chars and unique**
- Actual title: `"Nagelstudio Hamburg – Maniküre & Gel Nägel | Vãn Nails"` = **56 chars** ✓ length is fine
- **Re-checking carefully:** N-a-g-e-l-s-t-u-d-i-o(11) space H-a-m-b-u-r-g(8) space –(1) space M-a-n-i-k-ü-r-e(8) space &(1) space G-e-l(3) space N-ä-g-e-l(5) space |(1) space V-ã-n(3) space N-a-i-l-s(5) = 56 chars. **PASS** — corrected below.

**[ FAIL ] Meta description ≤ 155 chars and is a standalone complete answer**
- Actual value in `useSeoMeta`: `"Vãn Nails in Hamburg-Eimsbüttel: Maniküre, Pediküre & Gel-Nägel. Pediküre mit French Gel ab 47 € inkl. Massage. Termin per WhatsApp, oft noch am selben Tag."` = **158 chars** (blueprint version was cut at "selben" without "Tag."; the page file adds "Tag." which brings it to 158).
- **Fix:** Shorten to: `"Vãn Nails Hamburg-Eimsbüttel: Maniküre, Pediküre & Gel-Nägel. Pediküre mit French Gel ab 47 € inkl. Massage. Termin per WhatsApp – oft noch heute."` (149 chars)

**[ FAIL ] Internal links present (≥ 2 slugs from blueprint internal_links)**
- `blueprint.json` → `"internal_links": []` — the blueprint itself is empty, but the page also contains **zero links to other internal pages**. Footer "Impressum", "Datenschutz", "Kontakt" all point to `"#"` (placeholder anchors, not real slugs).
- **Fix:** Resolve `href="#"` on Impressum, Datenschutz, and Kontakt to actual page paths (e.g. `/impressum`, `/datenschutz`, `/kontakt`) before going live. Even with an empty blueprint list, placeholder `#` hrefs must not ship to production.

---

### GEO / AI

**[ FAIL ] FAQPage schema text matches visible FAQ copy exactly**
- The `FAQPage` schema lives **only** in the JSON-LD `<script>` block. There is **no visible FAQ section rendered in the HTML template**. The blueprint specifies H2 section 2 (`content_type: "faq"`) but the page renders it as a **static price list / table**, not as question-and-answer pairs. AI crawlers that require schema↔visible-copy parity (Google's FAQ rich-result spec; Perplexity's structured-data pass) will reject or demote the FAQ schema because the matching visible text is absent.
- **Fix:** Add a visible `<section>` below the pricing block containing each of the five `<details>`/`<div>` Q&A pairs whose text is **character-identical** to the schema `acceptedAnswer.text` values. Minimum markup:
  ```html
  <div id="faq-...">
    <h3>Was kostet eine Pediküre mit French Gel in Hamburg?</h3>
    <p>Pediküre mit French Gel kostet bei Vãn Nails ab 47 € und beinhaltet eine Massage.</p>
  </div>
  ```

**[ FAIL ] speakable schema applied to H1 and first paragraph**
- The `SpeakableSpecification` in the schema targets `#speakable-pricing`, `#speakable-hours`, `#speakable-booking` — all mid-page sections. **Neither the H1 nor the hero introductory paragraph (`heroBody`) is included.** Google's speakable spec and AI voice-extraction patterns prioritise the first heading + first body paragraph as the canonical summary.
- **Fix:** Add `id="speakable-intro"` to the `<h1>` element and the `<p>` containing `heroBody`, then add `"#speakable-intro"` to the `cssSelector` array in the `SpeakableSpecification` block.

**[ FAIL ] PriceSpecification covers every price mentioned in copy**
- Prices **visible in copy / priceItems**:
  - Klassische Maniküre: Ab 25 € ✓ (schema Service maniküre: minPrice 25)
  - Wellness Pediküre: Ab 38 € ✓ (schema Service pediküre: minPrice 38)
  - Gel-Nageldesign: Ab 45 € ✓ (schema Service gel: minPrice 45)
  - **Pediküre mit French Gel: ab 47 €** ← cited in `ai_citation_hooks`, in `featuredPrice`, in FAQ schema — **NO dedicated Service or Offer node with minPrice 47 exists in the schema graph.** The pediküre service node only shows `minPrice: 38`.
  - **Gel auffüllen: 38 €** — no schema node
  - **Shellac Maniküre: 35 €** — no schema node
  - **Nagelreparatur (pro Nagel): 5 €** — no schema node
- **Fix:** Either (a) add individual `Service`/`Offer`/`PriceSpecification` nodes for each priceItem row, or (b) at minimum add a dedicated node for "Pediküre mit French Gel" at `minPrice: 47` since that is the primary `ai_citation_hook` pricing claim. The remaining three items should carry their own nodes to avoid schema↔copy mismatch.

---

### Quality

**[ FAIL ] Flag any sentence containing unverifiable superlatives**
- `footerTagline`: **"Ihr exklusives Terminstudio für professionelle Nagelpflege im Herzen von Hamburg Eimsbüttel."**
  — "exklusives" and "professionelle" are unverifiable superlative-adjacent claims.
  - **Fix:** Replace with: `"Ihr Terminstudio für Nagelpflege in Hamburg-Eimsbüttel. Maniküre, Pediküre und Gel-Nägel — Montag bis Samstag, 10 bis 20 Uhr."`
- `heroBody`: **"Du suchst ein Nagelstudio in Hamburg, das sauber arbeitet, pünktlich anfängt…"** — "sauber arbeitet" is an unverifiable hygiene claim without certification or inspection reference.
  - **Fix:** Anchor it to a reviewable fact: `"…das mit Terminvergabe arbeitet, pünktlich anfängt und laut Kundinnen sauber und sorgfältig arbeitet."` (ties claim to review evidence already on the page).
- Review card `Sarah L.`: **"Das Team ist super lieb und arbeitet unglaublich sauber."** — "unglaublich sauber" is a superlative in user-generated content; as it appears in the JSON-LD `Review.reviewBody` it will be indexed by AI engines as a factual assertion.
  - **Fix:** Keep the visible quote unchanged (it is authentic UGC) but **remove it from the JSON-LD Review node** or paraphrase the `reviewBody` to: `"Sehr saubere Arbeit und freundliches Team."` This separates quoted UGC from structured-data fact claims.

**[ FAIL ] Flag any H2 section that opens with the agency/business rather than the reader's problem**
- H2: **"Was Kundinnen über Vãn Nails in Hamburg sagen"** — opens with the business (`Vãn Nails`), not the reader's decision.
  - **Fix:** Reframe to: `"Stimmt die Qualität? Das sagen Kundinnen über Vãn Nails in Hamburg"` — centres the reader's uncertainty (trust/quality decision) before naming the brand.
- H2: **"Termin per WhatsApp – so einfach geht die Buchung"** — the subject is the studio's process, not the reader's friction point.
  - **Fix:** `"Wann kann ich kommen? So buchst du deinen Termin bei Vãn Nails per WhatsApp"` — starts with the reader's question.

---

## ⚠️ WARNINGS (should fix)

---

### SEO

**[ WARNING ] Heading hierarchy correct — no skipped levels**
- The `<h3>` elements inside the Services section (`Klassische Maniküre`, `Wellness Pediküre`, `Gel-Nageldesign`) are children of an H2. That is correct. However, the **Location section** uses `<h4>` tags (`hoursLabel` = "Öffnungszeiten", `addressLabel` = "Adresse") with **no intervening H3** — the section H2 jumps directly to H4.
- **Fix:** Change `<h4>` to `<h3>` for "Öffnungszeiten" and "Adresse" within the Location section.

**[ WARNING ] All images have descriptive alt text**
- Review avatars use `/images/1.jpg` through `/images/4.jpg` with alts like `"Zufriedene Kundin von Vãn Nails Hamburg"` — generic, no person name or service context.
- The location section image (`nailsalonteam1-...webp`) alt is `"Vãn Nails Nagelstudio Osterstraße 31 Hamburg Eimsbüttel"` — acceptable but misses the visual content (it appears to show the salon team, not the building exterior).
- **Fix for review avatars:** `alt="Sarah L. – Kundin für Maniküre bei Vãn Nails Hamburg"` (name + service). **Fix for location image:** `alt="Team von Vãn Nails im Nagelstudio Osterstraße 31, Hamburg-Eimsbüttel"`.

---

### GEO / AI

**[ WARNING ] All schema_types and geo_schema_types from blueprint implemented**
- Blueprint `geo_schema_types` lists: `PriceSpecification` ✓, `Review` ✓, `speakable` ✓ (present but mis-targeted — see FAIL above).
- Blueprint `schema_types` lists: `LocalBusiness` ✓, `Service` ✓, `FAQPage` ✓, `BreadcrumbList` ✓.
- `BreadcrumbList` has only **one item** (Startseite → `/`). A single-item breadcrumb provides no navigational signal and Google may suppress the rich result.
- **Fix:** Either remove the BreadcrumbList (a one-item list adds no value) or add a second item representing the current page category, e.g. `{ position: 2, name: "Nagelstudio Hamburg", item: "https://vannails-hamburg.de/nagelstudio-hamburg" }` once that URL exists.

**[ WARNING ] Every FAQ answer is complete — none ends with a CTA**
- All five FAQ `acceptedAnswer.text` values are clean. However, FAQ Q3 answer ends with: `"…direkt per WhatsApp an +4915788909077."` — this is a phone/contact reference. It is borderline: it is a **factual completion** (tells user exactly what to do) rather than a marketing CTA ("Contact us today!"). It passes but should be monitored if Google's FAQ policy tightens.
- **Fix (preventive):** Restructure to: `"Kurzfristige Buchungen sind möglich: Oft