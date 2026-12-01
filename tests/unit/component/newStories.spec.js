import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import { reactive } from 'vue'
import * as checkbox from '@/components/IiCheckbox.stories.js'
import * as radio from '@/components/IiRadio.stories.js'
import * as select from '@/components/IiSelect.stories.js'
import * as textarea from '@/components/IiTextarea.stories.js'
import * as alert from '@/components/IiAlert.stories.js'
import * as badge from '@/components/IiBadge.stories.js'
import * as card from '@/components/IiCard.stories.js'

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
