## ADDED Requirements

### Requirement: Instagram and contact call-to-action
The landing page SHALL provide a clear contact/community section inviting visitors to follow `@cafe_concafe` on Instagram (`https://www.instagram.com/cafe_concafe/?hl=es`) and displaying Concafé's origin location (Bramón / Rubio, Estado Táchira, Venezuela).

#### Scenario: Instagram external link behavior
- **WHEN** a visitor clicks the `@cafe_concafe` Instagram link
- **THEN** it opens `https://www.instagram.com/cafe_concafe/?hl=es` in a new tab with `rel="noopener noreferrer"`

### Requirement: Brand footer
The landing page SHALL end with a dark espresso-toned footer containing the Café Concafé brand summary, quick section links, social link, and copyright notice.

#### Scenario: Footer accessibility
- **WHEN** a visitor navigates via keyboard to footer links
- **THEN** each link displays a visible focus indicator and meets WCAG AA contrast against the dark background
