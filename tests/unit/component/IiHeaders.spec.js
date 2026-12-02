import { expect, test } from 'vitest'
import { mount } from '@vue/test-utils'
import IiHeaders from '@/components/IiHeaders.vue'

test('updates heading element and style while retaining content and attributes', async () => {
    const wrapper = mount(IiHeaders, {
        attrs: { id: 'title', class: 'custom' },
        slots: { default: 'Heading' }
    })
    expect(wrapper.element.tagName).toBe('H1')
    expect(wrapper.classes()).toContain('text-3xl')
    await wrapper.setProps({ headingType: '3' })
    expect(wrapper.element.tagName).toBe('H3')
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['text-xl', 'custom']))
    expect(wrapper.classes()).not.toContain('text-3xl')
    expect(wrapper.attributes('id')).toBe('title')
    expect(wrapper.text()).toBe('Heading')
})
