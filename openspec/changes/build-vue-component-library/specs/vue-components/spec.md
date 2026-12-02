# Spec Delta

## Purpose

Provide a cohesive set of accessible Vue components for common interface patterns.

## ADDED Requirements

### Requirement: Public component set
The library SHALL provide button, heading, input, list, paragraph, checkbox, radio button, select, textarea, alert, badge, card, modal dialog, tooltip, and tabs components with Tailwind-based default styling.

#### Scenario: Rendering components
- **WHEN** a consumer renders a public component with its documented minimum inputs
- **THEN** it renders its intended content and default styling without requiring application-specific CSS

### Requirement: Semantic theme tokens
Components SHALL use the documented iiNe theme tokens for customizable colors, border radius, spacing, typography, and shadows, with defaults matching the existing appearance. Tokens SHALL affect relevant component styles, including styles rendered in teleported dialogs.

#### Scenario: Defaults without a plugin
- **WHEN** components render without a theme plugin or overrides
- **THEN** they retain their existing default appearance

#### Scenario: Override a token
- **WHEN** a consumer supplies a valid theme token
- **THEN** all relevant iiNe component styles in the document use the overridden value

### Requirement: Supported theme token names
The theme SHALL accept only the semantic token names listed below, grouped under `colors`, `radius`, `spacing`, `typography`, and `shadows`.

#### Scenario: Supported categories
- **WHEN** a consumer overrides supported color, radius, spacing, typography, or shadow keys
- **THEN** relevant component styles reflect each valid value without requiring a Tailwind build
  - `colors`: `text`, `controlBorder`, `inputBorder`, `containerBorder`, `selectedBorder`, `surface`, `badgeSurface`, `badgeText`, `alertBorder`, `alertSurface`, `alertText`, `tooltipSurface`, `tooltipText`, `backdrop`.
  - `radius`: `control`, `container`, `pill`.
  - `spacing`: `control`, `buttonX`, `buttonY`, `badgeX`, `badgeY`, `container`, `dialog`, `tabX`, `tabY`, `panelY`, `listIndent`, `paragraphGap`, `tooltipX`, `tooltipY`.
  - `typography`: `fontFamily`, `bodySize`, `smallSize`, `heading1Size`, `heading2Size`, `heading3Size`, `heading4Size`, `heading5Size`, `heading6Size`, `normalWeight`, `mediumWeight`, `boldWeight`.
  - `shadows`: `dialog`.

### Requirement: Consistent component composition
Components SHALL expose documented props, slots, and events appropriate to their roles, accept standard HTML attributes on the relevant element, and support consumer-supplied classes alongside their defaults.

#### Scenario: Consumer supplies content and attributes
- **WHEN** a consumer supplies supported slot content, a native attribute, and a class
- **THEN** the component displays the content and applies the attribute and class without discarding its default styling

### Requirement: Accessible basic controls
Buttons and form controls SHALL use appropriate native semantics, support accessible names and disabled states, and preserve native keyboard behavior.

#### Scenario: Disabled button
- **WHEN** a button is disabled and a user attempts to activate it
- **THEN** activation does not occur and the disabled state is exposed to assistive technology

#### Scenario: Labeled form control
- **WHEN** a consumer associates a label with a form control
- **THEN** the control exposes that accessible name and its native form attributes

### Requirement: Form value synchronization
Input, checkbox, radio button, select, and textarea SHALL support Vue v-model and propagate user changes using the documented value types.

#### Scenario: User changes a value
- **WHEN** a user edits an enabled control
- **THEN** the bound model receives the new value and a later model update is reflected in the control

#### Scenario: Disabled form control
- **WHEN** a control is disabled
- **THEN** user interaction does not update its model

### Requirement: Semantic content components
Heading and list components SHALL render the requested heading level or list type using the corresponding native element; paragraph, alert, badge, and card SHALL render their supplied content with semantics appropriate to their roles.

#### Scenario: Heading or list type changes
- **WHEN** a consumer changes a heading level or list type
- **THEN** the rendered element and its default presentation reflect the new value

### Requirement: Modal dialog interaction
An open modal dialog SHALL have an accessible name, contain keyboard focus, prevent interaction with background content, and provide keyboard dismissal with Escape. Closing it SHALL restore focus to the invoking element.

#### Scenario: Open and dismiss a dialog
- **WHEN** a user opens a dialog and presses Escape
- **THEN** the dialog closes and focus returns to its invoker

#### Scenario: Focus remains in dialog
- **WHEN** a user tabs through an open dialog
- **THEN** focus wraps within the dialog rather than reaching background content

### Requirement: Tooltip interaction
A tooltip SHALL be associated with its trigger and be available on keyboard focus as well as pointer hover; it SHALL dismiss on Escape and when the trigger is no longer focused or hovered.

#### Scenario: Keyboard tooltip
- **WHEN** a user focuses the trigger
- **THEN** its descriptive tooltip becomes available to the user and assistive technology

#### Scenario: Dismiss tooltip
- **WHEN** the tooltip is visible and the user presses Escape
- **THEN** the tooltip is hidden

### Requirement: Tabs interaction
Tabs SHALL expose tablist, tab, and tabpanel semantics, identify the selected tab, and support keyboard navigation and selection.

#### Scenario: Navigate tabs
- **WHEN** a user navigates the tablist with arrow keys and selects a tab
- **THEN** focus and selection follow the documented keyboard behavior and the corresponding panel is shown
