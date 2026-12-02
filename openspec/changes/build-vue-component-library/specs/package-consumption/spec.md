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

### Requirement: Optional theme plugin
The package SHALL export a Vue plugin named `IiNe` that accepts an optional `theme` object on installation. Installation SHALL merge valid overrides into the document-wide iiNe theme without registering components globally. Named component imports SHALL work without the plugin.

#### Scenario: Install with partial overrides
- **WHEN** a consumer installs `IiNe` with supported theme overrides
- **THEN** the overrides apply to iiNe components throughout the document and unspecified tokens retain their current values

#### Scenario: Import without installing
- **WHEN** a consumer imports a named component with no theme overrides in the document
- **THEN** it renders with default styling

### Requirement: Runtime theme updates
The package SHALL export `setTheme`, which merges a partial semantic token object into the current document-wide iiNe theme. Valid updates SHALL take effect without rebuilding styles or remounting components.

#### Scenario: Merge successive updates
- **WHEN** a consumer updates one token after setting another
- **THEN** components use both overrides and unspecified tokens retain their existing values

#### Scenario: Shared document scope
- **WHEN** multiple Vue applications render iiNe components in the same document
- **THEN** they and teleported iiNe components use the same current theme

### Requirement: Baseline theme factory
The package SHALL export `createTheme()`, which returns a complete, independent copy of the documented baseline theme without changing the current document theme. The returned object SHALL be usable with the plugin and `setTheme`.

#### Scenario: Customize an independent baseline
- **WHEN** a consumer modifies a token in a theme returned by `createTheme()`
- **THEN** other returned themes, the library defaults, and the current document theme remain unchanged until the consumer explicitly applies the object

#### Scenario: Create a theme without a document
- **WHEN** a consumer calls `createTheme()` without a browser document
- **THEN** it returns the baseline theme without attempting to apply it or retaining request-specific state

#### Scenario: Apply an unchanged baseline
- **WHEN** a consumer applies an unmodified result of `createTheme()`
- **THEN** components retain the same appearance as with no theme overrides

### Requirement: Invalid theme entries
Plugin installation and runtime updates SHALL warn about unknown groups, unknown keys, and invalid values, ignore those entries, and apply valid entries from the same object.

#### Scenario: Mixed valid and invalid overrides
- **WHEN** an override contains both a supported valid token and an invalid or unknown entry
- **THEN** the valid token is applied, the invalid entry is ignored, and a warning identifies it

### Requirement: Theme API without a document
The package SHALL be importable without a browser document. An attempt to apply theme overrides without a document SHALL warn that the theme was not applied and SHALL NOT retain overrides across server requests.

#### Scenario: Server-side theme request
- **WHEN** theme overrides are supplied where no document is available
- **THEN** a warning reports that they were not applied and no cross-request theme state is retained

### Requirement: Consistent package metadata
The package metadata SHALL point to files included in the distributable archive for every documented import path.

#### Scenario: Install a packed archive
- **WHEN** a consumer installs the locally packed package into a clean Vue application
- **THEN** component and stylesheet imports resolve and the application builds successfully
