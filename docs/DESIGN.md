# Openhour — design plan

Concept landing page for a fictional product. Openhour is an AI front desk for small service businesses in the US and Canada: online booking, payments, invoices, reminders and an AI-built website. Salons, trainers, tutors, clinics and cafés are the core audience.

Layout and pacing take cues from modern website-builder marketing pages (dark cinematic hero, wide carousels, light type with tight tracking). Everything visible is original: name, logo, copy, media, mockups.

## Palette

| Token | Hex | Role |
| --- | --- | --- |
| `ink` | `#000000` | Dark sections, primary text on light |
| `paper` | `#FFFFFF` | Light sections, text on dark |
| `mist` | `#EDEFF2` | Pills, quiet surfaces on light |
| `slate` | `#8A8F98` | Secondary text |
| `graphite` | `#1B1C1E` | Dark cards on black |
| `lamp` | `#F5B23D` | The only accent: "open now" dot and clock details. Use sparingly |

The interface stays black and white. Photography and video supply the color.

## Type

- **Hanken Grotesk** (300–600): every heading and UI element. Headings use weight 300 with negative tracking.
- **Newsreader** (400): card titles only.
- Scale (desktop): display 72 / h1 64 / cta 56 / h2 40 / card 26 / lead 17 / body 15 / small 12. Mobile h1 ~44, h2 ~30.
- Sentence case everywhere. No all-caps labels. Arrows are icons, never text glyphs.

## Layout tokens

- Container 1360px max with 40px gutters (20px on mobile).
- Section padding 120px (64px on mobile). Hero and AI section run taller.
- Radii: media 28px, cards 12px, buttons 6px, pills full.
- Header 80px, fixed, transparent over the hero and solid black after it.

## Sections

1. Header: logo, Product / Solutions / Resources mega menus, Log in, Get started. Mobile uses a sheet.
2. Hero: warm interior video, "Your front desk, always open", CTA, then a 3D carousel of client-site mockups.
3. Stats: three count-up numbers on black.
4. What it does: pill tabs and a wide card carousel. Photo cards carry floating UI fragments built in code.
5. Platform: split heading and paragraph, then a 4-up card carousel.
6. AI builder: white-to-black gradient, two cards (AI builder with typing demo, Templates).
7. Pricing: Monthly/Annual toggle and three tiers.
8. Trusted: avatars, headline, a 3D wall of site screenshots and testimonials.
9. Accordions: How it works, FAQ, Support.
10. Final CTA: a particle ring shaped like a clock face. This is the one memorable flourish.
11. Footer: link columns, plus "Concept project. Openhour is not a real company."

## Motion

- Hero carousel and final particle ring are the two orchestrated moments.
- Stats count up once when they enter the viewport.
- No blanket fade-up on every section.
- Everything honors `prefers-reduced-motion`.
