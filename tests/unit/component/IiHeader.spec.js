import { mount } from '@vue/test-utils'
import { afterEach, expect, test, vi } from 'vitest'
import { nextTick } from 'vue'
import IiHeader from '@/components/IiHeader.vue'
import * as stories from '@/components/IiHeader.stories.js'

afterEach(() => {
    vi.unstubAllGlobals()
    delete HTMLDialogElement.prototype.showModal
    delete HTMLDialogElement.prototype.close
    document.body.innerHTML = ''
})

test('renders header content and navigation with native attributes and classes', () => {
    const wrapper = mount(IiHeader, {
        attrs: { id: 'masthead', class: 'custom', 'aria-label': 'Site header' },
        slots: {
            default: '<a href="/">Site</a>',
            navigation: '<nav aria-label="Primary"><a href="/about">About</a></nav>'
        }
    })
    expect(wrapper.element.tagName).toBe('HEADER')
    expect(wrapper.attributes()).toMatchObject({ id: 'masthead', 'aria-label': 'Site header' })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['iine-theme', 'iine-header', 'custom']))
    expect(wrapper.get('.iine-header-content a').text()).toBe('Site')
    expect(wrapper.get('.iine-header-navigation nav a').attributes('href')).toBe('/about')
})

test('omitted slots do not render navigation or empty controls', () => {
    const wrapper = mount(IiHeader, { slots: { default: '<span>Site</span>' } })
    expect(wrapper.text()).toBe('Site')
    expect(wrapper.find('.iine-header-navigation').exists()).toBe(false)
    expect(wrapper.find('nav, button').exists()).toBe(false)
})

test('header story composes navigation and preserves drawer interaction', async () => {
    vi.stubGlobal('matchMedia', () => ({ addEventListener() {}, removeEventListener() {} }))
    HTMLDialogElement.prototype.showModal = function () { this.open = true }
    HTMLDialogElement.prototype.close = function () { this.open = false }
    const wrapper = mount(stories.default.render(), { attachTo: document.body })
    const trigger = wrapper.get('button')
    trigger.element.focus()
    await trigger.trigger('click')
    const drawer = document.getElementById('header-story-menu')
    expect(drawer.open).toBe(true)
    expect(drawer.querySelector('nav').getAttribute('aria-label')).toBe('Main navigation')
    drawer.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    await nextTick()
    expect(drawer.open).toBe(false)
    expect(document.activeElement).toBe(trigger.element)
    wrapper.unmount()
})

test('page composition story renders header and footer', () => {
    vi.stubGlobal('matchMedia', () => ({ addEventListener() {}, removeEventListener() {} }))
    const wrapper = mount(stories.PageComposition.render(), { attachTo: document.body })
    expect(wrapper.get('header').text()).toContain('Example site')
    expect(wrapper.get('footer a').text()).toBe('Privacy')
    wrapper.unmount()
})
