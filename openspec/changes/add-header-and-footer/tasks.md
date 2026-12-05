# Tasks

## 1. Header

- [x] 1.1 Implement `IiHeader` with a semantic root, default and optional navigation slots, responsive styling, theme integration, and native attribute/class fallthrough; add unit tests for content, omitted slots, semantics, and attributes.
- [x] 1.2 Add a header Storybook reference with an `IiNav` composition example and accessible naming guidance; test that the example renders and that the supplied navigation retains its drawer interaction.

## 2. Footer

- [x] 2.1 Implement `IiFooter` with a semantic root, consumer-owned default slot, responsive styling, theme integration, and native attribute/class fallthrough; add unit tests for empty and populated content, links, semantics, and attributes.
- [x] 2.2 Add a footer Storybook reference with text and link examples and page-level landmark guidance; test that the examples render.

## 3. Package and integration

- [x] 3.1 Export both components through `bundle.js`, add declarations in `index.d.cts`, and update ESM/CommonJS consumer fixtures; verify `npm run test:types`.
- [x] 3.2 Update the README component inventory and add a page-level header, `IiNav`, and footer example; verify imports, slots, and accessibility guidance match the implementation.
- [x] 3.3 Run focused component and navigation tests, build the library and Storybook, and verify the built stylesheet includes the new component styles.
- [x] 3.4 In a real browser, verify the documented composition at 320px, 768px, and 1024px: content reflows without horizontal overflow, reading/tab order is logical, and the mobile drawer opens, dismisses with Escape, and restores focus.
