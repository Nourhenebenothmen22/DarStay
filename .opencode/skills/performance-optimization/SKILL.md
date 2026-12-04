---
name: Performance Optimization
description: Use for DarStay Core Web Vitals, LCP, INP, CLS, JavaScript reduction, server rendering, lazy loading, font optimization, bundle analysis, and Lighthouse auditing.
---

# Performance Optimization

## Purpose

Make DarStay feel fast and stable, especially on mobile. Performance is part of the premium experience: a beautiful page that shifts, stalls, or blocks input feels unfinished.

This skill covers Core Web Vitals, rendering strategy, JavaScript budgets, images, fonts, third-party scripts, and measurement.

## When to use

Use this skill when:

- Planning the rendering strategy or client/server boundaries.
- Adding JavaScript, animation, fonts, images, or third-party scripts.
- Investigating slow LCP, poor INP, or layout shift.
- Running Lighthouse or browser performance audits.
- Reviewing a page before release.
- Deciding whether a library or effect is worth its cost.

Pair with `image-optimization`, `nextjs-architecture`, and `testing-and-validation`.

## Required workflow

1. **Read the constraints.** Read `AGENTS.md`, `docs/PROJECT_ARCHITECTURE.md`, and the approved performance plan. For the initial implementation, this skill is part of the full 13-skill review.
2. **Establish a baseline.** Measure the current page with Lighthouse (mobile and desktop) or an equivalent tool. Record the environment.
3. **Identify the LCP element.** It is usually the hero image or headline. Decide how it will load.
4. **Set budgets.** State targets for LCP, INP, CLS, initial JS, image weight, and font weight. Base them on measurement, not guesses.
5. **Audit the critical path.** Server render, CSS, fonts, hero media, and client JavaScript.
6. **Reduce before optimizing.** Remove unneeded client components, libraries, effects, and third-party scripts.
7. **Fix the largest cause first.** Do not micro-optimize while a structural issue remains.
8. **Measure again.** Compare against the baseline. Record actual numbers.
9. **Guard against regressions.** Add build/CI checks if the project has them; do not invent tooling.
10. **Report.** State metrics, environment, changes, and remaining risks.

## Principles

### Measure, do not guess

Performance claims require measurement. Record the tool, device profile, network throttling, and date. “Feels fast” is not evidence.

### Server-first, static by default

Server-rendered HTML and static generation reduce client work. Do not ship a client-rendered page for content that can be rendered on the server.

### JavaScript is the most expensive asset

Every kilobyte of JS must be parsed, compiled, and executed. Prefer CSS, native HTML, and Server Components. Add client components only for real interaction.

### The LCP image is critical

The largest above-the-fold image must load early, at the right size, without lazy loading. Do not mark multiple images priority.

### Fonts are part of the critical path

Use `next/font`, subset, `display: swap`, and fallback metrics. Avoid layout shift and unused weights.

### Stability is speed

CLS makes a fast page feel broken. Reserve space for images, fonts, embeds, and dynamic content.

### Interaction responsiveness matters

INP is about the user’s experience after input. Avoid long tasks, excessive re-renders, and heavy synchronous work in event handlers.

### Third parties are a cost

Every external script adds network, execution, privacy, and reliability risk. Prefer none. Justify any addition.

## Practical guidelines

### Core Web Vitals targets

Aim for “good” on a representative mobile profile:

- **LCP** ≤ 2.5s
- **INP** ≤ 200ms
- **CLS** ≤ 0.1

These are targets, not guarantees. Measure the actual page.

### Rendering

- Use Server Components for content and layout.
- Keep client islands small and leaf-level.
- Do not mark the page `"use client"`.
- Avoid `force-dynamic`, runtime data fetching, and unnecessary revalidation.
- Avoid hydration mismatches; they cause client re-renders and warnings.
- Keep the DOM lean; remove wrapper components that add no value.

### LCP

- Identify the LCP element with Lighthouse or DevTools.
- For a hero image:
  - Use `next/image` with `priority`.
  - Set `sizes="100vw"` for a true full-bleed hero.
  - Provide a correctly sized source; do not serve a 4000px image to a phone.
  - Use `fetchPriority="high"` only if the framework version supports it and it is the true LCP image.
  - Do not lazy-load it.
- For a text LCP:
  - Ensure fonts load without blocking.
  - Avoid opacity/transform entrance animations that delay paint.
  - Do not hide the headline until JS loads.
- Preconnect only to origins actually used; avoid unnecessary preconnects.

### INP

- Keep event handlers small.
- Avoid heavy synchronous work on click/input.
- Debounce only when necessary; do not make input feel laggy.
- Use `startTransition`/`useDeferredValue` only when there is a measured benefit and the interaction remains clear.
- Avoid re-rendering large lists on every keystroke.
- Use CSS for simple hover/focus transitions.
- Do not animate layout properties.
- Profile long tasks in DevTools.

### CLS

- Set width/height or aspect ratio on images.
- Reserve space for fonts with `next/font` fallback metrics.
- Avoid inserting banners, cookie notices, or dynamic content above existing content without reserved space.
- Do not animate layout properties.
- Ensure the mobile menu does not shift the page when it opens; lock scroll without changing width.
- Use stable dimensions for buttons, galleries, and cards.

### JavaScript

- Prefer Server Components; do not ship content logic to the client.
- Avoid large libraries for small interactions.
- Import only the modules/icons you use.
- Use dynamic import for below-the-fold or interaction-only components when it measurably helps.
- Do not add a state manager for a single filter.
- Do not add Framer Motion for CSS-able transitions.
- Analyze the bundle if a build analyzer is available; do not add one without approval.
- Keep polyfills to what the supported browsers require.

### Fonts

- Use `next/font` with local or self-hosted fonts.
- Subset to Latin (and other required scripts).
- Load only used weights.
- Use `display: swap`.
- Expose CSS variables; avoid layout shift with fallback metrics.
- Do not load fonts via a render-blocking third-party request.
- Do not preload every font file.

### Images

- Follow `image-optimization`.
- Use modern formats, correct dimensions, and responsive `sizes`.
- Lazy-load below-the-fold images.
- Avoid huge source files and unnecessary art direction variants.
- Use a poster image instead of autoplaying video; avoid video backgrounds by default.

### CSS

- Keep global CSS small.
- Avoid unused CSS and heavy frameworks beyond the approved Tailwind setup.
- Prefer transform/opacity for animation.
- Avoid large `box-shadow`/`filter` effects on scrolling elements.
- Do not use `@import` for critical CSS.

### Third-party scripts

- Default to none.
- If analytics is approved, use a privacy-conscious, lightweight implementation with consent.
- Load non-critical scripts after interaction or idle, if possible.
- Do not add chat widgets, heatmaps, or marketing tags without approval.
- Audit the performance and privacy cost.

### Caching and delivery

- Use the hosting platform’s static asset caching.
- Do not add custom caching headers without understanding the deployment.
- Ensure images and fonts have long-lived caching where appropriate.
- Verify compression (Brotli/gzip) in production.

### Measurement

- Use Lighthouse mobile with throttling.
- Use Chrome DevTools Performance and Network panels.
- Use WebPageTest if available for real-world conditions.
- Record LCP, INP, CLS, TBT, and total bytes.
- Test the production build, not only the dev server.
- Note that local Lighthouse scores vary; report the environment and avoid overclaiming.

## Common mistakes to avoid

- Marking the whole page as a Client Component.
- Multiple `priority` images.
- Lazy-loading the hero image.
- Serving oversized images or missing `sizes`.
- Layout shift from images, fonts, or injected banners.
- Loading unused font weights or third-party fonts.
- Shipping Framer Motion for simple hover effects.
- Adding analytics/chat scripts by default.
- Animating `width`, `height`, `top`, or `left`.
- Long tasks in search/filter handlers.
- Blocking the main thread with large JSON or synchronous work.
- Optimizing a detail before fixing the LCP.
- Claiming a Lighthouse score without running it.
- Testing only on a fast local machine.

## Quality checklist

- [ ] Baseline and post-change metrics were measured.
- [ ] LCP element is identified and loads early.
- [ ] Only one image is prioritized; below-the-fold media is lazy.
- [ ] Images have dimensions and responsive `sizes`.
- [ ] Fonts are subset, swapped, and loaded via `next/font`.
- [ ] Client JavaScript is minimal and justified.
- [ ] No unnecessary third-party scripts.
- [ ] No layout shift from images, fonts, menus, or dynamic content.
- [ ] INP-sensitive interactions are lightweight.
- [ ] The production build was measured, not just dev.
- [ ] LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 on the chosen profile (or deviations are documented).
- [ ] Remaining performance risks are reported with evidence.

## Expected deliverables

- A performance baseline with tool, profile, and date.
- A budget for LCP, INP, CLS, JS, images, and fonts.
- An LCP plan and implementation.
- A list of client islands and their justification.
- Font and image optimization decisions.
- Before/after measurements.
- A verification report with actual results and remaining risks.
