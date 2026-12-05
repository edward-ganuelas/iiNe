import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import IiFooter from '@/components/IiFooter.vue'
import * as stories from '@/components/IiFooter.stories.js'

test('renders consumer content and native attributes on the footer', () => {
    const wrapper = mount(IiFooter, {
        attrs: { id: 'footer', class: 'custom', 'aria-label': 'Site information' },
        slots: { default: '<p>Example site</p><a href="/privacy">Privacy</a>' }
    })
    expect(wrapper.element.tagName).toBe('FOOTER')
    expect(wrapper.attributes()).toMatchObject({ id: 'footer', 'aria-label': 'Site information' })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['iine-theme', 'iine-footer', 'custom']))
    expect(wrapper.get('p').text()).toBe('Example site')
    expect(wrapper.get('a').attributes('href')).toBe('/privacy')
})

test('renders no generated content when empty', () => {
    const wrapper = mount(IiFooter)
    expect(wrapper.text()).toBe('')
    expect(wrapper.find('a').exists()).toBe(false)
})

test('footer story renders its text and links', () => {
    const wrapper = mount(stories.default.render())
    expect(wrapper.findComponent(IiFooter).exists()).toBe(true)
    expect(wrapper.text()).toContain('Example site')
    expect(wrapper.findAll('a').map(link => link.attributes('href'))).toEqual(['#privacy', '#contact'])
})
