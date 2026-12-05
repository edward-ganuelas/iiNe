# Spec Delta

## Purpose

Provide composable and responsive semantic page header and footer regions.

## ADDED Requirements

### Requirement: Semantic page landmarks
The library SHALL provide separate header and footer components that render native `header` and `footer` elements, respectively.

#### Scenario: Page-level landmarks
- **WHEN** the components are placed at the page level
- **THEN** assistive technologies can identify the header and footer as the page's banner and content-info landmarks

### Requirement: Header content and navigation composition
The header SHALL expose a default slot for general content and a named navigation slot for consumer-supplied navigation.

#### Scenario: Compose existing navigation
- **WHEN** a consumer places general content in the default slot and `IiNav` in the navigation slot
- **THEN** both are displayed in the header and the navigation retains its documented responsive and keyboard behavior

#### Scenario: Optional navigation
- **WHEN** a consumer omits the navigation slot
- **THEN** the header renders the supplied general content without generating navigation or empty interactive controls

### Requirement: Consumer-supplied footer content
The footer SHALL provide a default slot for consumer-supplied content without generating copyright text, links, or other content.

#### Scenario: Compose a footer
- **WHEN** a consumer supplies footer text and links
- **THEN** they render within the footer and retain their native behavior

### Requirement: Responsive landmark layout
The header and footer SHALL adapt their content layout to mobile, tablet, and desktop viewport widths.

#### Scenario: Reflow layout
- **WHEN** the components contain the documented example content at 320px, 768px, and 1024px viewport widths
- **THEN** their content remains visible and usable without horizontal page overflow, with logical reading and keyboard order preserved

### Requirement: Native attributes and styling
Each component SHALL accept native attributes and consumer classes on its root element while retaining default styling and applicable iiNe theme token behavior.

#### Scenario: Consumer customizes a landmark
- **WHEN** a consumer supplies an ID, accessible label, and class
- **THEN** those attributes and the class apply to the root element alongside the default styling

### Requirement: Package consumption
Both components SHALL be available as named package imports with TypeScript declarations and consumer-ready default styles without requiring Tailwind configuration.

#### Scenario: Import landmarks
- **WHEN** an application imports both components and the package stylesheet
- **THEN** it can render the documented examples with their default styling

### Requirement: Landmark documentation
The library SHALL document both components' slots, semantics, responsive behavior, and usage in Storybook and its package guidance.

#### Scenario: Discover composition
- **WHEN** a consumer reads the examples
- **THEN** they can supply header content, compose navigation, and provide footer content without relying on generated text or links
