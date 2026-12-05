import { createApp, h } from 'vue'
import {
    createTheme, IiNe, setTheme, IiAlert, IiBadge, IiButton, IiCard, IiCheckbox,
    IiDialog, IiFooter, IiHeader, IiHeaders, IiInput, IiList, IiNav, IiNavItem, IiParagraph, IiRadio, IiSelect,
    IiTabs, IiTextarea, IiTooltip
} from '@eightrayedsun/iine'
import type { Theme, ThemeOverrides } from '@eightrayedsun/iine'
import '@eightrayedsun/iine/style.css'

const theme: Theme = createTheme()
theme.colors.controlBorder = 'var(--brand-border, #404040)'
const overrides: ThemeOverrides = { colors: { surface: '#fff' }, spacing: { buttonX: '2rem' } }
setTheme(overrides)
setTheme(theme)
createApp({}).use(IiNe)
createApp({}).use(IiNe, { theme: overrides })
h(IiInput, { modelValue: 1, 'onUpdate:modelValue': (value: string) => value.toUpperCase() })
h(IiTabs, { id: 'tabs', label: 'Choices', tabs: [{ id: 'a', label: 'A' }], modelValue: 'a' })
h(IiNav, { id: 'main-menu', label: 'Main navigation' })
h(IiNavItem, { href: '/home' })
h(IiHeader)
h(IiFooter)
h(IiCheckbox, { modelValue: ['a'], 'onUpdate:modelValue': (value: string[]) => value.join() })
h(IiRadio, { value: 'a', modelValue: 'a', 'onUpdate:modelValue': (value: string) => value.toUpperCase() })
h(IiSelect, { modelValue: new Set(['a']), 'onUpdate:modelValue': (value: Set<string>) => value.size })
const components = [IiAlert, IiBadge, IiButton, IiCard, IiCheckbox, IiDialog, IiFooter, IiHeader, IiHeaders, IiInput,
    IiList, IiNav, IiNavItem, IiParagraph, IiRadio, IiSelect, IiTabs, IiTextarea, IiTooltip]
void components

// @ts-expect-error Unknown token names are not accepted.
setTheme({ colors: { missing: 'red' } })
// @ts-expect-error Theme token values must be CSS strings.
setTheme({ radius: { pill: 8 } })
// @ts-expect-error Plugin options use the same token types.
createApp({}).use(IiNe, { theme: { colors: { missing: 'red' } } })
// @ts-expect-error The complete factory theme has required groups.
const incomplete: Theme = { colors: { controlBorder: 'red' } }
void incomplete
