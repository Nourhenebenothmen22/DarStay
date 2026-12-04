# DarStay — Brand Guidelines

**Version:** 1.0 (pre-implementation)
**Owner:** Creative Director
**Status:** Approved visual direction for planning; implementation requires explicit approval.
**Related:** `AGENTS.md`, `docs/DESIGN_SYSTEM.md`, `.opencode/roles/creative-director.md`

---

## 1. Brand core

### 1.1 Positioning

DarStay is a premium discovery brand for places with a sense of belonging: holiday homes, guesthouses, villas, boutique stays, countryside properties, coastal accommodation, and uncommon travel experiences.

It is not a booking engine and not a marketplace shouting for attention. It behaves like a trusted friend with excellent taste: calm, specific, well-travelled, and honest about what makes a place worth staying in.

**Positioning statement:** For design-led travellers who want more than a generic rental, DarStay curates stays with character and a strong sense of place — presented with the clarity and restraint of a good travel journal.

### 1.2 Tagline

> **Find a place that feels like yours.**

Use the tagline as received. Do not rewrite it into a slogan such as “Book your dream stay” or “Discover unforgettable escapes.” Set it in DM Serif Display, sentence case, with generous space. The full stop is intentional.

### 1.3 Brand promise

- **Curation over volume.** A small, considered selection feels more credible than an endless grid.
- **Place over polish.** The destination, architecture, light, and texture matter more than luxury clichés.
- **Clarity over pressure.** No countdowns, fake scarcity, invented ratings, or aggressive conversion tactics.
- **Warmth over exclusivity.** Premium should feel inviting, not gatekept.

### 1.4 Audience

Primary audience:

- Design-literate travellers planning a short break or slow stay.
- Couples, small groups, and solo travellers who value atmosphere and local character.
- People who browse for inspiration before they are ready to enquire.
- Visitors who care about architecture, food, landscape, craft, and quiet.

Secondary audience:

- Hosts and property owners evaluating the brand’s taste and credibility.
- Portfolio reviewers assessing design and front-end craft.

Do not assume a high-income stereotype in copy. Premium is expressed through judgment and restraint, not status signalling.

### 1.5 Brand personality

| Trait | What it means visually and verbally |
| --- | --- |
| **Premium** | Generous space, confident type, fine details, no clutter. |
| **Welcoming** | Warm ivory, human copy, approachable calls to action. |
| **Authentic** | Real textures, specific place references, no generic luxury language. |
| **Calm** | Restrained motion, unhurried rhythm, few competing elements. |
| **Trustworthy** | Clear information, honest labels, visible focus states, no invented proof. |
| **Contemporary** | Editorial layout, modern type pairing, purposeful asymmetry. |

### 1.6 Brand anti-personality

DarStay is **not**:

- A luxury cliché: gold gradients, marble textures, faux crests, “exclusive” language.
- A budget marketplace: loud badges, discount stickers, dense card grids.
- A tech SaaS brand: purple gradients, glass panels, floating dashboards, abstract blobs.
- An Airbnb imitation: the same search bar, the same card anatomy, the same coral accent.
- A travel brochure from 2008: stock-photo collage, drop shadows, script fonts, bezier swooshes.

---

## 2. Creative direction

### 2.1 Concept: “Sun-warmed modernism”

The visual world combines **Mediterranean materiality** with **editorial modernism**:

- Warm ivory paper rather than pure white.
- Deep forest green as the anchoring brand colour.
- Terracotta used like a painted architectural detail, not a gradient.
- Large, quiet photography with natural light and honest texture.
- Serif display type for emotion; a clean sans for information.
- Fine rules, generous margins, and asymmetry that feels composed rather than decorative.
- A page that breathes, with sections that change rhythm instead of repeating.

The result should feel like a small boutique hospitality group with a strong point of view — a brand that could plausibly publish a printed field guide to its favourite houses.

### 2.2 Design lineage and references

Use these as directional references, never as templates to copy:

- Independent hotel group identities with editorial photography.
- Architectural and interiors magazines with strong grid discipline.
- Travel journals that mix place writing, maps, and restrained typography.
- Mediterranean vernacular architecture: limewash, stone, timber, shutters, courtyards, deep shade.
- Contemporary museum wayfinding for clarity and hierarchy.

Do not reproduce another brand’s layout, copy, photography, or distinctive components. Originality is a requirement, not a preference.

### 2.3 Visual differentiation

The page must be recognisable without the logo. Its signature should come from:

1. The **forest/ivory/terracotta** relationship.
2. The **DM Serif Display / DM Sans** pairing at editorial scale.
3. **Asymmetric image-and-text compositions** instead of uniform cards.
4. **Thin rules and numbered details** that evoke a printed guide.
5. **Quiet, tactile photography** with natural light and real materials.
6. **Restrained motion** that feels like a page settling, not a demo reel.

If a section could be dropped into any SaaS landing page with a colour swap, it is not distinctive enough.

---

## 3. Colour system

### 3.1 Core palette

| Token | Hex | Role | Usage notes |
| --- | --- | --- | --- |
| `forest` | `#183D35` | Primary brand colour | Headlines on light surfaces, primary buttons, footer, deep sections. |
| `ivory` | `#F7F5EF` | Primary background | Page canvas, cards, editorial surfaces, text on forest. |
| `terracotta` | `#C77B5A` | Accent | Rules, small decorative marks, selected states, large display accents. |
| `charcoal` | `#252A27` | Primary text | Body copy and high-emphasis text on light surfaces. |
| `warm-grey` | `#777A73` | Secondary neutral | Borders, captions at large sizes, non-essential decorative text. |
| `white` | `#FFFFFF` | Elevated surface | Inputs, image mats, rare contrast panels. |

### 3.2 Accessible derived tokens

The core palette is fixed for brand recognition. Small text and UI boundaries require derived tokens where the core values do not meet WCAG 2.2 AA.

| Token | Hex | Contrast on ivory | Purpose |
| --- | --- | --- | --- |
| `text-muted` | `#5F625C` | 5.69:1 | Muted body text, metadata, helper text. |
| `accent-ink` | `#9C5538` | 5.11:1 | Small terracotta-toned text and links that need AA contrast. |
| `border-strong` | `#8A8F86` | 3.03:1 | Input borders and UI component boundaries requiring 3:1. |
| `hairline` | `#D9D3C4` | 1.37:1 | Decorative dividers only; never the sole boundary of a control. |
| `forest-deep` | `#102E28` | 10.96:1 with ivory | Hover/active state for forest surfaces. |
| `ivory-dim` | `#EFEBE1` | — | Subtle warm surface for alternating sections. |

**Contrast rules:**

- Forest `#183D35` on ivory `#F7F5EF`: **10.96:1** — safe for body text.
- Charcoal `#252A27` on ivory: **13.38:1** — safe for body text.
- Ivory on forest: **10.96:1** — safe for body text and primary buttons.
- Charcoal on ivory-dim: verify at implementation; expected to remain high.
- Warm grey `#777A73` on ivory: **4.00:1** — not sufficient for normal body text. Use `text-muted` for small text or reserve warm grey for large text and non-essential decoration.
- Terracotta `#C77B5A` on ivory: **3.01:1** — use for large display text (≥24px regular or ≥18.66px bold), graphic marks, or accents; use `accent-ink` for small text.
- Terracotta on white: **3.28:1** — same restriction.
- White on terracotta: **3.28:1** — not acceptable for normal-size button text; do not make terracotta a primary text button.
- Forest on terracotta: **3.65:1** — large text/UI only; not normal body text.
- Charcoal on terracotta: **4.45:1** — just below the 4.5:1 normal-text threshold; use only for large text or non-text elements.
- Do not place forest text on charcoal or vice versa.

All contrast values above were calculated from the hex values. Re-verify in the final rendering because opacity, overlays, and image backgrounds change effective contrast.

### 3.3 Colour proportion

Aim for approximately:

- **60%** ivory / warm neutral surfaces.
- **25%** forest or deep green.
- **10%** photography and natural tones.
- **5%** terracotta or accent.

Terracotta should feel like a considered detail — a painted door, a line under a heading, a selected filter — not a flood fill.

### 3.4 Colour usage rules

- Do not use gradients for brand surfaces or text.
- Do not use glassmorphism, frosted panels, or coloured glows.
- Do not place text directly over busy photography without a controlled, contrast-tested treatment.
- Do not use colour alone to indicate state.
- Do not introduce new brand colours without Creative Director approval and a documented token.
- Do not use pure black `#000000` or pure grey `#808080` as substitutes for charcoal and warm grey.

---

## 4. Typography

### 4.1 Typefaces

| Role | Typeface | Fallback stack | Notes |
| --- | --- | --- | --- |
| Display and headings | **DM Serif Display** | `Georgia, 'Times New Roman', serif` | High-contrast editorial serif. Use regular weight; italic sparingly for emphasis. |
| Body and interface | **DM Sans** | `system-ui, -apple-system, 'Segoe UI', sans-serif` | Humanist-geometric sans. Use 400/500/600; avoid faux bold. |

Implementation must use `next/font` with appropriate subsets and `display: swap`. Verify licensing before shipping. Both families are open-source; confirm the licence files and attribution requirements in the project’s asset documentation.

### 4.2 Type pairing rules

- Use DM Serif Display for expressive, short text: hero, section titles, pull quotes, property names.
- Use DM Sans for body copy, labels, navigation, buttons, metadata, and long-form reading.
- Do not set long paragraphs in the serif.
- Do not use all-caps serif headings. Eyebrows may be uppercase DM Sans with tracking.
- Avoid more than three weights in a single view.
- Keep line length between 55 and 75 characters for body text; narrower for captions.
- Use sentence case for headings and buttons. Title Case only for proper nouns.
- Do not use script, handwriting, or decorative display fonts.
- Do not use letter-spacing to “fix” a typeface at large sizes without checking the result.

### 4.3 Hierarchy

The full scale is defined in `docs/DESIGN_SYSTEM.md`. Principles:

- One dominant headline per viewport.
- Section headings should be clearly smaller than the hero but still editorial.
- Body copy must remain comfortably readable; never sacrifice legibility for elegance.
- Metadata (location, category, stay type) uses DM Sans at small sizes with sufficient contrast and spacing.
- Numerals may be used as editorial detail (01, 02, 03), but they must not imply a ranking or rating.

### 4.4 Voice in typography

- Serif = emotion, place, memory, invitation.
- Sans = clarity, utility, facts, actions.
- The contrast between the two is the brand’s typographic signature. Do not blur it by using the serif for UI controls or the sans for oversized editorial headlines.

---

## 5. Photography and art direction

### 5.1 Photography principles

Images carry most of the emotional weight. They must feel authored, not assembled from a stock search.

- **Natural light.** Prefer early morning, late afternoon, and deep shade. Avoid harsh flash and over-processed HDR.
- **Real materials.** Limewash, stone, timber, linen, ceramic, foliage, water, worn surfaces.
- **Place specificity.** Show architecture, landscape, and details that could only belong to that region.
- **Human scale.** Empty rooms can feel sterile; a chair pulled out, a towel, a coffee cup, or a distant figure can suggest use without staging people.
- **Composition.** Use architectural geometry, negative space, and deliberate crops. Avoid centred real-estate snapshots.
- **Honesty.** Do not use AI-generated images as documentary photography of a real property. Do not manipulate a place into something it is not.
- **Consistent grade.** Warm highlights, natural greens, restrained saturation, soft contrast. No heavy teal-orange grades, vignettes, or film-grain overlays.

### 5.2 Image categories

| Category | Direction | Suggested ratio |
| --- | --- | --- |
| Hero | A single wide, atmospheric establishing image with room for type. Facade, courtyard, coastline, or landscape. | 16:9 or 3:2 |
| Feature stay | One strong vertical or portrait image showing the property’s character. | 4:5 |
| Stay index/list | Smaller landscape thumbnails with a clear focal point. | 4:3 |
| Editorial/story | Detail shots, textures, food, landscape, or human moments. | 3:2 or 1:1 |
| Gallery | A curated sequence with varied scale; not a dump of every room. | Mixed, documented |
| OG/social | Brand-led crop with tagline or property name; must remain legible at small sizes. | 1200×630 |

### 5.3 Cropping and focal points

- Define a focal point for each image and test crops at mobile and desktop.
- Do not crop out the architectural subject to fit a ratio.
- Avoid text overlays on images unless contrast is guaranteed across all crops.
- Use consistent image mats or full-bleed treatments, not both in the same section without reason.
- Never stretch or distort an image. Use `object-fit: cover` with intentional positioning.

### 5.4 Sourcing and licensing

- Use only licensed, attributed where required, or original imagery.
- Record the source, licence, and intended usage in the project’s asset notes.
- Do not scrape competitor sites or use unlicensed “inspiration” images in the final build.
- If placeholders are necessary, label them as placeholders in the content data and plan their replacement.
- Avoid images with identifiable people unless model/property releases are available.

---

## 6. Layout and composition

### 6.1 Editorial grid

- 12-column desktop grid, 8-column tablet, 4-column mobile.
- Generous outer margins; content should not feel pinned to the viewport edge.
- Use asymmetry deliberately: a 7/5 split, an offset image, a headline that begins in column 2.
- Vary section rhythm: full-bleed image, contained editorial, split feature, quiet text pause.
- Avoid repeating the same “image left / text right” row more than twice without a meaningful change.

### 6.2 Whitespace

Whitespace is a premium material, not empty space to fill. Use it to:

- Separate ideas.
- Let photography breathe.
- Create emphasis around a single call to action.
- Signal a change in pace between browsing and storytelling.

Do not compress sections to fit more content above the fold. Do not use decorative shapes to fill space.

### 6.3 Rules and details

- Thin hairline rules (`1px`, `hairline` token) can separate editorial rows or mark a section.
- Small numbered labels may support a sequence, but must not imply ranking.
- Avoid excessive borders, boxes, badges, and dividers. Every line must earn its place.
- Use alignment and scale before adding decoration.

### 6.4 Shape and depth

- Prefer square or subtly rounded corners (0–6px). Avoid pill-shaped containers except for genuinely compact tags, if approved.
- Do not put every section in a rounded card.
- Shadows should be nearly absent. Use borders, surface shifts, and spacing for separation.
- No glassmorphism, neumorphism, inner glows, or floating panels.

---

## 7. Iconography and graphic language

- Use Lucide React icons at a consistent stroke width (typically 1.5–1.75) and size.
- Icons support comprehension; they do not replace labels for critical actions.
- Use icons sparingly: search, location, menu, close, arrows, filters, external link.
- Do not mix icon families or use filled and outlined icons arbitrarily.
- Do not use icons as decoration in every heading.
- A simple wordmark is sufficient; do not invent a complex crest or monogram without approval.
- If a favicon or app icon is created, derive it from the wordmark or a single architectural/geographic mark, not a generic location pin.

---

## 8. Motion and interaction

Motion is part of the brand’s calm personality.

- Duration: 150–250ms for UI feedback; up to 500ms for a deliberate reveal.
- Easing: ease-out for entrances, ease-in-out for state changes. Avoid bounce and elastic easing.
- Motion should clarify hierarchy, state, or spatial relationships.
- Do not animate every section on scroll. A few meaningful reveals are enough.
- Do not use parallax, scroll-jacking, cursor followers, or autoplaying carousels.
- Hover states should be subtle: colour shift, rule growth, image scale ≤1.02, underline movement.
- Respect `prefers-reduced-motion` by removing transforms and non-essential transitions.
- Ensure interactions remain usable without animation and with keyboard input.

Detailed rules are in `interaction-design`.

---

## 9. Voice and copy

### 9.1 Voice attributes

- **Warm, not gushing.** “A courtyard house for slow mornings” beats “An unforgettable dream escape.”
- **Specific, not encyclopaedic.** Name the light, the material, the landscape, the rhythm of the day.
- **Confident, not salesy.** Invite; do not pressure.
- **Understated, not vague.** Premium does not mean saying nothing.
- **Human, not AI-polished.** Avoid stacked adjectives, generic superlatives, and rhetorical questions.

### 9.2 Preferred language

Use:

- “stays,” “houses,” “guesthouses,” “villas,” “rooms,” “courtyards,” “coast,” “countryside”
- “a place to slow down,” “made for long lunches,” “a short walk from the water”
- “explore,” “browse,” “discover,” “enquire,” “view the collection”

Avoid:

- “unlock,” “elevate,” “seamless,” “game-changing,” “revolutionary,” “next-level”
- “paradise,” “hidden gem,” “bucket list,” “luxury redefined”
- “Book now,” “only 2 left,” “limited time,” “exclusive deal”
- “AI-powered,” “smart recommendations,” “personalised paradise”
- Exclamation marks in brand copy.

### 9.3 Copy structure

- Lead with a concrete image or benefit, not a generic claim.
- Keep hero copy short enough to breathe: one headline, one supporting sentence, one primary action.
- Section introductions should be 1–3 sentences, not paragraphs of filler.
- Property descriptions should state type, place, and character without inventing facts.
- Calls to action should describe the next step honestly. If the site cannot complete a booking, do not label the button “Book now.”

### 9.4 Content integrity

- Do not fabricate ratings, reviews, testimonials, awards, press mentions, availability, prices, or business credentials.
- Do not imply that illustrative properties are real and bookable.
- If content is fictional for portfolio purposes, keep it plausible, neutral, and clearly replaceable. Do not attach real people or real businesses to invented claims.
- If real content is supplied, preserve its facts and tone; flag missing fields rather than filling them.

---

## 10. Accessibility and brand

Accessibility is part of the brand’s trustworthiness.

- Meet WCAG 2.2 AA for text, UI components, focus, and states.
- Never use terracotta or warm grey for small text without checking the derived accessible token.
- Maintain visible focus indicators on all interactive elements.
- Provide text alternatives for informative images.
- Do not rely on hover alone to reveal essential information.
- Ensure the brand’s calm aesthetic does not become low-contrast or low-legibility.
- Motion must respect reduced-motion preferences.

---

## 11. Brand applications

### 11.1 Header

- Wordmark “DarStay” in DM Serif Display, sentence case, forest on ivory.
- Navigation in DM Sans, small and precise.
- Primary action: a quiet outlined or filled forest button, not a bright accent.
- The header should feel like the masthead of a journal, not a SaaS navbar.

### 11.2 Footer

- Forest background with ivory text; generous space.
- Include navigation, contact/enquiry path, legal links, and a short brand line.
- Do not add a giant newsletter block unless a real, approved form exists.
- Keep the tagline or a short brand statement; avoid repeating the entire hero.

### 11.3 Social and OG image

- Use a strong photographic crop or a forest surface with the wordmark and tagline.
- Ensure text remains legible at 600×315 and in small previews.
- Do not use tiny type or dense information.

### 11.4 Favicon

- Simple, high-contrast mark derived from the wordmark or an architectural/geographic symbol.
- Must remain recognisable at 16×16.
- Do not use a generic map pin or a detailed illustration.

---

## 12. Do and do not

### Do

- Use forest, ivory, and charcoal as the structural palette.
- Let one image and one headline dominate a section.
- Use terracotta as a precise accent.
- Set short editorial headlines in DM Serif Display.
- Build rhythm through scale, whitespace, and asymmetry.
- Write specific, human copy.
- Keep interactions quiet and purposeful.
- Verify contrast, focus, and performance in the rendered page.

### Do not

- Use purple/blue SaaS gradients.
- Use glass cards, floating blobs, or generic 3D illustrations.
- Build a wall of identical property cards.
- Use a coral/pink Airbnb-like accent or clone its search bar.
- Use excessive rounded corners and drop shadows.
- Animate everything on scroll.
- Invent ratings, reviews, prices, availability, or business claims.
- Use stock photography that contradicts the Mediterranean, editorial direction.
- Treat “premium” as “more decoration.”

---

## 13. Governance

- The Creative Director approves the visual concept, palette usage, typography, and photography direction before implementation.
- Any new colour, typeface, icon family, or motion pattern requires a documented rationale and approval.
- Any deviation from this document must be recorded in the implementation plan with its trade-off.
- If a requested change would weaken accessibility or performance, raise the conflict before implementing it.
- This document is the brand source of truth; `docs/DESIGN_SYSTEM.md` translates it into implementable tokens and components.
