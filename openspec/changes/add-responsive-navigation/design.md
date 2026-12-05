# Design

## Context

See the proposal for motivation. `IiDialog` already teleports a native modal dialog, manages Escape, traps focus, and restores the opener. `IiButton` and `IiList` provide reusable primitives; semantic theme tokens live in `src/assets/style.css`. The library exports components through `bundle.js` and maintains declarations in `index.d.cts`, re-exported by `index.d.ts`. The current main spec inventory is empty; the completed, unarchived component-library change specifies existing component, package, and documentation conventions.

## Goals / Non-Goals

**Goals:**
- Compose navigation content without coupling the library to a router.
- Reuse existing modal behavior and theme defaults while providing a drawer below desktop widths.
- Keep the addition compatible with existing components and package consumers.

**Non-Goals:**
- A nested menu system or router dependency.
- Changing the existing dialog's public behavior or introducing new theme tokens unnecessarily.

## Decisions

### Compose a navigation shell and item

Add `IiNav` with a branding slot and a default slot for items; `IiNavItem` renders a list item with a native link when given an `href`, and permits a consumer-supplied link through a slot-based composition path without nesting anchors. Preserve forwarded native link attributes and caller classes on the relevant elements. Consumers supply accessible text for custom links. This is more flexible than a fixed array of link definitions and supports router components without importing a router.

### Use inline navigation on desktop and a modal drawer below desktop

Use inline navigation at the default Tailwind desktop breakpoint of 1024px. Below it, use an `IiButton` hamburger trigger and an `IiDialog` controlled by local reactive state. Move the same navigation landmark and `IiList` into the open dialog with Vue Teleport instead of mounting duplicate slotted components. A visible close button remains inside the dialog. A required stable, unique ID associates the trigger with the drawer, and a required navigation label names the landmark and dialog; the trigger has an accessible name and `aria-expanded` that tracks the open state. Style the dialog as a left-edge, viewport-height drawer with a width constrained to the viewport, vertical overflow handling, and theme-backed surface/backdrop. Explicitly override the existing centered dialog geometry without changing other dialogs. A non-modal overlay or a separate focus trap would duplicate existing accessibility behavior.

On crossing to desktop with the drawer open, close it and move focus to the inline navigation so a hidden trigger does not retain focus or leave the modal blocking the page.

### Close on ordinary link activation

Handle ordinary link activation within the drawer, including slotted router links, without preventing default navigation. Do not treat modified clicks or non-link controls as ordinary link activation. Explicit dismissal and Escape also close the drawer; `IiDialog` restores focus when the trigger still exists. Do not require navigation completion or couple closure to a router event.

### Ship as a normal library addition

Export both components via `bundle.js`, add declarations to `index.d.cts` and exercise ESM and CommonJS consumers. Add Storybook examples and README guidance. Reuse existing color, spacing, and backdrop tokens where applicable rather than extending the theme schema. Existing components and exports remain unchanged.

## Risks / Trade-offs

- [Dialog positioning can retain browser or existing centered defaults] → Explicitly override relevant dialog geometry and check the rendered drawer at representative widths in a browser.
- [Teleported content and router links complicate interaction tests] → Mount to the document, test native and slotted links including modified activation, and clean up dialog mocks.
- [Native modal APIs have limited support in jsdom] → Use the established dialog mocks for unit tests and verify focus, layout, and keyboard behavior in a real browser.
- [Focus restoration after navigation may race component unmount] → Restore only while the opener is connected and verify both closure and unmount paths.
