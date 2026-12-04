---
name: Interaction Design
description: Use for DarStay micro-interactions, navigation transitions, search behavior, image galleries, justified carousels, subtle motion, Framer Motion, and reduced-motion support.
---

# Interaction Design

## Purpose

Design interactions that make DarStay feel responsive, calm, and trustworthy. Motion and feedback should clarify state, hierarchy, or spatial relationships — not decorate the page or demonstrate technical novelty.

This skill covers micro-interactions, navigation behavior, search feedback, galleries, carousels where justified, motion tokens, and reduced-motion support.

## When to use

Use this skill when:

- Designing hover, focus, active, loading, or success feedback.
- Building the mobile menu or navigation transitions.
- Designing search/filter behavior and result updates.
- Building an image gallery or deciding whether a carousel is justified.
- Adding Framer Motion or any animation.
- Reviewing motion for accessibility or performance.
- Fixing interactions that feel janky, excessive, or unclear.

Pair with `frontend-design`, `responsive-design`, and `accessibility`.

## Required workflow

1. **Read the constraints.** Read `AGENTS.md`, `docs/DESIGN_SYSTEM.md`, and the approved interaction plan. For the initial implementation, this skill is part of the full 13-skill review.
2. **Identify the purpose.** Name what the interaction must communicate: state change, spatial relationship, progress, validation, or feedback. If there is no purpose, do not animate.
3. **Choose the simplest mechanism.** CSS transition first; native browser behavior second; Framer Motion only when orchestration or gesture handling genuinely requires it.
4. **Define states.** Default, hover, focus-visible, active, disabled, loading, success, error, empty.
5. **Design the timing.** Use the motion tokens; keep feedback fast and reveals brief.
6. **Implement with accessibility.** Keyboard, screen reader, focus management, and reduced motion from the start.
7. **Test.** Keyboard only, touch, reduced motion, slow CPU/network, and repeated rapid interaction.
8. **Measure.** Check that motion does not harm INP, CLS, or the client bundle.
9. **Report.** State what moves, why, the fallback, and what was tested.

## Principles

### Purpose over polish

Every animation must answer “what does this help the user understand?” If the answer is “it looks nice,” it is probably unnecessary.

### Fast and quiet

- UI feedback: 120–180ms.
- State changes: 180–240ms.
- Deliberate reveals: up to 400ms.
- Avoid long, sequential choreography on a landing page.

### Interruptible and reversible

Users may click quickly, change their mind, or navigate away. Avoid animations that block input or cannot be interrupted.

### Accessible by default

Reduced motion, keyboard focus, and screen-reader announcements are not optional variants. They are the interaction.

### Performance is part of the feel

A janky 60fps animation is worse than a crisp instant state change. Prefer transform and opacity; avoid layout-triggering properties.

### Less motion, more hierarchy

A page with two meaningful transitions feels more premium than a page where every section fades in.

## Practical guidelines

### Micro-interactions

- Links: underline/colour shift with a clear focus state.
- Buttons: background/border shift, subtle press state, visible focus ring.
- Inputs: border and focus ring change; no bouncing labels.
- Cards/rows: if interactive, a restrained hover/focus-within treatment; do not hide essential content behind hover.
- Icons: avoid spinning or bouncing unless conveying loading.

### Navigation

- Desktop: active/current state must be clear without relying on colour alone.
- Mobile menu: short fade/slide; focus moves in, is trapped, Escape closes, focus returns.
- Sticky headers: if used, solid surface (no glass), no layout shift; account for anchor scroll offset.
- Skip link: visible on focus, immediate, high contrast.
- Do not animate route changes in a way that delays content or breaks back/forward behavior.

### Search and filters

- Update results immediately or with a short, non-blocking transition.
- Announce result counts in a polite live region.
- Provide a clear reset action.
- Show an empty state with a useful next step.
- Do not animate every result item; a subtle container transition is enough.
- Debounce only if profiling shows a need; avoid making search feel laggy.
- Preserve focus and input value during updates.
- If filters use URL state, ensure the back button behaves predictably.

### Galleries

- Use a gallery only if there are enough strong images to justify it.
- Provide visible previous/next controls with accessible names.
- Show current position (for example “2 of 5”) if it aids orientation.
- Support keyboard arrows when the gallery has focus.
- Do not autoplay.
- Provide a static grid fallback or a simple list of images for reduced motion/no-JS where feasible.
- Keep image dimensions stable to avoid CLS.

### Carousels: justification criteria

Use a carousel only when **all** are true:

- There is a genuine sequence or constrained space.
- The content cannot be shown as a simple grid or editorial list.
- Controls are accessible and the user can pause/stop any automatic movement (autoplay should generally be avoided).
- A non-carousel fallback exists for reduced motion, keyboard, or no-JS.
- The carousel does not hide essential content or create a “mystery meat” navigation.

If any criterion fails, use a grid/list instead.

### Framer Motion boundaries

Use Framer Motion only when:

- CSS cannot achieve the interaction cleanly.
- You need orchestration across multiple elements.
- You need layout animation or gesture handling that justifies the bundle.

Rules:

- Import only the needed APIs.
- Keep the client component small.
- Do not wrap the whole page in a motion provider.
- Respect `useReducedMotion`.
- Prefer CSS for hover, focus, and simple reveals.
- Measure the bundle impact.

### Scroll and reveal

- Avoid scroll-jacking and parallax.
- Reveal content only if it does not delay access or cause layout shift.
- Content must be visible without JavaScript.
- Do not animate every section; choose one or two moments.
- Ensure anchor links still land correctly with sticky headers.

### Loading and feedback

- Use a spinner only when the wait is real and unavoidable.
- Preserve layout and button width during loading.
- Set `aria-busy` appropriately.
- Prevent duplicate submissions.
- Do not fake progress or success.

## Common mistakes to avoid

- Animating everything on scroll.
- Long entrance sequences that delay reading.
- Hover-only information.
- Autoplaying carousels with no pause control.
- Carousels used as a default content grid.
- Parallax, scroll-jacking, cursor followers, or decorative loops.
- Ignoring `prefers-reduced-motion`.
- Animating layout properties (`width`, `height`, `top`, `left`) instead of transform/opacity.
- Shipping Framer Motion for a simple hover transition.
- Focus traps that do not restore focus.
- Search that does not announce results or has no empty state.
- Motion that harms INP or causes CLS.
- Using animation to hide a weak composition.

## Quality checklist

- [ ] Every interaction has a stated purpose.
- [ ] The simplest viable mechanism was chosen.
- [ ] Hover, focus-visible, active, disabled, and loading states are defined where relevant.
- [ ] Keyboard operation is complete and focus is visible.
- [ ] Mobile menu focus management and Escape behavior are correct.
- [ ] Search/filter feedback is clear, announced, and recoverable.
- [ ] Galleries have accessible controls and stable dimensions.
- [ ] Carousels meet the justification criteria or were avoided.
- [ ] `prefers-reduced-motion` is respected.
- [ ] Motion does not block input or delay content.
- [ ] Transform/opacity are preferred; layout animation is avoided.
- [ ] Framer Motion is used only where justified.
- [ ] INP/CLS impact was measured or reasonably assessed.
- [ ] The interaction was tested with keyboard, touch, and reduced motion.

## Expected deliverables

- An interaction inventory: element, purpose, trigger, timing, and fallback.
- Implemented states and transitions within the approved scope.
- Accessible keyboard and focus behavior.
- Reduced-motion behavior.
- Gallery/carousel controls and fallback, if applicable.
- A note on Framer Motion usage and bundle impact.
- Verification evidence for keyboard, touch, reduced motion, and performance.
