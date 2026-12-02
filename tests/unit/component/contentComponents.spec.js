import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import IiAlert from '@/components/IiAlert.vue'
import IiBadge from '@/components/IiBadge.vue'
import IiCard from '@/components/IiCard.vue'

test.each([
    ['alert', IiAlert, 'DIV', 'p-4'],
    ['badge', IiBadge, 'SPAN', 'rounded-full'],
    ['card', IiCard, 'DIV', 'p-4']
])('%s renders content and combines native attributes and classes', (_name, component, tag, defaultClass) => {
    const wrapper = mount(component, {
        attrs: { id: 'example', class: 'custom' },
        slots: { default: '<strong>Content</strong>' }
    })
    expect(wrapper.element.tagName).toBe(tag)
    expect(wrapper.find('strong').text()).toBe('Content')
    expect(wrapper.attributes('id')).toBe('example')
    expect(wrapper.classes()).toEqual(expect.arrayContaining([defaultClass, 'custom']))
})

test('alert exposes its announcement role', () => {
    const wrapper = mount(IiAlert)
    expect(wrapper.attributes('role')).toBe('alert')
})
