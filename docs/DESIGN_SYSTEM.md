# DarStay — Design System

**Version:** 1.0 (pre-implementation)
**Owner:** UI/UX Designer with Frontend Architect
**Status:** Proposed system for the approved landing page. No component implementation exists yet.
**Related:** `docs/BRAND_GUIDELINES.md`, `docs/PROJECT_ARCHITECTURE.md`, skills `design-system`, `frontend-design`, `responsive-design`, `accessibility`, `interaction-design`

---

## 1. Purpose

This document translates the DarStay brand into implementable decisions: tokens, type, spacing, layout, components, states, and presentation patterns. It is the shared contract between design and front-end implementation.

The system should produce a page that feels:

- **Editorial:** type and composition lead; decoration is secondary.
- **Warm:** ivory, forest, and terracotta create a Mediterranean atmosphere.
- **Calm:** generous spacing, restrained motion, few competing elements.
- **Premium:** precise alignment, considered details, no visual noise.
- **Maintainable:** a small token set and a small component set, not a speculative library.

This is a **single landing page system**, not a general-purpose SaaS design system. Do not build components the page does not need.

---

## 2. Principles

1. **Tokens before values.** Every repeated colour, space, type size, radius, or motion value should have a token.
2. **Semantic over literal.** Components consume roles (`surface`, `text-muted`, `border-strong`) rather than raw palette names where meaning matters.
3. **One idea per component.** A button is a button; a property presentation is a composition, not a universal card.
4. **States are part of the component.** Default, hover, focus-visible, active, disabled, loading, empty, and error states must be designed.
5. **Mobile-first.** Base styles target small screens; larger screens add composition, not essential content.
6. **Accessible defaults.** Focus rings, contrast, labels, and reduced motion are built in.
7. **No decorative defaults.** No gradients, glass, heavy shadows, or rounded-card walls unless a specific approved concept justifies them.
8. **Document decisions.** New tokens or variants require a reason and an owner.

---

## 3. Token architecture

Use two layers:

### 3.1 Primitive tokens

Raw brand values. These are stable and few.

```text
--ds-forest: #183D35;
--ds-ivory: #F7F5EF;
--ds-terracotta: #C77B5A;
--ds-charcoal: #252A27;
--ds-warm-grey: #777A73;
--ds-white: #FFFFFF;
```

Derived accessible values:

```text
--ds-text-muted: #5F625C;
--ds-accent-ink: #8A4A32;
--ds-border-strong: #8A8F86;
--ds-hairline: #D9D3C4;
--ds-forest-deep: #102E28;
--ds-ivory-dim: #EFEBE1;
```

### 3.2 Semantic tokens

Semantic tokens describe use. Components should consume these.

```text
--color-canvas: var(--ds-ivory);
--color-surface: var(--ds-white);
--color-surface-subtle: var(--ds-ivory-dim);
--color-surface-inverse: var(--ds-forest);
--color-text: var(--ds-charcoal);
--color-text-strong: var(--ds-forest);
--color-text-muted: var(--ds-text-muted);
--color-text-inverse: var(--ds-ivory);
--color-accent: var(--ds-terracotta);
--color-accent-ink: var(--ds-accent-ink);
--color-border: var(--ds-hairline);
--color-border-strong: var(--ds-border-strong);
--color-focus: var(--ds-forest);
--color-focus-inverse: var(--ds-ivory);
--color-danger: var(--ds-accent-ink);
```

Do not create a parallel token set in a component. If a semantic role is missing, add it deliberately and document why.

### 3.3 Token naming rules

- Use lowercase kebab-case.
- Name by role when the value may change; name by raw value only for primitives.
- Avoid component-specific tokens (`--hero-title-size`) unless the value is genuinely unique and documented.
- Do not encode screen names in global tokens.
- Keep the token set small; remove unused tokens when a pattern is retired.

---

## 4. Colour system

### 4.1 Surfaces

| Semantic token | Value | Use |
| --- | --- | --- |
| `canvas` | `#F7F5EF` | Default page background. |
| `surface` | `#FFFFFF` | Inputs, image mats, occasional raised panels. |
| `surface-subtle` | `#EFEBE1` | Alternating editorial band, quiet section separation. |
| `surface-inverse` | `#183D35` | Footer, deep call-to-action, inverse sections. |
| `surface-accent` | `#C77B5A` | Rare accent panel; text must be tested. |

### 4.2 Text and icons

| Semantic token | Value | Use |
| --- | --- | --- |
| `text` | `#252A27` | Default body copy, labels. |
| `text-strong` | `#183D35` | Headings on light surfaces, high-emphasis text. |
| `text-muted` | `#5F625C` | Secondary body text, metadata, helper text. |
| `text-inverse` | `#F7F5EF` | Text on forest. |
| `accent-ink` | `#8A4A32` | Small accent text, error text, links needing AA. |
| `accent` | `#C77B5A` | Rules, large display accents, selected marks, non-text graphics. |

### 4.3 Borders and focus

| Semantic token | Value | Use |
| --- | --- | --- |
| `border` | `#D9D3C4` | Decorative hairlines and dividers. |
| `border-strong` | `#8A8F86` | Input boundaries and UI components requiring 3:1. |
| `focus` | `#183D35` | Focus ring on light surfaces. |
| `focus-inverse` | `#F7F5EF` | Focus ring on forest/inverse surfaces. |

### 4.4 Contrast rules

- Normal text must meet **4.5:1**; large text must meet **3:1**.
- UI component boundaries and focus indicators must meet **3:1** against adjacent colours.
- Do not use terracotta `#C77B5A` for normal-size text on ivory or white.
- Do not use warm grey `#777A73` for normal-size body text on ivory; use `text-muted`.
- Do not place text over photography without a contrast-tested overlay or a dedicated text panel.
- Re-check effective contrast after opacity, overlays, and images are applied.

### 4.5 Colour usage rules

- Forest is the anchor; it should occupy meaningful sections, not just small text.
- Ivory is the default canvas; white is an elevation, not the whole page.
- Terracotta is a punctuation mark: a rule, a selected state, a small label, a detail in a photograph.
- Avoid pure black and pure grey.
- No gradients, glows, or colour overlays as decoration.
- No dark mode in v1 unless the user explicitly approves a second theme.

---

## 5. Typography

### 5.1 Families

```text
--font-display: "DM Serif Display", Georgia, "Times New Roman", serif;
--font-sans: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
```

Load via `next/font`; expose CSS variables. Do not load fonts from a third-party runtime request if `next/font` can self-host them. Use `display: swap` and appropriate subsets.

### 5.2 Scale

Fluid values are recommendations; verify at all required widths and adjust only with a documented reason.

| Token | Size | Line height | Letter spacing | Family / weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display-hero` | `clamp(2.75rem, 5.4vw, 5.5rem)` | `1.06` | `-0.025em` | DM Serif 400 | Refined hero headline; one per page. |
| `display-l` | `clamp(2.5rem, 5vw, 4.25rem)` | `1.02` | `-0.015em` | DM Serif 400 | Major editorial statement. |
| `display-5xl` | `clamp(3.5rem, 6.5vw, 4.5rem)` | `1.02` | `-0.025em` | DM Serif 400 | Final CTA headline; one per page. |
| `display-m` | `clamp(2rem, 3.5vw, 3.25rem)` | `1.08` | `-0.01em` | DM Serif 400 | Section headline. |
| `heading-l` | `clamp(1.75rem, 2.5vw, 2.5rem)` | `1.15` | `-0.005em` | DM Serif 400 | Subsection or feature title. |
| `heading-m` | `1.5rem` | `1.25` | `0` | DM Serif 400 | Property name, small feature. |
| `heading-s` | `1.125rem` | `1.35` | `0` | DM Sans 600 | UI section label, list heading. |
| `body-l` | `1.125rem` | `1.7` | `0` | DM Sans 400 | Lead paragraph, editorial intro. |
| `body` | `1rem` | `1.65` | `0` | DM Sans 400 | Default body. |
| `body-s` | `0.9375rem` | `1.55` | `0` | DM Sans 400 | Secondary copy. |
| `label` | `0.8125rem` | `1.4` | `0.01em` | DM Sans 600 | Buttons, form labels, navigation. |
| `eyebrow` | `0.8125rem` | `1.3` | `0.12em` | DM Sans 600, uppercase | Small section marker. |
| `caption` | `0.75rem` | `1.4` | `0.01em` | DM Sans 400 | Metadata, image credits, legal. |

### 5.3 Typography rules

- A page has exactly one `h1`. Use `display-hero` or `display-l` depending on composition, not both at the same hierarchy.
- Do not use the serif for body copy, form labels, or buttons.
- Do not use the sans for the hero headline unless the Creative Director approves a deliberate exception.
- Keep body measure at 55–75 characters; use `max-width: 65ch` for long copy.
- Eyebrows are optional; do not add one above every heading.
- Do not use all-caps serif. Do not use long uppercase strings.
- Avoid orphan words in major headings where practical; do not hard-code line breaks that break at other widths, except the approved hero’s three-line editorial anchor.
- Minimum body text on mobile is 16px. Do not reduce it to fit more content.
- Use real font weights, not faux bold or faux italic.

### 5.4 Text hierarchy pattern

A typical section:

1. Optional eyebrow (`eyebrow`, accent-ink or muted).
2. Section heading (`display-m` or `heading-l`, forest).
3. One short supporting paragraph (`body-l`, charcoal, max 60ch).
4. Content or action.

Do not stack eyebrow + large heading + long paragraph + two buttons + a badge in every section.

---

## 6. Spacing

### 6.1 Scale

Use a 4px base. Recommended steps:

| Token | Value | Typical use |
| --- | --- | --- |
| `space-1` | `0.25rem` / 4px | Icon gaps, fine adjustments. |
| `space-2` | `0.5rem` / 8px | Inline gaps, compact labels. |
| `space-3` | `0.75rem` / 12px | Small component padding. |
| `space-4` | `1rem` / 16px | Default gap, mobile gutters. |
| `space-5` | `1.25rem` / 20px | Compact section padding. |
| `space-6` | `1.5rem` / 24px | Component gaps, grid gap. |
| `space-8` | `2rem` / 32px | Section internals, tablet gutter. |
| `space-10` | `2.5rem` / 40px | Medium separation. |
| `space-12` | `3rem` / 48px | Section padding, desktop gutter. |
| `space-16` | `4rem` / 64px | Large section spacing. |
| `space-20` | `5rem` / 80px | Editorial breathing room. |
| `space-24` | `6rem` / 96px | Major section separation. |
| `space-32` | `8rem` / 128px | Hero/footer spacing on large screens. |
| `space-40` | `10rem` / 160px | Rare, large-scale pause. |

### 6.2 Spacing rules

- Use the scale; do not introduce 13px, 27px, or 37px gaps.
- Section vertical rhythm should vary with content, not be a single repeated `py-24`.
- On mobile, prioritize readable grouping over large empty gaps. A section may use `64px` top/bottom; on desktop, `96–128px` is reasonable.
- Use gap for layout spacing; avoid margin chains and collapsing-margin surprises.
- Do not use whitespace to hide a weak composition; fix the hierarchy.

---

## 7. Layout, containers, and grid

### 7.1 Containers

| Token | Max width | Use |
| --- | --- | --- |
| `container-narrow` | `640px` | Focused copy, forms, legal text. |
| `container-text` | `720px` | Long-form editorial measure. |
| `container-content` | `1200px` | Default page content. |
| `container-wide` | `1440px` | Full editorial compositions and galleries. |
| `container-full` | `100%` | Full-bleed imagery or inverse sections. |

Padding:

- Mobile: `20px` (or `space-5`), with safe-area awareness.
- Tablet: `32px` (`space-8`).
- Desktop: `48px` (`space-12`).
- Wide: centre the container; do not let content exceed the defined max width.

### 7.2 Grid

- Desktop: **12 columns**, `24px` gap.
- Tablet: **8 columns**, `24px` gap.
- Mobile: **4 columns**, `16px` gap.
- Use the grid for editorial alignment, not as a reason to place every element in a card.
- Asymmetric splits (7/5, 5/7, 8/4) are allowed when content warrants.
- Full-bleed images may break the container but must preserve internal alignment with the grid where text follows.

### 7.3 Breakpoints

Use the standard Tailwind breakpoints unless the project’s existing configuration differs:

| Token | Min width | Intent |
| --- | --- | --- |
| base | `0` | Mobile-first styles. |
| `sm` | `640px` | Large phone / small tablet. |
| `md` | `768px` | Tablet and two-column layouts. |
| `lg` | `1024px` | Desktop navigation and editorial splits. |
| `xl` | `1280px` | Wide desktop composition. |
| `2xl` | `1536px` | Large display refinement only. |

Rules:

- Do not create a custom breakpoint for a single component. Use container queries or a component-level layout adjustment if the content, not the viewport, is the constraint.
- Test at 320, 375, 390, 768, 1024, 1280, 1440, and a wide desktop.
- No horizontal scroll at any width.
- Do not hide essential content at a breakpoint.

### 7.4 Section rhythm

A page should alternate between:

- **Full-bleed image** with a quiet caption.
- **Contained editorial** with a strong heading and one image.
- **Asymmetric feature** with 7/5 or 5/7 columns.
- **List/index** with rules and generous row height.
- **Inverse pause** (forest surface) for a brand statement or call to action.

Do not repeat the same section anatomy more than twice in a row.

---

## 8. Radii, borders, and shadows

### 8.1 Radii

| Token | Value | Use |
| --- | --- | --- |
| `radius-none` | `0` | Full-bleed images, editorial panels, table rows. |
| `radius-sm` | `2px` | Buttons, inputs, small controls. |
| `radius-md` | `4px` | Rare elevated surface. |
| `radius-lg` | `6px` | Occasional image mat or compact tag. |
| `radius-full` | `9999px` | Avatars/icon buttons only, if approved. |

Rules:

- Prefer square or near-square corners. Premium editorial does not need 24px rounded cards.
- Do not apply one radius to every surface.
- Pills are reserved for genuinely compact status tags or icon buttons, not primary navigation.

### 8.2 Borders

- Decorative hairline: `1px solid var(--color-border)`.
- Control border: `1px solid var(--color-border-strong)`.
- Focus ring: `2px solid var(--color-focus)` with `2px` offset.
- On forest surfaces, use `--color-focus-inverse`.
- Do not use thick borders as decoration unless a specific editorial concept requires it.

### 8.3 Shadows

| Token | Value | Use |
| --- | --- | --- |
| `shadow-none` | `none` | Default. |
| `shadow-subtle` | `0 1px 2px rgb(24 61 53 / 0.08)` | Rare sticky header or floating control, only if needed. |

Rules:

- Default to no shadow. Use surface shifts, borders, and spacing for hierarchy.
- Do not use large soft shadows to make cards look “premium.”
- Do not combine a strong border and a strong shadow.
- Shadows must not create layout shift or obscure focus indicators.

---

## 9. Buttons

### 9.1 Variants

| Variant | Surface | Text | Border | Use |
| --- | --- | --- | --- | --- |
| `primary` | Forest `#183D35` | Ivory `#F7F5EF` | Forest | Main conversion action. |
| `secondary` | Transparent / ivory | Forest | `1px solid forest` | Secondary action on light surfaces. |
| `inverse` | Ivory | Forest | Ivory | Action on forest surfaces. |
| `ghost` | Transparent | Forest | None | Quiet tertiary action; must still have a visible hover/focus state. |
| `link` | Transparent | Forest or `accent-ink` | None, underline | Inline navigation; not for primary actions. |

Do not create a terracotta primary button. Terracotta is an accent, and white/ivory text on it does not meet normal-text contrast.

### 9.2 Sizes

| Size | Min height | Horizontal padding | Type | Use |
| --- | --- | --- | --- | --- |
| `sm` | `40px` | `16px` | `label` | Dense UI only; ensure 44px touch target via padding if on touch. |
| `md` | `48px` | `20px` | `label` | Default. |
| `lg` | `56px` | `24px` | `body`/`label` | Hero or final CTA. |

Touch targets must be at least `44×44px` even if the visual button is smaller.

### 9.3 States

- **Default:** token-driven surface, text, and border.
- **Hover:** darken forest to `forest-deep`; for outline buttons, add a subtle surface tint, not a heavy fill.
- **Active:** slightly darker or inset by `1px`; preserve text contrast.
- **Focus-visible:** `2px` focus ring with `2px` offset; do not rely on hover.
- **Disabled:** reduced contrast plus `cursor: not-allowed`; keep text readable and do not rely on opacity alone. Disabled buttons should not be the only way to explain why an action is unavailable.
- **Loading:** preserve width, show a spinner or text change, set `aria-busy`, and prevent duplicate submission.
- **Icon + label:** icon is decorative unless it conveys unique meaning; keep the text label.

### 9.4 Button rules

- Use `<button>` for actions; use `<a>` for navigation.
- Do not use a button for a link or a link for a button.
- Do not place two primary buttons side by side. One primary action per view.
- Labels should be specific: “Explore the collection,” “View stay,” “Enquire about this stay.” Avoid “Learn more” when a more specific label is possible.
- Do not use “Book now” unless booking is genuinely possible.

---

## 10. Inputs and forms

### 10.1 Anatomy

- Visible label above the control. Do not rely on placeholder as a label.
- Optional help text below the label or control.
- Control with `1px` `border-strong`; `surface` background; `radius-sm`.
- Error message below the control with an icon or text prefix, not colour alone.
- Optional trailing icon (search, clear) with an accessible name.

### 10.2 Sizes and spacing

- Min height `48px`; `56px` for prominent search.
- Horizontal padding `12–16px`.
- Label to control gap: `8px`; control to helper/error: `8px`.
- Group related fields with `24px` spacing; do not pack a form into a dense card.

### 10.3 States

| State | Visual | Accessibility |
| --- | --- | --- |
| Default | Strong border, white surface | Label associated with control. |
| Hover | Slightly darker border | No essential information only on hover. |
| Focus | Forest border + `2px` focus ring | Focus visible and high contrast. |
| Filled | Same as default; text in `text` | Value readable. |
| Error | `accent-ink` border/message + icon | `aria-invalid="true"`, `aria-describedby` points to error. |
| Disabled | Muted surface and text | `disabled` attribute; explain if necessary. |
| Read-only | Surface-subtle | `readOnly`; still focusable and selectable. |

### 10.4 Search-specific rules

- Use a visible label or an accessible name; placeholder alone is insufficient.
- The date filter is an optional custom range picker: a labelled trigger opens one accessible dialog calendar; check-in and check-out are selected together; the committed value is an optional ISO range formatted as `dd/mm/yyyy` in the trigger.
- Search fields share the same `48px` height, border, radius, and focus treatment; the primary search action is full height of its control and high contrast.
- On mobile, search fields stack vertically and the primary action is full width.
- If search filters local content, announce result counts in a polite live region.
- Include a clear/reset action when a query or filter is active.
- Do not fabricate search results or “popular” suggestions without data.
- Provide an empty state with a reset action.
- On mobile, search should remain usable without a modal if possible.

### 10.5 Forms

- This project has no backend. Do not build a form that implies submission unless a real endpoint is approved.
- If an enquiry form is included as a front-end demo, clearly label its behaviour and do not pretend a message was sent.
- Prefer mailto/contact links or an honest “demo” state over fake success.
- Validate on blur/submit with clear messages; do not validate aggressively on every keystroke.
- Never log sensitive input.

---

## 11. Navigation

### 11.1 Desktop

- Height: `72px` mobile, `88px` desktop (or a consistent compact value approved in the plan).
- Wordmark left; primary links centre or right; one quiet CTA right.
- If sticky, use a solid ivory surface with a subtle background treatment when scrolled and a `1px` bottom border on scroll; keep contrast with ivory.
- `scroll-margin-top` for anchored sections equals the sticky header height plus the scroll border (`calc(var(--ds-header-height) + 1px)`, currently 73px mobile / 89px desktop).
- Current page link has a clear non-colour-only indicator (weight, underline, or rule).
- Dropdowns are avoided unless the information architecture genuinely needs them; if used, they must be keyboard accessible and dismissible.

### 11.2 Mobile

- A single menu button with an accessible name (`Open menu` / `Close menu`).
- Full-screen or large drawer panel on ivory; no glass.
- Focus moves into the menu, is trapped while open, and returns to the trigger on close.
- Escape closes; background scroll is locked; background content is inert or appropriately hidden.
- Links are large enough to touch; no tiny close icon.
- The menu must work without JavaScript only if the approved architecture supports it; otherwise document the dependency and ensure server-rendered navigation exists.

### 11.3 Skip link

- First focusable element.
- Visible on focus, high contrast, and positioned so it does not cover content permanently.
- Targets the main content with a valid `id`.

---

## 12. Property presentation patterns

DarStay must not reduce stays to a repetitive card grid. Choose **two or three** patterns per page based on hierarchy.

### 12.1 Feature stay

A single editorial composition:

- Large image (4:5 portrait or 3:2 landscape) with a stable aspect ratio.
- Eyebrow: `Featured · {stay type}` for the feature card, or stay type and region (only if accurate).
- Serif property name.
- One or two sentences about character, not invented amenities.
- Quiet metadata: location, stay type, best-for note only if factual.
- One text link or secondary button.

Use for the hero-adjacent recommendation or the most distinctive property.

### 12.2 Editorial row

An asymmetric image/text row:

- 7/5 or 5/7 split at desktop; stacked at mobile.
- Image alternates side only when the content rhythm calls for it.
- Text includes a number/label, name, short description, and link.
- A hairline may separate rows, but do not box each row.

Use for a curated sequence of two to four stays.

### 12.3 Stay index/list

A refined list:

- Row with a 4:3 thumbnail, name, place, type (as a small pill next to the serif title on every row), and a short note.
- Hairline dividers; generous row padding.
- Entire row is not a giant clickable card unless the semantics are correct. Use a clear link on the property name and, if desired, a stretched-link pattern with accessible labeling.
- Works well for scanning and is more original than a card grid.

Use for “More places to consider” or a compact collection.

### 12.4 Mosaic

- Two or three images at different scales, with one dominant image.
- Only use when there are enough strong images; do not create a puzzle of weak crops.
- Text sits outside the mosaic or in a dedicated panel, not over busy images.
- Maintain a clear reading order in the DOM that matches the visual order.

Use once at most, for a destination or collection story.

### 12.5 What to avoid

- A 3×3 grid of identical cards with image, title, location, and heart icon.
- Ratings, star badges, price-per-night, “available” labels, or heart/save actions without a real feature.
- Hover overlays that hide essential information.
- Carousels as the default way to browse properties. If a carousel is approved, it must have accessible controls and a static fallback.

---

## 13. Image aspect ratios

| Context | Ratio | Notes |
| --- | --- | --- |
| Hero | `16:9` or `3:2` | Art-direct crops for mobile; keep the focal point. |
| Feature stay | `4:5` | Portrait emphasis; avoid cropping architecture awkwardly. |
| Editorial row | `4:3` or `3:2` | Consistent within a sequence. |
| Stay index thumbnail | `4:3` | Stable row height; lazy-load below fold. |
| Mosaic dominant | `3:2` or `4:5` | Vary scale, not distortion. |
| Mosaic secondary | `1:1` or `4:3` | Must relate compositionally to the dominant image. |
| Gallery | `3:2` / `4:3` / `1:1` | Document the sequence; do not mix arbitrarily. |
| Avatar/icon | `1:1` | Only if needed. |
| OG image | `1200×630` | Keep text large and central-safe. |

Rules:

- Always set `width`/`height` or a CSS aspect ratio to prevent CLS.
- Use `sizes` that match the rendered layout, not a generic `100vw` for a small thumbnail.
- Do not upscale small source images.
- Provide a focal point (`object-position`) per image when the default crop is poor.
- Use `priority` only for the LCP image; never for a gallery.

---

## 14. Iconography

- Lucide React, stroke width `1.5` or `1.75`, sizes `16`, `20`, or `24`.
- Icons inherit text colour; do not introduce accent-coloured icons unless they communicate state.
- Decorative icons use `aria-hidden="true"`.
- Icon-only buttons require an accessible name (`aria-label` or visually hidden text).
- Do not use icons as substitutes for labels in primary navigation or critical actions.
- Do not mix icon families.
- Keep icon usage low: search, location, menu, close, arrow, filter, external link.

---

## 15. Motion

### 15.1 Tokens

```text
--motion-fast: 120ms;
--motion-base: 180ms;
--motion-slow: 240ms;
--motion-reveal: 400ms;
--ease-out: cubic-bezier(0.22, 1, 0.36, 1);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
```

### 15.2 Principles

- Motion explains state, hierarchy, or spatial change.
- Prefer opacity and small translate (≤12px) for reveals.
- Hover image scale ≤1.02; do not make every image zoom.
- Do not animate layout properties when transform/opacity can achieve the effect.
- No parallax, scroll-jacking, cursor followers, autoplay carousels, or infinite decorative loops.
- Respect `prefers-reduced-motion: reduce`: remove transforms and non-essential transitions, keep immediate state changes.
- Ensure focus and content are available before an entrance animation completes.
- Use Framer Motion only for interactions that genuinely need orchestration; CSS is preferred for simple transitions.

### 15.3 Interaction feedback

- Links: underline or colour shift, not a bounce.
- Buttons: background/border shift, focus ring, subtle press state.
- Filters: immediate selected state plus result count update.
- Mobile menu: short fade/slide; no long choreography.
- Gallery: if approved, clear previous/next controls and a visible current position.

Detailed rules are in `interaction-design`.

---

## 16. Accessibility states

| Element | Required states | Notes |
| --- | --- | --- |
| Link | default, hover, focus-visible, visited (if appropriate), active | Do not remove underline unless another non-colour indicator exists. |
| Button | default, hover, active, focus-visible, disabled, loading | Focus ring must remain visible in all variants. |
| Input | default, hover, focus, filled, error, disabled, read-only | Label and error association required. |
| Navigation | default, current, hover, focus-visible, expanded/collapsed | Current state must not rely on colour alone. |
| Card/row | default, hover/focus-within, selected (if applicable) | If the whole surface is clickable, use correct semantics and accessible names. |
| Menu/dialog | open, closing, focus trapped, background inert | Escape and focus restoration required. |
| Filter chip | default, hover, focus, selected, disabled | Selected state must be programmatic (`aria-pressed` or checkbox). |

Global rules:

- Focus indicator: `2px` solid with `2px` offset; contrast ≥3:1 against adjacent colours.
- Do not use `outline: none` without a visible replacement.
- Do not use colour alone for errors, selection, or current state.
- Ensure text remains readable at 200% zoom and in high-contrast/forced-colours modes where feasible.
- Test with keyboard, screen reader, and reduced motion.

---

## 17. Content density and editorial rhythm

- Hero: one headline, one short paragraph, one primary action, optional secondary text link. No badge wall.
- Section intro: one heading, one short paragraph, optional text link.
- Property sequence: two to four items; more becomes a list/index.
- Story section: one strong idea per section; do not stack three unrelated paragraphs.
- Footer: grouped links, short brand line, legal line. No fake newsletter block.
- Avoid more than two calls to action in a single viewport.
- Let sections breathe; not every vertical space needs a component.

---

## 18. Implementation notes

- Define tokens in a single global stylesheet or theme layer. Do not scatter raw values.
- If Tailwind is used, map tokens into the theme only when the installed version supports it; otherwise consume CSS variables in utilities/components. Verify the version before choosing syntax.
- Prefer CSS variables for runtime theming and semantic aliases.
- Use `clamp()` for fluid type and spacing where it improves continuity, but verify at breakpoints.
- Keep component variants explicit: `variant`, `size`, `tone`, `state`. Avoid a single `className` escape hatch as the primary API.
- Do not generate all components in advance. Build the page, extract patterns when they repeat.
- Document any new token or variant in this file or the implementation plan.
- No dark theme, no theme switcher, no design-system package in v1 unless approved.

---

## 19. Quality checklist

- [ ] Colour roles are semantic and used consistently.
- [ ] All normal text meets 4.5:1; large text and UI boundaries meet 3:1.
- [ ] Terracotta is not used for normal-size text on light surfaces.
- [ ] Type scale is applied consistently; one `h1`; body measure is readable.
- [ ] Spacing follows the scale; section rhythm varies intentionally.
- [ ] Containers and grid align at all breakpoints.
- [ ] No horizontal overflow at 320px–wide desktop.
- [ ] Buttons have all required states and a visible focus ring.
- [ ] Inputs have labels, errors, and accessible descriptions.
- [ ] Mobile navigation is keyboard accessible and restores focus.
- [ ] Property presentation uses at most two or three intentional patterns.
- [ ] Images have stable ratios, correct `sizes`, and appropriate loading.
- [ ] Motion is subtle and respects reduced motion.
- [ ] No excessive radii, shadows, gradients, glass, or card walls.
- [ ] New tokens/variants are documented and justified.

---

## 20. Expected deliverables

When this system is implemented, the Frontend Developer and Frontend Architect should deliver:

- A token layer with primitive and semantic values.
- Typography and layout primitives used by the page.
- A small set of UI components with documented variants and states.
- The approved property presentation patterns.
- Responsive behavior verified at the required widths.
- Accessibility states verified with keyboard and contrast checks.
- A short implementation note listing any deviations from this document and why.
