## Why

The current landing page mixes warm coffee/gold tones (`#FAF7F2`, `#C8923A`, `#1C0F0A`) with Concafé's official bichromatic logo (`#C32E29` crimson red and `#095088` royal navy on pure white `#FFFFFF`), creating subtle color-temperature tension. Aligning the entire site to Direction A (pure white, Concafé Navy, and Concafé Red) and adding cohesive editorial & packaging-inspired animations will unify the visual identity and elevate the visitor experience.

## What Changes

- Unify the color system around Concafé's official logo colors: pure white (`#FFFFFF`), ice-blue tint (`#F5F8FC`), Concafé Navy (`#095088`), Deep Night Navy (`#062B49`), and Concafé Red (`#C32E29`), removing competing gold accents from cards and navigation.
- Integrate a seamless pure-white `Navbar` with a 2px Concafé Red scroll-progress indicator.
- Add **Editorial Clean** animations: orchestrated Hero entrance, `clip-path` curtain image reveals on scroll, and smooth scroll-progress bar.
- Add **Packaging Identity** elements and animations: a continuous *"Puro Café Andino · Táchira · Desde 1981"* brand marquee strip, subtle packaging-stripe accents, and animated counters (`1981`, `+40`) in the Heritage section.

## Capabilities

### New Capabilities
- `brand-color-alignment`: Pure-white header, unified `#095088` / `#062B49` navy surfaces, `#C32E29` red accents, and `#F5F8FC` alternating sections matching the official Concafé logo.
- `editorial-packaging-animations`: Scroll progress bar, orchestrated hero reveal, `clip-path` curtain image reveals, brand marquee strip, and animated heritage counters with full `prefers-reduced-motion` support.

### Modified Capabilities

## Impact

- `src/styles/global.css`, `src/layouts/BaseLayout.astro`
- `src/components/Navbar.astro`, `src/components/Hero.astro`, `src/components/CoffeeShowcase.astro`, `src/components/HeritageSection.astro`, `src/components/InstagramGallery.astro`, `src/components/ContactFooter.astro`
- `src/pages/index.astro`
