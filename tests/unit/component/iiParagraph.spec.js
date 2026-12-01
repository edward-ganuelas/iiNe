import { expect, test } from 'vitest'
import { mount } from '@vue/test-utils'
import IiParagraph from '@/components/IiParagraph.vue'

test('renders content with default and consumer attributes', () => {
    const wrapper = mount(IiParagraph, {
        attrs: { id: 'description', class: 'custom' },
        slots: { default: 'Description' }
    })
    expect(wrapper.element.tagName).toBe('P')
    expect(wrapper.text()).toBe('Description')
    expect(wrapper.attributes('id')).toBe('description')
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['text-base', 'custom']))
})
