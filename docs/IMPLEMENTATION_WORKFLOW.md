# DarStay — Implementation Workflow

**Version:** 1.0
**Owner:** Project lead / Frontend Architect
**Status:** Mandatory workflow for all implementation work.
**Related:** `AGENTS.md`, all eight roles, all thirteen skills, all five documents in `docs/`

---

## 1. Purpose

This document defines the mandatory sequence for moving DarStay from an approved concept to a tested implementation. It exists to prevent:

- Coding before the repository and requirements are understood.
- Generic AI-generated design decisions.
- Scope creep and unapproved features.
- Accessibility, SEO, or performance being treated as afterthoughts.
- Claims of work or verification that did not happen.

The workflow is intentionally front-loaded. For the **initial website implementation**, no application code may be written until Phases 1–6 are complete and the user has explicitly approved the plan.

---

## 2. Non-negotiable rules

1. **No implementation without approval.** The initial build, new pages, major sections, dependencies, and architectural changes require an approved plan.
2. **No reading claims without evidence.** The agent must actually open roles, skills, and docs. A skill description is not the skill.
3. **All 8 roles and all 13 skills are reviewed for the initial implementation**, even when a role’s expertise seems secondary.
4. **Inspect before proposing.** The repository, scripts, assets, and constraints are facts to verify, not assumptions.
5. **No fabricated content or evidence.** Do not invent properties, ratings, reviews, availability, prices, testimonials, business claims, search volumes, test results, or performance scores.
6. **No scope creep.** Implement only the approved plan. New ideas go into a follow-up proposal.
7. **Accessibility, performance, and SEO are acceptance criteria**, not optional polish.
8. **Report actual results.** Pass, fail, or not run — never “should work.”

---

## 3. Workflow overview

```text
Phase 1  Repository inspection
Phase 2  Read AGENTS.md, all 8 roles, all 13 skills, relevant docs
Phase 3  Audit the existing repository
Phase 4  Define the visual concept and design system
Phase 5  Prepare the website architecture and implementation plan
Phase 6  Present the plan for explicit user approval
Phase 7  Implement only after approval
Phase 8  Test and optimize
Phase 9  Perform final quality review and handoff
```

Phases 1–6 are **read-only with respect to application code**. Phase 4 may update design documentation or produce wireframes if the user approves; it must not implement the website.

---

## 4. Phase 1 — Repository inspection

### Goal

Understand the actual repository before making claims or plans.

### Required actions

- Read `AGENTS.md` if it is not already in context.
- List the repository tree, including hidden files.
- Identify whether the project is empty, scaffolded, or partially implemented.
- Check for:
  - `package.json`, lockfile, package manager, Node version.
  - Next.js configuration and version.
  - TypeScript configuration and strictness.
  - Tailwind version and configuration.
  - ESLint, Prettier, test runner, and CI configuration.
  - Existing `app/`, `src/`, `components/`, `content/`, `public/` structure.
  - Existing routes, pages, metadata, sitemap, robots, and JSON-LD.
  - Existing design tokens, global styles, fonts, and components.
  - Existing images and licensing notes.
  - `.env` files or documented environment variables (do not print secrets).
  - Git status and uncommitted changes.
  - Existing instructions in `CLAUDE.md`, nested `AGENTS.md`, `.claude/rules/`, or other project conventions.
- Note anything missing rather than assuming it exists.

### Output

A short **Repository Inspection Report**:

- Current state.
- Stack and versions (confirmed).
- Available scripts (confirmed).
- Existing conventions.
- Existing assets/content.
- Risks and unknowns.
- Whether the repository is ready for Phase 2.

### Gate

Do not propose a stack or file structure that contradicts confirmed repository facts.

---

## 5. Phase 2 — Read instructions, roles, skills, and documentation

### Goal

Load the complete decision framework before auditing or planning.

### Required reading

**Root instructions:**

- `AGENTS.md` — entire file.

**Roles (8), entire files:**

1. `.opencode/roles/creative-director.md`
2. `.opencode/roles/ui-ux-designer.md`
3. `.opencode/roles/frontend-architect.md`
4. `.opencode/roles/frontend-developer.md`
5. `.opencode/roles/seo-specialist.md`
6. `.opencode/roles/performance-engineer.md`
7. `.opencode/roles/accessibility-specialist.md`
8. `.opencode/roles/qa-engineer.md`

**Skills (13), entire `SKILL.md` bodies via the `skill` tool:**

1. `frontend-design`
2. `ui-ux-design`
3. `design-system`
4. `nextjs-architecture`
5. `responsive-design`
6. `interaction-design`
7. `accessibility`
8. `seo-optimization`
9. `technical-seo`
10. `performance-optimization`
11. `image-optimization`
12. `code-quality`
13. `testing-and-validation`

**Documentation (5), entire files:**

1. `docs/BRAND_GUIDELINES.md`
2. `docs/DESIGN_SYSTEM.md`
3. `docs/PROJECT_ARCHITECTURE.md`
4. `docs/SEO_STRATEGY.md`
5. `docs/IMPLEMENTATION_WORKFLOW.md` (this file)

### Rules

- Use the `skill` tool with the exact lowercase kebab-case ID. Do not rely on the skill list description.
- If a skill references a supporting file, read it when required.
- If a file is missing, stop and report it. Do not invent its contents.
- If two documents conflict, apply the conflict-resolution order in `AGENTS.md` and raise the conflict.
- Keep a review log (template below) so the agent can honestly state what was read.

### Review log template

```text
Phase 2 review log
- AGENTS.md: read [date/time]
- Roles: 8/8 read — list files
- Skills: 13/13 loaded — list IDs
- Docs: 5/5 read — list files
- Missing/unreadable: [none | details]
- Conflicts found: [none | details]
```

### Gate

The initial implementation may not proceed until the log shows **8/8 roles, 13/13 skills, and 5/5 docs**, plus `AGENTS.md`.

---

## 6. Phase 3 — Audit the existing repository

### Goal

Establish an evidence-based baseline before designing or coding.

### Audit dimensions

#### 3.1 Product and content

- What exists today?
- Is the proposition clear?
- Are there real properties, locations, images, and contact details?
- Which content is placeholder or illustrative?
- Are there unverifiable claims?

#### 3.2 Design

- Existing visual language, tokens, typography, spacing, and components.
- Consistency with the DarStay brand direction.
- Generic AI/template patterns, card walls, excessive effects.
- Responsive composition and content density.

#### 3.3 Architecture and code quality

- Next.js version and App Router usage.
- Server/client boundaries.
- TypeScript strictness and `any` usage.
- Component size, duplication, and coupling.
- Content/data separation.
- Dependency bloat and unused code.
- Error, empty, and loading states.

#### 3.4 Accessibility

- Semantic structure, heading order, landmarks.
- Keyboard access, focus visibility, mobile menu behavior.
- Form labels and errors.
- Contrast, alt text, reduced motion, zoom/reflow.
- Known WCAG 2.2 AA gaps.

#### 3.5 SEO

- Title, description, canonical, headings.
- Open Graph/Twitter.
- Sitemap, robots, indexability.
- Structured data accuracy.
- Crawlable content and internal links.

#### 3.6 Performance

- Rendering model and client JavaScript.
- LCP candidate and image strategy.
- Font loading.
- Bundle composition.
- Layout shift risks.
- Third-party scripts.

#### 3.7 Verification

- Available scripts and tools.
- Whether typecheck, lint, build, tests, Lighthouse, or browser automation can run.
- Missing tooling and blockers.

### Output

An **Audit Report** with:

- Confirmed findings, with file references where possible.
- Severity: blocker / high / medium / low.
- Evidence (not speculation).
- Recommended actions, mapped to the workflow phases.
- Open questions for the user.

### Gate

No implementation plan may ignore a confirmed blocker. If the repository is empty, state that clearly and plan a scaffold rather than pretending to audit existing code.

---

## 7. Phase 4 — Define the visual concept and design system

### Goal

Create a distinctive, approved visual direction before architecture and code.

### Lead

Creative Director, with UI/UX Designer and Frontend Architect.

### Required activities

1. **Concept statement.** In one or two paragraphs, define the page’s visual idea, mood, and difference from generic templates and Airbnb.
2. **Art direction.** Photography treatment, composition, materials, light, and graphic language.
3. **Typography.** Confirm DM Serif Display / DM Sans usage, scale, and hierarchy.
4. **Colour.** Confirm the forest/ivory/terracotta system, proportions, and accessible derived tokens.
5. **Layout language.** Editorial grid, asymmetry, section rhythm, whitespace, rules, radii, shadows.
6. **Motion language.** What moves, why, and what stays still.
7. **Content direction.** Voice, section themes, and the level of specificity required.
8. **Responsive concept.** How the composition changes on mobile and tablet; how navigation works.
9. **Design-system draft.** Tokens, key components, property presentation patterns, and states.
10. **Risk review.** Flag anything that could become generic, inaccessible, slow, or hard to maintain.

### Output

- A concise **Creative Direction** document or section.
- Updated `docs/BRAND_GUIDELINES.md` / `docs/DESIGN_SYSTEM.md` if decisions change (documentation only).
- Optional low-fidelity wireframes or layout sketches if the environment supports them.
- A list of approved patterns and rejected directions.

### Gate

The Creative Director must explicitly approve the visual direction before Phase 5 architecture is finalized. If the concept is generic, derivative, or contradicts the brand, revise it before proceeding.

---

## 8. Phase 5 — Prepare the website architecture and implementation plan

### Goal

Turn the approved concept into a concrete, reviewable plan.

### Lead

Frontend Architect, with UI/UX Designer, SEO Specialist, Performance Engineer, Accessibility Specialist, and QA Engineer.

### Required plan contents

1. **Scope statement.** What will be built; what is explicitly excluded.
2. **Route map.** Every route, anchor, and navigation target. No dead links.
3. **File plan.** Exact files/directories to create or modify, with purpose.
4. **Component plan.** Server/client boundaries, props, variants, and states.
5. **Content model.** Types, data shape, placeholder policy, and licensing.
6. **Rendering strategy.** Static generation, server components, client islands.
7. **Styling plan.** Tailwind version, token implementation, global CSS scope.
8. **Font and image plan.** `next/font`, image sources, dimensions, `sizes`, LCP candidate.
9. **SEO plan.** Title, description, canonical, OG/Twitter, sitemap, robots, JSON-LD.
10. **Accessibility plan.** Landmarks, heading outline, keyboard interactions, focus management, live regions.
11. **Performance plan.** Budgets, lazy loading, client JS limits, measurement method.
12. **Dependency plan.** Every addition, reason, cost, and approval status.
13. **Verification plan.** Exact commands, browser widths, accessibility checks, SEO checks, performance checks.
14. **Task breakdown.** Ordered, small, reviewable steps.
15. **Risks and assumptions.** Clearly separated from facts.
16. **Open questions.** Only questions that materially affect the result.

### Rules

- Do not write application code in this phase.
- Do not add dependencies to the plan without justification.
- Do not assume scripts, versions, or tools exist.
- Do not invent content or assets to fill gaps; mark placeholders.
- Keep the plan proportional to a landing page. A 40-component design system is not justified.
- If the plan requires a detail page, CMS, backend, or form submission, explicitly flag it as out of scope until approved.

### Output

An **Implementation Plan** that a different engineer could execute without guessing. It should include a short “not doing” list to protect scope.

### Gate

The plan must be reviewed by the relevant roles:

- Creative Director: visual fidelity and brand.
- UI/UX Designer: flow, hierarchy, responsiveness.
- Frontend Architect: structure, boundaries, maintainability.
- SEO Specialist: metadata, headings, structured data.
- Performance Engineer: LCP, JS, images, fonts.
- Accessibility Specialist: semantics, keyboard, focus, contrast.
- QA Engineer: testability and acceptance criteria.

---

## 9. Phase 6 — Present the plan for explicit user approval

### Goal

Obtain a clear decision before implementation.

### Required actions

Present, in plain language:

1. The proposed concept and why it is distinctive.
2. The page structure and key interactions.
3. The stack and any dependencies.
4. The content and asset assumptions.
5. The SEO, accessibility, and performance approach.
6. The file plan and implementation order.
7. Risks, unknowns, and decisions that need input.
8. What is explicitly **not** included.

Then ask for explicit approval. Do not treat silence, a general “looks good,” or approval of a different artifact as approval to implement.

### Approval record

```text
Approval status: APPROVED / CHANGES REQUESTED / NOT APPROVED
Approved scope: [summary]
Conditions: [if any]
Date: [date]
```

### Gate

**No application code may be written before an explicit approval is recorded.** If the user requests changes, return to Phase 4 or 5 as appropriate. If the user asks to start without a plan, explain the workflow and ask for approval of a minimal plan.

---

## 10. Phase 7 — Implement only after approval

### Goal

Build the approved design with production quality, without scope creep.

### Implementation order

Adapt to the plan, but generally:

1. **Project scaffold** — only the approved stack and scripts.
2. **Tokens and global foundations** — colours, type, spacing, focus, reduced motion.
3. **Layout shell** — skip link, header, footer, containers, section rhythm.
4. **Content model** — typed content and placeholder policy.
5. **Primary sections** — hero, discovery, property presentation, story, CTA.
6. **Responsive behavior** — mobile navigation, reflow, touch targets.
7. **Interactions** — search/filter, gallery, motion, only as approved.
8. **SEO** — metadata, canonical, OG, sitemap, robots, JSON-LD.
9. **Images and fonts** — optimization, sizes, priority, licensing notes.
10. **Polish** — alignment, states, empty/error handling, copy consistency.

### Rules

- Read the relevant role and skill instructions before the workstream. For the initial build, all were read in Phase 2; re-load a skill if the implementation details are no longer in context.
- Keep each change reviewable. Do not mix refactors with features.
- Do not add unapproved dependencies, pages, sections, or data.
- Do not hardcode secrets or real personal data.
- Do not create fake success states for forms or bookings.
- Do not use placeholder links that 404.
- Check the rendered result at mobile, tablet, and desktop as you go.
- Stop and ask if a requirement is ambiguous or a check reveals a structural problem.
- Report progress factually. Do not claim a section is “done” if states or responsiveness are incomplete.

### Output

Working implementation in the approved scope, with a change log and any deviations from the plan documented.

### Gate

Before Phase 8, the page must build and render without known blockers. If the build fails, fix it before broad testing.

---

## 11. Phase 8 — Test and optimize

### Goal

Verify the implementation against the requirements and improve what is measurably weak.

### 8.1 Static checks

Use the project’s actual scripts:

```text
typecheck → if configured
lint      → if configured
build     → production build
test      → if a test runner exists
```

Record exact commands and outcomes. If a script does not exist, say so; do not invent it.

### 8.2 Responsive and browser checks

- Widths: 320, 375, 390, 768, 1024, 1280, 1440, and wide desktop.
- No horizontal overflow.
- Text remains readable; no clipped headings or controls.
- Images maintain aspect ratio and focal point.
- Mobile menu opens, traps focus, closes with Escape, and restores focus.
- Touch targets are adequate.
- Test current Chrome, Safari, Firefox, and Edge where available; note what was actually tested.

### 8.3 Accessibility checks

- Keyboard-only navigation through the entire page.
- Visible focus at every interactive element.
- Skip link works.
- Heading order and landmarks are correct.
- Accessible names for icon buttons, links, and controls.
- Form labels, errors, and descriptions.
- Contrast for text, buttons, borders, and focus rings.
- 200% zoom and 320px reflow.
- Reduced motion.
- Screen-reader smoke test where the environment permits; report the combination.
- Automated checks (axe or equivalent) if available, with manual verification of results.

### 8.4 SEO checks

- Title, meta description, canonical.
- One `h1`; logical heading hierarchy.
- Open Graph and Twitter metadata.
- Sitemap includes only real routes.
- Robots allows crawling and references the sitemap.
- JSON-LD validates and matches visible content.
- Internal links resolve; no dead anchors.
- Primary content is present in server-rendered HTML.

### 8.5 Performance checks

- Lighthouse (mobile and desktop) or an equivalent measured audit.
- LCP, INP, CLS.
- Image weight, formats, `sizes`, and priority.
- Font loading and layout shift.
- JavaScript bundle and client boundaries.
- Console errors and hydration warnings.
- Third-party requests (should be none by default).

### 8.6 Optimization loop

For each material issue:

1. Identify the cause with evidence.
2. Apply the smallest correct fix.
3. Re-run the relevant check.
4. Record the result.

Do not “optimize” by hiding content, removing accessibility features, or adding unapproved complexity.

### Output

A **Verification Report** with:

- Commands and results.
- Viewports and browsers tested.
- Accessibility checks and findings.
- SEO validation.
- Performance metrics (actual).
- Remaining issues and severity.
- Fixes applied.

### Gate

No unresolved blocker or high-severity accessibility/SEO/performance issue may be carried into Phase 9 without explicit disclosure and user acceptance.

---

## 12. Phase 9 — Final quality review and handoff

### Goal

Confirm the work is complete, honest, and ready for the user’s next decision.

### 9.1 Role sign-off

| Role | Confirms |
| --- | --- |
| Creative Director | Visual direction, brand consistency, photography, distinctive composition. |
| UI/UX Designer | Flow, hierarchy, navigation, search, responsive behavior, conversion clarity. |
| Frontend Architect | Structure, boundaries, rendering, types, maintainability, dependencies. |
| Frontend Developer | Implementation, states, responsiveness, interactions, code quality. |
| SEO Specialist | Title, description, headings, internal links, structured data accuracy. |
| Performance Engineer | Core Web Vitals, images, fonts, bundles, measured results. |
| Accessibility Specialist | WCAG 2.2 AA, keyboard, focus, semantics, contrast, reduced motion. |
| QA Engineer | Functional, responsive, browser, SEO, accessibility, production readiness. |

Sign-off must be based on actual review, not assumption. If a role could not verify something, it says so.

### 9.2 Definition of done

Use the checklist in `AGENTS.md` Section 16. At minimum:

- Approved scope implemented.
- Typecheck/lint/build/tests pass or blockers are disclosed.
- Responsive and browser checks complete.
- Accessibility checks complete.
- SEO metadata, sitemap, robots, and structured data validated.
- Images optimized and licensed.
- Performance measured.
- No fabricated claims.
- Documentation updated.
- Residual risks reported.

### 9.3 Final report

Provide:

1. Summary of what was built.
2. Files created/modified.
3. Key decisions and deviations.
4. Exact verification commands and outcomes.
5. Known limitations and follow-ups.
6. Confirmation that no unapproved scope was added.
7. Next step requiring user approval (for example, deployment or content replacement).

### Gate

Do not deploy, publish, or create a commit unless the user explicitly asks. The final review ends with a recommendation, not an unrequested external action.

---

## 13. Task classification for later work

After the initial build, use the same principles proportionally.

| Task type | Required reading | Approval |
| --- | --- | --- |
| Copy tweak / small style fix | `AGENTS.md`, relevant skill(s) | Follow user request; no broad plan needed unless scope grows. |
| New section or component | `AGENTS.md`, relevant roles/skills, affected docs | Present a short plan and get approval if substantial. |
| New route / metadata change | `AGENTS.md`, SEO + architecture skills, SEO docs | Plan and approval. |
| Dependency / architecture change | All relevant roles/skills | Explicit plan and approval. |
| New page collection / feature | Full workflow | Explicit approval before code. |

When in doubt, classify upward. A small change that affects accessibility, SEO, performance, or architecture is not “just a tweak.”

---

## 14. Stop conditions

Stop and ask the user when:

- The repository state contradicts the plan.
- A required asset, content, domain, or business fact is missing and cannot be safely placeholdered.
- A requirement conflicts with accessibility, performance, or honesty rules.
- A new dependency or architectural change is needed but not approved.
- A design decision would materially change the brand direction.
- A check fails in a way that requires a scope decision.
- The user asks for fabricated content, ratings, reviews, availability, or claims.
- The approved scope is unclear.

Do not stop for decisions that are already covered by the approved plan and documented conventions. Proceed, and report the decision.

---

## 15. Workflow checklist

### Before implementation

- [ ] Phase 1 repository inspection complete.
- [ ] `AGENTS.md` read.
- [ ] 8/8 roles read.
- [ ] 13/13 skills loaded in full.
- [ ] 5/5 docs read.
- [ ] Audit complete with evidence.
- [ ] Visual concept approved by Creative Director.
- [ ] Design system direction defined.
- [ ] Architecture and implementation plan complete.
- [ ] Plan reviewed by relevant roles.
- [ ] Ambiguities resolved or explicitly accepted.
- [ ] Explicit user approval recorded.

### After implementation

- [ ] Approved scope only.
- [ ] Static checks run and reported.
- [ ] Responsive checks complete.
- [ ] Browser checks reported.
- [ ] Accessibility checks complete.
- [ ] SEO checks complete.
- [ ] Performance measured.
- [ ] No fabricated content or evidence.
- [ ] Documentation updated.
- [ ] Final report delivered.

---

## 16. Review log template

```text
DarStay implementation review log

Phase 1 — Repository inspection
- Repository state:
- Stack/version:
- Scripts:
- Existing conventions:
- Risks:

Phase 2 — Reading
- AGENTS.md: read
- Roles: 8/8 — [list]
- Skills: 13/13 — [list]
- Docs: 5/5 — [list]
- Missing/conflicts:

Phase 3 — Audit
- Blockers:
- High:
- Medium:
- Low:
- Open questions:

Phase 4 — Concept
- Concept:
- Approved by Creative Director: yes/no
- Rejected directions:

Phase 5 — Plan
- Routes:
- Components:
- Content:
- SEO:
- Accessibility:
- Performance:
- Dependencies:
- Verification:

Phase 6 — Approval
- Status:
- Conditions:
- Date:

Phase 7 — Implementation
- Files:
- Deviations:
- Known issues:

Phase 8 — Verification
- Typecheck:
- Lint:
- Build:
- Tests:
- Responsive:
- Browsers:
- Accessibility:
- SEO:
- Performance:

Phase 9 — Final review
- Role sign-offs:
- Residual risks:
- Next step:
```
