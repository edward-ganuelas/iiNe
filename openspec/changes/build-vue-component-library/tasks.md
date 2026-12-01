# Tasks

## 1. Baseline components and styling

- [x] 1.1 Standardize the button, heading, list, and paragraph APIs, attribute/class forwarding, semantics, and reactive styles; verify with focused component tests for native behavior and prop changes.
- [x] 1.2 Update the input to support accessible labeling, native form attributes, disabled behavior, and `v-model`; verify user edits and external model changes with component tests.
- [x] 1.3 Configure Tailwind output for static component utilities without a global host reset; verify representative component styles and that unrelated host elements are not reset.
- [x] 1.4 Update baseline Storybook stories and API examples for props, slots, events, and imports; verify each example renders and accurately reflects its component.

## 2. Forms and content components

- [x] 2.1 Implement checkbox, radio button, select, and textarea with native semantics, documented value types, `v-model`, labels, and disabled states; verify changes, model updates, and attribute forwarding in focused tests.
- [x] 2.2 Implement alert, badge, and card with suitable semantics, slots, and Tailwind styling; verify content, attributes, and class composition in component tests.
- [x] 2.3 Add Storybook references and interactive examples for each new form and content component, including variants, states, accessibility, props, events, and slots; verify the stories render.

## 3. Interactive components

- [x] 3.1 Implement the modal dialog with accessible naming, focus containment and restoration, background inertness, and Escape dismissal; verify behavior with focused tests and real-browser keyboard checks.
- [x] 3.2 Implement tooltip association and focus, hover, and Escape behavior; verify keyboard, pointer, and dismissal behavior in tests and a browser.
- [x] 3.3 Implement accessible tabs and keyboard navigation/selection; verify roles, selection, panel visibility, and focus in tests and a browser.
- [x] 3.4 Add Storybook API references and interactive examples for dialog, tooltip, and tabs, including keyboard usage and accessibility; verify each story renders and works.

## 4. Package and consumer documentation

- [x] 4.1 Export every public component with consistent names and exact import casing; align Vite ESM/CommonJS output, package metadata, Vue peer dependency, and stylesheet export, then verify the build and packed archive contents.
- [x] 4.2 Update README installation, stylesheet and component imports, and supported Vue version; verify examples against the resulting public API.
- [x] 4.3 Remove or isolate generated sample stories and ensure the Storybook catalog covers every public component; verify the production Storybook build.

## 5. Integration verification

- [x] 5.1 Install the packed archive into a clean Vue 3 consumer without Tailwind, import all documented exports and CSS, and verify ESM/CommonJS resolution, a consumer build, representative rendered styles, and host style isolation.
- [x] 5.2 Run the component test suite, library and Storybook builds, and a case-sensitive filesystem build; resolve failures and record the results.

Verification: 57 unit tests passed; the library and Storybook production builds passed. A library build from a case-sensitive NTFS copy passed, and an incorrectly cased component path was confirmed not to resolve. The packed consumer build and browser checks passed without Tailwind. Storybook reported existing dependency warnings about Browserslist data, eval, and bundle size.

## 6. Runtime theme overrides

- [x] 6.1 Define the specified semantic tokens and map them to namespaced CSS variables in relevant component styles, preserving existing defaults; verify no-plugin rendering and representative overrides for every token category with focused tests.
- [x] 6.2 Export `createTheme()`, the theme-only `IiNe` Vue plugin, and `setTheme`; verify independent baseline copies, side-effect-free factory use without a document, and partial updates across Vue apps without global component registration.
- [x] 6.3 Validate theme groups, keys, and CSS values; verify warnings identify invalid entries while valid siblings apply, previous values remain intact for invalid entries, and requests without a document warn without retaining server state.
- [x] 6.4 Document every supported token, its default and affected styles, factory usage, plugin installation, update and warning examples, shared document scope, browser requirement, and the difference from a full Tailwind config; explain the effect of applying a complete factory result and verify README and Storybook examples use the public API.
- [x] 6.5 Test real-browser theme changes across the five token categories, an already-open teleported dialog, and multiple apps; verify host styles remain unchanged and component defaults match an applied unmodified factory result.
- [x] 6.6 Rebuild the library and Storybook, run relevant tests, and verify both module formats, factory export, and theme updates in a packed Vue consumer without Tailwind.

Verification: 69 unit tests passed; the library and Storybook builds and targeted lint passed. Real-browser checks covered all token categories, an open teleported dialog, shared applications, CSS variable references, host isolation, and baseline parity. The packed consumer built without Tailwind and verified ESM/CommonJS exports and runtime theme updates. Storybook emitted existing dependency warnings about Browserslist data, eval, and bundle size.
