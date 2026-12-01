# Spec Delta

## Purpose

Help consumers discover and correctly use the library through practical component documentation.

## ADDED Requirements

### Requirement: Component reference
Storybook SHALL document every public component's purpose, props, events, slots, accessibility considerations, and usage examples.

#### Scenario: Discover a component
- **WHEN** a consumer opens a public component's Storybook documentation
- **THEN** they can find its API and an example showing how to use it

### Requirement: Interactive component examples
Storybook SHALL include examples for relevant variants, states, and interactions of each public component and use the library's Tailwind styling.

#### Scenario: Explore a control
- **WHEN** a consumer changes an example's supported controls or interacts with it
- **THEN** the example reflects the changed state or interaction

### Requirement: Getting started
The documentation SHALL explain package installation and component and stylesheet imports.

#### Scenario: Install and use the library
- **WHEN** a consumer reads the getting-started guidance
- **THEN** they can identify how to install the package and import components and styles

### Requirement: Theme documentation
The documentation SHALL describe the baseline theme factory, plugin installation, the runtime update API, each supported semantic token and its default and affected styles, document-wide scope, merge behavior, and warnings for invalid entries. It SHALL distinguish these tokens from an arbitrary Tailwind configuration.

#### Scenario: Customize and update a theme
- **WHEN** a consumer follows the documented factory, plugin, and runtime update examples
- **THEN** they can customize and apply supported overrides without configuring Tailwind or globally registering components

#### Scenario: Applying a complete baseline
- **WHEN** a consumer reads the factory and update guidance
- **THEN** they can tell that passing a complete factory result to `setTheme` replaces the current values for all returned tokens
