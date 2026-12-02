import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import postcss from 'postcss'
import tailwindcss from 'tailwindcss'
import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import config from '../../../tailwind.config.js'
import IiDialog from '@/components/IiDialog.vue'
import { createTheme } from '@/theme.js'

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

test('emits scoped theme overrides with default fallbacks for each category', async () => {
    const source = await readFile(resolve('src/assets/style.css'), 'utf8')
    const result = await postcss([tailwindcss(config)]).process(source, { from: undefined })
    const declarations = new Map()
    result.root.walkRules(rule => {
        rule.walkDecls(declaration => {
            declarations.set(`${rule.selector}:${declaration.prop}`, declaration.value)
        })
    })

    expect(declarations.get('.iine-button:border-color')).toBe('var(--iine-colors-control-border, #404040)')
    expect(declarations.get('.iine-button:border-radius')).toBe('var(--iine-radius-pill, 9999px)')
    expect(declarations.get('.iine-button:padding')).toContain('var(--iine-spacing-button-x, 1.75rem)')
    expect(declarations.get('.iine-list, .iine-paragraph:font-size')).toBe('var(--iine-typography-body-size, 1rem)')
    expect(declarations.get('.iine-dialog:box-shadow')).toContain('var(--iine-shadows-dialog,')
    expect(declarations.get(':where(.iine-theme):font-family')).toBe('var(--iine-typography-font-family, revert-layer)')
})

test('factory defaults match component CSS variable fallbacks', async () => {
    const source = await readFile(resolve('src/assets/style.css'), 'utf8')
    for (const [group, values] of Object.entries(createTheme())) {
        for (const [key, value] of Object.entries(values)) {
            const name = key.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)
            expect(source).toContain(`var(--iine-${group}-${name}, ${value})`)
        }
    }
})

test('dialog backdrop theme is not masked by a later utility', async () => {
    const source = await readFile(resolve('src/assets/style.css'), 'utf8')
    const result = await postcss([tailwindcss(config)]).process(source, { from: undefined })
    const wrapper = mount(IiDialog, { props: { label: 'Dialog' }, attachTo: document.body })
    const dialog = document.querySelector('dialog')
    const backgrounds = []
    result.root.walkRules(rule => {
        const matchesBackdrop = rule.selectors.some(selector => {
            if (!selector.endsWith('::backdrop')) return false
            return dialog.matches(selector.slice(0, -'::backdrop'.length) || '*')
        })
        if (matchesBackdrop) {
            rule.walkDecls('background-color', declaration => backgrounds.push(declaration.value))
        }
    })
    expect(backgrounds.at(-1)).toBe('var(--iine-colors-backdrop, rgb(0 0 0 / 0.5))')
    wrapper.unmount()
})
