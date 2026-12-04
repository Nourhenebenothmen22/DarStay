---
name: Next.js Architecture
description: Use for DarStay Next.js App Router structure, Server and Client Component boundaries, routing, metadata, rendering strategy, TypeScript conventions, and maintainability.
---

# Next.js Architecture

## Purpose

Define a small, correct, maintainable Next.js architecture for DarStay’s landing page. The architecture should make the premium experience fast by default, keep client JavaScript minimal, and leave a clean path for future content without over-engineering.

This skill covers the App Router, Server Components, Client Components, routing, data flow, metadata, styles, images, and project structure.

## When to use

Use this skill when:

- Scaffolding the project or defining the file structure.
- Deciding whether a component should be a Server or Client Component.
- Adding a route, layout, metadata, sitemap, or robots file.
- Structuring content, types, and data flow.
- Reviewing architecture for maintainability or performance.
- Integrating metadata, JSON-LD, fonts, or images.

Pair with `code-quality`, `performance-optimization`, `technical-seo`, and `testing-and-validation`.

## Required workflow

1. **Read the constraints.** Read `AGENTS.md`, `docs/PROJECT_ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, and the approved plan. For the initial implementation, this skill is part of the full 13-skill review.
2. **Verify the actual stack.** Check `package.json`, Next.js version, React version, TypeScript config, Tailwind version, and scripts. Do not assume APIs.
3. **Define the route set.** Keep it minimal: the landing page plus generated sitemap/robots. Add routes only when approved.
4. **Define content boundaries.** Decide what is static content, typed data, and presentation.
5. **Choose rendering.** Default to static generation and Server Components. Identify the true LCP image and any client islands.
6. **Define component boundaries.** Mark only the leaves that need browser state or effects as Client Components.
7. **Plan metadata and SEO.** Metadata, canonical, OG, sitemap, robots, and JSON-LD belong in the architecture.
8. **Plan images and fonts.** Use `next/image` and `next/font`; define sizes, dimensions, and priority.
9. **Plan states.** Empty, error, loading, and not-found only where they can actually occur.
10. **Implement incrementally.** Verify build, types, and behavior after each boundary change.
11. **Review.** Check for unnecessary client JavaScript, duplicated content, and speculative abstraction.

## Principles

### Server-first

The page has no user-specific data. Render it on the server. Client Components are for interaction, not for layout or content.

### Static by default

Do not introduce runtime data fetching, dynamic rendering, or server actions without a real need. A landing page should build to static HTML.

### Small client islands

Keep `"use client"` at the leaves. A mobile menu or search filter should not force the entire page into the client bundle.

### Explicit boundaries

Document which components are server/client and why. Keep serializable props across the boundary.

### Content separate from presentation

Typed content modules feed presentational components. Do not hardcode copy in five places.

### Types are contracts

Use precise types for content, metadata, and component props. No `any`. Validate at boundaries if data ever becomes external.

### Minimal dependencies

Native APIs and existing packages first. Every dependency must justify its bundle and maintenance cost.

### Accessible structure

Semantic landmarks, heading order, and focus behavior are architectural decisions, not component afterthoughts.

## Practical guidelines

### Project structure

Use the structure in `docs/PROJECT_ARCHITECTURE.md` as a starting point. Choose either `src/app` or `app` and stay consistent. Suggested boundaries:

```text
src/
  app/          routes, layout, global styles, metadata
  components/   layout, navigation, discovery, stays, editorial, ui, seo
  content/      typed site/stay/collection data
  lib/          metadata, structured data, shared utilities
  types/        shared types
public/
  images/
```

Do not create empty folders or a component library before it is needed.

### App Router

- `app/layout.tsx` owns the document shell, fonts, global styles, skip link, header/footer if global, and default metadata.
- `app/page.tsx` owns the landing page composition.
- `app/sitemap.ts` and `app/robots.ts` generate those files from real routes.
- `app/not-found.tsx` only if a route can actually 404.
- Do not add route groups, parallel routes, intercepting routes, or middleware for a single landing page.
- Do not add API route handlers unless a real, approved need exists.

### Server Components

Default to Server Components for:

- Layout, header, footer, sections, property presentations.
- Content lists and editorial copy.
- Metadata and JSON-LD.
- Any component that does not need state, effects, or event handlers.

Do not add `"use client"` to a parent “just in case.” It forces the entire subtree into the client bundle.

### Client Components

Use `"use client"` only for:

- Mobile navigation open/close, focus trap, escape handling.
- Search/filter state, if approved.
- A gallery or carousel, if explicitly approved.
- A form with client-side validation, if approved.
- A Framer Motion interaction that cannot be done with CSS.

Keep the client component focused. Pass serializable data; do not pass functions.

### Data flow

- Local typed content modules are the source of truth.
- Import content into Server Components.
- If filtering is client-side, serialize the minimal fields needed and keep the initial list server-rendered.
- Do not fetch the same content from an API.
- Do not add a state manager for a single filter.
- Do not use `useEffect` to load content that could be rendered on the server.

### Rendering and caching

- Prefer static generation.
- Do not set `dynamic = "force-dynamic"`.
- Do not add `revalidate` unless content actually changes at runtime.
- Do not use `unstable_cache` or data-fetching layers without a measured need.
- If the project later adds a CMS, revisit caching deliberately.

### Metadata

- Use the Metadata API in `layout.tsx` and `page.tsx`.
- Centralize defaults in `content/site.ts`.
- Set `metadataBase` only with a confirmed production URL.
- Use a title template only if multiple routes exist.
- Provide canonical, Open Graph, and Twitter metadata.
- Keep metadata consistent with visible content.
- Do not add metadata for unbuilt routes.

### Styling

- Use Tailwind plus CSS variables according to the installed version.
- Keep global CSS to tokens, resets, base type, focus defaults, and reduced-motion rules.
- Avoid runtime class construction that Tailwind cannot detect.
- Do not add CSS-in-JS or a second styling system.
- Follow the design system tokens.

### Fonts

- Use `next/font` for DM Serif Display and DM Sans.
- Expose CSS variables.
- Subset and use `display: swap`.
- Do not load unused weights.
- Verify fallback metrics to reduce layout shift.

### Images

- Use `next/image` for content images.
- Provide dimensions and `sizes`.
- Use `priority` only for the LCP image.
- Lazy-load below the fold.
- Keep source images licensed and appropriately sized.
- Do not use `unoptimized` without a measured reason.

### Errors and states

- Static pages do not need fake runtime error boundaries.
- Handle content missing, image failure, and empty search results deliberately.
- Do not swallow errors with broad `try/catch`.
- Do not create a loading spinner for content that is statically rendered.
- If a future route fetches data, add `loading.tsx` and `error.tsx` only when meaningful.

### Environment

- Do not hardcode the production domain.
- Use documented environment variables for site URL if needed.
- Never expose secrets to client bundles.
- Validate required environment variables at build time with a clear error.

### TypeScript

- Enable `strict`.
- No `any`; use precise types, unions, or `unknown` with validation.
- Type content and component props.
- Avoid type assertions to silence errors.
- Keep types close to their domain (`types/stay.ts`, `types/site.ts`).

## Common mistakes to avoid

- Marking the whole page `"use client"` for one interaction.
- Fetching local content in a Client Component.
- Duplicating content in server and client trees.
- Adding API routes, middleware, or server actions for a static landing page.
- Using `force-dynamic` or unnecessary revalidation.
- Creating dynamic routes with no content.
- Hardcoding metadata URLs or domains.
- Adding a CMS, state manager, or data library prematurely.
- Building a generic component library instead of the page.
- Using `any` or unsafe type assertions.
- Assuming Next.js APIs without checking the installed version.
- Letting design-system values drift into raw CSS.
- Ignoring the client bundle impact of Framer Motion or other libraries.
- Creating empty scaffolding that is never used.

## Quality checklist

- [ ] Stack versions and scripts are verified.
- [ ] The route set is minimal and every link resolves.
- [ ] Server Components are the default.
- [ ] Every Client Component has a clear justification.
- [ ] Client islands are leaf-level and receive serializable props.
- [ ] The page is statically renderable.
- [ ] Content is typed and separated from presentation.
- [ ] Metadata, canonical, OG, sitemap, and robots are planned.
- [ ] Fonts and images use the Next.js pipelines.
- [ ] Empty/error/loading states exist only where meaningful.
- [ ] No unnecessary routes, API handlers, middleware, or dependencies.
- [ ] TypeScript is strict and free of `any`.
- [ ] The architecture matches the approved plan and design system.
- [ ] The production build passes.

## Expected deliverables

- A route map and file structure.
- A server/client boundary table with justifications.
- A content and type model.
- A rendering and caching strategy.
- A metadata, sitemap, robots, and JSON-LD plan.
- A font and image plan.
- A dependency list with rationale.
- Verification results for typecheck, lint, and build.
- A short architecture note listing deviations from the approved plan.
