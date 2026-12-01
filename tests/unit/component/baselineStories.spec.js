import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import * as buttonStories from '@/components/IiButton.stories.js'
import * as inputStories from '@/components/IiInput.stories.js'
import * as headingStories from '@/components/IiHeaders.stories.js'
import * as listStories from '@/components/IiList.stories.js'
import * as paragraphStories from '@/components/IiParagraph.stories.js'

for (const stories of [buttonStories, inputStories, headingStories, listStories, paragraphStories]) {
    for (const [name, story] of Object.entries(stories)) {
        if (name === 'default') continue
        test(`${stories.default.title}: ${name} renders`, () => {
            const wrapper = mount(stories.default.render({ ...story.args }))
            expect(wrapper.findComponent(stories.default.component).exists()).toBe(true)
            expect(wrapper.findComponent(stories.default.component).element.tagName).not.toBe('DIV')
        })
    }
}

test('input story responds to user edits', async () => {
    const wrapper = mount(inputStories.default.render({ ...inputStories.Text.args }))
    await wrapper.find('input').setValue('updated')
    expect(wrapper.find('input').element.value).toBe('updated')
})
