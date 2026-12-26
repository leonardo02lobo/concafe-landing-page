## 1. Project Setup & Design Tokens

- [x] 1.1 Initialize Astro project with Tailwind CSS in the workspace root (`package.json`, `astro.config.mjs`, `tsconfig.json`)
- [x] 1.2 Configure brand color tokens (`espresso`, `roast`, `burgundy`, `gold`, `parchment`) and typography (`Playfair Display` + `Plus Jakarta Sans`) in `src/styles/global.css`
- [x] 1.3 Create `src/layouts/BaseLayout.astro` with Spanish `<html lang="es">`, SEO meta tags, Google Fonts, and smooth scroll support

## 2. Visual Assets & Structured Data

- [x] 2.1 Generate or add editorial coffee imagery in `src/assets/` for the hero, Andean heritage section, and coffee product lines
- [x] 2.2 Create `src/data/coffees.ts` containing structured entries for Concafé's lines (*Gourmet*, *Premium*, *Intenso*, *Endulzado*)

## 3. Landing Page Sections

- [x] 3.1 Build `src/components/Navbar.astro` with Café Concafé brand mark, anchor links (*Cafés*, *Historia*, *Contacto*), mobile menu, and `@cafe_concafe` Instagram link
- [x] 3.2 Build `src/components/Hero.astro` with full-bleed coffee photography, editorial headline, value proposition, and primary CTA scrolling to `#cafes`
- [x] 3.3 Build `src/components/CoffeeShowcase.astro` rendering the 4 coffee lines from `src/data/coffees.ts` in a responsive grid
- [x] 3.4 Build `src/components/HeritageSection.astro` highlighting Café Continental C.A.'s 1981 Bramón, Táchira origin and coffee-grower tradition
- [x] 3.5 Build `src/components/ContactFooter.astro` with `@cafe_concafe` Instagram CTA, Táchira location info, quick links, and accessible dark espresso footer
- [x] 3.6 Assemble all sections in `src/pages/index.astro`

## 4. Verification & Polish

- [x] 4.1 Run `npm run build` and verify zero build errors or broken asset imports
- [x] 4.2 Inspect rendered desktop (1280px+) and mobile (375px) layouts for overflow, contrast, keyboard focus, and reduced-motion compliance
