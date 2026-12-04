---
name: Frontend Design
description: Use for premium visual design and front-end craft — editorial composition, typography, hierarchy, layout, imagery, and avoiding generic AI-generated aesthetics. Required for all DarStay UI work.
---

# Frontend Design

## Purpose

Own the visual quality of DarStay’s interface. This skill turns the brand direction into a composed, original page that feels designed by an experienced product and front-end team — not generated from a template.

It covers composition, hierarchy, typography, spacing, imagery, colour usage, detail, and the judgment required to make a landing page feel premium without decoration.

## When to use

Use this skill when:

- Designing or implementing any page, section, hero, navigation, property presentation, or editorial block.
- Choosing typography, spacing, layout, image treatment, or visual hierarchy.
- Reviewing a page for “AI-generated” or generic-template qualities.
- Translating `docs/BRAND_GUIDELINES.md` into a visual composition.
- Resolving a design that feels flat, noisy, repetitive, or interchangeable.

Pair with `design-system` for tokens and components, `responsive-design` for breakpoints, `interaction-design` for behavior, and `accessibility` for inclusive visual states.

## Required workflow

1. **Read the direction.** Read `AGENTS.md`, `docs/BRAND_GUIDELINES.md`, `docs/DESIGN_SYSTEM.md`, and the approved concept. For the initial implementation, this skill is loaded as part of the full 13-skill review in Phase 2.
2. **Inspect the existing page.** Identify the current hierarchy, grid, type, tokens, imagery, and patterns. Do not design in isolation from the codebase.
3. **State the concept.** In two or three sentences, describe the page’s visual idea and what makes it specific to DarStay. If the statement could apply to any travel site, revise it.
4. **Choose the focal point.** Define what the visitor should see first in each viewport. Remove or subordinate competing elements.
5. **Compose with type and space.** Establish the headline, supporting copy, image, and action relationships before adding any decoration.
6. **Apply the system.** Use approved tokens for colour, type, spacing, radii, borders, and motion. Do not invent one-off values.
7. **Design the rhythm.** Vary section anatomy and density. Do not repeat the same image/text row or card grid mechanically.
8. **Review at real sizes.** Check mobile, tablet, desktop, long copy, short copy, missing images, and focus states.
9. **Remove.** Delete any element that does not improve comprehension, emotion, or action. The last 10% is usually subtraction.
10. **Report.** State the visual decisions, trade-offs, files changed, and verification performed.

## Principles

### Editorial before decorative

Hierarchy comes from scale, weight, spacing, alignment, and imagery. Gradients, glows, glass, and animation cannot rescue a weak composition.

### One focal point per view

A hero should have one dominant headline and one clear action. A section should have one idea. If everything is emphasized, nothing is.

### Typography is the primary material

- DM Serif Display carries emotion and place.
- DM Sans carries clarity and utility.
- Use scale and measure deliberately; do not use many sizes and weights.
- Set body copy for reading, not for filling space.

### Warm restraint

- Forest, ivory, charcoal, and terracotta are enough.
- Terracotta is punctuation, not a background.
- White is an elevation, not the default canvas.
- Avoid pure black, pure grey, and gradients.

### Original composition

- Use asymmetry with purpose.
- Let images break the grid when it strengthens the story.
- Use fine rules, numbers, captions, and marginal notes as editorial devices.
- Avoid the predictable hero + three cards + feature grid + CTA sequence unless the approved concept specifically justifies it.

### Texture and specificity

Premium comes from specificity: the quality of the photograph, the exact word, the alignment of a caption, the space around a heading. Generic stock phrases and generic imagery undo the brand.

### Motion is subordinate

If an element needs animation to be interesting, the composition is not finished. Motion should reveal, confirm, or connect — never perform.

## Practical guidelines

### Composition

- Build a clear reading order in the DOM that matches the visual order.
- Use a 12-column desktop grid and intentional spans; avoid default 50/50 splits for every section.
- Let full-bleed imagery alternate with contained editorial text.
- Use negative space to create emphasis, especially around the hero and final CTA.
- Align related elements to a shared edge; do not centre everything.
- Use one strong image rather than several weak ones.
- Do not place text over busy photography without a contrast-tested treatment.

### Typography

- Use `clamp()` for fluid display sizes, but verify at each breakpoint.
- Keep body measure at 55–75 characters; use `max-width: 65ch` for long copy.
- Avoid orphan words in major headings where practical; do not hardcode line breaks.
- Use sentence case. Avoid long uppercase strings.
- Use the serif for short, expressive text and the sans for UI and body.
- Do not use faux bold, faux italic, or too many weights.

### Spacing and rhythm

- Use the spacing scale from `docs/DESIGN_SYSTEM.md`.
- Vary section spacing: a quiet text pause should not have the same padding as a full-bleed gallery.
- Use gap for layout; avoid margin chains.
- On mobile, reduce large empty gaps but preserve grouping.

### Imagery

- Choose images with a clear subject, natural light, and real texture.
- Crop intentionally; test the focal point at mobile and desktop.
- Use stable aspect ratios and responsive `sizes`.
- Use alt text that describes the image, not marketing copy.
- Do not use unlicensed imagery or present AI images as documentary property photography.

### Detail

- A thin rule, a small caption, or a well-set number can carry more brand character than a decorative shape.
- Keep border radii small and shadows nearly absent.
- Use icons sparingly and consistently.
- Make hover/focus states feel like the same brand, not a different UI kit.

### Responsive composition

- Design mobile first; do not shrink a desktop composition.
- Reflow asymmetric layouts rather than hiding content.
- Ensure the hero still has a clear focal point on a narrow screen.
- Avoid text over images on mobile unless contrast is guaranteed.
- Test 320px width and 200% zoom.

## Common mistakes to avoid

- Hero + three identical cards + feature grid as a default page structure.
- A wall of rounded cards with soft shadows and gradient icons.
- Purple/blue SaaS gradients, glassmorphism, or floating blobs.
- A coral Airbnb-like accent and a copied search bar.
- Too many type sizes, weights, and colours in one view.
- Every section centred with the same spacing.
- Decorative animation on scroll for every element.
- Low-contrast “elegant” grey text.
- Stock photography that contradicts the Mediterranean, editorial direction.
- Text over images without a controlled contrast treatment.
- Using the serif for body copy or buttons.
- Making the page “premium” by adding decoration instead of improving composition.
- Claiming a design is polished without checking the rendered result.

## Quality checklist

- [ ] The page has a stated visual concept specific to DarStay.
- [ ] Each viewport has one clear focal point.
- [ ] Typography uses DM Serif Display / DM Sans according to the system.
- [ ] Body copy is readable, with a controlled measure.
- [ ] Spacing follows the scale and section rhythm varies intentionally.
- [ ] The composition is original, not a generic travel/SaaS template.
- [ ] Imagery is licensed, intentional, and consistently treated.
- [ ] Terracotta is used as an accent, not a flood fill.
- [ ] Radii, borders, and shadows are restrained.
- [ ] States (hover, focus, active, disabled, empty) are designed.
- [ ] Mobile and tablet compositions are deliberate, not squeezed.
- [ ] Reduced motion and 200% zoom are supported.
- [ ] No unverified claims, ratings, prices, or availability.
- [ ] The rendered result was actually inspected.

## Expected deliverables

- A short visual concept statement and the reasoning behind it.
- Implemented UI within the approved scope, using design tokens and existing components.
- A clear hierarchy for every section, including mobile and desktop compositions.
- Intentional image treatment and alt-text guidance.
- Coverage of meaningful states and viewports.
- A list of files changed, design trade-offs, and the checks actually performed.
- Any new token or pattern documented and justified.
