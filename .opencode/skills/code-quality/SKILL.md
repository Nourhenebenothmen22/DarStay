---
name: Code Quality
description: Use for DarStay TypeScript strictness, component design, naming, separation of concerns, maintainability, error handling, duplication, and avoiding unnecessary abstraction.
---

# Code Quality

## Purpose

Keep DarStay’s code clear, typed, cohesive, and easy to change. A premium landing page still needs production-grade code: readable components, explicit interfaces, deliberate error handling, and no accidental complexity.

This skill covers TypeScript, naming, component design, state, effects, comments, error handling, duplication, and abstraction.

## When to use

Use this skill when:

- Writing or reviewing any TypeScript/React code.
- Designing a component API or extracting a shared component.
- Handling errors, empty states, or edge cases.
- Reviewing naming, file organization, or imports.
- Deciding whether to abstract or duplicate.
- Preparing code for review or handoff.

Pair with `nextjs-architecture`, `testing-and-validation`, and the relevant domain skill.

## Required workflow

1. **Read the conventions.** Read `AGENTS.md`, `docs/PROJECT_ARCHITECTURE.md`, and nearby code. Follow the repository’s actual style.
2. **Understand the responsibility.** State what the component/module does in one sentence. If it needs “and,” consider splitting.
3. **Choose the simplest design.** Prefer plain functions, native APIs, and composition.
4. **Define types and interfaces.** Make props and data explicit. Avoid `any`.
5. **Implement small.** Keep functions and components focused; extract only when repetition is real.
6. **Handle failure deliberately.** Cover empty, loading, error, and boundary cases that can actually occur.
7. **Review.** Check naming, duplication, coupling, accessibility, and performance implications.
8. **Verify.** Run typecheck, lint, build, and relevant tests. Report actual results.
9. **Document.** Add a comment only for intent or a non-obvious trade-off.
10. **Refactor only with justification.** Do not mix unrelated cleanup into a feature change.

## Principles

### Clarity over cleverness

Code is read more often than written. Prefer obvious names, straightforward control flow, and small functions over clever one-liners.

### Types are documentation

Precise types prevent whole classes of bugs. Use discriminated unions for variants, `readonly` where appropriate, and explicit return types for public functions when it aids clarity.

### One responsibility

A component should render one coherent thing. A utility should do one thing. If a file needs a table of contents to explain itself, split it.

### Composition over configuration

Prefer `children` and composition to a prop for every variation. Avoid boolean-prop explosions.

### Duplication before premature abstraction

A second occurrence is not always a pattern. Extract when the shared behaviour is stable and the abstraction reduces understanding.

### Explicit boundaries

Keep content, presentation, state, and side effects separate. A component should not fetch data, format it, and render five layouts at once.

### Errors are part of the contract

Do not hide failures. Handle expected states; let unexpected errors surface with useful context. Do not swallow exceptions with broad `catch` blocks.

### No dead code

Remove unused imports, variables, components, styles, and dependencies. Do not leave commented-out code or “just in case” scaffolding.

### Accessibility and performance are code quality

Semantic HTML, focus management, and client-boundary discipline are not separate concerns; they are part of writing good UI code.

## Practical guidelines

### TypeScript

- Enable `strict`.
- Do not use `any`. Use precise types, generics, unions, or `unknown` with validation.
- Avoid type assertions (`as`) unless there is a documented invariant.
- Use discriminated unions for state and variants.
- Type component props explicitly; do not rely on inference for public APIs.
- Use `satisfies` where it preserves literal inference and validation.
- Prefer `type` for unions and `interface` for extendable object shapes, following the project’s convention.
- Keep types close to their domain; avoid a single `types.ts` dumping ground.
- Do not use non-null assertions (`!`) to silence the compiler.
- Validate external data at the boundary; do not assume its shape.

### Naming

- Components/types: `PascalCase`.
- Variables/functions: `camelCase`.
- Files: `kebab-case` unless the project says otherwise.
- Booleans: `is`, `has`, `can`, `should`.
- Event handlers: `handleX` internally; prop names `onX`.
- Avoid abbreviations that require a decoder.
- Name by role, not implementation (`StaySearch`, not `SearchThing`).
- Avoid generic names (`data`, `item`, `thing`) when a domain name is available.

### Components

- Keep components focused; split when a component has multiple independent reasons to change.
- Prefer composition over a large prop surface.
- Use explicit variants (`variant="primary"`) instead of booleans.
- Avoid spreading unknown props onto DOM nodes unless intentional.
- Do not hardcode copy in reusable primitives.
- Keep presentational components pure; move data shaping to a parent or helper.
- Use Server Components by default; add `"use client"` only where required.
- Define meaningful loading, empty, error, and disabled states.
- Use keys correctly in lists; do not use array index for reorderable content.

### State and effects

- Keep state as local as possible.
- Derive values instead of storing them.
- Do not use `useEffect` for derived state or data that can be computed during render.
- Use `useEffect` only for synchronization with external systems.
- Clean up subscriptions, timers, and listeners.
- Avoid state synchronization between components; lift state or use a shared source.
- Do not add a state manager for a single landing page.
- Use URL state only when shareability/back-button behavior is a real requirement.

### Imports and file organization

- Group imports consistently: framework, third-party, project, relative, styles.
- Avoid deep relative chains when an alias exists.
- Import only what is used.
- Keep barrel files minimal; they can hide dependencies and hurt tree-shaking.
- Co-locate tests and styles with the component when the project convention supports it.
- Do not create a file for a one-line helper used once.

### Error handling

- Handle expected failures explicitly (missing content, failed image, empty search).
- Do not swallow errors in empty `catch` blocks.
- Do not use broad `try/catch` around a whole component.
- Provide user-facing messages that are specific and actionable.
- Log only what is useful and safe; never log secrets or personal data.
- Use error boundaries only where a subtree can fail and recovery is meaningful.
- For static content, avoid inventing error states that cannot occur.

### Comments and documentation

- Comment intent, constraints, or non-obvious trade-offs.
- Do not narrate the code.
- Remove stale comments.
- Document public helpers and non-trivial types when it aids use.
- Keep README/docs current when behavior or setup changes.

### Dependencies

- Add a dependency only with a clear reason and approval.
- Check licence, maintenance, bundle cost, and security.
- Prefer native APIs and existing utilities.
- Remove unused dependencies.
- Do not add a library for a single small utility.

### Testing hooks

- Write code that is testable: pure functions, explicit inputs/outputs, small components.
- Add tests for behavior changes when a test runner exists.
- Do not add a test framework without approval.
- Test user-visible behavior, not implementation details.

## Common mistakes to avoid

- `any`, `as` casts, or non-null assertions to silence TypeScript.
- Giant components with data fetching, formatting, and multiple layouts.
- Boolean-prop explosions instead of explicit variants.
- Premature abstractions and generic wrappers.
- Copy-pasted logic across sections without a real shared pattern.
- `useEffect` for derived state.
- Duplicated server/client content.
- Empty `catch` blocks or silent fallbacks.
- Dead code, commented-out blocks, unused imports.
- Inconsistent naming and file organization.
- Adding dependencies for trivial problems.
- Hardcoded copy in reusable primitives.
- Index keys for reorderable lists.
- Mixing unrelated refactors into a feature change.
- Claiming typecheck/lint passed without running them.

## Quality checklist

- [ ] TypeScript is strict; no `any`, unsafe assertions, or non-null hacks.
- [ ] Names are clear and consistent with the project.
- [ ] Components have one responsibility and a readable API.
- [ ] Variants are explicit; no boolean explosions.
- [ ] Content, presentation, and state are separated.
- [ ] Server/client boundaries are intentional.
- [ ] Effects are used only for external synchronization and are cleaned up.
- [ ] Errors and empty states are handled deliberately.
- [ ] No duplicated logic that should be shared; no premature abstraction.
- [ ] No dead code, unused imports, or commented-out blocks.
- [ ] Dependencies are justified.
- [ ] Accessibility and performance implications are considered.
- [ ] Typecheck, lint, build, and relevant tests were run and reported.
- [ ] The diff is scoped and reviewable.

## Expected deliverables

- Clean, typed, cohesive code within the approved scope.
- A short note on component boundaries and any new abstraction.
- Error/empty/loading state coverage where applicable.
- Verification results for typecheck, lint, build, and tests.
- A list of remaining risks or follow-ups.
- No unrelated refactors or scope creep.
