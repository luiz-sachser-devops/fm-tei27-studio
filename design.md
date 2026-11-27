RELISH Design System — Food Memories
I would approach Food Memories as a small editorial artefact within the RELISH digital exhibition: somewhere between an archival recipe book, a contemporary cultural publication, and a tactile collection of personal food stories.

The key is to make it feel warm, tactile and contemporary without becoming overly rustic or decorative. The recipe-paper textures should provide character, while typography, spacing and interaction provide structure.

Below is a reusable design system that can serve as the foundation for Food Memories and potentially other RELISH project cards.

1. Design principles
I'd establish five principles:
Principle	Design direction
Tactile	Layered paper, subtle grain, imperfect edges
Editorial	Strong typography, clear hierarchy, generous whitespace
Cultural	References to recipes, handwritten notes and food heritage
Contemporary	Minimal interface, restrained decoration
Interactive	Subtle movement, depth and responsive feedback

The important distinction: the card should look like an artefact, but behave like a modern digital interfac

2. Color system

:root {
  /* Brand */
  --fm-terracotta: #B76549;
  --fm-terracotta-dark: #A94E37;
  --fm-olive: #777C56;
  --fm-olive-dark: #353B2E;
  --fm-gold: #D5A34D;

  /* Surfaces */
  --fm-cream: #F3EBDD;
  --fm-paper: #E5D7C1;
  --fm-white: #FAF7F0;
  --fm-clay: #D9B8A2;

  /* Typography */
  --fm-text: #35352F;
  --fm-muted: #8C8172;
  --fm-border: #D8C9B4;
}

3. Typography system
I recommend combining a characterful editorial serif with a clean sans-serif.

This creates a visual contrast between the historical/cultural nature of recipes and the contemporary digital experience.
Display typeface
Food Memories
Playfair Display / Cormorant Garamond
Editorial, expressive, cultural and human.

Interface typeface
Recipes as cultural heritage
DM Sans / Inter / Manrope
Clean, accessible and readable.

Accent typeface
A story in every recipe...
Cormorant Garamond Italic
Optional handwritten or archival-inspired character.

Typography tokens
Element	Desktop	Mobile
Main title	42–52px	30–36px
Section heading	24–28px	22–24px
Card title	28–32px	24–28px
Body text	15–17px	14–16px
Category label	10–12px	10–11px
Metadata	11–13px	11–12px

Additional rules:
- Main title: serif, medium weight.
- Body: sans-serif, regular weight.
- Category labels: uppercase, letter spacing 0.12em.
- Paragraph line-height: 1.5–1.7.
- Avoid using multiple decorative fonts simultaneously.

4. Spacing and layout
A consistent spacing scale is important because the design combines multiple visual layers.

I suggest an 8px-based system.
Token	Value	Usage
space-1	4px	Tiny details
space-2	8px	Label spacing
space-3	12px	Small gaps
space-4	16px	Internal spacing
space-5	24px	Component spacing
space-6	32px	Section spacing
space-7	48px	Major separation
space-8	64px	Large editorial gaps

Card dimensions
For the exhibition card:
- Desktop: approximately 380–460px wide.
- Tablet: 320–380px.
- Mobile: full available width, with 16–20px outer margins.
- Aspect ratio: approximately 4:5 for a portrait exhibition card, or 5:4 for a landscape card.
- Internal padding: 24–32px.
I would use a landscape composition for your Food Memories artwork if the project cards are arranged in a horizontal exhibition grid.

5. Borders, textures and shadows
This is where the design gets its personality.

Avoid making the card look like a conventional web dashboard component.
Borders
Token	Value	Purpose
border-subtle	1px solid #D8C9B4	Main card outline
border-accent	1px solid #B76549	Hover emphasis
border-paper	1px solid #E5D7C1	Layered paper elements

Suggested corner radii:
- Main card: 6–10px.
- Inner paper panels: 2–4px.
- Buttons: 3–5px.
- Avoid excessive rounded corners.
Shadows
Use layered shadows rather than strong modern drop shadows.

:root {
  --fm-shadow-card:
    0 4px 12px rgba(53, 43, 32, 0.08),
    0 1px 3px rgba(53, 43, 32, 0.05);

  --fm-shadow-hover:
    0 12px 28px rgba(53, 43, 32, 0.14),
    0 3px 8px rgba(53, 43, 32, 0.07);

  --fm-shadow-paper:
    2px 4px 10px rgba(53, 43, 32, 0.12);
}

