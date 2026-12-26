## Context

This redesign builds on the existing Astro + Tailwind CSS v4 landing page for Café Concafé (`@cafe_concafe`), unifying its color tokens with the official logo (`src/assets/profile-logo.jpg`: `#C32E29` red and `#095088` navy on `#FFFFFF`) and combining **Aesthetic 1 (Editorial Clean)** with **Aesthetic 2 (Packaging Identity)** animations.

## Goals / Non-Goals

**Goals:**
- Seamless white `Navbar` (`#FFFFFF`) so the circular white logo blends naturally.
- Unified `#095088` / `#062B49` navy and `#C32E29` red palette with `#F5F8FC` soft ice-blue alternating bands.
- Lightweight CSS + Vanilla JS animations (no external animation libraries) that re-trigger cleanly on downward scroll and honor `prefers-reduced-motion`.

**Non-Goals:**
- Installing heavy JS animation frameworks (e.g., GSAP, Framer Motion).
- Changing product data structure or adding e-commerce checkout.

## Decisions

### 1. Direction A Color System
- `surface-white`: `#FFFFFF` (Navbar, primary sections, logo integration)
- `surface-ice`: `#F5F8FC` (alternating sections: Heritage & Instagram)
- `concafe-navy`: `#095088` and `concafe-navy-dark`: `#062B49` (Hero veil, Coffee cards, Contact card, Footer)
- `burgundy` / `concafe-red`: `#C32E29` / `#D71D0D` (primary CTAs, scroll progress bar, intensity indicators, badges)
- `espresso`: `#1C0F0A` retained only for deep body copy contrast (`#17202A` / `#1C0F0A`).

### 2. Combined Animations (Aesthetics 1 + 2)
- **Scroll Progress Bar:** 2px `#C32E29` bar pinned to bottom of `Navbar`, driven by `scroll` listener with `requestAnimationFrame`.
- **Orchestrated Hero Reveal:** CSS keyframes on load for headline, subtitle, and CTA buttons (`hero-enter`).
- **Curtain Image Reveals (`data-reveal="curtain"`):** `clip-path: inset(12% 0 0 0)` → `inset(0 0 0 0)` with `opacity` transition via the existing `IntersectionObserver`.
- **Brand Marquee:** Pure CSS infinite horizontal marquee between Hero and CoffeeShowcase echoing Concafé's blue/white striped packaging.
- **Animated Counters (`data-counter`):** Smooth `requestAnimationFrame` count-up (`1981`, `40`) triggered on downward scroll entry.

## Risks / Trade-offs

- **Motion sensitivity:** Multiple scroll animations could overwhelm sensitive users. → **Mitigation:** `@media (prefers-reduced-motion: reduce)` disables all keyframes, marquee movement, and curtain clips, showing final values immediately.
