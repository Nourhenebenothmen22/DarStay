---
name: Technical SEO
description: Use for DarStay Next.js metadata, canonical URLs, sitemap, robots.txt, Open Graph, Twitter cards, structured data, JSON-LD, crawlability, and indexability.
---

# Technical SEO

## Purpose

Implement the technical layer that makes DarStay crawlable, indexable, understandable, and accurately represented in search and social previews. This skill covers metadata, canonical URLs, sitemaps, robots, Open Graph, Twitter cards, JSON-LD, and indexability.

It complements `seo-optimization`, which covers intent, keywords, content, and on-page copy.

## When to use

Use this skill when:

- Implementing or reviewing metadata in Next.js.
- Setting canonical URLs, `metadataBase`, or Open Graph/Twitter tags.
- Generating `sitemap.xml` and `robots.txt`.
- Adding or reviewing JSON-LD structured data.
- Auditing crawlability, indexability, status codes, or redirects.
- Preparing a launch or SEO validation.

Pair with `seo-optimization`, `nextjs-architecture`, `performance-optimization`, and `testing-and-validation`.

## Required workflow

1. **Read the strategy.** Read `AGENTS.md`, `docs/SEO_STRATEGY.md`, `docs/PROJECT_ARCHITECTURE.md`, and the approved route plan. For the initial implementation, this skill is part of the full 13-skill review.
2. **Confirm the domain and ownership.** Do not guess the production URL, legal entity, or social handles. If unknown, leave a documented placeholder and do not ship it.
3. **Map real routes.** List every indexable route and every non-indexable utility route. Do not create metadata for routes that do not exist.
4. **Implement metadata.** Use the Next.js Metadata API for title, description, canonical, Open Graph, Twitter, and icons.
5. **Generate sitemap and robots.** Include only canonical, indexable, 200-status pages.
6. **Add structured data only for true content.** Use a typed helper; validate the result.
7. **Check crawlability.** Ensure primary content is server-rendered and assets are not blocked.
8. **Validate.** Inspect the rendered head, sitemap, robots, status codes, canonical, OG image, and JSON-LD.
9. **Report.** Record actual outputs and any unverified items.
10. **Revisit after launch.** Verify indexing and fix errors with evidence.

## Principles

### Accuracy over completeness

A smaller set of true metadata and structured data is better than a large set of invented claims. Do not mark up ratings, reviews, prices, availability, or business details that do not exist.

### Canonical clarity

Every indexable page should have one preferred URL. Avoid conflicting canonical, `noindex`, and sitemap signals.

### Crawlable by default

Primary content should be in the server-rendered HTML. Do not require client JavaScript to see the page’s core copy, headings, or links.

### Stable, absolute URLs

Canonical, Open Graph, sitemap, and robots URLs should be absolute and consistent (HTTPS, preferred host, trailing-slash policy).

### No duplicate or thin routes

Do not create keyword variants, location pages, or filtered states that duplicate the landing page. Canonicalize or noindex deliberately.

### Validation is evidence

Do not claim metadata is correct because the code compiles. Inspect the rendered output and validate structured data.

## Practical guidelines

### Metadata in Next.js

- Use `export const metadata` or `generateMetadata` according to the route. For a static landing page, static metadata is sufficient.
- Set `metadataBase` only after the production domain is confirmed.
- Provide:
  - `title`
  - `description`
  - `alternates.canonical`
  - `openGraph` (title, description, URL, site name, images, type, locale)
  - `twitter` (card, title, description, images)
  - `icons`
- Use a title template only when multiple routes exist.
- Do not set `robots: { index: false }` on the primary page.
- Do not add `keywords` meta as a ranking tactic; it is ignored by major engines and can look spammy.
- Keep metadata consistent with the visible page.

### Canonical URLs

- Use a self-referencing canonical for each indexable page.
- Use the confirmed production host and protocol.
- Decide on `www` vs non-`www` and trailing slashes, then be consistent.
- Canonicalize filtered/query states to the clean page unless the filtered content is genuinely distinct, server-rendered, and worth indexing.
- Do not canonicalize to a placeholder domain.
- Do not canonicalize a page to a different topic.

### Open Graph and Twitter

- `og:image` should be 1200×630, licensed, and legible at small sizes.
- Include `og:image:alt` when supported.
- Use `summary_large_image` for Twitter when the image supports it.
- Ensure the preview title/description match the page.
- Validate with a preview tool where available.
- Do not use a broken or placeholder image at launch.

### Sitemap

- Generate from the real route list.
- Include only canonical, indexable, 200-status URLs.
- Do not include `/sitemap.xml` or `/robots.txt`.
- Use accurate `lastModified` values only if maintained; do not fabricate freshness.
- Keep URLs absolute.
- Update the sitemap when routes change.

### Robots

- Allow crawling of the page and the assets required to render it.
- Do not block CSS, JS, or images.
- Reference the absolute sitemap URL.
- Disallow only genuinely private paths. This project should have none.
- Use `noindex` for pages that must not appear in search; do not rely on `robots.txt` alone.
- Do not block search engines from the landing page.

### Structured data / JSON-LD

Use only types that accurately describe the implemented page:

- `WebSite` — name, URL, description, `inLanguage`.
- `Organization` — only with a confirmed legal/brand name, URL, and logo. Do not invent contact details.
- `CollectionPage` — if the page is genuinely a curated collection.
- `ItemList` — only if the listed items are real entities with valid URLs or accurate descriptions. Do not fabricate property URLs.
- `BreadcrumbList` — only with visible breadcrumbs.
- `FAQPage` — only with a visible, accurate FAQ.

Do not add:

- `AggregateRating`, `Rating`, `Review` without real reviews.
- `Offer`, `price`, `priceRange`, or `availability` without real commercial data.
- `LodgingBusiness` details, star ratings, awards, or certifications that are not true.
- `SearchAction` unless a real site search endpoint exists.
- `Event` unless a real event exists.
- `Person` claims about real people without consent/accuracy.

Implementation rules:

- Build JSON-LD in one typed helper.
- Keep it server-rendered.
- Serialize safely; do not inject untrusted strings.
- Ensure it matches the visible page.
- Validate with the Rich Results Test and Schema.org validator.
- Record the validation result.

### Crawlability and indexability

- Primary content must be present without client JavaScript.
- Use semantic HTML and real links.
- Avoid client-side-only route transitions for primary navigation.
- Ensure 200 status for the landing page; no accidental 404/500.
- Use 301 redirects for permanent URL changes; avoid chains.
- Do not use `noindex` and canonical to conflicting URLs.
- Check that the page is not blocked by authentication, a paywall, or a misconfigured robots file.
- Ensure the site is served over HTTPS in production.

### Images and media

- Provide an OG image with a stable URL.
- Use descriptive image alt text (see `seo-optimization`).
- Ensure image URLs in metadata are absolute.
- Do not lazily load the OG image in a way that prevents preview crawlers from finding it.
- Provide image dimensions where relevant.

### Performance and indexing

- Primary content must render fast and without layout shift.
- Avoid render-blocking third-party scripts.
- Ensure the page works on mobile.
- Core Web Vitals are part of search quality; measure them.

### Environment and configuration

- Use an environment variable for the site URL if needed, with validation.
- Do not expose secrets.
- Do not hardcode staging URLs into production metadata.
- Document required environment variables.

## Common mistakes to avoid

- Hardcoding a placeholder domain in canonical or OG tags.
- Multiple canonical URLs or conflicting canonical/noindex.
- Sitemap entries for unbuilt, redirected, or noindex pages.
- Blocking CSS/JS/images in robots.txt.
- `og:image` that is missing, broken, or 404.
- Adding `AggregateRating` or `Review` markup without real reviews.
- Adding `Offer`/`availability` markup without real booking data.
- Adding `FAQPage` for invisible or invented FAQs.
- Adding `SearchAction` for a search that does not exist.
- Client-rendering the primary content so crawlers see an empty shell.
- Duplicate title/description across pages.
- Using `keywords` meta as a strategy.
- Claiming rich results without validation.
- Forgetting to update the sitemap when routes change.

## Quality checklist

- [ ] Production domain and canonical host are confirmed.
- [ ] Every indexable route has a unique title and description.
- [ ] Canonical is self-referencing and absolute.
- [ ] Open Graph and Twitter tags are complete and use a real image.
- [ ] Sitemap includes only canonical, indexable, 200-status routes.
- [ ] Robots allows crawling and references the sitemap.
- [ ] Primary content is server-rendered and crawlable.
- [ ] JSON-LD matches visible content and validates.
- [ ] No fabricated ratings, reviews, prices, availability, or business claims.
- [ ] Status codes and redirects are correct.
- [ ] Metadata is consistent across the rendered head and the page.
- [ ] Validation tools/results are recorded.
- [ ] The sitemap is updated when routes change.

## Expected deliverables

- Implemented metadata with canonical, OG, and Twitter tags.
- Generated sitemap and robots files based on real routes.
- Accurate JSON-LD (or a documented decision to omit it).
- A rendered-head inspection and validation report.
- A list of any placeholders that must be replaced before launch.
- Actual validation results, not assumptions.
