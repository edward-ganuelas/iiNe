import { mount } from '@vue/test-utils'
import { expect, test, vi } from 'vitest'
import { reactive } from 'vue'
import * as checkbox from '@/components/IiCheckbox.stories.js'
import * as radio from '@/components/IiRadio.stories.js'
import * as select from '@/components/IiSelect.stories.js'
import * as textarea from '@/components/IiTextarea.stories.js'
import * as alert from '@/components/IiAlert.stories.js'
import * as badge from '@/components/IiBadge.stories.js'
import * as card from '@/components/IiCard.stories.js'
import * as theme from '@/components/Theme.stories.js'

for (const stories of [checkbox, radio, select, textarea, alert, badge, card]) {
    for (const [name, story] of Object.entries(stories)) {
        if (name === 'default') continue
        test(`${stories.default.title}: ${name} renders`, () => {
            const wrapper = mount(stories.default.render({ ...story.args }))
            expect(wrapper.findComponent(stories.default.component).exists()).toBe(true)
        })
    }
}

test.each([
    [checkbox, 'input', true, true],
    [radio, 'input', true, 'a'],
    [select, 'select', 'b', 'b'],
    [textarea, 'textarea', 'notes', 'notes']
])('form story updates its model from user interaction', async (stories, selector, value, expected) => {
    const args = reactive({ ...stories.Default.args })
    const wrapper = mount(stories.default.render(args))
    await wrapper.find(selector).setValue(value)
    expect(args.modelValue).toEqual(expected)
})

test('theme story applies and restores its example overrides', async () => {
    vi.stubGlobal('CSS', { supports: () => true })
    document.documentElement.style.setProperty('--iine-radius-pill', '12px')
    const wrapper = mount(theme.default.render())
    try {
        await wrapper.find('button').trigger('click')
        expect(document.documentElement.style.getPropertyValue('--iine-colors-control-border'))
            .toBe('var(--brand-color, #1d4ed8)')
        expect(document.documentElement.style.getPropertyValue('--iine-radius-pill')).toBe('0.5rem')
    } finally {
        wrapper.unmount()
        expect(document.documentElement.style.getPropertyValue('--iine-colors-control-border')).toBe('')
        expect(document.documentElement.style.getPropertyValue('--iine-radius-pill')).toBe('12px')
        document.documentElement.style.removeProperty('--iine-radius-pill')
        vi.unstubAllGlobals()
    }
})
