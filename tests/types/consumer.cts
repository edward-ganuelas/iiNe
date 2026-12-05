import iine = require('@eightrayedsun/iine')
import type { ThemeOverrides } from '@eightrayedsun/iine'
import { h } from 'vue'

const overrides: ThemeOverrides = { colors: { controlBorder: '#123456' } }
iine.setTheme(overrides)
iine.createTheme().radius.pill = '1rem'
void iine.IiButton
h(iine.IiNav, { id: 'main-menu', label: 'Main navigation' })
h(iine.IiNavItem, { href: '/home' })
h(iine.IiHeader)
h(iine.IiFooter)

// @ts-expect-error Unknown groups are not accepted.
iine.setTheme({ unknown: {} })
