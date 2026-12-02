# Tasks

## 1. Composable navigation items

- [x] 1.1 Implement `IiNavItem` with native-link and custom-link composition, preserving attributes and avoiding nested interactive elements; add focused unit tests for both forms.
- [x] 1.2 Document the item API and native/custom link examples in Storybook; verify the examples render.

## 2. Responsive navigation drawer

- [x] 2.1 Implement `IiNav` using existing iiNe primitives, slots, unique drawer association, accessible names, and responsive themed drawer styling; test branding, item rendering, closed state, trigger state, and independent instances.
- [x] 2.2 Implement drawer dismissal and ordinary link activation without preventing navigation; test close control, Escape, focus containment and restoration, native and custom links, modified clicks, non-link controls, and unmount cleanup using the existing dialog test pattern.
- [x] 2.3 Add Storybook navigation examples documenting props, slots, events, accessible naming, and interactions; verify the stories render and demonstrate both native and custom links.

## 3. Package and integration

- [x] 3.1 Export both components and add TypeScript declarations; update ESM and CommonJS consumer fixtures and verify with `npm run test:types`.
- [x] 3.2 Update the README component inventory and add a navigation usage example; verify imports and documented slots match the public API.
- [x] 3.3 Run focused navigation and existing dialog tests, then build the package and verify its bundled stylesheet includes drawer styles.
- [x] 3.4 Verify in a real browser at mobile, tablet, and desktop widths that the drawer fits without horizontal overflow, the trigger remains available, modal focus and Escape work, and existing dialogs retain their layout.
