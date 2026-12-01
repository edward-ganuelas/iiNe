# Spec Delta

## Purpose

Make the component library usable from an installed package in Vue applications.

## ADDED Requirements

### Requirement: Complete package exports
The built package SHALL expose all public components as named imports and SHALL provide valid ESM and CommonJS entry points.

#### Scenario: Import a component
- **WHEN** a Vue application imports a documented component from the installed package
- **THEN** the import resolves to the component in the supported module format

### Requirement: Consumer-ready styles
The built package SHALL expose a stylesheet containing the styles needed by its components without requiring consumers to install or configure Tailwind.

#### Scenario: Import package stylesheet
- **WHEN** a consumer imports the documented stylesheet into a Vue application without Tailwind configured
- **THEN** library components render with their default styling

### Requirement: Vue integration
The package SHALL use the consuming application's compatible Vue 3 installation rather than bundling a separate Vue runtime.

#### Scenario: Install alongside Vue
- **WHEN** a consumer installs the package alongside a compatible Vue 3 version
- **THEN** its components use the application's Vue runtime

### Requirement: Consistent package metadata
The package metadata SHALL point to files included in the distributable archive for every documented import path.

#### Scenario: Install a packed archive
- **WHEN** a consumer installs the locally packed package into a clean Vue application
- **THEN** component and stylesheet imports resolve and the application builds successfully
