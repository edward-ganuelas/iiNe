# iiNe

iiNe is a Vue 3 component library styled with Tailwind CSS. Its compiled stylesheet is included in the package; consumers do not need Tailwind.

## Installation

The package is currently private and is not published to a registry. Build and pack it from this repository:

```sh
npm install
npm run build
npm pack
```

In a Vue 3 application, install the resulting tarball (replace the path with its location):

```sh
npm install "path-to-iine-1.0.0-alpha.3.tgz"
```

The application must provide Vue `^3.4.29`. Import the stylesheet once in the application entry:

```js
import { createApp } from 'vue'
import 'iine/style.css'
import App from './App.vue'

createApp(App).mount('#app')
```

Import components where they are used:

```vue
<script setup>
import { ref } from 'vue'
import { IiButton, IiInput } from 'iine'

const name = ref('')
function save() {
  console.log(name.value)
}
</script>

<template>
  <label for="name">Name</label>
  <IiInput id="name" v-model="name" name="name" />
  <IiButton @click="save">Save</IiButton>
</template>
```

The package exports `IiAlert`, `IiBadge`, `IiButton`, `IiCard`, `IiCheckbox`, `IiDialog`, `IiFooter`, `IiHeader`, `IiHeaders`, `IiInput`, `IiList`, `IiNav`, `IiNavItem`, `IiParagraph`, `IiRadio`, `IiSelect`, `IiTabs`, `IiTextarea`, and `IiTooltip`. ESM and CommonJS named imports are supported.

Run `npm run storybook` for component API references, examples, and accessibility guidance.

### Page header and footer

Use these components at page level for native banner and content-info landmarks. A header or footer nested inside a section retains the native semantics of that context. `IiHeader` accepts general content in its default slot and optional navigation in its `navigation` slot; `IiFooter` renders only the content supplied in its default slot. Both adapt their layout to the available viewport.

```vue
<script setup>
import { IiFooter, IiHeader, IiNav, IiNavItem } from 'iine'
</script>

<template>
  <IiHeader>
    <a href="/">Example site</a>
    <template #navigation>
      <IiNav id="page-navigation" label="Main navigation">
        <IiNavItem href="/">Home</IiNavItem>
        <IiNavItem href="/about">About</IiNavItem>
      </IiNav>
    </template>
  </IiHeader>
  <main>Page content</main>
  <IiFooter>
    <span>Example site</span>
    <a href="/privacy">Privacy</a>
  </IiFooter>
</template>
```

Give each `IiNav` a unique ID and an accessible label. `IiHeaders` remains the separate component for heading levels.

### Navigation

Provide a unique drawer ID and an accessible label. Navigation links appear inline at desktop widths (1024px and wider); below that, a hamburger opens a side drawer. Escape, the close button, or an ordinary link activation closes the drawer and returns focus to the trigger. Resizing to desktop closes an open drawer and moves focus to the inline navigation.

```vue
<script setup>
import { IiNav, IiNavItem } from 'iine'
</script>

<template>
  <IiNav id="main-navigation" label="Main navigation">
    <template #brand><strong>My site</strong></template>
    <IiNavItem href="/">Home</IiNavItem>
    <IiNavItem>
      <template #link="{ attrs }">
        <RouterLink to="/about" v-bind="attrs">About</RouterLink>
      </template>
    </IiNavItem>
  </IiNav>
</template>
```

The default item slot supplies native link content; use the `link` slot for a custom link and bind its `attrs` to that link. Router components must be provided by the application.

## Theming

The optional `IiNe` plugin configures a single document-wide theme; it does not register components. Named imports and default styles work without it. Import the stylesheet as shown above, then install the plugin in a browser:

```js
import { createApp } from 'vue'
import { createTheme, IiNe, setTheme } from 'iine'
import 'iine/style.css'
import App from './App.vue'

const theme = createTheme()
theme.colors.controlBorder = 'var(--brand-color, #1d4ed8)'
theme.radius.pill = '0.5rem'
createApp(App).use(IiNe, { theme }).mount('#app')

// Later, update only these tokens without remounting.
setTheme({ colors: { surface: '#eff6ff' }, spacing: { buttonX: '2rem' } })
```

`createTheme()` returns a fresh, complete baseline without changing the document and can be called during server rendering. `setTheme()` and plugin installation merge valid overrides into the current theme on `document.documentElement`; all iiNe components, Vue applications, and teleported dialogs in that document share it. For example, `setTheme({ colors: { controlBorder: 'red' } })` sets the CSS variable `--iine-colors-control-border` to `red`. The component stylesheet uses the baseline value as a fallback when that variable is unset. A complete `setTheme(createTheme())` replaces **all** current token values with their baseline values. An unchanged baseline has the same appearance as having no overrides.

Applying a theme requires a browser document and `CSS.supports` for validation. Without them, the request warns and is not retained. Unknown groups, unknown keys, and invalid CSS values warn and are ignored while valid siblings are applied:

```js
setTheme({
  colors: {
    controlBorder: '#2563eb', // applied
    surface: 'not-a-color',  // warns; previous surface is retained
    nonexistent: 'red'       // warns; unknown token
  }
})
```

These are semantic iiNe tokens, not a full Tailwind configuration. Values are CSS strings checked against the relevant CSS property; arbitrary Tailwind keys and runtime utility compilation are not supported. A value such as `var(--brand-color, #1d4ed8)` references a CSS variable on the document root and responds when that variable changes. CSS validation checks the `var()` syntax, not whether the referenced variable exists or resolves to a valid value; provide a fallback or define a suitable value. Choose colors with sufficient contrast. Normal CSS cascade rules still apply, so application styles targeting a component can override its theme.

TypeScript consumers can import `Theme` for a complete factory theme or `ThemeOverrides` for partial plugin and update options:

```ts
import { IiNe, type ThemeOverrides } from 'iine'

const theme: ThemeOverrides = { colors: { controlBorder: '#1d4ed8' } }
app.use(IiNe, { theme })
```

These types check token names and value types; CSS value validation still happens at runtime.
The declarations are maintained separately from the JavaScript implementation and can be replaced with generated declarations if the library moves to TypeScript.

### Theme tokens

CSS variables are named `--iine-<group>-<token>`, with camel-case token names converted to kebab case. For example, the default `colors.controlBorder` value is `#404040`, and components use `var(--iine-colors-control-border, #404040)`. `revert-layer` preserves the existing inherited or browser/host-defined value rather than imposing a fixed color or font.

| Group | Token | Default | Affected styles |
| --- | --- | --- | --- |
| colors | `text` | `revert-layer` | General component text without a specialized color |
| colors | `controlBorder` | `#404040` | Button, checkbox, radio, select, and textarea borders |
| colors | `inputBorder` | `#000` | Input border |
| colors | `containerBorder` | `#d4d4d4` | Card, dialog, and tab-list borders |
| colors | `selectedBorder` | `#171717` | Selected tab border |
| colors | `surface` | `#fff` | Card and dialog backgrounds |
| colors | `badgeSurface` | `#f5f5f5` | Badge background |
| colors | `badgeText` | `#262626` | Badge text |
| colors | `alertBorder` | `#0369a1` | Alert border |
| colors | `alertSurface` | `#f0f9ff` | Alert background |
| colors | `alertText` | `#0c4a6e` | Alert text |
| colors | `tooltipSurface` | `#171717` | Tooltip background |
| colors | `tooltipText` | `#fff` | Tooltip text |
| colors | `backdrop` | `rgb(0 0 0 / 0.5)` | Dialog backdrop |
| radius | `control` | `0.25rem` | Input, select, textarea, and checkbox corners |
| radius | `container` | `0.25rem` | Card, dialog, alert, and tooltip corners |
| radius | `pill` | `9999px` | Button and badge corners |
| spacing | `control` | `0.25rem` | Input, select, and textarea padding |
| spacing | `buttonX` | `1.75rem` | Button horizontal padding |
| spacing | `buttonY` | `0.5rem` | Button vertical padding |
| spacing | `badgeX` | `0.5rem` | Badge horizontal padding |
| spacing | `badgeY` | `0.25rem` | Badge vertical padding |
| spacing | `container` | `1rem` | Card and alert padding |
| spacing | `dialog` | `1.5rem` | Dialog padding |
| spacing | `tabX` | `1rem` | Tab horizontal padding |
| spacing | `tabY` | `0.5rem` | Tab vertical padding |
| spacing | `panelY` | `1rem` | Tab-panel vertical padding |
| spacing | `listIndent` | `0.5rem` | List left margin |
| spacing | `paragraphGap` | `0.25rem` | Paragraph bottom margin |
| spacing | `tooltipX` | `0.5rem` | Tooltip horizontal padding |
| spacing | `tooltipY` | `0.25rem` | Tooltip vertical padding |
| typography | `fontFamily` | `revert-layer` | Component font family |
| typography | `bodySize` | `1rem` | List and paragraph font size |
| typography | `smallSize` | `0.875rem` | Badge and tooltip font size |
| typography | `heading1Size` | `1.875rem` | Level-one heading font size |
| typography | `heading2Size` | `1.5rem` | Level-two heading font size |
| typography | `heading3Size` | `1.25rem` | Level-three heading font size |
| typography | `heading4Size` | `1.125rem` | Level-four heading font size |
| typography | `heading5Size` | `1rem` | Level-five heading font size |
| typography | `heading6Size` | `1rem` | Level-six heading font size |
| typography | `normalWeight` | `400` | List and paragraph font weight |
| typography | `mediumWeight` | `500` | Badge font weight |
| typography | `boldWeight` | `700` | Heading and selected-tab font weight |
| shadows | `dialog` | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` | Dialog shadow, in addition to Tailwind focus rings |

## Form values

- `IiInput` and `IiTextarea` use string models and emit text as it is entered.
- `IiCheckbox` uses a boolean model, or an array model with `value` to represent a group of selected values.
- `IiRadio` requires a `value` and emits that value when selected; radios with the same `name` form a group.
- `IiSelect` uses the selected option's value; a multiple select uses an array or set. Options are supplied in the default slot.

Use native `id`, `name`, and `disabled` attributes, and associate each control with a label or an accessible name. Components accept normal HTML attributes and classes on their relevant elements.

## Development

- `npm run dev` starts the Vite development app.
- `npm run test:unit` runs the unit tests.
- `npm run test:types` checks the TypeScript consumer examples.
- `npm run build` builds the package.
- `npm run build-storybook` builds the documentation.
- `npm run lint` runs ESLint and applies fixes.
