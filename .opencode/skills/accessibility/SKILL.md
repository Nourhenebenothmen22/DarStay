---
name: Accessibility
description: Use for DarStay WCAG 2.2 AA compliance, semantic HTML, keyboard navigation, focus management, contrast, forms, screen-reader support, and reduced motion.
---

# Accessibility

## Purpose

Make DarStay usable by people with disabilities and robust for everyone. Accessibility is a quality and trust requirement, not a final checklist.

Target **WCAG 2.2 Level AA** as the minimum, with attention to the 2.2 additions that affect this project: focus not obscured, dragging alternatives, target size, consistent help, redundant entry, and accessible authentication where relevant.

## When to use

Use this skill when:

- Building or reviewing any page, section, navigation, form, search, gallery, or interactive component.
- Choosing semantic elements or ARIA.
- Managing focus, keyboard behavior, or mobile menus.
- Checking colour contrast, zoom, reflow, or reduced motion.
- Writing alt text, labels, errors, or live-region messages.
- Auditing the page before release.

Pair with `responsive-design`, `interaction-design`, `design-system`, and `testing-and-validation`.

## Required workflow

1. **Read the requirements.** Read `AGENTS.md`, `docs/DESIGN_SYSTEM.md`, and the approved interaction plan. For the initial implementation, this skill is part of the full 13-skill review.
2. **Start with semantics.** Choose native HTML elements before adding ARIA. Identify landmarks, headings, lists, links, buttons, and form controls.
3. **Design keyboard behavior.** Define tab order, focus placement, escape/close behavior, and focus return.
4. **Design visual states.** Ensure focus, hover, active, disabled, selected, and error states are visible and contrast-safe.
5. **Write accessible names and text alternatives.** Labels, alt text, link text, error messages, and live-region copy.
6. **Handle dynamic content.** Search results, filters, menus, and galleries need appropriate announcements and focus management.
7. **Support adaptation.** 200% zoom, 320px reflow, reduced motion, forced colours, and touch.
8. **Test.** Keyboard-only, screen reader where available, automated checks, contrast, zoom, and reduced motion.
9. **Fix and re-test.** Record actual findings and results.
10. **Report.** State what was tested, with which tools/browsers, and what remains unverified.

## Principles

### Native HTML first

A `<button>` is keyboard operable, focusable, and announced correctly. A `<div onClick>` is not. Use native elements and only add ARIA when native semantics cannot express the pattern.

### No ARIA is better than bad ARIA

Incorrect roles, states, or labels are worse than none. Do not add `role="button"` to a link; do not add `aria-hidden` to focusable content; do not invent a custom widget without a complete keyboard model.

### Visible focus is non-negotiable

Every interactive element must have a clearly visible focus indicator with at least 3:1 contrast against adjacent colours. Never use `outline: none` without an equivalent replacement.

### Keyboard parity

Everything operable by mouse or touch must be operable by keyboard, unless the functionality is inherently pointer-specific (and then a keyboard alternative must exist).

### Accessible names are meaningful

“Read more” repeated five times is not meaningful. Icon-only buttons need labels. Form controls need visible labels. Links should make sense out of context.

### Errors are specific and recoverable

Identify the field, explain the problem, suggest a fix, and associate the message programmatically. Do not rely on colour or a generic “invalid input” banner.

### Respect user preferences

Honour `prefers-reduced-motion`, do not trap zoom, support high contrast, and avoid motion or sound that cannot be controlled.

## Practical guidelines

### Landmarks and structure

- One `<header>`, one `<main>`, one `<footer>` per page.
- `<nav aria-label="Primary">` for primary navigation; a distinct label for mobile navigation if both exist.
- `<main id="main">` is the skip-link target.
- Use `<section aria-labelledby="...">` when a section has a visible heading.
- Heading levels must be logical: one `h1`, then `h2`, `h3` without skipping.
- Do not use headings for visual size alone.
- Use lists for groups of links, categories, or steps.

### Links and buttons

- Use `<a href>` for navigation; `<button>` for actions.
- Do not use `href="#"` or `javascript:void(0)` for actions.
- Do not attach click handlers to non-interactive elements.
- Link text should describe the destination or action.
- External links that open a new tab should indicate it in text or with an accessible name.
- Disabled links are an anti-pattern; remove them or explain the unavailable action.

### Focus management

- Provide a skip link as the first focusable element.
- Do not use positive `tabindex`.
- Keep DOM order aligned with visual order.
- When opening a modal/mobile menu: move focus into it, trap focus if modal, close on Escape, restore focus to the trigger.
- When content changes dynamically, move focus only when it is expected and helpful; otherwise announce via a live region.
- Focus must not be obscured by sticky headers, footers, or overlays (WCAG 2.2 Focus Not Obscured).
- Ensure anchor targets account for sticky header height.

### Mobile navigation

- Trigger has an accessible name (`Open menu` / `Close menu`), not just an icon.
- `aria-expanded` reflects state; `aria-controls` points to the panel.
- Focus is trapped while open and background content is inert or hidden from assistive technology.
- Escape closes and focus returns.
- Background scroll is locked without causing layout shift.
- Links are reachable and large enough to touch.

### Forms

- Every control has a visible `<label>` associated via `for`/`id`.
- Placeholder is not a label.
- Group related controls with `<fieldset>`/`<legend>` where appropriate.
- Mark required fields in text, not with colour alone; use `required` and explain.
- Help text is associated with `aria-describedby`.
- Errors use `aria-invalid="true"` and an error message associated with `aria-describedby`.
- Move focus to the first error on submit, or provide a summary with links.
- Error text identifies the field and the fix.
- Do not block paste in password fields; do not require cognitive tests (WCAG 2.2 accessible authentication).
- Do not ask for the same information twice in a flow (redundant entry).
- Provide consistent help links in the same relative order across pages if help exists.

### Search and dynamic results

- Use a real form/input or a fully accessible combobox pattern; do not improvise a half-pattern.
- Label the input; announce the result count politely.
- Do not announce every keystroke; debounce and announce meaningful updates.
- Provide an empty state with a reset action.
- Preserve focus and input value while results update.
- If filters are custom controls, use native checkboxes/radios/selects or complete ARIA patterns.
- Target size: interactive controls should be at least 24×24 CSS px (WCAG 2.2 minimum); 44×44 is preferred for touch.

### Images and media

- Informative images: descriptive alt text that conveys purpose, not a keyword list.
- Decorative images: `alt=""` and no redundant title.
- Complex images: provide a short alt plus a longer description nearby.
- Do not use images of text for essential information.
- Avoid autoplaying media with sound; provide controls and captions if media exists.
- Icons that convey meaning need accessible names; decorative icons are `aria-hidden`.

### Colour and contrast

- Normal text: 4.5:1; large text: 3:1.
- UI components and focus indicators: 3:1 against adjacent colours.
- Do not use colour alone for state, errors, required fields, or links.
- Check hover, focus, active, disabled, and selected states, not just default.
- Check text over images with the actual crop and overlay.
- Support forced-colours mode where feasible; do not rely solely on background images for meaning.

### Zoom and reflow

- Support 200% text zoom without loss of content or function.
- Support reflow at 320 CSS px width without two-dimensional scrolling, except for genuinely two-dimensional content.
- Do not use fixed heights that clip text.
- Do not disable zoom in the viewport meta tag.
- Test with long labels and enlarged text.

### Motion

- Respect `prefers-reduced-motion`.
- Remove non-essential transforms and reveals.
- Do not autoplay carousels; if movement is essential, provide pause/stop.
- Avoid flashing content.
- Keep focus and content available immediately.

### Dragging and pointer gestures

- If a drag interaction is added (for example a slider or map), provide a single-pointer alternative (buttons, inputs, or keyboard controls) per WCAG 2.2 Dragging Movements.
- Do not make drag the only way to complete a task.

### Consistent help and navigation

- If help/contact is present, keep it in a consistent location across routes.
- Navigation order and labels should be consistent.
- Do not change context unexpectedly on focus or input.

## Common mistakes to avoid

- Using `div`/`span` with click handlers instead of buttons/links.
- Removing focus outlines.
- `aria-hidden="true"` on focusable elements.
- Placeholder-only labels.
- Error messages that only change border colour.
- Icon-only buttons without accessible names.
- Multiple `h1`s or skipped heading levels.
- A mobile menu that does not trap/restore focus or close on Escape.
- Search results that update silently.
- Low-contrast terracotta or warm-grey text.
- Text over images without a contrast-tested treatment.
- Disabling zoom or using fixed heights that clip at 200%.
- Autoplaying carousels without controls.
- Hover-only information.
- Custom widgets with incomplete keyboard support.
- Claiming WCAG compliance without testing.

## Quality checklist

- [ ] One `h1`; logical heading hierarchy.
- [ ] Landmarks and skip link are present and correct.
- [ ] All interactive elements are keyboard operable.
- [ ] Focus is visible, high contrast, and never obscured.
- [ ] Mobile menu traps/restores focus and closes with Escape.
- [ ] Links and buttons use correct semantics and meaningful names.
- [ ] Forms have labels, help text, and associated errors.
- [ ] Search/filter updates are announced and recoverable.
- [ ] Images have appropriate alt text; decorative images are empty.
- [ ] Text and UI contrast meet WCAG 2.2 AA.
- [ ] State is not conveyed by colour alone.
- [ ] 200% zoom and 320px reflow work.
- [ ] Reduced motion is respected.
- [ ] Touch targets meet the minimum; 44×44 preferred.
- [ ] Dragging interactions have a single-pointer alternative.
- [ ] Help/navigation are consistent where applicable.
- [ ] Keyboard and screen-reader checks were actually performed.

## Expected deliverables

- An accessibility review with findings by severity and WCAG criterion.
- Implemented semantic structure, labels, focus behavior, and states.
- Accessible search/menu/gallery behavior.
- Contrast and zoom verification.
- Reduced-motion implementation.
- A record of tools, browsers, and assistive technologies tested — and what could not be tested.
- Remaining issues with a recommended fix and owner.
