# Proposal

## Why

iiNe offers navigation and content primitives but no reusable page header or footer. Consumers currently have to build these common semantic layout regions themselves.

## What Changes

- Add a responsive masthead/header component with a general-purpose content slot and a separate slot for a consumer-supplied navigation component.
- Add a separate responsive footer component whose content is supplied by consumers through a slot.
- Provide semantic landmarks, existing theme integration, package exports, TypeScript declarations, Storybook examples, and focused tests.
- Preserve `IiNav` behavior when composed into the header; do not generate default branding, copyright text, or navigation links.

## Capabilities

### New Capabilities

- `page-landmarks`: Composable, responsive page header and footer components with semantic HTML.

### Modified Capabilities

None.

## Impact

- Adds two Vue components and related styles, stories, tests, and consumer documentation.
- Adds named ESM and CommonJS package exports and TypeScript declarations; existing APIs remain unchanged.
- No new runtime dependency is anticipated. `IiHeaders` remains the separate heading-element component.
