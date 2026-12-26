## ADDED Requirements

### Requirement: Responsive navigation header
The landing page SHALL display a clean navigation header containing the Café Concafé brand mark, anchor links to the page sections (*Cafés*, *Historia*, *Contacto*), and a direct link to `@cafe_concafe` on Instagram. On mobile viewports, navigation MUST remain accessible without horizontal overflow.

#### Scenario: Desktop navigation click
- **WHEN** a visitor clicks an anchor link in the header on a desktop viewport
- **THEN** the page smoothly scrolls to the corresponding section

#### Scenario: Mobile viewport layout
- **WHEN** a visitor views the page on a 375px mobile screen
- **THEN** the header adapts cleanly with no horizontal overflow and all navigation links remain reachable

### Requirement: High-impact hero section
The landing page SHALL open with a full-width hero section featuring coffee/Andean origin imagery, a primary Spanish headline introducing Café Concafé, a brief value proposition, and a primary call-to-action button scrolling to the coffee catalog.

#### Scenario: Hero primary call-to-action
- **WHEN** a visitor clicks the primary CTA button in the hero section
- **THEN** the viewport navigates to the coffee catalog showcase section
