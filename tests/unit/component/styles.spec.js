import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import postcss from 'postcss'
import tailwindcss from 'tailwindcss'
import { expect, test } from 'vitest'
import config from '../../../tailwind.config.js'

test('generates component utilities without resetting host elements', async () => {
    const source = await readFile(resolve('src/assets/style.css'), 'utf8')
    const result = await postcss([tailwindcss(config)]).process(source, { from: undefined })
    const selectors = []
    result.root.walkRules(rule => selectors.push(rule.selector))

    expect(selectors).toContain('.rounded-full')
    expect(selectors).toContain('.text-3xl')
    expect(selectors).toContain('.list-decimal')
    expect(selectors).not.toContain('button, input, optgroup, select, textarea')
    expect(selectors).not.toContain('h1, h2, h3, h4, h5, h6')
    const globalDeclarations = []
    result.root.walkRules(rule => {
        if (rule.selector === '*, ::before, ::after') {
            rule.walkDecls(declaration => globalDeclarations.push(declaration.prop))
        }
    })
    expect(globalDeclarations.every(property => property.startsWith('--tw-'))).toBe(true)
})
