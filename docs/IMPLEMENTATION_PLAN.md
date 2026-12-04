# DarStay — Implementation Plan (Phase 5)

**Status:** Draft for role review and user approval. No application code has been written.
**Date:** 3 December 2026
**Scope:** One landing page at `/`, built with Next.js App Router, TypeScript, Tailwind CSS v4.

---

## 1. Scope statement

### Built

- A single, statically rendered landing page for DarStay: premium Mediterranean stays.
- Editorial hero with a working search/filter panel (destination, check-in, check-out, guests).
- Category filtering, a curated collection with one feature stay and a compact stay index, an empty state, and a reset action.
- Four destination entries that filter the collection and move focus to the results.
- Editorial sections: Why DarStay, How it works, Become a host, clearly labelled placeholder guest notes, final call to action.
- Responsive header with an accessible mobile menu (`<dialog>`), footer with navigation and photo credits.
- Local, licensed photography optimised for the web; no remote image dependencies at runtime.
- SEO: metadata, canonical strategy, Open Graph/Twitter, sitemap, robots, minimal accurate JSON-LD, SVG icon.
- WCAG 2.2 AA-minded implementation, Core Web Vitals budgets, and measured verification.

### Explicitly not built

- Property detail routes, booking, payments, availability, calendars, accounts, saved trips.
- Backend, database, CMS, API routes, server actions, authentication, analytics, AI features.
- A submitting enquiry form or a fake success state.
- Real testimonials, ratings, prices, business claims, awards, counters, or scarcity messaging.
- Dark mode, carousels, galleries with lightboxes, Framer Motion, component libraries, state managers.
- Legal pages (no personal data is collected) or additional marketing routes.
- Empty scaffolding for future features.

### Placeholder policy

- All stays and their names are **illustrative demo content**, labelled visibly in the collection and footer. They are not real listings.
- Indicative prices and sample ratings are **not included by default**; they appear only if open question 2 is answered (a) or (b), always visually labelled, never in metadata or JSON-LD.
- The guest-notes section is included only if open question 3 is answered (a); otherwise it is removed along with the `#notes` anchor and footer link.
- Photography is licensed from Unsplash and credited in the footer. Images illustrate the brand mood, not real DarStay properties.
- No production domain or contact channel is assumed. See open questions.

---

## 2. Route map and anchors

| Target | Type | Content |
| --- | --- | --- |
| `/` | Static page | Landing page |
| `/sitemap.xml` | Generated | Only `/` |
| `/robots.txt` | Generated | Allow all, sitemap reference |
| `/icon.svg` | Static asset | Arch monogram |
| `#main` | Skip-link target | `<main>` |
| `#collection` | Header/nav/CTA | Search results section (contains the search form in the hero) |
| `#stay-search` | Hero CTA + search focus target | Search panel |
| `#destinations` | Header/nav | Destination entries |
| `#why` | Header/nav + hero text link | Why DarStay |
| `#how` | Footer | How it works |
| `#hosts` | Header CTA + footer | Become a host |
| `#notes` | Footer | Placeholder guest notes (only if approved; anchor removed otherwise) |

No link points to a route or anchor that does not exist. No property detail links. Stay detail copy expands inline with native `<details>`, so no dead "View stay" links.

---

## 3. File plan

```text
package.json                     npm scripts, pinned dependencies
next.config.ts                   keep scaffold defaults (cacheComponents, partialPrefetching, turbopack CSS loader rule); add images.formats
tsconfig.json                    strict, @/* alias
eslint.config.mjs                Next core-web-vitals + TypeScript
.gitignore                       standard Next ignores
src/app/layout.tsx               fonts, metadata, skip link, header/footer shell
src/app/page.tsx                 page composition; server component
src/app/globals.css              tokens, base styles, focus defaults, reduced motion
src/app/sitemap.ts               single-route sitemap
src/app/robots.ts                crawl rules + sitemap
src/app/icon.svg                 arch monogram
src/components/layout/container.tsx
src/components/layout/section.tsx
src/components/layout/site-header.tsx
src/components/layout/site-footer.tsx
src/components/navigation/desktop-nav.tsx
src/components/navigation/mobile-nav.tsx          client (dialog)
src/components/hero/hero.tsx
src/components/discovery/discovery-provider.tsx   client (state)
src/components/discovery/search-form.tsx          client
src/components/discovery/category-filter.tsx      client
src/components/discovery/stay-collection.tsx      server heading + client results
src/components/discovery/stay-results.tsx         client
src/components/stays/feature-stay.tsx             shared presentational
src/components/stays/stay-row.tsx                 shared presentational
src/components/stays/stay-details.tsx             native <details> expansion
src/components/stays/destination-link.tsx         client (sets filter)
src/components/editorial/destinations.tsx         server
src/components/editorial/why-darstay.tsx          server
src/components/editorial/how-it-works.tsx         server
src/components/editorial/host-invitation.tsx      server
src/components/editorial/guest-notes.tsx          server
src/components/editorial/final-cta.tsx            server
src/components/ui/button-link.tsx                 styled anchor + button variants
src/components/ui/field.tsx                       label + control + error/help wiring
src/components/ui/select.tsx
src/components/ui/tag.tsx
src/components/seo/json-ld.tsx
src/content/site.ts              nav, metadata defaults, demo notice, contact (TBD)
src/content/stays.ts             5 illustrative stays
src/content/destinations.ts      4 destinations mapped to real stay regions
src/content/credits.ts           photo sources, authors, licence URLs
src/lib/metadata.ts              metadata builder
src/lib/structured-data.ts       WebSite builder (CollectionPage omitted)
src/lib/filter-stays.ts          pure filter function
src/lib/format.ts                nights/guest/date summary helpers
src/types/stay.ts
src/types/destination.ts
public/images/stays/*.jpg        5 stay images
public/images/editorial/*.jpg    4 destination images, host image, hero image
public/images/og/darstay-og.jpg  1200×630 generated from the hero photograph
```

Approximately 40 files, proportional to the page. No placeholder folders.

---

## 4. Component plan

### Server by default

`page.tsx`, layout, header shell, footer, hero, editorial sections, content lists, metadata, JSON-LD.

### Client islands (small, leaf-level)

| Component | State / behaviour | Props |
| --- | --- | --- |
| `DiscoveryProvider` | Holds only filter inputs (destination, type, guests, dates); wraps hero, collection and destination links so every consumer is a descendant. Filtered results are computed during render from `stays` via the pure helper; no derived state is stored. Server children remain server-rendered. | `stays` (serialisable), `children` |
| `SearchForm` | Destination text, dates, guests; validation; submits filters; announces; scrolls and focuses results. | `destinations` |
| `CategoryFilter` | Toggle buttons with `aria-pressed`; counts; clear. | from context |
| `StayResults` | Feature + rows, result count, trip summary, empty state, reset, live region. | from context |
| `DestinationLink` | Sets destination filter, moves focus to results; falls back to plain `#collection` anchor without JS. | `destination` |
| `MobileNav` | `<dialog>` open/close, Escape, scroll lock, focus restore, closes on link click. | `links`, `cta` |

No client component imports server-only modules. Client JS is limited to React, filtering logic, and a few Lucide icons (search, menu, close, arrow, chevron).

### Key behaviour

- Filter matches destination text against stay name, region, country and type; type chips filter by stay type; guests filter by `sleeps`.
- Dates are optional and framed as trip planning, not availability. Check-out must be after check-in. On invalid submit, show an inline error plus an error summary, move focus to the invalid control (or summary), set `aria-invalid`/`aria-describedby`, and keep the entered values. Dates feed a summary only; copy states that availability is not checked. Do not use `Date.now()` during server render or derive `min` attributes at build time (stale and hydration-prone); validate on submit instead.
- Result updates are announced once per action through `role="status" aria-live="polite"`.
- Empty state offers "Clear search" and explains what to change.
- `<details>` stay expansion reveals the description and a factual note; no client JS.
- Reduced motion removes smooth scrolling and menu transitions.

---

## 5. Content model

```ts
type StayType = "villa" | "guesthouse" | "countryside" | "coastal" | "unique";

type Stay = {
  id: string;
  name: string;
  type: StayType;
  region: string;
  country: string;
  summary: string;          // one sentence, editorial
  description: string;      // 2–3 sentences, expands inline
  sleeps: number;
  priceFrom?: number;        // only if open question 2 approves indicative pricing
  sampleRating?: number;     // only if open question 2 (a) is approved; never a star display
  image: { src: string; alt: string; width: number; height: number; creditId: string };
};

type Destination = {
  id: string;
  name: string;
  country: string;
  note: string;
  stayIds: string[];
  image: { src: string; alt: string; width: number; height: number; creditId: string };
};
```

### Illustrative collection (demo)

| Stay | Type | Place | Sleeps | Image |
| --- | --- | --- | --- | --- |
| Podere Olivo | countryside | Val d'Orcia, Tuscany | 8 | stone farmhouse above vines |
| Casa Cala | coastal | Paros, Cyclades | 4 | whitewashed village and pool above the sea |
| Cortijo del Agua | countryside | Ronda, Andalusia | 6 | white courtyard, bench, potted plants |
| Casa Ronda | guesthouse | Ronda, Andalusia | 4 | white courtyard with an open doorway |
| Masseria Bianca | unique | Itria Valley, Puglia | 8 | white trulli with stone roofs |

Destinations: Tuscany, the Cyclades, Andalusia, Puglia. Every destination maps to at least one stay; every stay maps to a destination. No collection without stays. Category chips are derived from the stay types actually present (All, Countryside, Coastal, Guesthouse, Unique) — no empty “Villa” filter.

All stays are in the Mediterranean basin; Marrakech was removed from the draft because inland Morocco would make “Mediterranean” inaccurate in metadata.

### Copy direction

- H1: “Find a place that feels like yours.”
- Lead: a specific sentence about character, light and slower stays.
- Collection `h2`: “Stays with a sense of place” (eyebrow: “The collection”), so a descriptive heading carries the page topic.
- Other `h2`s: “Where to look next”, “Character first. Always.”, “From browsing to a place that feels right”, “Have a place with a point of view?”, “Guest notes”.
- Voice: plain, warm, specific; no superlatives, invented awards, review counts, “handpicked by experts”, or fake urgency.
- Testimonials: three short quotes under a visible label “Placeholder guest notes for layout review — not real reviews”, attributed to “Illustrative guest”.

---

## 6. Rendering strategy

- Entire page statically prerendered at build time; no runtime data fetching, no `force-dynamic`, no server actions.
- Client components are prerendered into the HTML too, so primary content is crawlable without JavaScript.
- `cacheComponents` and `partialPrefetching` remain at the Next 16.5 scaffold defaults; a probe built `/` as static with both enabled.
- A probe also confirmed that Server Components rendered as children of a client context provider still prerender, with context shared between sibling client consumers — so filtering does not force the page client-side.
- Filter state is in-memory only. No URL parameters (avoids dynamic rendering and hydration mismatch). Destination links fall back to `#collection` without JavaScript.

---

## 7. Styling plan

- **Tailwind CSS 4.3.3** via the scaffold's `@tailwindcss/turbopack` loader. Wiring matters: the loader only runs if `next.config.ts` keeps the generated `turbopack.rules` entry (`"*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" }`). Without it the CSS builds but no utilities are emitted — confirmed in a probe. `create-next-app@16.5.0 --tailwind --empty` generates that block plus `cacheComponents: true` and `partialPrefetching: true`; all are kept.
- CSS-first configuration, verified in a correctly wired probe:
  - `:root` holds raw primitives only (`--ds-ivory`, `--ds-forest`, …).
  - A single `@theme inline` block aliases them into Tailwind (`--color-canvas: var(--ds-ivory)`), avoiding the self-referencing collision that `--color-*` in `:root` would create.
  - Confirmed emitted utilities: `bg-canvas`, `text-ink`, `text-forest`, `text-muted`, `text-accent-ink`, `border-hairline`, `rounded-md`, `font-display`, `md:grid-cols-2`.
  - Type scale exposed as `--text-*` theme entries with `--text-*--line-height`/`--text-*--letter-spacing`; custom `.u-*` only for proven gaps.
  - Radii 2/4/6px; no large rounded cards, no shadows by default.
- Global CSS limited to tokens, resets, base typography, focus-visible default, selection colour.
- **Reduced motion without `!important`:** interactive transitions are written as `motion-safe:transition-*` variants, and smooth scrolling lives inside `@media (prefers-reduced-motion: no-preference)`. Nothing needs overriding under reduced motion, which keeps the no-`!important` rule intact.
- No arbitrary hex values in components; no dynamic class strings.
- Container: 1200px content, 1440px wide moments, 20/32/48px gutters; 12/8/4-column grids.
- Colour discipline: ivory canvas, forest anchors, terracotta punctuation, white surfaces for the search ledger and image mats. No gradients, glass, glows, blobs.
- Contrast verified from the design system:
  - charcoal/ivory 13.38:1, forest/ivory 10.96:1, ivory/forest 10.96:1.
  - muted `#5F625C`/ivory 5.69:1, accent-ink `#9C5538`/ivory 5.11:1.
  - border-strong `#8A8F86`/ivory 3.03:1 (UI boundary).
  - Terracotta `#C77B5A` is not used for normal text (3.01:1).

### Visual concept: “The Quiet Courtyard”

An editorial Mediterranean house tour rather than a marketplace. The page is built from architecture: a tall courtyard photograph, a long ivory page, forest ink, hairline rules, and one terracotta punctuation per section. The search is presented as a **ledger** — four labelled fields divided by hairlines on a white strip that overlaps the hero image — not a floating pill. Stays read like entries in a curated index: serif names, numbers, small factual metadata, inline expansion. No card grid, no star icons, no heart buttons, no image overlays.

Composition:

- Hero: 5/7 split, text left, photograph right, search ledger below. The portrait 4:5 hero is a deliberate exception to the 16:9/3:2 hero guideline: it gives the page its tall editorial signature, matches the feature-stay ratio, and avoids the generic full-bleed travel hero. Documented desktop and mobile focal points are required. The ledger overlaps the image edge only subtly at ≥1024px; on mobile it sits below the image. No shadow, glass or floating-pill treatment. Hierarchy is explicit: photograph and headline first, search second, one primary CTA.
- Collection: feature stay (image 5, text 7) followed by a numbered index with hairlines; compact 4:3 thumbnails.
- Destinations: one dominant 3:2 image and three 4:5 images in a 7/5 mosaic, captions below.
- Inverse forest pause for “Character first. Always.”; light numbered sequence for “How it works”; asymmetric host invitation; quiet final CTA.
- Section rhythm varies: full-width image, contained editorial, asymmetric split, index, inverse band.

Motion: CSS only, 120–180ms, opacity/colour/translate ≤4px. No scroll reveals, parallax, or autoplay. Reduced motion removes transitions and smooth scroll.

---

## 8. Font and image plan

### Fonts

- `next/font/google`: DM Serif Display 400, DM Sans 400/500/600, subset `latin`, `display: swap`, CSS variables `--font-display`/`--font-sans`.
- DM Sans is a variable family, so weights collapse into one file per unicode range. In the probe the latin files are DM Sans 36.1 KB and DM Serif Display 6.6 KB — **42.7 KB total preloaded**, comfortably inside a 100 KB cap. Only the latin files are preloaded; latin-ext loads on demand.
- Self-hosted by Next at build time; no runtime Google Fonts request.
- Verified in a probe project that both fonts download and preload during `next build`.

### Photography (Unsplash License — free commercial use, attribution appreciated, verified)

| Use | Photograph | Photographer | Ratio | Rendered sizes |
| --- | --- | --- | --- | --- |
| Hero / LCP | Courtyard with white arches and tables | Aysegul Aytören | 4:5 | `(min-width:1024px) 58vw, 100vw`, priority |
| Stay — Podere Olivo | Stone farmhouse above vineyard rows | Wolfgang Hasselmann | 3:2 | row: `160px` |
| Stay — Casa Cala | Whitewashed village with blue pool above the sea | Anastase Maragos | 3:2 | row: `160px` |
| Stay — Cortijo del Agua | Courtyard with a bench and potted plants, Seville | Alex | 3:2 | row: `160px` |
| Stay — Casa Ronda | White courtyard with an open doorway, Ronda | Alexis Presa | 3:2 | row: `160px` |
| Stay — Masseria Bianca | White trulli houses with stone roofs | Freysteinn G. Jonsson | 3:2 | row: `160px` |
| Destination — Tuscany | Olive grove and farmhouse | Kalina O. | 3:2 | `(min-width:1024px) 56vw, 100vw` |
| Destination — Andalusia | White street in Frigiliana | Christian Hergesell | 4:5 | `(min-width:1024px) 22vw, 50vw` |
| Destination — Cyclades | Stone pathway between whitewashed buildings, Paros | Bruna Santos | 4:5 | `(min-width:1024px) 22vw, 50vw` |
| Destination — Puglia | Ostuni alley with white buildings | Giusi Borrasi | 4:5 | `(min-width:1024px) 22vw, 50vw` |
| Host invitation | Olives and olive oil on a wooden table | Anya Chernykh | 4:5 | `(min-width:1024px) 42vw, 100vw` |
| OG image | Derived from hero photograph + wordmark | — | 1200×630 | static |

- Sources downloaded once at implementation time, centre-cropped to the target ratio with Pillow, resized, saved as progressive sRGB JPEG (quality 86), total source weight ≤ 4 MB.
- Each stay has one 3:2 source (2400×1600). The same file is shown at 3:2 in the feature position (`sizes="(min-width:1024px) 42vw, 100vw"`) and cropped by the container to a 4:3 thumbnail in the index, so filtering never needs a second asset.
- `next/image` for every content image with explicit width/height, `sizes`, and `object-position`; local `/public` paths, no remote patterns.
- `images.formats: ['image/avif', 'image/webp']`; verified in a probe that Next negotiates WebP/AVIF.
- Only the hero uses `priority`. Everything below the fold lazy-loads.
- Alt text describes the photograph, not keywords; credits stored in `src/content/credits.ts` and rendered in the footer.
- OG image generated offline from the licensed hero photo, forest panel, wordmark and tagline; no AI imagery. Validated in a probe: Pillow composites a 1200×630 crop with DM Serif Display/DM Sans TTFs (fetched from `fonts.gstatic.com`) and writes an 86 KB progressive JPEG.

**Limitation:** this session cannot visually inspect image content. Selection is based on Unsplash’s own subject descriptions, location metadata, dimensions and licence. Final crop and visual quality must be reviewed in the browser by the user; I will provide screenshots.

---

## 9. SEO plan

- **Title:** `DarStay — Characterful stays in the Mediterranean` (49 characters).
- **Description:** `A considered collection of villas, guesthouses and countryside stays across the Mediterranean. Find a place that feels like yours.` (139 characters).
- **H1:** `Find a place that feels like yours.` One `h1`; `h2` per section; `h3` for stays and steps.
- **Canonical:** only emitted from a confirmed HTTPS `NEXT_PUBLIC_SITE_URL`. If the variable is absent or not HTTPS, omit `metadataBase`, canonical, absolute OG URLs and sitemap entries, and report the omission. Never ship a localhost or placeholder canonical in production metadata. Sitemap/robots/OG are validated against the confirmed host.
- **Open Graph:** title, description, `images: /images/og/darstay-og.jpg` (1200×630) with `og:image:alt`, `type: website`, `siteName: DarStay`, `locale: en_GB` only if the copy remains British English.
- **Twitter:** explicit `title`, `description`, `images`, `card: summary_large_image`.
- **Sitemap:** `/` only, absolute only when the host is confirmed. **Robots:** allow all; reference the sitemap only when configured. No blocked assets.
- **JSON-LD:** `WebSite` only (name, URL, description, inLanguage), reflecting the visible page. `CollectionPage`, `Organization`, `AggregateRating`, `Review`, `Offer`, `LodgingBusiness`, `ItemList` and FAQ are omitted until real content, URLs and legal details exist.
- Descriptive link text; no “click here”; alt text written per image; no keyword stuffing; no fabricated locations beyond the clearly illustrative demo.
- Metadata is crawlable in the initial HTML; no client-only SEO content.

---

## 10. Accessibility plan

- Landmarks: skip link → `<header>` → `<main id="main">` → `<footer>`; sections labelled by their headings.
- Heading outline: one `h1`; `h2` for Collection, Destinations, Why, How, Hosts, Guest notes, Final CTA; `h3` for stays/steps.
- Header: 44×44px menu button labelled “Open menu”/“Close menu”, `aria-expanded` reflecting state, `aria-haspopup="dialog"`, `aria-controls`.
- Mobile menu: native `<dialog>` with `showModal()` (focus containment, Escape, background inert), labelledby, 44×44px close button, scroll lock without layout shift, initial focus on the dialog heading (`tabIndex={-1}`). A single `close` handler restores focus to the trigger; when a link closes the dialog, focus goes to the destination section instead. No focus trap library.
- Search: visible labels for all four fields; dates grouped in `fieldset`/`legend`; guests as a native select; check-out validated on submit (no build-time `min`); `aria-invalid` and `aria-describedby` on errors; on invalid submit, focus the invalid control and expose an error summary; result count in a polite live region present in the initial DOM, updated once after results commit; no duplicate announcement when focus also moves. The form has an `action="#collection"` fallback without JavaScript.
- Category chips: single-select buttons with `aria-pressed`, wrapped in `role="group" aria-label="Filter by stay type"`; each accessible name includes its count; a non-colour indicator (rule/weight) marks selection; targets ≥44×44px.
- Destination links: descriptive accessible names; plain-anchor fallback to `#collection`; results heading has `tabIndex={-1}` and `scroll-margin-top`; focus moves after the filtered DOM commits.
- Stay expansion: native `<details>/<summary>`; summary contains the stay name and “details” via visually hidden text or an `h3`; decorative chevrons `aria-hidden`; no nested interactive content; Enter/Space verified.
- Focus: 2px forest ring with 2px offset; ivory ring on forest; never removed; focused elements not obscured by the sticky header.
- Contrast: verified token pairs; terracotta never used for text below 24px (or 18.66px bold); disabled, error and focus pairs defined and checked (≥4.5:1 text, ≥3:1 UI/focus); effective contrast re-checked after opacity; no text over photography.
- Touch targets ≥44×44px; mobile body text ≥16px.
- Motion: `prefers-reduced-motion` disables transitions and smooth scrolling.
- Testing: keyboard-only tab order, dialog contract, validation/error focus, chips, details, empty state; axe-core on default, menu-open, filtered and empty states; 320px reflow at 400% zoom; 200% text size; screen-reader smoke only if a screen reader is available (otherwise report `not-run`).

---

## 11. Performance plan

- Static prerender; no third-party scripts, analytics, or runtime font requests.
- **LCP is decided by measurement, not assumption.** The 4:5 hero photograph is the likely mobile LCP, but `priority` is applied only after a production measurement identifies it as the LCP element. Documented fallback: if the H1 is LCP (likely on wide screens where the heading is large and the image is lazy), remove `priority` from the image, preload only the display font, and leave the image lazy. The hero has a fixed 4:5 aspect ratio and a capped rendered width so its candidate set cannot over-fetch inside the 1200/1440px container.
- **Image budgets:** 2400px sources are kept (they satisfy the architecture's ≥2400px guidance and DPR 2 on a 1440px layout); `next/image` generates the responsive candidates. Mobile hero transfer ≤ 150 KB AVIF/WebP; total initial image transfer ≤ 350 KB. Verify actual candidate bytes in the Network panel, not by assumption.
- **JS budget, measured rather than assumed:** an empty Next 16.5 / React 19.3 scaffold with this exact Tailwind wiring ships **172.6 KB gzip across 6 chunks** on `/`. Enabling or disabling `cacheComponents`/`partialPrefetching` changed this by <1 KB, so it is framework baseline, not project code. A 150 KB gate is therefore impossible here; the plan uses route JS ≤ **195 KB gzip** (baseline + ~22 KB) and discovery JS ≤ **12 KB gzip**. This is a deliberate, evidence-based deviation from the reviewer's suggested 150 KB, which no build in this stack can meet.
- **Client islands are counted explicitly:** `DiscoveryProvider` (context only), `SearchForm`, `CategoryFilter`, `StayResults`, `DestinationLink`, `MobileNav` — six, all leaf-level. Editorial copy, hero text, destinations, Why/How/Host/Notes/CTA and footer stay Server Components. The provider wraps only interactive discovery surfaces and their consumers, not editorial sections.
- **Fonts:** two families, only used weights, self-hosted. Total preloaded font transfer ≤ **100 KB**; preload only weights used above the fold; the remaining weights load on demand.
- **CLS protections:** explicit image dimensions and aspect ratios, `next/font` fallback metrics, a reserved height for the result count and results list, `scrollbar-gutter: stable` (or equivalent padding compensation) so opening the modal nav does not shift content, and the overlapping search ledger placed in a stable flow box rather than absolutely positioned over the image.
- **Verification, stated honestly:** Lighthouse 13.7.0 (invoked via `npx`; not on `PATH`) against an explicit `npm run build && npm start`, mobile and desktop profiles, recording LCP element, LCP, CLS, TBT, JS and image bytes. Lighthouse lab TBT is used as an **INP proxy only** — field INP cannot be measured locally and will be reported as `not-run`, not estimated. Local LCP is lab-representative, not field data.
- Known environment: 11GB RAM, ~2.6GB available; builds verified in a probe at ~6.5s. Lighthouse may be slow but is available.

---

## 12. Dependency plan

| Package | Version | Reason | Cost | Approval |
| --- | --- | --- | --- | --- |
| `next` | 16.5.0 | Required framework | Baseline | Stack-approved |
| `react`, `react-dom` | 19.3.1 | Required | Baseline | Stack-approved |
| `tailwindcss` | 4.3.3 | Styling; exact scaffold pin | Build-time | Stack-approved |
| `@tailwindcss/turbopack` | 4.3.3 | Tailwind v4 integration; exact scaffold pin | Build-time | Stack-approved |
| `lucide-react` | 1.87.0 | Five interface icons; tree-shaken | ~1–3KB used | Stack-approved |
| `typescript` | ^5 (5.9.x) | Strict typing; scaffold pin | Dev only | Stack-approved |
| `eslint` / `eslint-config-next` | ^10 / 16.5.0 | Linting | Dev only | Stack-approved |
| `@types/node`, `@types/react`, `@types/react-dom` | scaffold pins | Types | Dev only | Stack-approved |

Not added: Framer Motion, React Hook Form, Zod, date libraries, carousel/gallery libraries, state managers, CMS SDKs, test frameworks, analytics. Verification tools run ephemerally from `/tmp` (Playwright 1.65.2 browser cached, Lighthouse 13.7.0, axe-core).

---

## 13. Verification plan

### Build and static checks

```bash
npm run typecheck     # tsc --noEmit
npm run lint          # eslint
npm run build         # next build
npm start             # production server
```

### Browser and responsiveness

- Inspect `package.json` after scaffolding and record the actual scripts before running anything; the commands below are the planned scripts, not verified project scripts yet.
- Playwright 1.65.2 (verified: Chromium 159.0.8154.6 launches) at 320, 375, 390, 667×375 landscape, 768, 1024, 1280, 1440, 1920.
- Assert `document.documentElement.scrollWidth <= window.innerWidth` at every width; check no clipped text or controls, and ≥44px touch targets.
- Screenshots for user review (agent cannot see images; visual checks are `not-run` on the agent side).
- Chromium automated. Firefox smoke test with the system binary if Playwright Firefox is unavailable; WebKit/Safari and Edge are not available and must be reported `not-run`, not claimed.

### Functional

- Search by destination, type chip, guests, and combinations; clear/reset; empty state; rapid successive filtering.
- Date validation (check-out before check-in); dates summary; no availability claim.
- Destination links filter and focus results; no-JS fallback scrolls to `#collection`.
- Mobile dialog: open, focus containment, Escape, link close, focus restore, scroll lock.
- All anchors resolve; no dead links or buttons; all CTA targets exist.
- Long copy, missing image, and slow-network states checked; images have dimensions so layout does not shift.
- Console, network and hydration warnings checked; zero failures allowed.

### Accessibility

- axe-core (`@axe-core/playwright`, verified installable) on default, menu-open, filtered, and empty states; zero critical/serious findings, manual confirmation for moderate.
- Keyboard-only pass; visible focus; skip link; dialog; `<details>`; live announcement once per action.
- Contrast computed for tokens and checked in rendered states.
- Reduced motion emulation; 320px reflow; 200% root text size at 320px.
- Screen-reader smoke only if available; otherwise explicitly `not-run`.

### SEO

- Title, description, canonical, OG/Twitter in served HTML; canonical only present when a valid HTTPS host is configured.
- `sitemap.xml` and `robots.txt` contents and status codes; absolute URLs only with a confirmed host.
- One `h1`; heading order; JSON-LD parses and matches visible content; no fabricated schema.
- Crawl without JavaScript: all stay names, descriptions and section copy present in the initial HTML; no `noindex`.

### Performance

- Exact sequence: `npm run build`, `npm start -- -p 3100`, confirm the production server responds, then `npx --yes lighthouse@13.7.0 http://localhost:3100/ --preset=… --output=json` (mobile and desktop), three runs, median reported.
- Record LCP element and value, CLS, TBT, total JS gzip, font bytes, hero candidate bytes and total initial image transfer.
- TBT is reported as an INP **proxy**; field INP is `not-run`, never estimated.
- Re-run after fixes; report exact values and any unresolved gaps, including environment memory pressure.

### Release gate

- Actual typecheck, lint and build exit 0; production `/` is static in the build output.
- Zero console, hydration or network failures; all links, anchors and CTAs resolve.
- Expected results for destination, type, guests, invalid dates, empty state, reset and details.
- axe zero critical/serious; keyboard, zoom, reflow and reduced-motion checks pass; unavailable engines/screen readers marked `not-run`.
- No horizontal overflow at supported widths; no clipped content or sub-44px targets.
- LCP ≤2.5s and CLS ≤0.1 on the measured mobile profile; TBT reported and used as the INP proxy (field INP is `not-run`); material regressions addressed.
- Route JS ≤195 KB gzip and total initial image transfer ≤350 KB on the measured mobile profile (framework baseline is 172.6 KB).
- Demo proof decision recorded; any demo prices/ratings visibly disclosed and excluded from metadata/JSON-LD.
- Confirmed HTTPS host for canonical/sitemap/OG, or the omission is documented.
- Visual and crop sign-off by the Creative Director/user; otherwise visual quality is `not-run`, not claimed.
- No unresolved critical/high defect; residual risks reported with evidence.

---

## 14. Task breakdown

1. Scaffold with `npx create-next-app@16.5.0 /tmp/darstay-scaffold --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --empty --disable-git --yes`; copy only `package.json`, configs, `.gitignore` and `src/` into the repository; run `npm install`; verify baseline build/lint/typecheck. Do not overwrite `AGENTS.md`, `docs/`, `.opencode/`, and do not initialise Git.
2. Add tokens, fonts, global CSS, container/section primitives, and verify typography at 320–1920.
3. Build header, desktop nav, mobile `<dialog>` nav, footer, skip link.
4. Download, crop, resize and document the 11 licensed photographs; generate the OG image and icon.
5. Implement site/stay/destination content and types; pure filter and date helpers.
6. Build the hero and search ledger; wire the discovery provider, filters, results, empty state, live region.
7. Build the feature stay, stay index, inline details, and destination mosaic.
8. Build Why DarStay, How it works, host invitation, guest notes, final CTA.
9. Add metadata, canonical, OG/Twitter, sitemap, robots, JSON-LD.
10. Run build, lint, typecheck; fix.
11. Run Playwright responsiveness/functionality/accessibility checks; fix.
12. Run Lighthouse; optimise images/JS/fonts; re-measure.
13. Final review against the definition of done; report commands, results, screenshots, and residual risks.

---

## 15. Risks and assumptions

### Confirmed facts

- Repository has no application code, package manifest, config, assets or Git history; only `AGENTS.md`, `docs/`, `.opencode/`.
- Node 22.23.3, npm 11.21.1; no pnpm/yarn/bun.
- Next 16.5.0, React 19.3.1, Tailwind 4.3.3, TypeScript 5.x, ESLint 10, Lucide 1.87.0 are installable; a probe scaffold built successfully.
- `next/font/google` fonts and `next/image` (local/remote, AVIF/WebP negotiation, sharp) work in this environment.
- A probe confirmed that server sections rendered as children of a client context provider still prerender with shared context, so the discovery island does not require making the page client-side.
- Unsplash images are downloadable and licensed for commercial use; selected pages and photographers exist.
- Lighthouse 13.7.0 runs; Playwright Chromium is cached; system Firefox exists.

### Risks

- **No visual verification.** I cannot view rendered screenshots or photographs. Layout is verified numerically (overflow, bounding boxes, computed styles); visual quality and crops need user review. This is the largest risk for a premium visual task.
- **Image subject/crop uncertainty.** Selection relies on Unsplash descriptions; a crop may cut architecture awkwardly.
- **Demo prices/ratings and guest notes** conflict with the repo’s no-fake-proof rule. They are included in the plan only as a decision awaiting explicit approval, visibly labelled and excluded from metadata/JSON-LD if approved. Recommendations are to omit them.
- **No confirmed domain or contact channel.** Without a domain, canonical/OG/sitemap absolute URLs are omitted; without contact, “enquire” language must become plain browse/read links.
- **Stale date constraints.** Avoid `Date.now()` during SSR; validate dates on submit so prerender and hydration agree.
- **Next 16.5 / Tailwind 4.3 are recent.** Probe build passed, but version-specific APIs will be verified as implemented.
- **Search dates without availability data.** Mitigated with explicit copy and no availability claims.
- **Low available memory** may slow Lighthouse; report if so.
- **All performance numbers are lab measurements.** Local Lighthouse cannot produce field INP or field-representative LCP; those are reported as measured lab values with TBT as the responsiveness proxy. Budgets are ceilings, not promises.
- **Framework JS baseline is 172.6 KB gzip** before any project code. A 150 KB target is unattainable in this stack; the plan sets 195 KB and treats further reduction as optional, not required.
- **No Git repository.** Changes cannot be diffed or reverted; recommend `git init` before implementation (approval needed).

### Assumptions

- British English copy, `en_GB` locale.
- Stays and destinations are illustrative and may be labelled as such.
- A single landing page is the whole deliverable; no detail routes.
- npm is the package manager.
- `src/` structure and `@/*` alias.
- Photography is local, credited, and not presented as real DarStay properties.

---

## 16. Open questions (material)

1. **Production URL**: what HTTPS domain should canonical, sitemap and OG use? If none is available, I will omit canonical/metadataBase/absolute OG and emit no sitemap entry rather than ship a localhost or placeholder URL. Local verification can set `NEXT_PUBLIC_SITE_URL` in an untracked `.env.local`.
2. **Demo prices and sample ratings**: the plan currently includes them only as an explicit, visibly labelled demo. The repository’s default rule and two role reviews argue for removing them entirely. Choose: (a) include “From €X per night” and a sample rating with a visible demo notice, no star icons, excluded from metadata/JSON-LD; (b) include a price range but no rating; (c) omit both and use neutral metadata. Recommendation: (c), or (b) if indicative pricing is essential.
3. **Guest notes**: the brief asks for clearly placeholder testimonials, but `AGENTS.md` treats testimonials as out of scope and two reviews recommend removal. Choose: (a) keep a visibly labelled layout placeholder with no names, countries, stars or dates; (b) remove the section and footer link. Recommendation: (b), or (a) only if the section is needed for the showcase.
4. **Enquiry / host CTA**: provide a real contact email (or URL), or approve CTAs that only scroll to the collection/host copy (no submitting form, no fake success)?
5. **Stay names**: approve fictional but specific names (Podere Olivo, Casa Cala, Cortijo del Agua, Casa Ronda, Masseria Bianca) as clearly labelled demo content, or prefer neutral placeholders? The previous Marrakech stay was removed so the metadata’s “Mediterranean” claim stays accurate.

---

## 17. Approval checklist

- [ ] Scope and not-doing list approved.
- [ ] Visual concept, hero exception and photography direction approved.
- [ ] Search behaviour and demo-content policy approved.
- [ ] Domain / canonical omission strategy approved.
- [ ] Guest notes and enquiry CTA decisions recorded.
- [ ] Dependency plan approved.
- [ ] Verification plan and release gate approved.
- [ ] Explicit approval recorded before any application code is written.

---

## 18. Pre-approval evidence log

Recorded so the plan rests on tested facts rather than assumptions. All checks ran in scratch directories under `/tmp`; nothing in the repository was modified.

| Check | Command / method | Result |
| --- | --- | --- |
| Node and npm | `node -v`, `npm -v` | v22.23.3, 11.21.1 (no pnpm/yarn/bun) |
| Scaffold shape | `create-next-app@16.5.0 --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --empty --disable-git --yes` | Succeeds; emits `cacheComponents`, `partialPrefetching`, `turbopack.rules` for `@tailwindcss/turbopack`; no PostCSS config |
| Tailwind utilities | Correctly wired probe, `next build`, inspect emitted CSS | `bg-canvas`, `text-forest`, `text-muted`, `text-accent-ink`, `border-hairline`, `rounded-md`, `font-display`, `md:grid-cols-2` all emitted; total CSS 7.8 KB |
| Tailwind misconfiguration | Probe with `turbopack.rules` removed | Build still succeeds but **no utilities are emitted** — the loader must stay configured |
| Static rendering | Probe build output | `/` and `/_not-found` are `○ (Static)` |
| Client provider boundary | Server sections as children of a client context provider | Prerendered HTML contains server sections and shared context; client consumers receive it |
| JS baseline | Production server + `curl` with `Accept-Encoding: gzip` per chunk | Empty scaffold route: 6 chunks, **172.6 KB gzip** total; same with `cacheComponents`/`partialPrefetching` off (172.2 KB), so it is framework baseline |
| Fonts | `next/font/google` DM Sans + DM Serif Display | Build succeeds; latin woff2 = 36.1 KB + 6.6 KB (42.7 KB preloaded), fallback metrics generated |
| Images | `next/image` local + remote | Responsive `srcSet` generated; Next negotiates WebP; AVIF needs `images.formats` |
| Photography | `curl` each Unsplash `images.unsplash.com` URL at `w=2400` | All 11 selected photographs return HTTP 200 with expected dimensions |
| OG compositing | Pillow + DM TTFs from `fonts.gstatic.com` | 1200×630 crop with type produced an 86 KB progressive JPEG |
| Playwright | `npm i playwright@1.65.2` in `/tmp`, launch Chromium | Chromium 159.0.8154.6 launches, renders, closes |
| axe-core | `npm i @axe-core/playwright` | `AxeBuilder` resolves |
| Lighthouse | `npx lighthouse@13.7.0 --version` | 13.7.0 |

Not verified and still open: the production domain, any real contact channel, visual/crop quality of the photographs (this agent cannot view images), and every runtime/visual check that requires the application to exist.
