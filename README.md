# DarStay

**Find a place that feels like yours.**

DarStay is a front-end showcase for a small, curated collection of Mediterranean stays. It is a single editorial landing page, not a booking platform: there is no inventory, availability, pricing, account, or backend.

## Stack

- Next.js 16.5.0 (App Router, static prerender)
- React 19.3.1
- TypeScript 5, strict
- Tailwind CSS 4.3.3 (CSS-first tokens, `@tailwindcss/turbopack`)
- `next/font` with DM Serif Display and DM Sans
- `next/image` with local AVIF/WebP delivery
- Lucide React icons
- Playwright + axe-core and Lighthouse used for validation (run outside this package)

Tested with Node 22.23.3 and npm 11.21.1.

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build (static `/`) |
| `npm run start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint with Next core-web-vitals and TypeScript |

## Environment

`NEXT_PUBLIC_SITE_URL` is optional. Set it to a confirmed HTTPS origin before deploying if you want canonical URLs, absolute Open Graph image URLs, `sitemap.xml` entries, and `WebSite` JSON-LD:

```bash
NEXT_PUBLIC_SITE_URL=https://example.com npm run build
```

Without a valid HTTPS value, the build deliberately omits `metadataBase`, canonical links, absolute social URLs, sitemap entries, and JSON-LD rather than publishing a placeholder or localhost origin.

## Structure

```text
src/app/                 layout, page composition, metadata routes, icon
src/components/layout/   header, footer, container, section, mobile navigation
src/components/discovery/ search, filters, results, destination links, state
src/components/sections/ hero and editorial sections
src/components/ui/       button and field primitives
src/content/             typed stays, destinations, site copy, credits
src/lib/                 filtering, dates, metadata, structured data
src/types/               stay and destination models
public/images/           licensed photography and the generated OG image
docs/                    brand, design system, architecture, SEO and validation
```

## Content status

The stays are illustrative and clearly labelled as a design showcase. No ratings, reviews, prices, availability, testimonials, or real business claims are presented. Photography is from Unsplash under the Unsplash License and credited in the footer.

## Validation

See [`docs/IMPLEMENTATION_REPORT.md`](docs/IMPLEMENTATION_REPORT.md) for commands, Lighthouse results, accessibility checks, budgets, screenshots, and residual risks.
