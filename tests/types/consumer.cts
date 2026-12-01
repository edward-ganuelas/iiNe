import iine = require('iine')
import type { ThemeOverrides } from 'iine'

const overrides: ThemeOverrides = { colors: { controlBorder: '#123456' } }
iine.setTheme(overrides)
iine.createTheme().radius.pill = '1rem'
void iine.IiButton

// @ts-expect-error Unknown groups are not accepted.
iine.setTheme({ unknown: {} })
