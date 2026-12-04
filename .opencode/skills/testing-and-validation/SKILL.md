---
name: Testing and Validation
description: Use for DarStay build, TypeScript, ESLint, responsive, browser, accessibility, functional, SEO, performance, and production-readiness validation.
---

# Testing and Validation

## Purpose

Verify that DarStay works as intended and meets its quality bar. Testing is not only automated unit tests: for a premium landing page, it includes build integrity, responsive behavior, browser compatibility, accessibility, SEO, performance, and honest reporting.

This skill defines what to check, how to check it, and how to report results without overstating coverage.

## When to use

Use this skill when:

- Finishing any implementation task.
- Preparing a page for review or release.
- Investigating a bug or regression.
- Validating accessibility, SEO, or performance.
- Checking responsive or cross-browser behavior.
- Writing acceptance criteria or a QA plan.

Pair with `accessibility`, `responsive-design`, `technical-seo`, `performance-optimization`, and `code-quality`.

## Required workflow

1. **Read the requirements.** Read `AGENTS.md`, the approved plan, `docs/IMPLEMENTATION_WORKFLOW.md`, and the relevant acceptance criteria. For the initial implementation, this skill is part of the full 13-skill review.
2. **Inspect the actual scripts.** Read `package.json`; do not assume `typecheck`, `lint`, `test`, or `build` exist.
3. **Define the test matrix.** List checks, tools, viewports, browsers, and what cannot be tested.
4. **Run static checks.** Typecheck, lint, build, and tests using the project’s commands.
5. **Test functionality.** Navigation, links, search/filter, menu, gallery, CTAs, states.
6. **Test responsive behavior.** Required widths, overflow, touch, zoom.
7. **Test accessibility.** Keyboard, focus, screen reader, contrast, reduced motion.
8. **Test SEO.** Metadata, headings, canonical, OG, sitemap, robots, JSON-LD.
9. **Test performance.** Lighthouse/browser metrics, images, fonts, JS, console.
10. **Test browsers.** Current Chrome, Safari, Firefox, Edge where available.
11. **Record evidence.** Exact commands, outputs, screenshots if useful, and pass/fail/not-run.
12. **Fix and re-test.** Confirm the fix; do not assume.
13. **Report.** Include residual risks and untested areas.

## Principles

### Evidence over confidence

A check passes only when it was executed and the result was observed. “Should work” is not a result.

### Test the production build

Dev server behavior is not enough. Run the production build and, where possible, the production server.

### Test behavior, not implementation

Verify what the user experiences: navigation, focus, results, layout, metadata. Avoid tests that only assert internal structure.

### Test the edges

Long content, no results, missing images, slow network, 320px width, 200% zoom, keyboard only, reduced motion, and rapid interaction.

### Accessibility is manual and automated

Automated tools catch some issues; they do not replace keyboard and screen-reader testing. Report what was actually done.

### SEO is verified in the rendered output

Inspect the head, sitemap, robots, and JSON-LD in the built page. Do not assume metadata is correct because the code exists.

### Performance is measured, not inferred

Record tool, profile, and metrics. Local scores vary; state the environment.

### Disclose gaps

If a browser, screen reader, or tool is unavailable, say so. Provide the next verification step.

## Practical guidelines

### Static checks

Use the actual scripts:

```text
typecheck → if configured
lint      → if configured
build     → production build
test      → if a test runner exists
```

- Run them after changes, not only at the end.
- Fix errors before broad manual testing.
- Do not disable rules to make a check pass without a documented reason.
- Do not add a test runner without approval.
- Check the build output for warnings, not just the exit code.

### Functional checks

- Every navigation link and anchor resolves.
- No dead buttons, `href="#"`, or placeholder routes.
- Mobile menu opens/closes, traps focus, closes on Escape, restores focus.
- Search/filter updates results, announces counts, resets, and shows an empty state.
- Gallery controls work with mouse, keyboard, and touch.
- CTAs are honest and lead somewhere real.
- Images load or fail gracefully.
- No console errors or hydration warnings.
- Forms (if any) validate, describe errors, and do not fake success.

### Responsive checks

Test at:

- 320px
- 375px
- 390px
- 768px
- 1024px
- 1280px
- 1440px
- Wide desktop (for example 1920px)
- Landscape phone (for example 667×375)

Check:

- No horizontal overflow.
- No clipped text or controls.
- Images preserve aspect ratio and focal point.
- Navigation is usable.
- Touch targets are adequate.
- Text remains readable at 200% zoom.
- Section rhythm and hierarchy hold.

### Browser checks

Test current stable:

- Chrome
- Safari (macOS/iOS if available)
- Firefox
- Edge

Record versions. If a browser is unavailable, state it and test the closest available engine. Do not claim Safari coverage from Chrome results.

### Accessibility checks

- Keyboard-only traversal of the whole page.
- Visible focus at every interactive element.
- Skip link.
- Heading order and landmarks.
- Accessible names for links, buttons, icon buttons, and controls.
- Form labels and errors.
- Contrast for text, controls, focus, and states.
- 200% zoom and 320px reflow.
- Reduced motion.
- Screen-reader smoke test with at least one browser/reader combination where available (for example VoiceOver/Safari or NVDA/Firefox).
- Automated check (axe or equivalent) if available; manually verify every finding.
- Target size, focus not obscured, dragging alternatives, and consistent help where applicable.

### SEO checks

- Title and meta description.
- One `h1`; logical headings.
- Canonical URL.
- Open Graph and Twitter tags.
- Sitemap contains only real routes.
- Robots allows crawling and references the sitemap.
- JSON-LD validates and matches visible content.
- Internal links resolve.
- Primary content is present without JavaScript.
- OG image loads and is legible.
- No fabricated claims or structured data.

### Performance checks

- Lighthouse mobile and desktop, or an equivalent measured audit.
- LCP, INP, CLS, TBT.
- Image weight, formats, `sizes`, priority.
- Font loading and layout shift.
- Client JS and hydration.
- Console errors and long tasks.
- Third-party requests.
- Test the production build with throttling.

### Visual checks

- Screenshot or compare key states at mobile/tablet/desktop.
- Check hover, focus, active, disabled, empty, error, and loading states.
- Check long copy and short copy.
- Check image loading and failure.
- Visual regression tooling is optional; do not add it without approval.
- If tooling is unavailable, document the manual review.

### Test data and environment

- Use representative content lengths.
- Do not test only the happy path.
- Use a production build for performance and metadata.
- Note environment differences (local vs deployed).
- Do not test with secrets or real personal data.

## Common mistakes to avoid

- Claiming tests passed without running them.
- Testing only the dev server.
- Testing only one viewport.
- Assuming Chrome results cover Safari/Firefox.
- Automated accessibility checks only, with no keyboard test.
- Checking metadata in code but not in the rendered head.
- Ignoring console warnings and hydration errors.
- Testing only the happy path.
- Adding a test framework without approval.
- Disabling lint/type rules to make the build pass.
- Reporting “Lighthouse 100” without context or evidence.
- Forgetting 200% zoom, reduced motion, and keyboard.
- Not reporting what could not be tested.
- Hiding known issues in the final report.

## Quality checklist

- [ ] Actual project scripts were inspected.
- [ ] Typecheck, lint, build, and tests were run or explicitly not run.
- [ ] Functional flows were tested.
- [ ] Mobile menu, search, gallery, and CTAs behave correctly.
- [ ] Required responsive widths were checked.
- [ ] No horizontal overflow, clipping, or touch-target issues.
- [ ] Keyboard and focus behavior were tested.
- [ ] Screen-reader testing was performed or explicitly marked unavailable.
- [ ] Contrast, zoom, and reduced motion were checked.
- [ ] Metadata, headings, canonical, OG, sitemap, robots, and JSON-LD were verified in the built output.
- [ ] Performance was measured with a stated environment.
- [ ] Current browsers were tested or gaps were disclosed.
- [ ] Console errors and hydration warnings were checked.
- [ ] No fabricated content or evidence.
- [ ] Results are reported as pass/fail/not-run with commands.
- [ ] Remaining risks are documented.

## Expected deliverables

- A test plan with scope, tools, viewports, browsers, and limitations.
- Exact commands and outcomes for static checks.
- Functional, responsive, browser, accessibility, SEO, and performance results.
- Screenshots or notes for visual states where useful.
- A list of defects by severity with reproduction steps.
- Fixes applied and re-test results.
- An honest coverage statement: what passed, what failed, what was not tested.
- A production-readiness recommendation.
