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

The package exports `IiAlert`, `IiBadge`, `IiButton`, `IiCard`, `IiCheckbox`, `IiDialog`, `IiHeaders`, `IiInput`, `IiList`, `IiParagraph`, `IiRadio`, `IiSelect`, `IiTabs`, `IiTextarea`, and `IiTooltip`. ESM and CommonJS named imports are supported.

Run `npm run storybook` for component API references, examples, and accessibility guidance.

## Form values

- `IiInput` and `IiTextarea` use string models and emit text as it is entered.
- `IiCheckbox` uses a boolean model, or an array model with `value` to represent a group of selected values.
- `IiRadio` requires a `value` and emits that value when selected; radios with the same `name` form a group.
- `IiSelect` uses the selected option's value; a multiple select uses an array or set. Options are supplied in the default slot.

Use native `id`, `name`, and `disabled` attributes, and associate each control with a label or an accessible name.

## Migrating baseline components

These APIs contain breaking changes. Use native `class`, attributes, and events instead of the old `classes`, `dataTestId`, and custom event props.

```js
// Before: only IiButton and iiInput were exported by the package entry.
import { IiButton, iiInput } from 'iine'
// After: use consistently capitalized named exports.
import { IiButton, IiInput, IiHeaders, IiList, IiParagraph } from 'iine'
```

```vue
<!-- Before -->
<IiButton label="Save" aria-label="Save changes" :classes="['custom']" @on-click="save" />
<iiInput input-type="email" aria-labelledby-id="email-label" @on-change="handleChange" />
<IiHeaders heading-type="2" :classes="['custom']">Title</IiHeaders>
<IiList list-type="ul" :hide-list-style="false" :classes="['custom']"><li>Item</li></IiList>
<IiParagraph :classes="['custom']">Text</IiParagraph>

<!-- After -->
<IiButton class="custom" aria-label="Save changes" @click="save">Save</IiButton>
<IiInput v-model="email" type="email" aria-labelledby="email-label" />
<IiHeaders heading-type="2" class="custom">Title</IiHeaders>
<IiList list-type="ul" :hide-list-style="false" class="custom"><li>Item</li></IiList>
<IiParagraph class="custom">Text</IiParagraph>
```

`IiInput` emits `update:modelValue` with a string as the user types. Use the `id` and `name` attributes directly for forms. Native `data-test-id` attributes replace `dataTestId`. Each component accepts normal HTML attributes on its relevant element.

## Development

- `npm run dev` starts the Vite development app.
- `npm run test:unit` runs the unit tests.
- `npm run build` builds the package.
- `npm run build-storybook` builds the documentation.
- `npm run lint` runs ESLint and applies fixes.
