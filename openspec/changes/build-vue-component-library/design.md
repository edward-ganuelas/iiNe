# Design

## Context

The project already uses Vue 3, Vite, Tailwind 3, Vitest, and Storybook. Five baseline components exist, but the library entry exports only two, contains case-mismatched imports, and the declared package filenames differ from the Vite build configuration. The input does not implement `v-model`; heading and list classes are computed only once. Storybook already imports the Tailwind entry stylesheet, but also includes generated example stories. See the proposal and capability specs for scope and requirements.

## Goals / Non-Goals

**Goals:**
- Keep the public API coherent across baseline and new components, and validate it from a packed consumer.
- Provide accessible keyboard interactions and reproducible styles in applications without Tailwind.

**Non-Goals:**
- Publishing to a package registry or creating a separate documentation website.
- Supporting Vue 2, a full design-token system, or compatibility with undocumented legacy APIs.
- Compiling arbitrary Tailwind configuration at runtime or providing server-rendered theme injection.

## Decisions

1. **Use Vue conventions for component APIs.** Use named exports with consistent `Ii` prefixes, standard `modelValue` / `update:modelValue` for form values, slots for content, and normal native attribute and class forwarding. Use reactive class derivation for prop-dependent styles. Document exact value types and variants per component. This is preferable to the existing custom `onChange`/`onClick` conventions, which do not give consumers the changed value or integrate naturally with Vue.

2. **Compile and distribute Tailwind CSS.** Keep literal, statically discoverable utility classes in component source; build a separate importable stylesheet with the library. Avoid imposing Tailwind configuration or content scanning on consumers. Avoid global Tailwind Preflight in the distributed stylesheet, or scope any necessary base styling to library components, so importing it does not unexpectedly reset the host application. Verify utility coverage and class overrides in the packed consumer; avoid runtime-generated class names that Tailwind cannot detect. A consumer-owned Tailwind build was rejected because it makes integration depend on consumer tooling.

3. **Build a package rather than a demo bundle.** Align Vite library filenames, package `main`, `module`, `exports`, and CSS export with the actual outputs; export every public component from the entry point with correct path casing. Externalize Vue and declare its compatible range as a peer dependency, keeping a development dependency for local work. Preserve ESM and CommonJS consumption and validate the tarball rather than relying on workspace aliases. Keep publication outside this change.

4. **Prefer native semantics and explicit interaction patterns.** Use native buttons and form controls; associate labels and forward form attributes. Use an accessible dialog implementation with modal focus containment, focus restoration, background inertness, and Escape handling. Model tooltip and tabs behavior against established WAI-ARIA patterns, including keyboard navigation and meaningful focus behavior. Prefer a well-supported accessible primitive if native/browser behavior cannot meet the contract reliably; otherwise avoid adding a dependency. Simple custom markup without keyboard/focus handling was rejected.

5. **Use the existing Storybook.** Replace or isolate generated sample stories so the library is the discoverable catalog. Document API, states, accessibility and usage for each public component and use interactive stories for behavior. Keep the README as the installation entry point, with links to Storybook guidance. A second documentation framework would duplicate the existing setup.

6. **Test behavior at appropriate boundaries.** Use Vitest and Vue Test Utils for value synchronization, dynamic props, disabled behavior, semantic markup, events, and interaction edge cases. Verify focus-dependent interactions in a real browser as well as unit tests, since jsdom cannot prove native dialog behavior. Build Storybook and run a clean packed-package consumer build that imports components and CSS and checks a representative rendered component without Tailwind.

7. **Use document-wide semantic CSS variables.** Export the optional `IiNe` Vue plugin, `createTheme()` baseline factory, and `setTheme` update function. The factory returns an independent, complete default object without touching the document; its defaults must match component CSS fallbacks. The plugin accepts `{ theme: { colors, radius, spacing, typography, shadows } }`; updates accept the same inner object and merge valid values. Passing a complete factory result therefore replaces all current token values. Map only the token names in the component spec to namespaced `--iine-*` variables on the document root. Static, precompiled component styles consume those variables with fallbacks matching existing appearances, so no plugin or Tailwind setup is required for defaults. The plugin configures theming only and does not register components. A single document-level theme intentionally applies across Vue apps and teleported content. Validate supported CSS values for each token, warn for unknown groups, keys, or invalid values, and retain prior values for invalid entries while applying valid siblings. Document the browser requirement and warn rather than silently ignoring theme requests without a document. A full Tailwind config is not a runtime compiler and is not accepted as a theme.

## Risks / Trade-offs

- [Tailwind utility collisions or missing styles] -> Avoid global resets, use static classes, and exercise the packed CSS in a clean consumer.
- [Document-wide theme affects multiple apps] -> Namespace variables, document the shared scope and merge behavior, and test that unrelated host styles remain unchanged.
- [Theme overrides can reduce readability] -> Document affected styles and provide accessible examples; consumers remain responsible for their selected contrast.
- [Complex focus interactions can regress accessibility] -> Follow established patterns and verify modal, tooltip, and tabs in a browser with keyboard and focus assertions.
- [Case-insensitive development environments can hide broken paths] -> Correct import casing and validate builds on a case-sensitive filesystem as well as locally.
- [ESM/CJS or CSS tree-shaking differences] -> Inspect the packed archive and exercise both entry points and the explicit stylesheet import.

## Distribution Plan

Implement and validate the public API and package outputs, then update installation documentation before distribution. The library has not been released; no registry release is part of this change.
