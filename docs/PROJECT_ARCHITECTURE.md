# DarStay — Project Architecture

**Version:** 1.0
**Owner:** Frontend Architect
**Status:** Implemented. See `docs/IMPLEMENTATION_REPORT.md` for the delivered structure, validation, and deviations.
**Related:** `AGENTS.md`, `docs/DESIGN_SYSTEM.md`, `docs/SEO_STRATEGY.md`, skills `nextjs-architecture`, `code-quality`, `performance-optimization`, `technical-seo`

---

## 1. Context and constraints

DarStay is a **front-end-only** premium accommodation discovery landing page. It is not a booking platform, marketplace, CMS, or SaaS application.

Confirmed constraints:

- Next.js App Router.
- TypeScript.
- Tailwind CSS with brand tokens.
- Custom React components.
- Next.js Image.
- Lucide React for icons.
- Framer Motion only where justified.
- No backend, database, authentication, AI, chatbot, payments, or real availability.
- No copied Airbnb layout or generic UI kit.
- WCAG 2.2 AA and strong Core Web Vitals.
- The initial repository is empty; the project must be scaffolded only after approval.

The architecture should be **small enough for one landing page** and **structured enough to extend** with real content later without a rewrite.

---

## 2. Architectural principles

1. **Server-first.** Render the page and its primary content on the server. Add client JavaScript only for interactions that cannot be achieved otherwise.
2. **Static by default.** The landing page has no user-specific data and should be statically renderable. Do not introduce runtime data fetching.
3. **Content separate from presentation.** Typed content lives in dedicated modules; components receive data through props.
4. **Small boundaries.** One client island per genuine interaction, not a client-rendered page.
5. **Explicit types.** Model stays, categories, and site metadata precisely. No `any`.
6. **Progressive enhancement.** Primary content and navigation remain usable without client JavaScript. Enhance search/filter/gallery where approved.
7. **No speculative abstraction.** Build the page first; extract shared components only when repetition is real.
8. **Performance is architectural.** Image sizes, font loading, and client boundaries are decided before implementation, not patched afterward.
9. **SEO is structural.** Metadata, headings, canonical URLs, sitemap, robots, and JSON-LD are part of the route design.
10. **Accessibility is structural.** Landmarks, heading order, focus management, and semantics are designed with the page, not added later.

---

## 3. Proposed stack

| Layer | Choice | Status | Notes |
| --- | --- | --- | --- |
| Framework | Next.js App Router | Required | Verify the installed stable version before using version-specific APIs. |
| Language | TypeScript (strict) | Required | `strict: true`; no implicit `any`. |
| UI | React | Required | Server Components by default. |
| Styling | Tailwind CSS + CSS variables | Required | Exact Tailwind major version must be verified before configuration. |
| Icons | Lucide React | Approved | Consistent stroke width and size. |
| Motion | Framer Motion | Conditional | Only for interactions that need orchestration; CSS first. |
| Images | `next/image` | Required | Local assets, explicit dimensions, responsive `sizes`. |
| Forms | React Hook Form + Zod | Conditional | Only if a real form is approved; no fake submissions. |
| Testing | Project standard, once established | To be decided | Do not add a test runner without approval. |
| Analytics | None by default | Not approved | Add only with a privacy and consent plan. |

### 3.1 Dependency policy

Before adding a dependency, document:

- The problem it solves.
- Why native APIs or existing dependencies are insufficient.
- Bundle/runtime cost.
- Maintenance and licence implications.
- The approval status.

Do not add:

- UI component libraries or template kits.
- CSS-in-JS runtimes.
- State managers.
- Data-fetching libraries.
- Animation libraries beyond the approved Framer Motion use.
- Carousel libraries unless a carousel is explicitly approved and a custom implementation is not reasonable.
- Analytics, chat, CMS, auth, database, or AI SDKs.

---

## 4. Proposed directory structure

This is a starting point. Create only directories and files needed by the approved page. Do not scaffold empty folders “for later.”

```text
DarStay/
├── AGENTS.md
├── .opencode/
│   ├── agents/                 # Native OpenCode subagent wrappers
│   ├── roles/                  # Canonical role definitions
│   └── skills/                 # Project skills
├── docs/
│   ├── BRAND_GUIDELINES.md
│   ├── DESIGN_SYSTEM.md
│   ├── PROJECT_ARCHITECTURE.md
│   ├── SEO_STRATEGY.md
│   └── IMPLEMENTATION_WORKFLOW.md
├── public/
│   ├── images/
│   │   ├── stays/
│   │   ├── editorial/
│   │   └── og/
│   └── favicon assets
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── not-found.tsx          # Only if a route can 404
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── site-header.tsx
│   │   │   ├── site-footer.tsx
│   │   │   ├── container.tsx
│   │   │   └── section.tsx
│   │   ├── navigation/
│   │   │   ├── desktop-nav.tsx
│   │   │   └── mobile-nav.tsx      # Client island
│   │   ├── discovery/
│   │   │   ├── stay-search.tsx     # Client island, if approved
│   │   │   └── stay-results.tsx
│   │   ├── stays/
│   │   │   ├── feature-stay.tsx
│   │   │   ├── editorial-stay-row.tsx
│   │   │   ├── stay-index.tsx
│   │   │   └── stay-mosaic.tsx
│   │   ├── editorial/
│   │   │   ├── brand-intro.tsx
│   │   │   ├── collection-story.tsx
│   │   │   └── enquiry-cta.tsx
│   │   ├── seo/
│   │   │   └── json-ld.tsx
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── input.tsx
│   │       ├── select.tsx
│   │       ├── tag.tsx
│   │       ├── icon-button.tsx
│   │       └── visually-hidden.tsx
│   ├── content/
│   │   ├── site.ts                 # Brand, navigation, contact, SEO defaults
│   │   ├── stays.ts                # Typed illustrative stays
│   │   └── collections.ts          # Categories/collections
│   ├── lib/
│   │   ├── metadata.ts             # Metadata helpers
│   │   ├── structured-data.ts      # JSON-LD builders
│   │   └── utils.ts                # Only genuinely shared helpers
│   └── types/
│       ├── stay.ts
│       └── site.ts
├── next.config.*
├── package.json
├── tsconfig.json
├── eslint config
├── postcss config
└── tailwind config / CSS entry (depending on Tailwind version)
```

Notes:

- `src/` is recommended but not mandatory. If the scaffold uses a root `app/`, keep the same conceptual boundaries.
- Do not create both `src/app` and `app`. Choose one and be consistent.
- Do not add a `components/ui` library beyond the primitives the page actually uses.
- Keep `content/` data-only. Do not import React components into content modules.
- `public/images` should be organised by purpose, not by arbitrary numeric folders.

---

## 5. Route model

### 5.1 Initial route set

```text
/            → landing page
/sitemap.xml → generated by app/sitemap.ts
/robots.txt  → generated by app/robots.ts
```

Optional, only if the approved plan justifies them:

```text
/privacy     → privacy note, if a form or analytics is added
/terms       → terms, if required by the real business
```

Do not create property detail routes (`/stays/[slug]`) unless the user explicitly approves them. A landing page can present stays without pretending to have bookable detail pages.

### 5.2 Navigation and anchors

- Header navigation should point to real sections on the page (`#stays`, `#about`, `#journal` only if those sections exist).
- Do not create dead links or links to unbuilt routes.
- If a property presentation needs a detail view, prefer an in-page expansion or an approved dedicated route — not a link that 404s.
- Use a single `h1` and section landmarks with stable IDs.

### 5.3 Metadata

- Root metadata lives in `app/layout.tsx`; page-specific metadata lives in `app/page.tsx` or a shared helper.
- `metadataBase` must be set only when the production domain is confirmed.
- Canonical URL should point to the real page URL, not a placeholder.
- Open Graph and Twitter metadata must use a real, licensed image.
- Do not generate dynamic metadata for routes that do not exist.

---

## 6. Rendering strategy

### 6.1 Server Components

Use Server Components for:

- Layout, page shell, header, footer.
- Hero and editorial sections.
- Property presentation components.
- Content rendering and lists.
- Metadata and JSON-LD.
- Any component that only renders data.

### 6.2 Client Components

Add `"use client"` only for:

- Mobile navigation state and focus management.
- Search/filter interaction, if approved.
- A gallery or carousel, if explicitly approved.
- A motion component that genuinely needs Framer Motion orchestration.
- A form with client-side validation, only if approved.

Rules:

- Keep client components at the leaves.
- Do not mark `page.tsx`, `layout.tsx`, or the whole page as a Client Component.
- Pass serializable props from Server to Client Components. Do not pass functions or non-serializable values.
- Do not duplicate content in client and server trees. The server should render the primary content; the client enhances it.
- If search is client-side, render the full initial list on the server, then filter in the client. Provide an empty state and a reset action.

### 6.3 Static rendering

The landing page should be statically generated at build time. Do not introduce:

- `dynamic = "force-dynamic"`.
- Runtime API calls for content.
- User-specific personalization.
- Server actions with side effects.

If a future requirement needs dynamic behavior, document why static rendering is insufficient and get approval.

---

## 7. Component architecture

> **Implementation note:** the tables below preserve the approved architectural intent. Delivered component names and boundaries are recorded in `docs/IMPLEMENTATION_REPORT.md`; where they differ (for example `Header`, `SearchForm`, `CategoryFilter`, `FeatureStay`, `StayRow`), the report is authoritative. The content model in section 8 is also illustrative: the shipped `StayType` union reflects the four types actually present.

### 7.1 Layout and shell

| Component | Responsibility | Server/Client |
| --- | --- | --- |
| `SiteHeader` | Wordmark, desktop nav, mobile trigger, primary action. | Server shell + client mobile nav |
| `SiteFooter` | Navigation groups, brand line, legal line. | Server |
| `Container` | Max-width and responsive padding. | Server |
| `Section` | Semantic section with spacing and optional heading ID. | Server |
| `SkipLink` | First focusable link to main content. | Server |

### 7.2 Discovery

| Component | Responsibility | Server/Client |
| --- | --- | --- |
| `StaySearch` | Query and category controls; local filtering. | Client, if approved |
| `StayResults` | Renders the current result set. | Server initially; client wrapper if filtering |
| `StayIndex` | List/row presentation. | Server |
| `FeatureStay` | Single editorial feature. | Server |
| `EditorialStayRow` | Asymmetric image/text row. | Server |
| `StayMosaic` | Two/three-image composition. | Server |

### 7.3 UI primitives

Build only:

- `Button` with explicit `variant` and `size`.
- `Input` and `Select` with label/error integration.
- `Tag` or `Badge` for non-interactive metadata.
- `IconButton` with a required accessible label.
- `VisuallyHidden` for screen-reader text.
- `Link` styling only if a shared link primitive is genuinely useful; otherwise use semantic anchors with utility classes.

Do not build a generic `Box`, `Stack`, `Flex`, or `Grid` abstraction unless the page has a real repeated layout problem that composition cannot solve.

### 7.4 Content components

- `BrandIntro`: a short editorial introduction, no generic “About us” wall.
- `CollectionStory`: place/collection narrative, with one strong image.
- `EnquiryCta`: honest call to action; no fake booking.
- `JsonLd`: renders validated structured data as a script tag.

### 7.5 Component API rules

- Prefer explicit variants over a dozen booleans.
- Use `children` for composition where natural.
- Keep presentational components free of hardcoded page copy.
- Do not spread unknown props onto DOM elements unless the component intentionally forwards them.
- Use `className` as a controlled extension point, not the primary styling API.
- Every interactive component must expose a disabled/loading state only if the product needs it.

---

## 8. Content model

### 8.1 Stay type

Proposed shape (adjust after content approval):

```ts
type StayType =
  | "holiday-home"
  | "guesthouse"
  | "villa"
  | "boutique-stay"
  | "countryside"
  | "coastal"
  | "unique";

type StayImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  focalPoint?: `${number}% ${number}%`;
  credit?: string;
};

type Stay = {
  id: string;
  slug: string;
  name: string;
  type: StayType;
  location: {
    region: string;
    country: string;
  };
  summary: string;
  description: string;
  images: StayImage[];
  highlights: string[];
  featured?: boolean;
  editorialNote?: string;
};
```

Rules:

- No price, rating, review count, availability, or booking fields.
- No unverified amenities. `highlights` should describe what is visibly supported by the content, not invented services.
- `summary` is short enough for a card/row; `description` is editorial and specific.
- Images include intrinsic dimensions and alt text.
- Content is illustrative unless real data is supplied; mark placeholders in the plan.

### 8.2 Collection type

```ts
type Collection = {
  id: string;
  label: string;
  description: string;
  stayIds: string[];
};
```

Do not create a collection with no real matching stays.

### 8.3 Site configuration

`content/site.ts` should hold:

- Brand name and tagline.
- Navigation items with valid anchors/routes.
- Contact/enquiry destination (only if confirmed).
- Default title/description.
- Social image reference.
- Legal links only if those pages exist.

Do not store secrets or environment-specific values here.

---

## 9. Styling architecture

### 9.1 Tailwind and CSS variables

- Define brand primitives and semantic tokens as CSS custom properties.
- Map them into Tailwind only according to the installed Tailwind version.
- Verify Tailwind v3 vs v4 syntax before writing configuration; do not mix approaches.
- Use utilities for local layout and styling; extract a component or shared class for genuine repetition.
- Avoid arbitrary values where a token exists.
- Avoid runtime class-name construction that Tailwind cannot statically detect.
- Keep global CSS limited to tokens, resets, base typography, focus defaults, and reduced-motion rules.

### 9.2 Class organisation

Recommended order for readability:

1. Layout (`flex`, `grid`, `relative`)
2. Box model (`p-*`, `m-*`, `gap-*`)
3. Typography (`text-*`, `font-*`, `leading-*`)
4. Colour and borders
5. States (`hover:`, `focus-visible:`, `disabled:`)
6. Responsive variants

Use a formatter (Prettier or the project’s existing formatter) once configured. Do not introduce formatting churn.

### 9.3 Fonts

- Load DM Serif Display and DM Sans via `next/font`.
- Expose CSS variables for `--font-display` and `--font-sans`.
- Subset to used character sets; use `display: swap`.
- Do not load unused weights.
- Do not use a runtime Google Fonts `<link>` if `next/font` can self-host.
- Ensure fallback metrics minimise layout shift.

### 9.4 Icons

- Import individual Lucide icons, not an entire icon barrel if it increases the bundle.
- Keep a shared size/stroke convention.
- Decorative icons are `aria-hidden`; icon-only controls have accessible names.

---

## 10. Discovery and search architecture

Search is optional and must be approved as part of the page concept.

If approved:

- Data comes from local typed content, not an API.
- Server renders the initial result set.
- A small client component filters by query and category.
- Use `useDeferredValue` or a similar approach only if profiling shows a need; do not add complexity preemptively.
- Announce result counts in a polite live region.
- Provide an empty state with a clear reset.
- Keep URL state optional. If filters are shareable, use query parameters and ensure the server can render the filtered state or gracefully hydrate it.
- Do not implement fuzzy search, ranking, personalization, or “AI recommendations.”
- Do not show fake “popular” or “recommended” labels without data.

If search is not approved, use editorial collections and in-page anchors for discovery. Do not build a search field that does nothing.

---

## 11. Metadata, sitemap, robots, and structured data

### 11.1 Metadata

- Use the Next.js Metadata API.
- Centralise default title/description in `content/site.ts`.
- Use a title template only if more than one route exists.
- Set `metadataBase` from the confirmed production URL.
- Provide `alternates.canonical` for each indexable route.
- Provide Open Graph and Twitter metadata.
- Do not include placeholder URLs in production metadata.

### 11.2 Sitemap and robots

- `app/sitemap.ts` returns only real, indexable routes.
- `app/robots.ts` allows crawling of public content and references the sitemap.
- Do not block CSS, JS, or image assets required to render the page.
- Do not add a sitemap entry for a route that 404s or is noindex.

### 11.3 JSON-LD

Use only schema types that accurately describe implemented content:

- `WebSite` for the site.
- `Organization` only if the brand’s real name, URL, and logo are confirmed.
- `CollectionPage` if the page is genuinely a curated collection.
- `ItemList` only if list items have valid, implemented URLs or accurately described entities. Do not fabricate URLs.
- `BreadcrumbList` only if breadcrumbs are visible and implemented.

Do not add:

- `AggregateRating`, `Review`, or rating properties without real reviews.
- `Offer`, `price`, or `availability` without real commercial data.
- `LodgingBusiness` details that are not true.
- FAQ schema unless a visible FAQ exists and the answers are accurate.

Structured data must match the visible page. See `docs/SEO_STRATEGY.md`.

---

## 12. Image architecture

- Store local, licensed images under `public/images/` with meaningful names.
- Use `next/image` for content images; use CSS backgrounds only for decorative textures, if approved.
- Provide `width`, `height`, and `sizes` that reflect the rendered layout.
- Use `priority` only on the LCP image; use lazy loading for below-the-fold images.
- Define aspect ratios in the layout to reserve space.
- Use `object-position` for focal points.
- Do not use unoptimized full-resolution originals in production.
- Record source and licence in a content/asset note.
- Generate an OG image with legible text and safe margins.
- Placeholder images must be clearly replaceable and must not imply real properties.

### 12.1 Proposed image sizes

- Hero: source at least 2400px wide for wide screens; provide a mobile crop if art direction requires it.
- Feature: 1200–1600px on the long edge.
- Thumbnails: 800–1200px on the long edge.
- OG: 1200×630.
- Do not upscale smaller sources.

---

## 13. Accessibility architecture

Landmark map:

```text
<a href="#main">Skip to content</a>
<header> ... navigation ... </header>
<main id="main">
  <h1> ... </h1>
  <section aria-labelledby="..."> ... </section>
</main>
<footer> ... </footer>
```

Rules:

- One `h1`; sections use `h2`; nested content uses `h3` without skipping levels.
- Navigation uses `<nav aria-label="Primary">` and a separate mobile nav label if needed.
- The mobile menu manages focus, Escape, background inertness, and focus return.
- Search controls use real `<form>`/`<input>`/`<select>` or accessible custom controls.
- Dynamic results are announced without interrupting the user.
- Images have intentional alt text.
- Focus rings are never removed.
- Reduced motion is handled at the CSS and component level.
- Test with keyboard and screen reader; report actual coverage.

---

## 14. Performance architecture

- Prefer static rendering and Server Components.
- Keep client islands small and leaf-level.
- Avoid shipping Framer Motion for simple hover/focus transitions.
- Use `next/font` and subset fonts.
- Optimize the LCP image and avoid multiple priority images.
- Lazy-load below-the-fold images and non-critical client components.
- Avoid third-party scripts by default.
- Keep the DOM lean; avoid deeply nested wrapper components.
- Measure with Lighthouse and browser tooling after implementation.
- Set budgets in the implementation plan: initial JS, image weight, font weight, and LCP target.

---

## 15. Error handling and edge cases

- The page is static; there may be no runtime data errors. Do not invent error UI for impossible states.
- If content is missing, render a deliberate empty state or omit the section; do not render broken image icons or blank cards.
- If search is implemented, handle no results, a single result, long queries, and reset.
- If an external link is used, make the destination explicit and use `rel="noopener noreferrer"` for new tabs.
- If an image fails, preserve layout and provide meaningful alt text; do not let the page collapse.
- Do not swallow build-time or runtime errors with broad `try/catch`.

---

## 16. Security and privacy

- No secrets in source, content, metadata, or client bundles.
- No authentication, personal data collection, or database.
- If an enquiry form is added, do not imply a backend that does not exist. Use a real, approved endpoint or a clearly labelled demo.
- Do not log user input.
- Keep dependencies minimal and reviewed.
- If analytics is requested, define consent, data minimisation, and privacy documentation before implementation.
- Use `rel="noopener noreferrer"` for external links that open a new tab.
- Do not embed untrusted third-party scripts.

---

## 17. Verification and scripts

Once the project is scaffolded, the actual `package.json` scripts are the source of truth. Expected checks:

```text
dev        → local development
build      → production build
start      → production server
lint       → ESLint
typecheck  → TypeScript (if configured)
test       → only if a test runner is added
```

Do not assume these scripts exist before scaffolding. Do not claim a command passed unless it was run.

Recommended verification sequence:

1. TypeScript check.
2. ESLint.
3. Production build.
4. Responsive checks at required widths.
5. Keyboard and screen-reader checks.
6. Metadata/sitemap/robots/JSON-LD validation.
7. Lighthouse/performance audit.
8. Final content and licensing review.

---

## 18. Decision records

### ADR-001 — Use the App Router

**Decision:** Use Next.js App Router.
**Reason:** Server Components, route-level metadata, built-in sitemap/robots support, and a clear path to future routes.
**Trade-off:** Requires discipline around client boundaries; not every component should be a Client Component.

### ADR-002 — Local typed content, no CMS

**Decision:** Start with local TypeScript content modules.
**Reason:** A single landing page does not justify a CMS or API. Typed content is fast, reviewable, and easy to replace later.
**Trade-off:** Content edits require code changes until a CMS is explicitly approved.

### ADR-003 — CSS-first motion

**Decision:** Prefer CSS transitions; use Framer Motion only for justified orchestration.
**Reason:** Keeps the client bundle small and the interaction model simple.
**Trade-off:** Complex gesture or layout animations may need Framer Motion later.

### ADR-004 — No property detail routes initially

**Decision:** Do not create `/stays/[slug]` unless approved.
**Reason:** A landing page should not link to unbuilt pages or imply booking inventory.
**Trade-off:** Property actions must be limited to in-page exploration or an honest enquiry path.

### ADR-005 — No dark theme in v1

**Decision:** Ship a single warm light theme.
**Reason:** The brand direction is ivory/forest; a second theme adds contrast and maintenance risk without a product requirement.
**Trade-off:** A future dark theme requires a token and contrast review.

### ADR-006 — One primary action per view

**Decision:** Limit each viewport to one primary CTA.
**Reason:** Protects hierarchy and avoids marketplace-style pressure.
**Trade-off:** Some secondary actions must be quieter text links.

---

## 19. Non-goals

Do not implement:

- Booking, payments, availability calendars, or reservation flows.
- User accounts, saved properties, or personalized recommendations.
- A CMS, database, API layer, or server actions that mutate data.
- Chatbots, AI-generated content, or AI search.
- Multi-language support unless explicitly approved.
- A design-system package or Storybook.
- Property detail pages, journal, or legal pages unless approved.
- Analytics, tracking pixels, or marketing automation by default.
- Complex carousel/gallery libraries without approval.

---

## 20. Approval checklist

Before implementation, the Frontend Architect must confirm:

- [ ] Stack versions and package manager are verified.
- [ ] The route set is minimal and all links resolve.
- [ ] The content model contains no fabricated commercial data.
- [ ] Server/client boundaries are documented.
- [ ] Image strategy and LCP candidate are identified.
- [ ] Metadata, canonical, sitemap, robots, and JSON-LD plan are accurate.
- [ ] Accessibility landmarks and interaction patterns are defined.
- [ ] Performance budgets are stated.
- [ ] Dependencies are justified and approved.
- [ ] Verification commands are known from the actual project scripts.
- [ ] The plan is presented to the user and explicitly approved.
