# Spec Delta

## Purpose

Provide composable, accessible inline desktop navigation and a hamburger-triggered drawer on smaller viewports.

## ADDED Requirements

### Requirement: Responsive navigation layout
The library SHALL display navigation items inline at viewport widths of 1024px and above. Below 1024px, it SHALL provide a hamburger trigger that opens a side drawer, with items hidden from view and keyboard access while the drawer is closed.

#### Scenario: Open navigation below desktop width
- **WHEN** a user activates the hamburger trigger below 1024px
- **THEN** the side drawer displays the supplied navigation items without horizontal viewport overflow

#### Scenario: Closed drawer below desktop width
- **WHEN** the drawer is closed below 1024px
- **THEN** navigation items are not visible or keyboard-focusable and the hamburger trigger remains available

#### Scenario: Desktop navigation
- **WHEN** the viewport is 1024px or wider
- **THEN** the navigation items are visible inline and the hamburger trigger is hidden

#### Scenario: Resize an open drawer to desktop
- **WHEN** the viewport becomes 1024px or wider while the drawer is open
- **THEN** the drawer closes, background interaction is restored, and focus moves to the inline navigation

### Requirement: Composable navigation items
The navigation component SHALL accept consumer-supplied content through slots and provide a companion navigation item component that supports native links and consumer-provided link content.

#### Scenario: Supply navigation content
- **WHEN** a consumer supplies labeled navigation items and optional branding content
- **THEN** the navigation renders that content in its documented locations and link destinations remain usable

#### Scenario: Supply a custom link
- **WHEN** a consumer supplies a router-aware link as item content using the documented composition API
- **THEN** its navigation behavior and accessible name are preserved without nested interactive elements

### Requirement: Accessible drawer interaction
The drawer SHALL have an accessible name, contain focus while open, prevent background interaction, and provide a visible close control and Escape dismissal. Closing SHALL return focus to the trigger when it remains connected.

#### Scenario: Keyboard operation
- **WHEN** a keyboard user opens the drawer, cycles focus, and presses Escape
- **THEN** focus remains within the drawer until it closes and returns to the trigger after dismissal

#### Scenario: Close control
- **WHEN** a user activates the drawer's close control
- **THEN** the drawer closes and focus returns to its trigger

### Requirement: Trigger state
The hamburger trigger SHALL expose its accessible name, expanded state, and association with the drawer.

#### Scenario: State changes
- **WHEN** the drawer opens or closes
- **THEN** the trigger's expanded state reflects the current drawer state and its association identifies that drawer

### Requirement: Link activation closes drawer
Ordinary activation of a navigation link SHALL close the drawer without preventing its native or router-provided navigation.

#### Scenario: Select a destination
- **WHEN** a user activates a navigation link normally
- **THEN** its navigation proceeds and the drawer closes

#### Scenario: Modified activation
- **WHEN** a user uses a modified click to open a link separately
- **THEN** its normal browser or router link behavior is not prevented

### Requirement: Packaged navigation
The navigation and item components SHALL be available as named package imports with TypeScript declarations and default styling that does not require the consumer to configure Tailwind.

#### Scenario: Package consumer
- **WHEN** a Vue application imports the components and the package stylesheet
- **THEN** it can render and operate the documented navigation without application-specific styling

### Requirement: Navigation documentation
The library SHALL document component props, slots, events, accessible naming, and examples of native and custom link composition.

#### Scenario: Discover navigation usage
- **WHEN** a consumer reads the navigation component documentation
- **THEN** they can compose navigation items, provide accessible labels, and understand the drawer interactions
