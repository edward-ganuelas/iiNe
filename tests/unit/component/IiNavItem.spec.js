import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import IiNavItem from '@/components/IiNavItem.vue'
import * as stories from '@/components/IiNavItem.stories.js'

test('renders a native link with content and forwarded attributes', () => {
    const wrapper = mount(IiNavItem, {
        props: { href: '/about' },
        attrs: { id: 'about', class: 'custom', target: '_blank', 'aria-current': 'page' },
        slots: { default: '<strong>About</strong>' }
    })

    const link = wrapper.get('a')
    expect(wrapper.element.tagName).toBe('LI')
    expect(link.attributes()).toMatchObject({ href: '/about', id: 'about', target: '_blank', 'aria-current': 'page' })
    expect(link.classes()).toEqual(expect.arrayContaining(['iine-nav-link', 'custom']))
    expect(link.get('strong').text()).toBe('About')
})

test('renders a consumer link without wrapping it in another link', () => {
    const wrapper = mount(IiNavItem, {
        attrs: { class: 'custom', 'aria-current': 'page' },
        slots: { link: '<template #link="{ attrs }"><a href="/router" v-bind="attrs">Router link</a></template>' }
    })

    const links = wrapper.findAll('a')
    expect(links).toHaveLength(1)
    expect(links[0].attributes('href')).toBe('/router')
    expect(links[0].attributes('aria-current')).toBe('page')
    expect(links[0].classes()).toContain('custom')
})

test.each([stories.NativeLink, stories.CustomLink])('navigation item story renders a link', story => {
    const render = story.render || stories.default.render
    const wrapper = mount(render({ ...story.args }))
    expect(wrapper.findComponent(IiNavItem).exists()).toBe(true)
    expect(wrapper.findAll('a')).toHaveLength(1)
})
