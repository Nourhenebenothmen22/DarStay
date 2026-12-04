---
name: Responsive Design
description: Use for DarStay mobile-first layouts, breakpoints, mobile navigation, responsive images, tablet and desktop composition, touch targets, and overflow prevention.
---

# Responsive Design

## Purpose

Ensure DarStay feels intentionally designed at every viewport, not like a desktop page squeezed onto a phone. This skill covers mobile-first implementation, breakpoints, reflow, navigation, images, touch, and responsive testing.

## When to use

Use this skill when:

- Building any layout, section, navigation, form, search control, or property presentation.
- Choosing breakpoints or responsive behavior.
- Designing the mobile navigation.
- Setting image `sizes`, aspect ratios, or art direction.
- Auditing overflow, touch targets, or tablet composition.
- Fixing a layout that breaks at a specific width.

Pair with `frontend-design`, `design-system`, `interaction-design`, and `accessibility`.

## Required workflow

1. **Read the system.** Read `AGENTS.md`, `docs/DESIGN_SYSTEM.md`, and `docs/BRAND_GUIDELINES.md`. For the initial implementation, this skill is part of the full 13-skill review.
2. **Start at 320px.** Design the smallest supported layout first. Decide what is essential.
3. **Define the content order.** Stack content in a reading order that makes sense without the desktop composition.
4. **Add breakpoints deliberately.** Use the approved breakpoints; change layout when the content needs it, not because a device name exists.
5. **Design the navigation.** Desktop and mobile navigation may be different components, but they must share labels and destinations.
6. **Handle media.** Define aspect ratios and `sizes` before implementation. Test crops.
7. **Check touch.** Ensure targets are at least 44×44px where practical and appropriately spaced.
8. **Test the real widths.** 320, 375, 390, 768, 1024, 1280, 1440, and wide desktop.
9. **Test edge cases.** Long copy, missing images, 200% zoom, reduced motion, landscape phone, and safe areas.
10. **Report.** List widths tested, issues found, and fixes applied.

## Principles

### Mobile-first, not mobile-shrunk

Base styles should be the mobile composition. Desktop styles add columns, scale, and asymmetry; they do not rescue a cramped mobile layout.

### Content priority

Decide what matters before deciding what fits. Do not hide essential information on mobile; reflow it.

### Fluid, not arbitrary

Use `clamp()` for type and spacing where it creates smooth continuity, but verify at breakpoints. Do not let fluid values become unreadable at either end.

### Consistency

Use one set of breakpoints and one spacing scale. Do not create component-specific breakpoints unless container queries are genuinely needed.

### Touch is not a smaller mouse

Hover-only interactions are insufficient on touch. Provide visible controls, adequate targets, and clear feedback.

### No horizontal overflow

Any horizontal scroll is a defect unless it is a deliberate, accessible table or gallery pattern with a clear affordance.

## Practical guidelines

### Layout

- Mobile: 4-column grid, 16px gap, 20px page gutters.
- Tablet: 8-column grid, 24px gap, 32px gutters.
- Desktop: 12-column grid, 24px gap, 48px gutters.
- Use `min-width` media queries (mobile-first).
- Stack asymmetric layouts on mobile; do not preserve a 7/5 split at 375px.
- Use `flex-wrap`, `grid-template-columns`, and `minmax()` deliberately; avoid fixed heights for text content.
- Test landscape phone widths (for example 667×375) and short viewports.

### Typography

- Body text at least 16px on mobile.
- Use fluid display sizes with a sane minimum and maximum.
- Avoid hardcoded line breaks in headings; let text wrap.
- Keep measure readable on tablet and desktop.
- Test 200% zoom and long words/URLs.
- Do not use `overflow: hidden` to hide text overflow; fix the layout.

### Navigation

- Desktop navigation at `lg` only if the content fits; otherwise use the mobile menu earlier.
- Mobile menu trigger has an accessible name and at least a 44×44px target.
- The menu is keyboard accessible, traps focus if modal, closes with Escape, and restores focus.
- Lock background scroll when the menu is open; make background inert where supported.
- Do not hide primary navigation behind a hamburger on desktop if there is room.
- Keep labels and destinations consistent between desktop and mobile.

### Images

- Use `next/image` with `width`, `height`, and `sizes`.
- Use `sizes` that reflect the actual rendered width, for example:
  - Full-bleed hero: `100vw`
  - Half-width editorial image: `(min-width: 1024px) 50vw, 100vw`
  - Three-up gallery: `(min-width: 1024px) 33vw, 100vw`
- Use `object-fit: cover` and `object-position` for focal points.
- Art-direct the hero if the mobile crop loses the subject.
- Reserve aspect ratio space to prevent CLS.
- Do not load a desktop-sized image into a 320px thumbnail.

### Tables and dense data

The landing page should not need a data table. If one is added, make it responsive with a clear scroll affordance and accessible headers, or reflow it into labelled blocks.

### Forms and search

- Inputs should be full-width on mobile, with visible labels.
- Do not rely on placeholders as labels.
- Keep search and filters usable with the on-screen keyboard.
- Avoid fixed-position controls that cover inputs or the submit action.
- Ensure the empty state and reset action are reachable.

### Safe areas and viewport units

- Respect `env(safe-area-inset-*)` for fixed/full-bleed elements.
- Prefer `dvh`/`svh` over `100vh` where mobile browser chrome causes issues, with a fallback.
- Do not use `position: fixed` for large content areas.

### Overflow and stability

- Test for horizontal overflow with `document.documentElement.scrollWidth`.
- Avoid `100vw` when scrollbars or padding cause overflow; use container widths.
- Avoid negative margins that assume a specific gutter.
- Do not animate width/height for layout-sensitive elements.
- Check that long headings, error messages, and translated content do not break the layout.

## Common mistakes to avoid

- Designing desktop first and squeezing it down.
- Hiding essential content on mobile with `hidden md:block`.
- Using a hamburger menu when there is room for navigation.
- Tiny touch targets or icon-only buttons without labels.
- Hover-only menus or controls.
- Fixed heights that clip text at 200% zoom.
- `100vh` causing content to hide behind mobile browser chrome.
- Multiple custom breakpoints for one component.
- A desktop hero image cropped to an unrecognisable subject on mobile.
- Using `overflow-x: hidden` to mask a layout bug.
- Forgetting landscape phone and tablet widths.
- Testing only in a desktop browser’s responsive mode without checking real touch behavior.

## Quality checklist

- [ ] The layout is designed mobile-first.
- [ ] 320px width has no horizontal overflow and a clear hierarchy.
- [ ] 375, 390, 768, 1024, 1280, 1440, and wide desktop are checked.
- [ ] Text is readable without zoom; 200% zoom works.
- [ ] Touch targets are at least 44×44px where practical.
- [ ] Mobile navigation is keyboard accessible and restores focus.
- [ ] Images use correct aspect ratios, `sizes`, and focal points.
- [ ] No essential content is hidden on mobile.
- [ ] Forms and search remain usable with the on-screen keyboard.
- [ ] Safe-area insets and mobile viewport units are handled.
- [ ] Reduced motion and orientation changes are considered.
- [ ] The result was tested in a real browser, not only inferred from code.

## Expected deliverables

- A responsive behavior specification per section.
- Implemented mobile-first layouts with deliberate breakpoint changes.
- An accessible mobile navigation.
- Responsive image `sizes` and aspect ratios.
- A list of widths/browsers tested and issues found.
- Fixed overflow, clipping, and touch-target problems.
- Verification evidence, not assumptions.
