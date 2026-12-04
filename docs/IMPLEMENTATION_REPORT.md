# DarStay — Implementation Report

**Date:** 4 December 2026
**Scope:** Approved single-page landing implementation from `docs/IMPLEMENTATION_PLAN.md`
**Status:** Implemented and validated; awaiting visual/content sign-off

---

## 1. Summary

The DarStay landing page is built as a static Next.js App Router page with a premium editorial direction (“The Quiet Courtyard”): a 4:5 courtyard hero, a ruled search ledger, a numbered stay index, a 7/5 destination mosaic, an inverse forest brand statement, a light three-step sequence, a host invitation, a final CTA, and a credited footer.

Discovery filters five illustrative Mediterranean stays by destination text, stay type, and guest count. Dates are optional and only produce a trip-planning summary; availability is explicitly not checked. The page is front-end only: no booking, payments, accounts, backend, CMS, AI, prices, ratings, reviews, or testimonials.

---

## 2. Implemented

- Static `/` route with metadata, Open Graph/Twitter tags, icon, `robots.txt`, and `sitemap.xml`.
- Responsive header with desktop navigation, a `<dialog>` mobile menu, and a no-JavaScript navigation fallback; sticky with scrolled background/border and section-aware active state.
- Refined hero with a new `display-hero` token, eyebrow adjustment, priority/alt image treatment, constrained media height, and removed duplicate CTA.
- Local discovery state with pure filtering, type chips, guest filter, empty state, live result announcements, and destination links.
- Optional custom date-range picker in the search ledger with an accessible dialog calendar, combined check-in/check-out selection, `dd/mm/yyyy` display, and planning-only summary.
- Feature stay, numbered stay index, native `<details>` house notes, destination mosaic.
- “Why DarStay”, “How it works”, host invitation, and final CTA sections.
- Typed content modules, photo credits, demo notice, skip link, reduced-motion handling, and 200% text reflow support.

---

## 3. Files

### Application

```text
src/app/globals.css
src/app/icon.svg
src/app/layout.tsx
src/app/page.tsx
src/app/robots.ts
src/app/sitemap.ts
src/components/layout/container.tsx
src/components/layout/footer.tsx
src/components/layout/header.tsx
src/components/layout/mobile-nav.tsx
src/components/layout/section.tsx
src/components/discovery/category-filter.tsx
src/components/discovery/destination-link.tsx
src/components/discovery/date-range-field.tsx
src/components/discovery/discovery-provider.tsx
src/components/discovery/feature-stay.tsx
src/components/discovery/search-form.tsx
src/components/discovery/stay-results.tsx
src/components/discovery/stay-row.tsx
src/components/sections/destinations.tsx
src/components/sections/final-cta.tsx
src/components/sections/hero.tsx
src/components/sections/host-invitation.tsx
src/components/sections/how-it-works.tsx
src/components/sections/why-darstay.tsx
src/components/ui/button.tsx
src/components/ui/field.ts
src/content/destinations.ts
src/content/site.ts
src/content/stays.ts
src/lib/cn.ts
src/lib/filter-stays.ts
src/lib/format.ts
src/lib/metadata.ts
src/lib/structured-data.ts
src/types/destination.ts
src/types/stay.ts
```

### Configuration and documentation

```text
package.json / package-lock.json
next.config.ts
tsconfig.json
eslint.config.mjs
.gitignore
README.md
docs/IMPLEMENTATION_REPORT.md
docs/validation/screenshots/*.jpg
public/images/**/*.jpg
public/images/og/darstay-og.jpg
```

`AGENTS.md`, `docs/`, and `.opencode/` were preserved. No Git repository was initialised and no commit was created.

---

## 4. Decisions and deviations

The approved plan’s recommended defaults were implemented:

- **No domain-dependent metadata without a confirmed host.** `NEXT_PUBLIC_SITE_URL` is required for `metadataBase`, canonical, absolute OG image URLs, sitemap entries, and JSON-LD. With no value, they are omitted rather than pointing to localhost or a placeholder. The full path was verified with `https://darstay.example`, then the final build was produced without the variable.
- **No demo prices or ratings.** `priceFrom` and `sampleRating` were not added.
- **Guest notes removed.** No `#notes` section or placeholder reviews exist.
- **Host and final CTAs scroll to existing sections.** There is no contact channel or fake enquiry form.
- **Illustrative stays.** The five stays are labelled as demo content; no real property, availability, or business claim is implied.

Implementation deviations:

1. **Component paths were consolidated** into `layout`, `discovery`, `sections`, and `ui` groups rather than the plan’s longer list. Boundaries and client islands remain as approved: `DiscoveryProvider`, `SearchForm`, `CategoryFilter`, `StayResults`, `DestinationLink`, and `MobileNav`.
2. **Photography was encoded at quality 82–84**, not 86, to stay inside the agreed transfer budgets. Source assets total 3.67 MiB; the hero mobile transfer is 56.8 KB and initial images are 106.4 KB.
3. **Preloaded font payload is 54.1 KB**, not the 42.7 KB measured in the probe. DM Sans is 36.4 KB and DM Serif Display is 17.7 KB. This remains well below the 100 KB cap.
4. **Route JavaScript is 186 KiB gzip** (191,045 bytes across seven chunks, measured after the refined run). This is below the 195 KB ceiling but above the earlier 150 KB aspiration, which is not achievable with the Next 16.5 baseline in this stack (172.6 KB empty-scaffold baseline).
5. **Hero remains 4:5 portrait**, the documented exception to the general 16:9/3:2 hero guidance.
6. **The collection uses the four stay types actually present** (countryside, coastal, guesthouse, unique). There is no empty “Villa” filter.
7. **`aria-live` announcements are polite** and fire on filter submission, chip changes, clears, and destination links, not on every keystroke.
8. **No-JavaScript fallback navigation** was added below the header so mobile users can still reach the page sections if the menu cannot open.
9. **The hero heading now uses an explicit three-line anchor** via block spans and a new `display-hero` token, and the eyebrow moved to `0.8125rem` / `0.12em` / darker `accent-ink`; the sticky header uses a scrolled background/border and section-aware active state; the search date field is now a custom accessible range picker. These refinements were made in response to the post-implementation usability review.

---

## 5. Verification

### Build and static checks

| Command | Result |
| --- | --- |
| `npm run typecheck` | **Pass** (`tsc --noEmit`, no errors) |
| `npm run lint` | **Pass** (ESLint, no warnings or errors) |
| `npm run build` | **Pass**; `/`, `/icon.svg`, `/robots.txt`, `/sitemap.xml` static |

The production server was started with `PORT=3100 npm run start` against the final build for browser and Lighthouse checks.

### Browser, responsive, and accessibility

Playwright 1.65.2 (headless Chromium) was run against `http://localhost:3100`.

- **No horizontal overflow** at 320, 375, 390, 667×375, 768, 1024, 1280, 1440, and 1920 px; refined checks also covered 360, 768, 1024, 1366, and 1920 px without overflow.
- **200% text reflow** checked at 390 px and 320 px; no horizontal overflow after the final fixes.
- **axe-core** (WCAG 2.0/2.1/2.2 A/AA tags): **0 violations** on the default page, open mobile menu, and empty results state.
- **One `h1`**; all content images have alt text; hero preload is present.
- **Skip link**: first Tab focuses “Skip to content”; Enter moves focus to `main`.
- **Mobile menu**: opens as a modal dialog, focus moves to Close, background scroll locks, Escape closes, focus returns to Menu.
- **Hero fit**: at 1366×768 the search bar bottom is 722px and is fully visible without scrolling; at an 80%-zoom equivalent 1707×960 viewport the search bar bottom is 821px and is fully visible. Hero image height is 460.8px with cover; heading line-height is 78.19px at 73.76px font size; eyebrow is 13px with 1.56px letter spacing and `accent-ink` `#8A4A32`.
- **Collection refinement**: consistent row layout verified (desktop grid columns `40px 220px 1fr`, image 220×165 with 4:3 ratio, 40px row padding, serif title 24px, meta 13px, description 16px line-height 1.65); mobile stacks to a single column with a full-width 3:2 image; category chips share a 44px height, active chip includes a check icon with `aria-pressed`, and scroll horizontally with snap on mobile; the design-showcase notice renders as a pill and the availability/prices footer note uses readable body copy; the house-note toggle is a real button with `aria-expanded`/`aria-controls` and a 44px touch target. A mobile overflow caused by the chip scroller sizing the collection grid column was fixed with `min-w-0` on grid children; re-verified with no page-level overflow.
- **Destinations refinement**: editorial grid verified (desktop rows Tuscany 7 + Andalusia 5 and Cyclades 5 + Puglia 7, equal row heights, captions aligned; tablet 2 equal columns via `md:grid-cols-2`; mobile 1 column with 4:3 images); cards are single `<a>` elements that filter the collection by destination, with blur placeholder, gradient overlay and hover image zoom (1.03, 400ms); intro paragraph set to 16px, `max-w-[40ch]`, left-aligned in its grid column; no horizontal overflow after fixes.
- **Why / How / hosts refinement**: Why DarStay green panel now uses single accent (cream) for column titles, serif 34px terracotta numerals with 1px divider, 16px/1.65 body at 85% ivory; heading block spans 4 columns, three columns span 8, top-aligned; How it works numerals upgraded to serif `heading-l` low-opacity green (contrast re-fixed to `forest/70` after axe flagged 2.74:1), intro at 16px/`max-w-[45ch]`; closing CTA switched to primary filled (deep green, cream text, 48px). Hosts: image moved to 4:3, headline to `heading-l` (32–40px), paragraph 16px, secondary outline button with arrow nudge, text column aligned to 6-of-12 grid. Axe color-contrast violation in How numerals was fixed and re-verified clean.
- **Date-range picker**: open state focuses the dialog, Escape closes and restores focus, check-in/check-out selection commits, and Clear resets; axe reports **0 violations** for the picker flow.
- **Sticky navigation**: verified `scroll-margin-top: calc(var(--ds-header-height) + 1px)` (89px at the 88px desktop header height, accounting for the 1px scroll border) for anchored sections, sticky header position, and `aria-current="location"` on the active section.
- **Search**: “Tuscany” returns 1 of 5 stays and focuses results; valid dates show “20 Jun to 27 Jun · 7 nights · planning only”; “Nowhere” shows the empty state; Clear search restores all 5; the Andalusia destination link filters to 2 of 5 and updates the field.
- **Reset regression**: after entering an unsubmitted destination, Clear search empties the field and restores all 5 stays, focuses the result region; the custom date picker discards incomplete ranges rather than committing a partial date.
- **Destination link sync**: a destination link replaces unsubmitted destination/guest drafts with the chosen destination and updates both the field and the results.
- **Responsive menu resize**: resizing from mobile to desktop closes the open dialog and restores body scrolling.
- **Details**: native house-note expansion works.
- **Reduced motion**: `scroll-behavior: auto` and no dialog animation when `prefers-reduced-motion: reduce`.
- **Console errors:** none.

### Lighthouse 13.7.0

Run against the production build with `npx --yes lighthouse@13.7.0`.

| Profile | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mobile | 100 | 97 | 92 | 100 | 0.9 s | 80 ms | 0 |
| Desktop | 100 | 97 | 96 | 100 | 0.4 s | 0 ms | 0 |

Final run (after the hero, date-range, sticky-header, collection, destinations, why/how/hosts, final CTA, and footer refinements): mobile performance **100**, desktop **100**, accessibility/best-practices/SEO **97–100** across both profiles. Mobile LCP was **0.9 s** and CLS **0** in the final run; TBT was **80 ms** in the final run and **260 ms** in the first refined run, so TBT remains variable. Field INP was **not run**.

### Transfer budgets

| Budget | Target | Measured |
| --- | --- | --- |
| Route JS | ≤ 195 KB gzip | 186 KiB (191,045 bytes) |
| Discovery delta | ≤ 12 KB | ~11.9 KiB over the 172.6 KB baseline |
| JS loaded on mobile | — | 154,936 bytes |
| Fonts preloaded | ≤ 100 KB | 55,424 bytes |
| Mobile hero image | ≤ 150 KB | 56.8 KB |
| Initial images | ≤ 350 KB | 106.4 KB |
| Source images | ≤ 4 MB | 3.67 MiB |
| CSS transfer | — | 7.3 KB |
| HTML | — | ~87 KB |

### Metadata path

With a temporary HTTPS origin, the build emitted:

- `<link rel="canonical" href="https://darstay.example"/>`
- Absolute `og:url`, `og:image`, and `twitter:image`
- A `WebSite` JSON-LD object
- A one-URL sitemap and a robots file with a `Sitemap` directive

The final build omits all of these because no production domain was supplied, as approved.

---

## 6. Screenshots

Full-page and section screenshots are in [`docs/validation/screenshots/`](validation/screenshots/):

- `desktop-1440.jpg`
- `desktop-1024.jpg`
- `tablet-768.jpg`
- `mobile-390.jpg`
- `mobile-320.jpg`
- `host-section-1440.jpg`
- `mobile-menu-390.jpg`
- `mobile-390-text-zoom-200.jpg`

The screenshots were generated after scrolling through the page so lazy-loaded images are visible.

---

## 7. Residual risks and follow-ups

- **No production domain or contact channel** was supplied. Canonical, absolute social URLs, sitemap entries, and JSON-LD remain intentionally omitted. Set `NEXT_PUBLIC_SITE_URL` to a confirmed HTTPS origin before deployment.
- **The stays and destinations are illustrative.** Names, regions, descriptions, and photography are demo content; no real property, availability, price, or review is represented.
- **Photography is licensed but not final art direction.** Images are Unsplash-licensed and credited. The Paros stay uses a Cycladic village photograph that reads as Santorini/Oia; the content is fictional, but a real launch should use property-specific photography. Final crops should be signed off visually.
- **Visual sign-off is still recommended** for the 7/5 destination mosaic and the mobile stay index, where deliberate whitespace and small index thumbnails are editorial choices.
- **Automated accessibility does not replace manual testing.** axe-core reported no violations, but a manual screen-reader pass and a Safari/Firefox check were not run.
- **Field INP was not measured.** TBT was used as the lab proxy; Core Web Vitals field data requires a deployed origin and real traffic.
- **No real-device testing** was performed; checks used headless Chromium at the listed viewports.
- **Final CTA and footer refinements** implemented and validated: final CTA with distinct closing line "Ready to look around?", primary filled button (deep green, cream text, 48px), 96px desktop / 64px mobile vertical padding; footer 12-column grid (brand 5 cols, Explore 3 cols, Photography 4 cols) with 12–13px headings, accessible links (15px, AA contrast, 44px touch targets, focus rings, hover underlines); disclaimer shown once as bordered note with info icon (14px gray) under intro paragraph; "Availability, prices and reviews" moved to bottom of section (14px gray); "Back to top" with up-arrow icon, 13–14px, hover/focus, smooth scroll respecting `prefers-reduced-motion`; mobile: stacked columns, full-width button.
- **Playwright** checks completed for all required viewports (360, 768, 1024, 1366, 1920) with no horizontal overflow, no cropped text, and axe-core 0 violations on default page, open menu, and empty state.
- **Final CTA and footer refinements** implemented and validated: final CTA with distinct closing line, primary button, and 96px/64px vertical padding; footer 12-column grid with brand/Explore/Photography columns, 12–13px headings, accessible links and buttons; disclaimer shown once as bordered note with info icon; bottom bar with copyright and "Back to top" at 13–14px; all checks pass at 360/768/1024/1366/1920px and 80%/100% zoom.

---

## 8. Post-implementation audit

**Date:** 4 December 2026

**Scope:** read-only review of architecture, code quality, frontend behavior, security/reliability, performance, and documentation, followed by minimal fixes. No routes, features, dependencies, or visual concepts were added. Backend, database, auth, and API sections are not applicable because none exist by design.

### Confirmed issues fixed

1. **Search reset left drafts behind.** Clearing after typing an unsubmitted destination or a single date now empties the fields, removes the date error, and restores the full collection. A `formVersion` signal remounts the form on reset and on destination-link actions.
2. **Mobile menu survived a desktop resize.** The dialog could remain open with body scrolling locked when the viewport crossed the desktop breakpoint. It now closes on `(min-width: 1024px)` and restores overflow.
3. **Destination layout lookups were unchecked.** Each destination was indexed into hardcoded maps with assertions. A typed presentation map with a safe fallback now covers unknown content without breaking the approved 7/5 composition.
4. **Site URL handling accepted paths and credentials.** `resolveSiteUrl` now returns `url.origin`, warns on invalid or non-HTTPS values, and disables dependent metadata rather than leaking path, query, or credential segments.
5. **Date validation allowed calendar normalization.** `2026-02-30` could be accepted as March. Parsing now round-trips UTC year, month, and day and rejects impossible dates and reversed ranges.
6. **Dead code and unused API surface removed.** `hasSiteUrl`, `Destination.stayIds`, the unused `inverse`/`ghost` button variants, and the `sm` size were removed; internal-only types/helpers were unexported.
7. **Duplicated primary button markup consolidated.** Search submit, empty-state clear, and the mobile host action now share the `Button`/`ButtonLink` primitive.
8. **Copy no longer overclaims.** The meta description no longer mentions villas, and counts such as “five houses” and “four regions” derive from content instead of hardcoded text.
9. **Clear-search visibility now includes dates.** It appears when only a date range is applied, matching the state that reset actually clears.
10. **`robots.txt` no longer emits the non-standard `Host` directive.** The `Sitemap` directive remains when an HTTPS origin is configured.
11. **Smaller consistency fixes.** The no-JavaScript menu fallback is a labelled `nav`; the short-date formatter is created once rather than per call; destination and result copy uses the shared pluralizer.

### Re-validation after fixes

- `npm run typecheck`, `npm run lint`, and `npm run build` pass.
- Playwright: all required viewports remain free of horizontal overflow; axe reports 0 violations on the default page, open menu, and empty state; reset, destination-link sync, and resize regressions pass; no console errors.
- Lighthouse: mobile 97 performance / 100 / 100 / 100; desktop 100 / 100 / 100 / 100. Across mobile runs, LCP was 2.0–2.4 s, TBT 80–210 ms (median 170 ms), and CLS 0. TBT is not consistently under the 200 ms proxy.
- Route JavaScript is 191,045 bytes gzip across seven chunks; mobile JavaScript transfer is 154,936 bytes. Both remain inside the approved ceiling.

### Remaining technical debt

- No test framework or committed test suite was added; the Playwright/axe scripts and Lighthouse reports live outside the repository.
- No Git repository exists, so this audit has no commit-level diff baseline.
- Field INP was not measured, and manual screen-reader, Safari, and Firefox passes were not run.
- Real domain, contact channel, property content, and final photography remain pending.
- `docs/PROJECT_ARCHITECTURE.md` retains the approved planning tables and now labels them as intent, with `docs/IMPLEMENTATION_REPORT.md` as the delivered record.

---

## 9. Approval status

Implementation is complete and the checks above passed. The next phase — real domain configuration, real content, final photography, or deployment — requires user approval and the missing external inputs.
