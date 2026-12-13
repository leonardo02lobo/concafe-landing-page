## ADDED Requirements

### Requirement: Coffee lines grid showcase
The landing page SHALL present Concafé's four main coffee lines (*Gourmet*, *Premium*, *Intenso*, and *Endulzado*) in a responsive grid that adapts from 1 column on mobile to 2 or 4 columns on desktop.

#### Scenario: Viewing coffee varieties
- **WHEN** a visitor scrolls to the coffee catalog section
- **THEN** each coffee line displays its name, roast/intensity profile, tasting description, and visual representation

### Requirement: Structured product data source
Coffee catalog entries MUST be sourced from a dedicated structured data module so product names, descriptions, and attributes can be updated without modifying layout markup.

#### Scenario: Updating a coffee description
- **WHEN** a developer edits a product entry in the coffee data module
- **THEN** the rendered catalog card reflects the updated text on rebuild
