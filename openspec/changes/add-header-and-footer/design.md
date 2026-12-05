# Design

## Context

See the proposal for motivation. `IiNav` already owns its desktop layout, hamburger, modal drawer, focus, and responsive breakpoint; its navigation landmark is rendered internally. `IiHeaders` renders heading levels, not a page header. Existing content components use native roots, default slots, inherited attributes, theme classes, and package-level exports. Main specs are currently empty; the completed but unarchived navigation and component-library changes document their existing contracts.

## Goals / Non-Goals

**Goals:**
- Keep the new landmarks independently usable and compatible with the existing navigation API.
- Provide useful responsive layout without requiring consumer Tailwind configuration or duplicating slot content.
- Preserve native semantics, consumer attributes, and existing theme conventions.

**Non-Goals:**
- A page-layout framework, fixed or sticky positioning, built-in branding, generated copyright, or automatic navigation.
- Changing `IiNav`, its breakpoint, dialog behavior, or `IiHeaders`.

## Decisions

### Two semantic components

Add `IiHeader` and `IiFooter` with native `header` and `footer` roots and normal Vue attribute/class fallthrough. These elements naturally expose page landmarks when used at page level; nested use retains native HTML semantics without forcing ARIA roles. Use distinct names from `IiHeaders` to avoid changing the existing heading component.

### Slot-based composition

Use the header default slot for general content and a named `navigation` slot for an optional consumer-provided navigation component. Use the footer default slot for arbitrary consumer-supplied content, allowing consumers to group links, text, and other components as needed. Do not instantiate `IiNav` or a `nav` wrapper automatically: the existing component owns its navigation landmark and accessible label, while consumers may supply a different navigation implementation. Fixed data-driven branding and link props are less flexible and would duplicate existing APIs.

### Responsive layout and styling

Use CSS layout rather than viewport listeners: stack the header's content and navigation regions at narrow widths and arrange them horizontally at the existing 1024px desktop breakpoint, allowing wrapping and shrinkage. Let footer content flow and wrap at smaller widths. Keep slots in reading order and avoid styles that clip navigation or prevent its teleported drawer from opening. Use existing theme tokens where applicable and package the CSS with the library; do not extend the theme schema without a demonstrated need. The 320px, 768px, and 1024px checks use representative documented content rather than promising arbitrary unbreakable consumer content will fit.

### Package and examples

Export both components via `bundle.js` and declare them in `index.d.cts` (with the existing ESM declaration re-export). Add Storybook stories for each component, including an `IiNav` composition example, and update the README inventory and usage guidance. Do not introduce a runtime dependency.

## Risks / Trade-offs

- [Consumer content can be wider than its container] → Use shrinkable, wrapping regions and test representative content; avoid claiming control over arbitrary slotted styles.
- [Header styles can interfere with the nested navigation] → Test both desktop inline links and mobile drawer interaction, including Escape and focus restoration, without overriding navigation internals.
- [A header nested in a section is not a page banner landmark] → Document native semantic behavior and demonstrate page-level placement.
- [Flex layout can alter visual order] → Keep DOM, visual, and keyboard order aligned.
