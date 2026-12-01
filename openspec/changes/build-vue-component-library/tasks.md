# Tasks

## 1. Baseline components and styling

- [ ] 1.1 Standardize the button, heading, list, and paragraph APIs, attribute/class forwarding, semantics, and reactive styles; verify with focused component tests for native behavior and prop changes.
- [ ] 1.2 Update the input to support accessible labeling, native form attributes, disabled behavior, and `v-model`; verify user edits and external model changes with component tests.
- [ ] 1.3 Configure Tailwind output for static component utilities without a global host reset; verify representative component styles and that unrelated host elements are not reset.
- [ ] 1.4 Update baseline Storybook stories and API/migration examples for changed props, slots, events, and imports; verify each example renders and accurately reflects its component.

## 2. Forms and content components

- [ ] 2.1 Implement checkbox, radio button, select, and textarea with native semantics, documented value types, `v-model`, labels, and disabled states; verify changes, model updates, and attribute forwarding in focused tests.
- [ ] 2.2 Implement alert, badge, and card with suitable semantics, slots, and Tailwind styling; verify content, attributes, and class composition in component tests.
- [ ] 2.3 Add Storybook references and interactive examples for each new form and content component, including variants, states, accessibility, props, events, and slots; verify the stories render.

## 3. Interactive components

- [ ] 3.1 Implement the modal dialog with accessible naming, focus containment and restoration, background inertness, and Escape dismissal; verify behavior with focused tests and real-browser keyboard checks.
- [ ] 3.2 Implement tooltip association and focus, hover, and Escape behavior; verify keyboard, pointer, and dismissal behavior in tests and a browser.
- [ ] 3.3 Implement accessible tabs and keyboard navigation/selection; verify roles, selection, panel visibility, and focus in tests and a browser.
- [ ] 3.4 Add Storybook API references and interactive examples for dialog, tooltip, and tabs, including keyboard usage and accessibility; verify each story renders and works.

## 4. Package and consumer documentation

- [ ] 4.1 Export every public component with consistent names and exact import casing; align Vite ESM/CommonJS output, package metadata, Vue peer dependency, and stylesheet export, then verify the build and packed archive contents.
- [ ] 4.2 Update README installation, stylesheet and component imports, supported Vue version, and before/after migration examples for all baseline components; verify examples against the resulting public API.
- [ ] 4.3 Remove or isolate generated sample stories and ensure the Storybook catalog covers every public component; verify the production Storybook build.

## 5. Integration verification

- [ ] 5.1 Install the packed archive into a clean Vue 3 consumer without Tailwind, import all documented exports and CSS, and verify ESM/CommonJS resolution, a consumer build, representative rendered styles, and host style isolation.
- [ ] 5.2 Run the component test suite, library and Storybook builds, and a case-sensitive filesystem build; resolve failures and record the results.
