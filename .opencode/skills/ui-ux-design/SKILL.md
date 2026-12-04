---
name: UI/UX Design
description: Use for user journeys, information architecture, navigation, search experience, conversion flow, usability, and responsive wireframes on DarStay. Required alongside frontend-design for page structure decisions.
---

# UI/UX Design

## Purpose

Design how visitors understand, navigate, and act on DarStay. This skill covers the experience layer: journeys, information architecture, page structure, navigation, search, discovery, conversion, and usability.

The goal is not to add more interface. It is to make the premium brand easy to understand and pleasant to use, with a clear path from inspiration to exploration or enquiry.

## When to use

Use this skill when:

- Defining the page structure, section order, navigation, or content hierarchy.
- Designing the search/filter experience or category discovery.
- Mapping a visitor journey or conversion flow.
- Creating responsive wireframes or interaction models.
- Auditing usability, clarity, or friction.
- Deciding what belongs above the fold and what can wait.

Pair with `frontend-design` for visual craft, `responsive-design` for adaptivity, `interaction-design` for behavior, and `accessibility` for inclusive use.

## Required workflow

1. **Read the constraints.** Read `AGENTS.md`, `docs/BRAND_GUIDELINES.md`, `docs/PROJECT_ARCHITECTURE.md`, and the approved scope. For the initial implementation, this skill is loaded in the full 13-skill review.
2. **Define the primary user.** Who is arriving, what do they know, and what are they trying to do? Use the brand audience, not a generic persona.
3. **Map the journey.** From first impression → understanding → browsing → evaluating → action. Identify friction and missing information at each step.
4. **Define the page structure.** Choose sections that support the journey. Remove sections that exist only to fill a template.
5. **Design the information architecture.** Label categories in the visitor’s language. Ensure the navigation matches the actual content.
6. **Design the search/discovery experience.** Decide whether search is needed, what it searches, how results are presented, and what happens with no results.
7. **Wireframe responsively.** Start with mobile; then tablet and desktop. Show content hierarchy, not visual polish.
8. **Test the flow.** Walk through keyboard, touch, slow connection, long content, and empty states.
9. **Hand off.** Document the intended behavior, states, and content requirements for design and engineering.
10. **Validate.** Check that the final implementation preserves the flow and usability intent.

## Principles

### Clarity before cleverness

A visitor should understand what DarStay is within the first screen. Do not make them decode a metaphor or hunt for the proposition.

### One primary action per view

Choose the action that matches the visitor’s stage. A hero does not need “Explore,” “Search,” “Book,” and “Learn more” competing for attention.

### Discovery, not transaction

DarStay is a discovery landing page. The experience should invite browsing and enquiry, not simulate a booking funnel. Do not use false urgency, fake availability, or marketplace pressure.

### Progressive disclosure

Show enough to create interest; reveal detail when the visitor asks for it. Do not dump every filter, category, and property fact at once.

### Content-led structure

Let the content determine the sections. If a section has no distinct content or purpose, remove it. Do not build a “testimonials” section without real testimonials.

### Consistency reduces effort

Navigation labels, category names, property metadata, and CTA language should stay consistent across the page. A visitor should not have to relearn the interface.

### Accessible by default

Keyboard order, focus, labels, errors, and announcements are part of the UX, not a compliance layer added later.

## Practical guidelines

### Information architecture

- Use 5–7 primary navigation items at most; a landing page may need only 3–4.
- Navigation labels should match section headings.
- Categories should be mutually understandable: villas, guesthouses, countryside, coastal, unique stays. Avoid overlapping labels that force guessing.
- Do not create a category that has no content.
- Use anchors only for sections that exist.
- Keep the footer useful: navigation, contact/enquiry, legal links if they exist.

### Hero and first screen

- State the proposition in human language.
- Use the tagline as the emotional lead, with supporting copy that explains the offer.
- Provide one primary action. A secondary text link is acceptable if it supports exploration.
- Do not add trust badges, ratings, or “featured in” logos without real evidence.
- Ensure the hero works on a small screen without hiding the proposition.

### Property discovery

- Choose presentation patterns based on hierarchy: feature stay, editorial row, stay index/list, mosaic.
- Do not use a uniform card grid as the default.
- Show enough to compare: name, place, type, a short character note. Do not invent amenities, prices, or availability.
- If a stay is not clickable, do not style it like a link or attach a dead action.
- If an enquiry CTA exists, make it clear what happens next.

### Search and filters

Ask first: **does the page need search?** A curated landing page may be better served by categories and editorial browsing. Add search only if the content set and user intent justify it.

If search is approved:

- Define the data it searches: name, place, type, description, collection.
- Use a visible label or accessible name.
- Provide category filters that match the content model.
- Show a result count and an empty state with a reset.
- Announce dynamic results politely.
- Keep the initial result set server-rendered where possible.
- Do not add AI suggestions, personalized ranking, or fake “popular” labels.
- Test long queries, no results, one result, and clearing filters.
- Do not hide the search behind a modal on mobile if inline works.

### Conversion flow

- Match the CTA to reality: “Explore the collection,” “View stay,” “Enquire.” Do not say “Book now” without booking.
- Keep the path short: understand → browse → act.
- Use one primary CTA and quiet secondary links.
- Do not use countdowns, scarcity, fake discounts, or repeated pop-ups.
- If a form exists, explain what happens after submission and do not fake success.
- Reduce friction by removing unnecessary fields and explaining why information is requested.

### Responsive wireframes

- Start at 320–390px. Decide what is essential.
- Stack content in a reading order that still makes sense.
- Convert desktop navigation into an accessible menu, not a hidden content graveyard.
- Reflow asymmetric layouts; do not simply shrink them.
- Ensure touch targets and filter controls are usable.
- Test with text enlargement and long labels.

### Usability details

- Use familiar patterns for controls; originality belongs in composition, not in making users guess.
- Keep interactive elements visually distinct from static content.
- Provide feedback for every action.
- Avoid dead ends: every state has a next step or a clear explanation.
- Keep error messages specific and actionable.

## Common mistakes to avoid

- Designing a generic travel marketplace flow with search, filters, cards, maps, and booking when the project is a landing page.
- Adding sections because competitors have them.
- Hiding the proposition behind a full-screen image or a clever headline.
- Too many CTAs in the hero.
- Category labels that overlap or do not match the content.
- Search that filters nothing, returns fake results, or has no empty state.
- Fake testimonials, ratings, availability, or “trusted by” claims.
- Mobile navigation that traps or loses focus.
- Hiding essential content on mobile.
- Treating accessibility as a separate checklist after the flow is designed.
- Overcomplicating a simple browse experience with personalization or AI.
- Ignoring the post-click state.

## Quality checklist

- [ ] The proposition is clear on the first screen.
- [ ] The page structure follows a defined journey, not a template.
- [ ] Navigation labels match real sections and resolve.
- [ ] Categories are distinct and populated.
- [ ] One primary action per view.
- [ ] Property presentation supports comparison without fabricated data.
- [ ] Search, if present, has a purpose, clear results, and an empty state.
- [ ] All states are designed: default, loading, empty, error, success (where applicable).
- [ ] Mobile flow is intentional and keyboard accessible.
- [ ] CTAs describe real outcomes.
- [ ] No dark patterns, fake urgency, or fabricated proof.
- [ ] The flow was walked through with keyboard and touch.
- [ ] Content and behavior are documented for implementation.

## Expected deliverables

- A journey map or concise flow description.
- A page/section outline with purpose and hierarchy.
- Information architecture and navigation labels.
- Responsive wireframes or structural descriptions.
- Search/filter behavior specification, if applicable.
- Conversion and CTA rationale.
- State inventory (empty, loading, error, success).
- Usability risks and open questions.
- Handoff notes for design, engineering, SEO, and accessibility.
