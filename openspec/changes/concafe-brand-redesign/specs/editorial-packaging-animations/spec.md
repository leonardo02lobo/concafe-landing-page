## ADDED Requirements

### Requirement: Scroll progress indicator and hero entrance
The landing page SHALL display a 2px Concafé Red scroll progress bar along the header and animate the hero headline, description, and CTAs on initial load.

#### Scenario: Reading progress update
- **WHEN** a visitor scrolls down the page
- **THEN** the header progress bar smoothly expands from 0% to 100% width

### Requirement: Brand marquee and curtain image reveals
The landing page SHALL include a continuous horizontal brand marquee strip below the hero and apply `clip-path` curtain reveal animations to editorial images on downward scroll.

#### Scenario: Reduced motion preference
- **WHEN** a user has `prefers-reduced-motion: reduce` enabled
- **THEN** all reveal elements, marquee animations, and counters render in their final static state immediately

### Requirement: Animated heritage counters
The heritage section SHALL animate key milestone numbers (`1981`, `+40`) when scrolled into view.

#### Scenario: Counter trigger on scroll
- **WHEN** the heritage section enters the viewport on downward scroll
- **THEN** the milestone numbers smoothly count up to `1981` and `+40`
