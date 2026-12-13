## Context

This is a greenfield static landing page for **Café Concafé** (`@cafe_concafe`, Café Continental, C.A., Bramón, Táchira, Venezuela, founded 1981). The page takes structural and atmospheric inspiration from `juanvaldez.com`—spacious editorial margins, authentic coffee-origin storytelling, and warm, grounded photography—while staying focused as a simple, fast visitor landing page. Visual direction follows the installed `frontend-design` skill.

## Goals / Non-Goals

**Goals:**
- Deliver a fast, responsive, mobile-first single-page visitor site built with **Astro + Tailwind CSS**.
- Express Concafé's Andean coffee identity using a cohesive, intentional color palette and editorial typography.
- Showcase Concafé's core coffee lines (*Gourmet, Premium, Intenso, Endulzado*), heritage since 1981, and direct links to `@cafe_concafe`.
- Maintain clean semantic HTML, accessible color contrast (WCAG AA), keyboard focus visibility, and `prefers-reduced-motion` support.

**Non-Goals:**
- Full e-commerce checkout, shopping cart, or payment processing.
- User authentication, CMS admin panel, or backend database.
- Multi-language routing (initial release is Spanish, matching Concafé's primary audience).

## Decisions

### 1. Framework & Styling: Astro + Tailwind CSS
- **Rationale:** Astro compiles to static HTML/CSS with zero client-side JavaScript by default, delivering near-instant load times and strong SEO for a visitor landing page. Tailwind CSS enables rapid, consistent token-based styling.
- **Alternatives considered:**
  - *Plain HTML/CSS/JS:* Simpler toolchain, but harder to maintain modular components as sections grow.
  - *React + Vite / Next.js:* Unnecessary client JS overhead or SSR complexity for a static informational landing page.

### 2. Visual Design System (Two-Pass Plan)
- **Color Palette (5 named tokens):**
  - `espresso` (`#1C0F0A`): Primary dark text, deep contrast bands, and footer background.
  - `roast` (`#4A2518`): Secondary headings and warm structural accents.
  - `burgundy` (`#6A1B21`): Subtle nod to Juan Valdez's editorial warmth; used sparingly for primary CTAs and active highlights.
  - `gold` (`#C8923A`): Heritage/premium accent (borders, badges, subtle rules).
  - `parchment` (`#FAF7F2`) & `pure-white` (`#FFFFFF`): Spacious alternating section backgrounds.
- **Typography:**
  - Display / Headlines: `Playfair Display` (editorial serif with warmth and heritage character).
  - Body / UI: `Plus Jakarta Sans` (clean, modern, highly legible sans-serif).
  - Line lengths capped below 75ch for comfortable reading; sentence-case headings without gratuitous all-caps eyebrow labels.
- **Layout Concept:**
  ```text
  +----------------------------------------------------------+
  | [Concafé Logo]        Origen   Cafés   Historia   [@IG]  |
  +----------------------------------------------------------+
  |  HERO (Full-bleed warm coffee photography + left copy)   |
  |  "Del corazón del Táchira a tu taza"                     |
  |  [Explorar cafés]                                        |
  +----------------------------------------------------------+
  |  NUESTROS CAFÉS (4-item asymmetric/clean editorial grid) |
  |  [Gourmet]   [Premium]   [Intenso]   [Endulzado]         |
  +----------------------------------------------------------+
  |  ORIGEN & HISTORIA (Split layout: 1981 Bramón story +    |
  |  Andean coffee farm photography)                         |
  +----------------------------------------------------------+
  |  CONECTA CON CONCAFÉ (Direct CTA to @cafe_concafe + loc) |
  +----------------------------------------------------------+
  |  FOOTER (Espresso dark band, links, copyright)           |
  +----------------------------------------------------------+
  ```
- **Design Principles:** Spend boldness on the hero photography and editorial typography; avoid generic SaaS card shadows, avoid decorative `01/02/03` numbering, and use subtle motion only for user-triggered interactions.

### 3. Visual Assets Strategy
- **Rationale:** Real, cohesive coffee imagery is essential for the Juan Valdez-inspired aesthetic. We will generate custom high-resolution editorial coffee photography/illustrations stored locally in `src/assets/` so Astro can optimize them at build time without relying on fragile external URLs.

## Risks / Trade-offs

- **Exact Instagram brand tones unknown at spec time:** Instagram blocks unauthenticated scraping of `@cafe_concafe`. → **Mitigation:** Centralize all brand colors in CSS/Tailwind theme variables (`@theme` / `tailwind.config`) so adjusting exact hex codes after reviewing `@cafe_concafe` screenshots takes seconds.
- **Placeholder copy for product tasting notes:** Exact roast/origin descriptions may need client refinement. → **Mitigation:** Store product data in a single structured `src/data/coffees.ts` file for easy editing.

## Open Questions

- Does the user want to provide exact hex codes or logo/packaging images from `@cafe_concafe` before or during `/opsx:apply`?
