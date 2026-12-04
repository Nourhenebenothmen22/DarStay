# DarStay — Project Instructions

These instructions are persistent, repository-wide guidance for OpenCode. They are loaded at the start of a project session. If a session begins without this file in context, read it in full before doing any work.

**Project:** DarStay
**Tagline:** “Find a place that feels like yours.”
**Current phase:** Design and project configuration. The landing page has **not** been implemented.
**Repository baseline:** At configuration time the repository contained no application code, package manifest, or existing OpenCode configuration. Re-verify this before planning implementation; do not assume files exist.

---

## 1. Project identity and objectives

DarStay is a premium accommodation discovery landing page for holiday homes, guesthouses, villas, boutique stays, countryside properties, coastal accommodation, and unique travel experiences.

It is a **front-end showcase**, not a booking platform. The experience should feel like a real Mediterranean hospitality brand designed by an experienced product and front-end team: editorial, calm, tactile, confident, and commercially credible.

Primary objectives:

1. Establish a distinctive, original visual identity that does not read as an AI-generated template or an Airbnb clone.
2. Help a visitor understand the DarStay proposition and browse a curated selection of stays.
3. Provide a clear, low-friction path from inspiration to enquiry or exploration using front-end-only interactions.
4. Meet WCAG 2.2 AA, strong Core Web Vitals, and technical SEO fundamentals.
5. Remain maintainable, typed, responsive, and easy to extend with real content later.

Success is not “more sections” or “more animation.” Success is a coherent, premium, usable page that feels intentional at every viewport.

---

## 2. Mandatory pre-implementation protocol

Before performing **any implementation task** — including the first page, a new section, a component, a styling change, or a dependency addition — the coding agent MUST:

1. **Read this file (`AGENTS.md`) entirely.**
2. **Read all role definitions relevant to the task.** For the initial website implementation, read all eight files in `.opencode/roles/` entirely.
3. **Load every relevant skill in full.** For the initial website implementation, load all thirteen skills in `.opencode/skills/` using the `skill` tool with the exact IDs listed in Appendix B. Read the complete `SKILL.md` body and any supporting file that the skill explicitly requires.
4. **Read the relevant documentation in `docs/`**, including `BRAND_GUIDELINES.md`, `DESIGN_SYSTEM.md`, `PROJECT_ARCHITECTURE.md`, `SEO_STRATEGY.md`, and `IMPLEMENTATION_WORKFLOW.md` for the initial implementation.
5. **Inspect the existing codebase** and repository state: files, package manager, scripts, configuration, assets, Git status, and nearby conventions.
6. **Audit the current project** against the requirements in this file and in the loaded skills.
7. **Prepare a clear implementation plan** with scope, files, component boundaries, risks, verification commands, and explicit assumptions.
8. **Identify ambiguities and ask focused questions** where a decision would materially change the result. Do not invent product requirements, business claims, content, testimonials, ratings, availability, or pricing.
9. **Wait for explicit user approval** before implementing substantial changes. Approval of a plan is required before the initial implementation and before any new page, major section, dependency, or architectural change.

### Initial implementation gate

For DarStay’s first website implementation, **all eight roles and all thirteen skills must be reviewed before coding begins.** The agent must be able to state which files it actually read and which skill IDs it actually loaded. Reading a skill’s description from the available-skills list does **not** count as reading the skill.

Required review set:

| Category | Required files |
| --- | --- |
| Roles (8) | `.opencode/roles/creative-director.md`, `ui-ux-designer.md`, `frontend-architect.md`, `frontend-developer.md`, `seo-specialist.md`, `performance-engineer.md`, `accessibility-specialist.md`, `qa-engineer.md` |
| Skills (13) | `frontend-design`, `ui-ux-design`, `design-system`, `nextjs-architecture`, `responsive-design`, `interaction-design`, `accessibility`, `seo-optimization`, `technical-seo`, `performance-optimization`, `image-optimization`, `code-quality`, `testing-and-validation` |
| Documentation (5) | `docs/BRAND_GUIDELINES.md`, `docs/DESIGN_SYSTEM.md`, `docs/PROJECT_ARCHITECTURE.md`, `docs/SEO_STRATEGY.md`, `docs/IMPLEMENTATION_WORKFLOW.md` |

### Evidence and honesty rules

- Never claim to have read a file or loaded a skill unless you actually inspected it in the current session.
- Never fabricate command output, test results, Lighthouse scores, contrast ratios, search volumes, benchmarks, or security findings.
- If a file, script, dependency, or tool is missing, say so. Do not fill gaps with invented facts.
- Distinguish confirmed facts, assumptions, recommendations, and unresolved questions.
- If you cannot run a check, report the blocker and the next verification step.

---

## 3. Product scope

### In scope

- A single, polished landing page (with supporting legal or utility routes only if the approved plan justifies them).
- Editorial hero and brand introduction.
- A curated property-discovery experience using local, typed content.
- Category or collection browsing (for example villas, guesthouses, countryside, coastal).
- A front-end search/filter experience over local content if it improves discovery.
- Property presentation patterns that avoid repetitive card grids.
- Storytelling sections: destination, design ethos, how DarStay curates, enquiry call-to-action.
- Responsive navigation, including an accessible mobile menu.
- SEO metadata, Open Graph, canonical URL, sitemap, robots, and accurate structured data.
- Performance, accessibility, and quality validation.

### Explicitly out of scope

- Real bookings, payments, availability, calendars, or reservation management.
- Authentication, user accounts, dashboards, or saved trips.
- Databases, server actions that mutate data, or backend services.
- AI features, chatbots, recommendations engines, or generated copy at runtime.
- Complex CMS integration, unless the user explicitly approves it later.
- Fake ratings, reviews, testimonials, scarcity messaging, prices, or availability.
- Copying Airbnb’s layout, visual language, or interaction model.
- Unrequested pages, features, dependencies, or speculative abstractions.

Content may be illustrative for a portfolio piece, but it must not imply real bookable inventory or verified business claims. When real brand, property, or contact data is unavailable, use clearly neutral placeholders and flag them for replacement.

---

## 4. Required technology stack

Use the following unless the user explicitly approves a change:

- **Next.js** with the **App Router**.
- **TypeScript** in strict mode.
- **Tailwind CSS** for styling, with brand tokens exposed as CSS custom properties.
- **Custom React components** built for DarStay; do not import a generic UI kit or template.
- **Lucide React** for interface icons, used sparingly and consistently.
- **Framer Motion** only for justified interactions; prefer CSS for simple state transitions.
- **Next.js Image** for all content imagery.
- **React Hook Form + Zod** only if a real form is approved and client-side validation is needed.
- Native browser APIs before new libraries.

Rules:

- Verify the installed versions and the project’s actual scripts before using version-specific APIs.
- Do not add a dependency without a clear, documented reason and user approval for material additions.
- Do not introduce a state manager, animation framework, CSS-in-JS runtime, component library, or data-fetching library by default.
- This is a front-end-only project. Do not add AI integrations, chatbots, authentication, databases, unnecessary APIs, or backend infrastructure.

---

## 5. Source of truth and conflict resolution

When instructions conflict, apply this order:

1. Safety, security, legal, and accessibility obligations.
2. The user’s explicit current request.
3. This `AGENTS.md`.
4. The approved implementation plan and `docs/` documents.
5. The relevant role and skill instructions.
6. Existing project conventions and nearby code.
7. Generic best practices.

If two rules overlap, follow the more specific rule. If two rules genuinely conflict, do not silently choose the easier one. Explain the conflict, choose the safest interpretation, and ask the user when the decision affects product behavior or scope.

Never weaken accessibility, performance, SEO accuracy, or verification requirements to satisfy a visual preference or to finish faster.

---

## 6. Design principles

DarStay must feel **premium, welcoming, authentic, calm, trustworthy, and contemporary**.

1. **Editorial before decorative.** Build hierarchy with typography, scale, whitespace, alignment, and imagery. Do not rely on gradients, glows, glass effects, or animation to create interest.
2. **One clear focal point per view.** Guide the eye deliberately. Avoid competing calls to action and dense card walls.
3. **Warm restraint.** Use the forest green, ivory, and terracotta palette with discipline. Terracotta is an accent, not a dominant surface.
4. **Texture over templates.** Favor natural materials, real photography, generous crops, fine rules, and quiet details. Avoid generic SaaS patterns.
5. **Asymmetry with purpose.** Vary composition and rhythm where content justifies it. Do not alternate layouts mechanically for every row.
6. **Motion explains state.** Interactions should clarify cause and effect, not perform. Respect reduced motion.
7. **Content is part of the design.** Write specific, human, credible copy. Avoid filler superlatives and AI-sounding phrases.
8. **Accessible by construction.** Contrast, focus, semantics, and keyboard behavior are design requirements, not post-processing.
9. **Performance is visual quality.** Fast fonts, stable images, and lean JavaScript are part of the premium feel.
10. **No fake proof.** Do not invent ratings, testimonials, awards, availability, prices, or business claims.

The full visual direction is defined in `docs/BRAND_GUIDELINES.md` and `docs/DESIGN_SYSTEM.md`.

---

## 7. Coding conventions

- Use TypeScript strict mode. Do not introduce `any`; use precise types, discriminated unions, or `unknown` with validation.
- Prefer named exports for components and utilities unless the framework requires a default export.
- Use `PascalCase` for components and types, `camelCase` for variables and functions, and `kebab-case` for file names unless the existing project establishes another convention.
- Keep components focused. A component should have one clear responsibility and a readable surface area.
- Prefer composition over prop-heavy configuration. Avoid boolean-prop explosions; use explicit variants.
- Server Components are the default. Add `"use client"` only when browser state, effects, event handlers, or client-only libraries are genuinely required.
- Keep client boundaries small. Do not mark an entire page as a Client Component to support one interaction.
- Import from the project’s public module boundaries; avoid deep relative-import chains where an alias is configured.
- Keep content data separate from presentation. Typed local content belongs in a dedicated content module, not inline in JSX.
- Do not duplicate logic. Extract a helper or primitive only when the same behavior is genuinely shared.
- Avoid premature abstractions, generic “flex” components, and wrapper layers that add indirection without clarity.
- Handle loading, empty, error, and success states deliberately. Do not hide failures with broad `try/catch` or silent fallbacks.
- Validate untrusted input at boundaries. Front-end validation is usability, not a security boundary.
- Do not hardcode secrets, tokens, personal data, or environment-specific URLs. Use environment configuration and document required variables.
- Keep comments about intent and non-obvious decisions, not a narration of the code.
- Follow the repository’s formatter and linter once they exist. Do not reformat unrelated files.

### Styling conventions

- Use design tokens for color, spacing, typography, radii, borders, shadows, and motion.
- Avoid arbitrary values (`text-[#123456]`, `p-[13px]`) when a token exists.
- Tailwind utilities are preferred for local styling; extract a component or shared class when a pattern repeats.
- Keep responsive behavior readable: mobile-first base styles, then deliberate breakpoint adjustments.
- Do not use `!important` to win styling conflicts. Fix the cascade or component API.
- Do not add global CSS for a single component. Scope styles appropriately.
- Avoid dynamic class-name construction that prevents static extraction by Tailwind.

---

## 8. Component architecture expectations

The approved architecture must make these boundaries explicit:

- **Layout and shell:** header, footer, container, section, skip link, page frame.
- **Navigation:** desktop navigation and a separate, accessible mobile navigation component.
- **Discovery:** search/filter controls and the results presentation; local data only.
- **Property presentation:** a small set of intentional patterns (feature stay, editorial row, stay index/list, mosaic) rather than one universal card.
- **Editorial sections:** brand story, destination/collection story, curation principles, call to action.
- **UI primitives:** button, input, select, badge/label, icon button, link, visually hidden text.
- **SEO and metadata:** centralized site configuration, metadata helpers, JSON-LD builders.
- **Content and types:** typed stay/category/content models separated from components.

Rules:

- Prefer a small number of composable components over a large configuration surface.
- Each interactive primitive must define default, hover, focus-visible, active, disabled, and where relevant loading states.
- Do not build a component library for its own sake. Build only what the page needs.
- Do not duplicate the same property card in five variants. Choose patterns based on content hierarchy.
- Do not couple presentational components to hardcoded page copy. Pass typed content in.
- Keep server/client boundaries visible in the file tree and documented in the plan.

The proposed structure is documented in `docs/PROJECT_ARCHITECTURE.md`; it is a starting point, not a mandate to create empty scaffolding.

---

## 9. Responsive requirements

- Design and implement **mobile-first**.
- Support current stable Chrome, Safari, Firefox, and Edge, plus iOS Safari and Android Chrome on reasonable current devices.
- Verify at minimum: 320px, 375px, 390px, 768px, 1024px, 1280px, 1440px, and a wide desktop.
- No horizontal overflow at any supported width.
- Touch targets must be at least 44×44 CSS pixels where practical, with adequate spacing.
- Mobile navigation must be keyboard accessible, trap focus when modal, close with Escape, and restore focus.
- Typography must remain readable without zooming; body text should not fall below 16px on mobile.
- Images must use responsive `sizes`, correct aspect ratios, and art direction where the composition requires it.
- Do not hide essential content or actions on mobile. Reflow, reorder, or progressively disclose instead.
- Test with long content, missing images, slow connections, and enlarged text.
- Respect safe-area insets for full-bleed and fixed elements.

Detailed rules are in the `responsive-design` skill and `docs/DESIGN_SYSTEM.md`.

---

## 10. Accessibility requirements

Target **WCAG 2.2 AA** as a minimum.

- Use semantic HTML first: landmarks, headings, lists, buttons, links, forms, and native controls.
- Maintain a logical heading hierarchy. Exactly one visible `h1` on the page.
- All interactive elements must be keyboard operable with a visible focus indicator that meets contrast requirements.
- Provide a skip link and a logical tab order.
- Do not use positive `tabindex`. Do not remove focus outlines without an equivalent visible replacement.
- Use buttons for actions and links for navigation. Do not attach click handlers to non-interactive elements.
- Label every form control. Associate errors and help text with `aria-describedby`; use `aria-invalid` where appropriate.
- Announce dynamic search/filter result changes appropriately without being noisy.
- Provide meaningful alternative text for informative images; use empty alt text for purely decorative images.
- Do not use color alone to communicate state. Ensure text and UI component contrast meets WCAG 2.2 AA.
- Support 200% text zoom and reflow at 320 CSS pixels.
- Honor `prefers-reduced-motion`; remove or shorten non-essential motion.
- Modal menus and dialogs must manage focus, Escape, and background interaction correctly.
- Carousels, if approved, must have accessible controls, pause/stop behavior where needed, and a non-carousel fallback.
- Test with keyboard only and at least one screen reader/browser combination where the environment permits. Report what was actually tested.

The `accessibility` skill is the detailed source of truth.

---

## 11. SEO requirements

- Define one clear primary topic for the landing page and support it with specific, human copy.
- Do not keyword-stuff, invent search volumes, or fabricate location/property claims.
- Use a single `h1`; structure sections with descriptive `h2`/`h3` headings.
- Write unique title and meta description values; keep titles readable and avoid truncation in common SERPs.
- Set `metadataBase` and canonical URLs only after the production domain is confirmed.
- Provide Open Graph and Twitter card metadata with an appropriate image.
- Generate `sitemap.xml` and `robots.txt` from the actual route set.
- Use JSON-LD only for content that is genuinely implemented and verifiable. Do not add `AggregateRating`, `Review`, `Offer`, or availability data without real evidence.
- Use descriptive link text; avoid “click here.”
- Give informative images descriptive alt text; do not stuff keywords.
- Ensure the page is crawlable without client-side JavaScript for its primary content.
- Keep SEO claims and structured data consistent with the visible page.

The detailed strategy is in `docs/SEO_STRATEGY.md`, `seo-optimization`, and `technical-seo`.

---

## 12. Performance requirements

Target **Core Web Vitals “good”** on a representative mobile profile:

- **LCP** ≤ 2.5s
- **INP** ≤ 200ms
- **CLS** ≤ 0.1

Additional budgets and rules:

- Keep the initial JavaScript payload lean. Prefer Server Components and CSS.
- Do not ship Framer Motion to sections that only need a CSS transition.
- Lazy-load below-the-fold media and non-critical client components.
- Preload only the hero’s critical image and the fonts actually used above the fold.
- Use `next/font` with `display: swap`, subset fonts, and avoid layout shift.
- Define explicit image dimensions or aspect ratios. Never allow images to shift layout.
- Avoid large background videos. If motion footage is ever approved, provide a reduced-motion/static fallback and a strict poster strategy.
- Audit third-party scripts. Prefer none.
- Measure with Lighthouse and browser performance tools; report actual results, not estimates.
- Optimize after the page works, but do not defer obvious structural performance decisions.

The detailed rules are in `performance-optimization` and `image-optimization`.

---

## 13. Image handling rules

- Use `next/image` for content imagery, with explicit dimensions or a stable aspect ratio.
- Use modern formats (AVIF/WebP) through the image pipeline; keep source assets appropriately sized.
- Provide accurate `sizes` values for responsive layouts.
- Set `priority` only on the true LCP image; lazy-load everything below the fold.
- Do not use `priority` on multiple images in the same viewport.
- Use `object-fit: cover` with intentional focal points; avoid distorting images.
- Provide meaningful alt text for informative images and `alt=""` for decorative images.
- Do not use text baked into images as the only way to convey information.
- Document image source and license. Do not use unlicensed stock or scraped imagery in a deliverable.
- Avoid enormous source files, animated GIFs, and unnecessary image effects.
- Maintain visual stability: reserve space before the image loads.
- If real photography is unavailable, use clearly licensed placeholders and flag them for replacement. Do not present AI-generated imagery as documentary photography of a real property.

---

## 14. Quality assurance requirements

Before declaring work complete:

- `npm`/`pnpm`/`yarn`/`bun` commands must be taken from the actual project scripts; do not assume.
- Run the narrowest relevant checks first, then the full set: typecheck, lint, build, and tests where present.
- Validate responsive behavior at the required widths.
- Validate keyboard navigation, focus order, focus visibility, skip link, and the mobile menu.
- Validate color contrast for all text and interactive states.
- Validate metadata, canonical URL, Open Graph, sitemap, robots, and JSON-LD.
- Validate images: dimensions, `sizes`, priority, alt text, and layout stability.
- Validate reduced motion and 200% zoom.
- Review console errors, hydration warnings, and network failures.
- Do not claim a check passed unless it was executed. Record exact commands and outcomes.
- If a tool cannot run (for example, no browser or no Lighthouse), state the blocker and provide the next verification step.

Definition of done is in Section 16.

---

## 15. Git and file management conventions

- Inspect `git status` and the existing diff before changing files.
- Do not overwrite, revert, or discard user changes.
- Do not run `git reset --hard`, `git clean -fd`, force-push, rewrite history, or destructive database commands without explicit authorization for the exact operation.
- Keep changes scoped. Do not mix unrelated refactors, formatting churn, or dependency upgrades into a feature change.
- Do not commit secrets, `.env` files, credentials, tokens, or personal data.
- Do not create a commit unless the user asks. If asked, review the diff first and use the repository’s commit convention; use Conventional Commits only when the repository uses that convention or the user requests it.
- Name files consistently with the surrounding project. Do not create placeholder scaffolding that is not used.
- Do not modify generated files, lockfiles, or build output manually.
- Ask before adding dependencies, changing the package manager, changing the rendering model, or introducing a migration.
- Keep documentation current when behavior, setup, architecture, or public interfaces change.

---

## 16. Definition of done

A task is complete only when:

- [ ] The approved scope is implemented, with no unapproved features.
- [ ] TypeScript, lint, build, and relevant tests pass — or blockers are explicitly reported.
- [ ] The page works at all required breakpoints with no horizontal overflow.
- [ ] Keyboard, focus, semantics, contrast, and reduced-motion checks pass.
- [ ] Metadata, canonical, Open Graph, sitemap, robots, and structured data are accurate.
- [ ] Images have correct dimensions, `sizes`, loading behavior, and alt text.
- [ ] No console errors or hydration warnings remain.
- [ ] Performance has been measured and material regressions addressed.
- [ ] No fabricated content, ratings, availability, testimonials, or business claims were introduced.
- [ ] Documentation and the plan reflect the final state.
- [ ] Changed files, verification commands, results, and residual risks are reported.

---

## 17. Reporting format

After implementation or review, report concisely:

1. **Summary** — what changed and why.
2. **Files changed** — exact paths.
3. **Decisions and trade-offs** — especially deviations from the plan.
4. **Verification** — exact commands and pass/fail/not-run status.
5. **Remaining risks / follow-ups** — including anything that needs real content, assets, or credentials.
6. **Approval status** — whether the next phase requires user approval.

---

## Appendix A — Role definitions (8)

Canonical role documents live in `.opencode/roles/`. Native OpenCode subagent wrappers live in `.opencode/agents/`.

1. `creative-director` — brand positioning, visual direction, art direction, photography direction, differentiation, brand consistency.
2. `ui-ux-designer` — user experience, page structure, navigation, information architecture, search interface, conversion flow, responsive wireframes.
3. `frontend-architect` — Next.js architecture, project structure, component boundaries, rendering strategy, TypeScript conventions, maintainability.
4. `frontend-developer` — implementation of the approved design, reusable components, responsive development, interactions, functionality, code quality.
5. `seo-specialist` — SEO strategy, content hierarchy, keywords, metadata, on-page SEO, search visibility.
6. `performance-engineer` — Core Web Vitals, image delivery, bundle size, loading and runtime performance, Lighthouse optimization.
7. `accessibility-specialist` — WCAG compliance, keyboard navigation, semantics, screen-reader usability, accessible interactions.
8. `qa-engineer` — functional, responsive, browser, visual, SEO, accessibility, and production-readiness validation.

## Appendix B — Skills (13)

Skills live in `.opencode/skills/<id>/SKILL.md`. Load them by exact ID with the `skill` tool.

| ID | Primary use |
| --- | --- |
| `frontend-design` | Premium visual craft, editorial composition, typography, avoiding generic AI aesthetics |
| `ui-ux-design` | Journeys, information architecture, navigation, search, conversion, usability |
| `design-system` | Tokens, type, spacing, grid, components, consistency, documentation |
| `nextjs-architecture` | App Router, Server/Client boundaries, metadata, routing, maintainability |
| `responsive-design` | Mobile-first layouts, breakpoints, mobile navigation, touch targets |
| `interaction-design` | Micro-interactions, galleries, search behavior, motion, reduced motion |
| `accessibility` | WCAG 2.2 AA, semantics, keyboard, focus, forms, screen readers |
| `seo-optimization` | Search intent, keywords, content hierarchy, on-page copy, internal links |
| `technical-seo` | Metadata API, canonicals, sitemap, robots, OG, JSON-LD, crawlability |
| `performance-optimization` | Core Web Vitals, bundles, rendering, fonts, Lighthouse |
| `image-optimization` | Next Image, formats, sizes, compression, priority, CLS |
| `code-quality` | TypeScript strictness, naming, separation, maintainability, error handling |
| `testing-and-validation` | Build, types, lint, responsive, browser, a11y, SEO, performance checks |

## Appendix C — Role-to-skill matrix

| Role | Primary skills | Supporting skills |
| --- | --- | --- |
| Creative Director | frontend-design, design-system, ui-ux-design | image-optimization, interaction-design, accessibility, seo-optimization |
| UI/UX Designer | ui-ux-design, frontend-design, responsive-design | design-system, interaction-design, accessibility, seo-optimization |
| Frontend Architect | nextjs-architecture, code-quality | design-system, performance-optimization, image-optimization, testing-and-validation, technical-seo |
| Frontend Developer | frontend-design, design-system, nextjs-architecture, code-quality | responsive-design, interaction-design, accessibility, image-optimization, performance-optimization, testing-and-validation |
| SEO Specialist | seo-optimization, technical-seo | frontend-design, accessibility, image-optimization, performance-optimization |
| Performance Engineer | performance-optimization, image-optimization | nextjs-architecture, code-quality, testing-and-validation |
| Accessibility Specialist | accessibility | responsive-design, interaction-design, design-system, frontend-design, testing-and-validation |
| QA Engineer | testing-and-validation | accessibility, responsive-design, technical-seo, performance-optimization, image-optimization, code-quality |

For the initial implementation, this matrix identifies emphasis only. It does not reduce the requirement to review all eight roles and all thirteen skills before coding.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
