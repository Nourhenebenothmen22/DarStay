---
name: SEO Optimization
description: Use for DarStay search intent, keyword strategy, content hierarchy, landing-page copy, headings, internal linking, image alt text, and on-page metadata.
---

# SEO Optimization

## Purpose

Help DarStay earn relevant organic visibility through clear intent, honest content, strong hierarchy, and accurate metadata. This skill covers on-page SEO: search intent, keywords, headings, copy, internal links, image alt text, and metadata.

Technical implementation (canonical, sitemap, robots, structured data) is covered by `technical-seo`.

## When to use

Use this skill when:

- Defining the page’s primary topic and search intent.
- Researching or selecting keywords.
- Writing or reviewing headings, body copy, CTAs, and metadata.
- Planning internal links and anchors.
- Writing image alt text and captions.
- Auditing on-page SEO before release.
- Deciding whether a new route or content section is justified.

Pair with `technical-seo`, `frontend-design`, `accessibility`, and `image-optimization`.

## Required workflow

1. **Read the strategy.** Read `AGENTS.md`, `docs/SEO_STRATEGY.md`, `docs/BRAND_GUIDELINES.md`, and the approved page plan. For the initial implementation, this skill is part of the full 13-skill review.
2. **Define the audience and intent.** Who is searching, what stage are they at, and what would satisfy them?
3. **Choose one primary topic.** It must match what the page actually offers. Do not target a booking transaction the site cannot complete.
4. **Research with real data.** Use an approved keyword tool when available. Record the source and date. Never invent volumes or difficulty.
5. **Map supporting topics.** Select a small set that fits the content and does not cannibalize the primary topic.
6. **Outline the hierarchy.** One `h1`, descriptive `h2`/`h3`, logical order.
7. **Write the copy.** Specific, human, honest. Use keywords naturally; do not stuff.
8. **Plan internal links.** Only to real sections/routes; descriptive anchor text.
9. **Write metadata.** Title and description that match the page and avoid fabrication.
10. **Plan image SEO.** Descriptive file names and alt text; no keyword stuffing.
11. **Validate.** Check headings, metadata, links, alt text, and content accuracy.
12. **Report.** State the intent, topic, recommendations, and the validation performed.

## Principles

### Search intent first

A page ranks when it satisfies the query better than the alternative. Understand whether the visitor wants inspiration, category information, a destination, a comparison, or a transaction. DarStay is a discovery page; do not pretend it is a booking engine.

### Honesty is an SEO strategy

Fabricated ratings, reviews, availability, prices, and business claims create trust and compliance risk. They also produce content that cannot be maintained. Never add them to chase keywords.

### One page, one topic

A single landing page should have a clear topical focus. Do not dilute it with unrelated destinations, services, or keyword variants. Create another page only when there is genuinely distinct content and intent.

### Hierarchy is comprehension

Headings are not keyword containers. They are the outline of the page. A logical hierarchy helps users and search engines understand the content.

### Specificity beats superlatives

“A courtyard guesthouse with deep shade and a small pool” is more useful and more distinctive than “a luxurious unforgettable escape.” Specific copy is better for users and for search.

### Keywords are a byproduct of clarity

Write for the visitor. If the page clearly explains the offer, relevant terms will appear naturally. Do not force exact-match phrases into every heading.

### Measure, do not assume

Do not claim rankings, traffic, or search volume without data. Record actual sources and dates. Revisit the strategy when real data exists.

## Practical guidelines

### Primary topic

For the initial landing page, use the direction in `docs/SEO_STRATEGY.md`: a curated collection of boutique stays, holiday homes, villas, and guesthouses chosen for their sense of place.

Do not claim:

- A specific destination unless represented.
- Live availability, prices, or booking.
- Ratings, reviews, awards, or press coverage.
- A business history or ownership claim that is not confirmed.

### Title

- Put the brand first: `DarStay | ...`.
- Aim for roughly 50–60 characters.
- Describe the offer, not a slogan alone.
- Avoid repeating the brand or stuffing categories.
- Keep it consistent with the visible `h1` and page content.

Recommended direction:

```text
DarStay | Boutique Stays, Villas & Holiday Homes
```

### Meta description

- Aim for roughly 140–160 characters.
- Explain the value in human language.
- Include the primary topic naturally.
- Do not include fake ratings, prices, or availability.
- Do not duplicate the title verbatim.

Recommended direction:

```text
Discover a considered collection of boutique stays, villas, guesthouses, and countryside escapes chosen for their sense of place.
```

### Heading hierarchy

- One `h1`. The tagline can be the `h1` if supporting copy and section headings carry the category language.
- Use `h2` for major sections; `h3` for true subsections such as individual property names if they are part of a section.
- Do not skip levels.
- Do not use headings for visual size alone.
- Avoid generic headings (“Welcome,” “Our services”) when a descriptive heading is possible.
- Do not repeat the same heading text across sections.

### Body copy

- Lead with the concrete benefit or image.
- Keep paragraphs short; use lists where they aid scanning.
- Include the primary topic early, but naturally.
- Explain what “curated” means: character, architecture, landscape, local texture.
- Use the brand voice: warm, specific, understated.
- Avoid AI-sounding filler and adjective stacks.
- Do not write “SEO paragraphs” that repeat keywords.
- Keep property descriptions consistent with supplied facts.

### Internal linking

- Link to real sections with stable anchors.
- Use descriptive anchor text that reflects the destination.
- Do not use “click here” or “read more” as the only link text.
- Avoid linking the same CTA repeatedly in one viewport.
- If legal pages exist, link them in the footer.
- Do not create orphan routes.
- Do not link to unbuilt property detail pages.

### Image SEO

- Use descriptive, human file names when accurate.
- Write alt text that describes the image and its purpose.
- Do not start every alt with “DarStay” or a keyword.
- Decorative images get `alt=""`.
- Use captions only when they add context or credit.
- Compress images and use responsive formats; image SEO includes performance.
- Do not use text in images for essential information.

### Structured content

- Use lists for categories and steps.
- Use semantic sections with headings.
- Use a table only for genuinely tabular data.
- Keep the primary content in server-rendered HTML.
- Do not hide keyword lists or content from users.

### Calls to action

- Match the CTA to the real capability: “Explore the collection,” “View stay,” “Enquire.”
- Do not use “Book now,” “Check availability,” or “Reserve” without a real function.
- Keep one primary CTA per view.
- Make the next step clear.

### Content gaps and new pages

Before creating a new page, confirm:

- There is a distinct search intent.
- The content is substantial and accurate.
- The page can be maintained.
- It does not cannibalize the landing page.
- It has a real route, metadata, canonical, and internal links.

If any answer is no, do not create the page.

## Common mistakes to avoid

- Keyword stuffing in headings, alt text, or body copy.
- Targeting “book” or “availability” queries without a booking function.
- Inventing destinations, properties, ratings, reviews, or business claims.
- Using the same title/description on multiple pages.
- Multiple `h1`s or skipped heading levels.
- Generic “Welcome to our website” copy.
- Hidden text or keyword lists.
- Doorway pages for every location variation.
- Dead internal links or links to unbuilt routes.
- Alt text that is a keyword list or starts with the brand every time.
- Writing for search engines at the expense of clarity.
- Claiming SEO success without measured data.
- Ignoring performance and accessibility, which affect real search outcomes.

## Quality checklist

- [ ] Primary topic and search intent are defined.
- [ ] Keyword research uses real data or is explicitly marked as a hypothesis.
- [ ] One `h1`; logical, descriptive heading hierarchy.
- [ ] Title is accurate, brand-led, and reasonably sized.
- [ ] Meta description is unique, honest, and aligned with the page.
- [ ] Body copy is specific, human, and free of keyword stuffing.
- [ ] Internal links resolve and use descriptive anchor text.
- [ ] No dead routes or unbuilt property links.
- [ ] Image alt text is meaningful and not stuffed.
- [ ] CTAs match real capabilities.
- [ ] No fabricated ratings, availability, prices, reviews, or business claims.
- [ ] Primary content is server-rendered.
- [ ] SEO changes are documented and validated.
- [ ] Results are measured, not assumed.

## Expected deliverables

- A primary topic and intent statement.
- A keyword approach with sources/dates when real data is used.
- A heading outline.
- Title and meta description recommendations.
- On-page copy guidance and content hierarchy.
- Internal linking and anchor plan.
- Image alt-text guidance.
- A validation report with actual checks and remaining risks.
