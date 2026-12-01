import { expect, test } from 'vitest'
import { mount } from '@vue/test-utils'
import IiList from '@/components/IiList.vue'

test('updates list element and marker styling reactively', async () => {
    const wrapper = mount(IiList, {
        props: { hideListStyle: false },
        attrs: { class: 'custom', 'aria-label': 'Items' },
        slots: { default: '<li>Item</li>' }
    })
    expect(wrapper.element.tagName).toBe('UL')
    expect(wrapper.classes()).toContain('list-disc')
    await wrapper.setProps({ listType: 'ol' })
    expect(wrapper.element.tagName).toBe('OL')
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['list-decimal', 'custom']))
    expect(wrapper.classes()).not.toContain('list-disc')
    expect(wrapper.attributes('aria-label')).toBe('Items')
    expect(wrapper.find('li').text()).toBe('Item')
    await wrapper.setProps({ hideListStyle: true })
    expect(wrapper.classes()).toContain('list-none')
})
