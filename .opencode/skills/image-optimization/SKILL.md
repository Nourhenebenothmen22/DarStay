---
name: Image Optimization
description: Use for DarStay Next.js Image usage, WebP/AVIF, responsive sizes, dimensions, compression, lazy loading, priority loading, licensing, art direction, and avoiding layout shifts.
---

# Image Optimization

## Purpose

Deliver DarStay’s photography at high visual quality without hurting load time, stability, or accessibility. Images carry most of the brand’s emotional weight, so they must be selected, cropped, sized, and loaded with care.

This skill covers `next/image`, formats, responsive sizes, dimensions, compression, lazy/priority loading, art direction, licensing, and CLS.

## When to use

Use this skill when:

- Adding or replacing any content image.
- Choosing the hero/LCP image.
- Setting image dimensions, `sizes`, `priority`, or `object-position`.
- Preparing art-directed mobile and desktop crops.
- Auditing image weight, layout shift, or alt text.
- Sourcing or licensing photography.

Pair with `performance-optimization`, `frontend-design`, `responsive-design`, and `accessibility`.

## Required workflow

1. **Read the direction.** Read `docs/BRAND_GUIDELINES.md`, `docs/DESIGN_SYSTEM.md`, and the approved page plan. For the initial implementation, this skill is part of the full 13-skill review.
2. **Inventory the images.** List each image, its purpose, placement, aspect ratio, source, and licence.
3. **Identify the LCP image.** Usually the hero. Only that image gets priority loading.
4. **Choose the crop.** Define the focal point and aspect ratio for mobile and desktop. Decide if art direction is needed.
5. **Prepare sources.** Use appropriately sized originals; do not upscale. Optimize compression.
6. **Write alt text.** Describe the content and purpose; decorative images get `alt=""`.
7. **Implement with `next/image`.** Provide `width`, `height`, `sizes`, and `alt`. Use `priority` only for the LCP image.
8. **Reserve space.** Set aspect ratio or dimensions so layout does not shift.
9. **Test.** Check mobile/desktop crops, slow network, missing image, and CLS.
10. **Record licensing.** Document source and usage rights.
11. **Report.** List images, formats, sizes, loading behavior, and verification.

## Principles

### The right image at the right size

Do not serve a 4000px image to a 375px viewport. Use `sizes` and the image pipeline to deliver an appropriate candidate.

### The LCP image is special

The largest above-the-fold image should load early and must not be lazy-loaded. Do not mark every image priority.

### Stability is part of quality

Every image must reserve its space. A beautiful image that causes layout shift is a defect.

### Crop with intent

Do not distort images or crop out the subject. Define a focal point and test both mobile and desktop.

### Accessibility is not optional

Alt text is part of the content. Decorative images should be silent; informative images should be described.

### Licensing is part of delivery

Do not use unlicensed stock, scraped images, or AI-generated images presented as documentary property photography. Record the source and licence.

### Quality and weight are a trade-off

Use modern formats and sensible compression. A slightly softer image that loads fast is usually better than a pristine 8MB file.

## Practical guidelines

### Next.js Image

- Use `next/image` for content images.
- Provide `width` and `height` (intrinsic dimensions) or a stable aspect ratio.
- Provide `sizes` for responsive layouts.
- Use `alt` on every image; use `alt=""` for decorative images.
- Use `priority` only for the true LCP image.
- Use `loading="lazy"` implicitly for below-the-fold images (the default).
- Use `placeholder="blur"` only when a small blur data URL is available and does not add excessive weight.
- Use `quality` deliberately; do not lower it until the image looks poor.
- Use `unoptimized` only for a measured reason (for example, an SVG logo).
- Do not use `<img>` for content images; use it only for small inline assets where appropriate.

### Formats

- Prefer AVIF/WebP through the Next.js image pipeline.
- Keep a high-quality source (JPEG/PNG/WebP) for the optimizer.
- Use SVG for logos/icons, not photographs.
- Avoid animated GIFs; use video with controls or a static image if motion is essential.
- Do not use huge PNG photographs.

### Dimensions and aspect ratios

Use the ratios in `docs/DESIGN_SYSTEM.md`:

| Context | Ratio |
| --- | --- |
| Hero | 16:9 or 3:2 |
| Feature stay | 4:5 |
| Editorial row | 4:3 or 3:2 |
| Stay index thumbnail | 4:3 |
| Mosaic dominant | 3:2 or 4:5 |
| Mosaic secondary | 1:1 or 4:3 |
| OG image | 1200×630 |

- Set the ratio in CSS or via dimensions so the space is reserved.
- Do not use fixed pixel heights for images that must adapt.
- Use `object-fit: cover` and `object-position` for focal points.
- Test the crop at 320px, 768px, and desktop.

### Responsive `sizes`

Use `sizes` that match the rendered width:

```text
Full-bleed hero:            100vw
Half-width editorial image: (min-width: 1024px) 50vw, 100vw
Three-up gallery:           (min-width: 1024px) 33vw, 100vw
Fixed 320px thumbnail:      320px
```

- Do not use `100vw` for a small thumbnail.
- Account for container gutters and gaps.
- Verify the browser chooses a sensible candidate in the Network panel.
- Use `<picture>`/art direction only if the mobile and desktop crops genuinely need different images.

### Priority and lazy loading

- `priority` on the hero/LCP image only.
- Do not use `priority` on a gallery, feature image below the fold, or multiple images in the same viewport.
- Lazy-load below-the-fold images by default.
- Do not lazy-load an image that is visible on first paint.
- Preload the LCP image only if the framework does not already handle it; avoid duplicate preloads.
- Do not preload every image.

### Compression and source sizes

- Resize sources to the largest rendered size (with 2× for high-density where justified).
- Use quality settings that preserve skin tones, foliage, and architectural detail.
- Check file sizes; a hero should not be several megabytes.
- Avoid re-compressing already compressed images repeatedly.
- Keep original licensed assets in a documented location, not necessarily in the public bundle.

### Alt text and captions

- Informative: describe the subject and context.
- Decorative: `alt=""`.
- Do not start every alt with the brand or a keyword.
- Do not repeat the caption verbatim.
- Use captions for context or credit, not keyword stuffing.
- If an image contains essential text, provide that text nearby.

### Art direction

- Use art direction only when the composition breaks between viewports.
- Provide crops that preserve the subject and the intended mood.
- Test with the actual text overlay if any.
- Keep the DOM order and alt text consistent with the visible image.
- Do not serve a desktop crop to mobile when it loses the subject.

### Licensing and sourcing

- Use licensed, attributed where required, or original imagery.
- Record source, licence, and usage notes in the project’s asset documentation.
- Do not scrape competitor sites.
- Do not present AI-generated imagery as documentary photography of a real property.
- Use placeholders only when clearly marked and replaceable.
- Avoid identifiable people without releases.

## Common mistakes to avoid

- Multiple `priority` images.
- Lazy-loading the hero.
- Missing `width`/`height` or aspect ratio, causing CLS.
- `sizes="100vw"` for a thumbnail.
- Serving oversized originals.
- Using `<img>` for content images and bypassing the pipeline.
- Using unlicensed or watermarked images.
- Distorting images or cropping out the subject.
- Keyword-stuffed alt text.
- `alt=""` on informative images.
- Animated GIFs or autoplaying background video with no fallback.
- Using `unoptimized` without a reason.
- Ignoring the mobile crop.
- Claiming images are optimized without checking the Network panel.

## Quality checklist

- [ ] Every content image uses `next/image`.
- [ ] The LCP image is identified and prioritized; no other image is priority.
- [ ] Below-the-fold images are lazy-loaded.
- [ ] Dimensions/aspect ratios are set and space is reserved.
- [ ] `sizes` matches the rendered layout.
- [ ] Modern formats are served through the pipeline.
- [ ] Source images are appropriately sized and compressed.
- [ ] Mobile and desktop crops preserve the subject.
- [ ] Alt text is meaningful or intentionally empty.
- [ ] Licensing is documented.
- [ ] No layout shift from images.
- [ ] OG image is 1200×630 and legible.
- [ ] The result was checked in the Network panel and at multiple widths.

## Expected deliverables

- An image inventory with purpose, source, licence, ratio, and loading behavior.
- Implemented `next/image` usage with dimensions and `sizes`.
- Correct priority/lazy-loading strategy.
- Alt text for every image.
- Mobile/desktop crop decisions.
- Documented licensing.
- Verification evidence for weight, CLS, and responsive selection.
