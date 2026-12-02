import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import ts from 'typescript'
import { createApp, h } from 'vue'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import IiButton from '@/components/IiButton.vue'
import { createTheme, IiNe, setTheme } from '@/theme.js'

beforeEach(() => {
    vi.stubGlobal('CSS', {
        supports: (_property, value) => !['not-a-color', '-5px'].includes(value)
    })
})

afterEach(() => {
    document.documentElement.removeAttribute('style')
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
})

test('creates independent baseline themes without changing the document', () => {
    const first = createTheme()
    const second = createTheme()
    first.colors.controlBorder = 'red'
    first.spacing.buttonX = '3rem'
    expect(second.colors.controlBorder).not.toBe('red')
    expect(second.spacing.buttonX).not.toBe('3rem')
    expect(document.documentElement.style.length).toBe(0)
    expect(createTheme()).toEqual(second)
})

test('public Theme declaration matches the factory token names', async () => {
    const source = await readFile(resolve('index.d.cts'), 'utf8')
    const file = ts.createSourceFile('index.d.cts', source, ts.ScriptTarget.Latest, true)
    const declaration = file.statements.find(statement => ts.isInterfaceDeclaration(statement) && statement.name.text === 'Theme')
    const groups = Object.fromEntries(declaration.members.map(group => [
        group.name.getText(file),
        group.type.members.map(token => token.name.getText(file)).sort()
    ]))
    const actual = Object.fromEntries(Object.entries(createTheme()).map(([group, tokens]) => [group, Object.keys(tokens).sort()]))
    expect(groups).toEqual(actual)
})

test('creates a baseline without a document', () => {
    vi.stubGlobal('document', undefined)
    expect(createTheme().colors.controlBorder).toBeTruthy()
    vi.unstubAllGlobals()
})

test('plugin and runtime updates merge across applications without registering components', () => {
    const firstRoot = document.createElement('div')
    const secondRoot = document.createElement('div')
    document.body.append(firstRoot, secondRoot)
    const first = createApp({ render: () => h(IiButton, null, () => 'First') })
    const second = createApp({ render: () => h(IiButton, null, () => 'Second') })
    first.use(IiNe, { theme: { colors: { controlBorder: 'red' } } })
    second.use(IiNe, { theme: { radius: { pill: '8px' } } })
    first.mount(firstRoot)
    second.mount(secondRoot)
    setTheme({ spacing: { buttonX: '2rem' } })
    expect(document.documentElement.style.getPropertyValue('--iine-colors-control-border')).toBe('red')
    expect(document.documentElement.style.getPropertyValue('--iine-radius-pill')).toBe('8px')
    expect(document.documentElement.style.getPropertyValue('--iine-spacing-button-x')).toBe('2rem')
    expect(first.component('IiButton')).toBeUndefined()
    expect(second.component('IiButton')).toBeUndefined()
    expect(firstRoot.querySelector('button').textContent).toBe('First')
    expect(secondRoot.querySelector('button').textContent).toBe('Second')
    first.unmount()
    second.unmount()
    firstRoot.remove()
    secondRoot.remove()
})

test('a complete factory result replaces earlier overrides', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    setTheme({ colors: { controlBorder: 'red' }, radius: { pill: '8px' } })
    const theme = createTheme()
    setTheme(theme)
    for (const [group, values] of Object.entries(theme)) {
        for (const [key, value] of Object.entries(values)) {
            const name = key.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)
            expect(document.documentElement.style.getPropertyValue(`--iine-${group}-${name}`)).toBe(value)
        }
    }
    expect(warn).not.toHaveBeenCalled()
})

test('accepts CSS variable references as theme values', () => {
    setTheme({ colors: { controlBorder: 'var(--brand-color, #1d4ed8)' } })
    expect(CSS.supports).toBeDefined()
    expect(document.documentElement.style.getPropertyValue('--iine-colors-control-border'))
        .toBe('var(--brand-color, #1d4ed8)')
})

test('warns for invalid entries while preserving old values and applying valid siblings', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    setTheme({ colors: { controlBorder: 'red' } })
    setTheme({
        unknown: { value: 'blue' },
        colors: { controlBorder: 'not-a-color', surface: 'blue', unknown: 'red' },
        radius: { control: '-5px' },
        spacing: null
    })
    expect(document.documentElement.style.getPropertyValue('--iine-colors-control-border')).toBe('red')
    expect(document.documentElement.style.getPropertyValue('--iine-colors-surface')).toBe('blue')
    expect(document.documentElement.style.getPropertyValue('--iine-radius-control')).toBe('')
    expect(warn.mock.calls.map(call => call[0]).join('\n')).toMatch(/unknown.*colors.controlBorder.*colors.unknown.*radius.control.*spacing/s)
})

test('warns without retaining overrides when no document exists', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.stubGlobal('document', undefined)
    setTheme({ colors: { controlBorder: 'red' } })
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('not applied'))
    vi.unstubAllGlobals()
    expect(document.documentElement.style.getPropertyValue('--iine-colors-control-border')).toBe('')
})

test('warns rather than applying values when CSS validation is unavailable', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.stubGlobal('CSS', undefined)
    setTheme({ colors: { controlBorder: 'red' } })
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('CSS.supports'))
    expect(document.documentElement.style.getPropertyValue('--iine-colors-control-border')).toBe('')
})
