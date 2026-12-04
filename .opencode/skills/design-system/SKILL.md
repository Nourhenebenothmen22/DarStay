---
name: Design System
description: Use for DarStay design tokens, colour, typography, spacing, grid, component variants, states, and visual consistency. Required alongside frontend-design for all UI work.
---

# Design System

## Purpose

Maintain a small, coherent visual language that makes DarStay feel consistent, premium, and maintainable. This skill covers tokens, typography, spacing, layout, component variants, states, and documentation.

It is not a mandate to build a component library. It is a discipline for making deliberate, reusable decisions instead of one-off styling.

## When to use

Use this skill when:

- Creating or changing colour, type, spacing, radius, border, shadow, or motion tokens.
- Building a button, input, select, tag, link, navigation, or property presentation pattern.
- Adding a component variant or state.
- Auditing visual inconsistency.
- Translating the brand guidelines into implementation.
- Deciding whether a new value should become a token.

Pair with `frontend-design`, `responsive-design`, `accessibility`, and `interaction-design`.

## Required workflow

1. **Read the system.** Read `AGENTS.md`, `docs/BRAND_GUIDELINES.md`, and `docs/DESIGN_SYSTEM.md`. For the initial implementation, this skill is part of the full 13-skill review.
2. **Inventory what exists.** Find current tokens, Tailwind configuration, global CSS, fonts, components, and variants. Do not create a parallel system.
3. **Identify the need.** Is there a real repeated pattern, or is this a one-off? Prefer composition over a new abstraction.
4. **Choose the smallest change.** Add a token or variant only when it is reusable and semantically meaningful.
5. **Define the token.** Use the two-layer model: primitive value → semantic role.
6. **Define states.** Default, hover, focus-visible, active, disabled, loading, error, empty — as applicable.
7. **Implement in the source of truth.** Update tokens before components. Do not scatter raw values.
8. **Verify.** Check contrast, responsive behavior, keyboard focus, reduced motion, and visual consistency.
9. **Document.** Update `docs/DESIGN_SYSTEM.md` or the plan with new tokens/variants and rationale.
10. **Prune.** Remove unused or superseded tokens/components when safe.

## Principles

### Tokens before values

Every repeated colour, space, type size, radius, border, shadow, or duration should have a token. Components consume semantic roles, not raw hex values.

### Semantic over literal

`--color-text-muted` is more useful than `--color-grey-500` when the role matters. Name primitives by value; name applications by role.

### Small system, strong constraints

A limited palette, type scale, and spacing scale produce coherence. Do not add a new size for every screen.

### States are part of the component

A button without focus, disabled, and loading states is incomplete. An input without error and help-text behavior is incomplete.

### Accessible defaults

Contrast, focus rings, labels, and reduced-motion support are built into the system, not patched per component.

### Document the decision

A token or variant without a documented purpose becomes tribal knowledge. Record why it exists and where it should be used.

## Practical guidelines

### Colour tokens

- Use the palette in `docs/BRAND_GUIDELINES.md`.
- Keep primitive tokens for the six brand colours and the derived accessible values.
- Define semantic tokens for canvas, surface, text, border, focus, accent, and danger.
- Do not use terracotta for normal-size text on ivory/white; use `accent-ink`.
- Do not use warm grey for normal body text; use `text-muted`.
- Do not use gradients, glass, or coloured glows as tokens.
- No dark theme in v1 unless approved.

### Typography

- DM Serif Display for display/headings; DM Sans for body/UI.
- Use the scale in `docs/DESIGN_SYSTEM.md`; do not add ad hoc sizes.
- Define line height and letter spacing with the size.
- Use `next/font` with CSS variables and `display: swap`.
- Keep body measure readable; do not set long copy in the serif.
- Use real weights; avoid faux bold/italic.

### Spacing

- Use a 4px-based scale.
- Use gap for layout; avoid margin chains.
- Section spacing should vary with content, not be a single repeated value.
- Do not use arbitrary values when a token exists.

### Layout

- 12-column desktop, 8-column tablet, 4-column mobile.
- Containers: 640px narrow, 720px text, 1200px content, 1440px wide.
- Gutters: 20px mobile, 32px tablet, 48px desktop.
- Use standard breakpoints unless the project already defines others.
- Do not create a custom breakpoint for one component.

### Radii, borders, shadows

- Radii: 0, 2px, 4px, 6px; full only for avatars/icon buttons.
- Borders: hairline for decoration; strong border for controls.
- Shadows: none by default; a subtle shadow only for a justified floating element.
- Do not put every section in a rounded card.
- Do not combine heavy borders and heavy shadows.

### Component variants

Use explicit, named variants:

- `Button`: `primary`, `secondary`, `inverse`, `ghost`, `link`; sizes `sm`, `md`, `lg`.
- `Input`/`Select`: default, error, disabled, read-only.
- `Tag`: neutral/accent; non-interactive unless a real filter exists.
- `IconButton`: requires an accessible name.

Avoid boolean explosions (`isPrimary`, `isSecondary`, `isLarge`, `isSmall`). Use a small set of variants and sizes.

### States

- Focus-visible must be visible on every interactive element.
- Disabled states must remain readable and explained where needed.
- Error states use text/icon, not colour alone.
- Loading states preserve layout and set `aria-busy` where appropriate.
- Selected states use `aria-pressed`/`aria-selected`/checkbox semantics, not just colour.

### Documentation

- Keep `docs/DESIGN_SYSTEM.md` aligned with the implementation.
- Document any new token, variant, or pattern with purpose and usage.
- Record deviations and their rationale in the implementation plan.

## Common mistakes to avoid

- Creating tokens for one-off values.
- Using raw hex values in components.
- Adding a UI library or design-system package for a single page.
- Building dozens of unused variants “for later.”
- Naming tokens after screens or components.
- Duplicating spacing or type values across files.
- Using a 24px radius and large shadow on every card.
- Removing focus outlines for aesthetics.
- Using colour alone for state.
- Adding a dark theme without a contrast and maintenance plan.
- Letting the design system drift from the documentation.

## Quality checklist

- [ ] Primitive and semantic tokens are defined in one source of truth.
- [ ] Components consume semantic tokens, not raw values.
- [ ] Type scale, spacing, radii, borders, and shadows are documented.
- [ ] Button/input/navigation variants cover required states.
- [ ] Focus-visible is consistent and high contrast.
- [ ] Error, disabled, loading, and empty states are defined where relevant.
- [ ] Contrast is verified for text and UI boundaries.
- [ ] Responsive behavior uses the approved breakpoints.
- [ ] No unused or speculative tokens/components were added.
- [ ] New decisions are documented.
- [ ] The rendered result matches the documented system.

## Expected deliverables

- A token layer with primitive and semantic values.
- A documented type, spacing, layout, radii, border, and motion scale.
- A small set of components with explicit variants and states.
- Updated `docs/DESIGN_SYSTEM.md` when decisions change.
- A consistency audit and a list of remaining deviations.
- Verification evidence for contrast, focus, and responsive behavior.
