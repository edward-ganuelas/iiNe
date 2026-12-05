import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { nextTick } from 'vue'
import IiNav from '@/components/IiNav.vue'
import IiNavItem from '@/components/IiNavItem.vue'
import * as stories from '@/components/IiNav.stories.js'

function mockDialog() {
    HTMLDialogElement.prototype.showModal = function () { this.open = true }
    HTMLDialogElement.prototype.close = function () { this.open = false }
}

beforeEach(() => {
    vi.stubGlobal('matchMedia', vi.fn(() => ({
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
    })))
})

afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    delete HTMLDialogElement.prototype.showModal
    delete HTMLDialogElement.prototype.close
    document.body.innerHTML = ''
})

test('renders branding and associates the trigger with its initially closed drawer', async () => {
    mockDialog()
    const wrapper = mount(IiNav, {
        attachTo: document.body,
        props: { id: 'main-menu', label: 'Main navigation' },
        slots: { brand: '<span>Brand</span>', default: '<li><a href="#home">Home</a></li>' }
    })
    const trigger = wrapper.get('button')
    const drawer = document.getElementById('main-menu')
    expect(wrapper.text()).toContain('Brand')
    expect(trigger.attributes()).toMatchObject({
        'aria-label': 'Open Main navigation',
        'aria-controls': 'main-menu',
        'aria-expanded': 'false'
    })
    expect(drawer.open).toBe(false)
    await trigger.trigger('click')
    expect(drawer.open).toBe(true)
    expect(trigger.attributes('aria-expanded')).toBe('true')
    expect(drawer.querySelector('nav').getAttribute('aria-label')).toBe('Main navigation')
    expect(drawer.querySelector('a').textContent).toBe('Home')
    wrapper.unmount()
})

test('multiple navigation drawers have independent state and associations', async () => {
    mockDialog()
    const first = mount(IiNav, { attachTo: document.body, props: { id: 'first', label: 'First' } })
    const second = mount(IiNav, { attachTo: document.body, props: { id: 'second', label: 'Second' } })
    await first.get('button').trigger('click')
    expect(document.getElementById('first').open).toBe(true)
    expect(document.getElementById('second').open).toBe(false)
    expect(second.get('button').attributes('aria-controls')).toBe('second')
    expect(second.get('button').attributes('aria-expanded')).toBe('false')
    first.unmount()
    second.unmount()
})

test('close control and Escape close the drawer and restore focus', async () => {
    mockDialog()
    vi.spyOn(HTMLElement.prototype, 'getClientRects').mockReturnValue([{}])
    const wrapper = mount(IiNav, {
        attachTo: document.body,
        props: { id: 'menu', label: 'Navigation' },
        slots: { default: '<li><a href="#home">Home</a></li>' }
    })
    const trigger = wrapper.get('button')
    trigger.element.focus()
    await trigger.trigger('click')
    const drawer = document.getElementById('menu')
    const close = drawer.querySelector('button')
    const link = drawer.querySelector('a')
    link.focus()
    link.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }))
    expect(document.activeElement).toBe(close)
    close.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true }))
    expect(document.activeElement).toBe(link)
    link.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    await nextTick()
    expect(drawer.open).toBe(false)
    expect(document.activeElement).toBe(trigger.element)
    await trigger.trigger('click')
    close.click()
    await nextTick()
    expect(drawer.open).toBe(false)
    expect(document.activeElement).toBe(trigger.element)
    wrapper.unmount()
})

test('ordinary native and custom link clicks close without preventing their behavior', async () => {
    mockDialog()
    const wrapper = mount(IiNav, {
        attachTo: document.body,
        props: { id: 'menu', label: 'Navigation' },
        global: { components: { IiNavItem } },
        slots: {
            default: '<IiNavItem href="#native"><span>Native</span></IiNavItem><IiNavItem><template #link><a href="#custom"><span>Custom</span></a></template></IiNavItem>'
        }
    })
    const trigger = wrapper.get('button')
    const drawer = document.getElementById('menu')
    for (let index = 0; index < 2; index++) {
        await trigger.trigger('click')
        const link = drawer.querySelectorAll('a')[index]
        const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 })
        link.querySelector('span').dispatchEvent(event)
        expect(event.defaultPrevented).toBe(false)
        await nextTick()
        expect(drawer.open).toBe(false)
    }
    wrapper.unmount()
})

test('moves the same navigation items into the drawer and back', async () => {
    mockDialog()
    const wrapper = mount(IiNav, {
        attachTo: document.body,
        props: { id: 'menu', label: 'Navigation' },
        slots: { default: '<li><a href="#home">Home</a></li>' }
    })
    const link = wrapper.get('a').element
    await wrapper.get('button').trigger('click')
    expect(document.querySelector('dialog nav a')).toBe(link)
    document.querySelector('dialog button').click()
    await nextTick()
    expect(wrapper.get('a').element).toBe(link)
    expect(document.querySelectorAll('a[href="#home"]')).toHaveLength(1)
    wrapper.unmount()
})

test('closes an open drawer and focuses inline navigation on transition to desktop', async () => {
    mockDialog()
    const media = { addEventListener: vi.fn(), removeEventListener: vi.fn() }
    window.matchMedia.mockReturnValue(media)
    const wrapper = mount(IiNav, {
        attachTo: document.body,
        props: { id: 'menu', label: 'Navigation' },
        slots: { default: '<li><a href="#home">Home</a></li>' }
    })
    expect(window.matchMedia).toHaveBeenCalledWith('(min-width: 1024px)')
    const change = media.addEventListener.mock.calls[0][1]
    await wrapper.get('button').trigger('click')
    const drawer = document.getElementById('menu')
    change({ matches: true })
    await nextTick()
    await nextTick()
    expect(drawer.open).toBe(false)
    expect(wrapper.get('button').attributes('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(wrapper.get('a').element)
    wrapper.unmount()
    expect(media.removeEventListener).toHaveBeenCalledWith('change', change)
})

test('modified clicks and non-link controls leave the drawer open', async () => {
    mockDialog()
    const wrapper = mount(IiNav, {
        attachTo: document.body,
        props: { id: 'menu', label: 'Navigation' },
        slots: { default: '<li><a href="#home">Home</a></li><li><button type="button">Action</button></li>' }
    })
    await wrapper.get('button').trigger('click')
    const drawer = document.getElementById('menu')
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true })
    drawer.querySelector('a').dispatchEvent(event)
    await nextTick()
    expect(event.defaultPrevented).toBe(false)
    expect(drawer.open).toBe(true)
    drawer.querySelector('li button').click()
    await nextTick()
    expect(drawer.open).toBe(true)
    wrapper.unmount()
})

test('a custom router-style link can handle navigation and still close the drawer', async () => {
    mockDialog()
    const navigate = vi.fn(event => event.preventDefault())
    const RouterLink = {
        template: '<a href="/route" @click="navigate">Route</a>',
        methods: { navigate }
    }
    const wrapper = mount(IiNav, {
        attachTo: document.body,
        props: { id: 'menu', label: 'Navigation' },
        global: { components: { IiNavItem, RouterLink } },
        slots: { default: '<IiNavItem><template #link><RouterLink /></template></IiNavItem>' }
    })
    await wrapper.get('button').trigger('click')
    const drawer = document.getElementById('menu')
    drawer.querySelector('a').click()
    await nextTick()
    expect(navigate).toHaveBeenCalledOnce()
    expect(drawer.open).toBe(false)
    wrapper.unmount()
})

test('unmounting an open drawer restores focus and removes the dialog', async () => {
    mockDialog()
    const wrapper = mount(IiNav, { attachTo: document.body, props: { id: 'menu', label: 'Navigation' } })
    const trigger = wrapper.get('button').element
    trigger.focus()
    await wrapper.get('button').trigger('click')
    const dialog = document.getElementById('menu')
    const close = vi.spyOn(dialog, 'close')
    wrapper.unmount()
    expect(close).toHaveBeenCalledOnce()
    expect(document.getElementById('menu')).toBeNull()
})

test('navigation story renders native and custom link examples', async () => {
    mockDialog()
    const wrapper = mount(stories.default.render({ ...stories.Default.args }), { attachTo: document.body })
    expect(wrapper.findComponent(IiNav).exists()).toBe(true)
    await wrapper.get('button').trigger('click')
    const links = document.querySelectorAll('dialog nav a')
    expect([...links].map(link => link.getAttribute('href'))).toEqual(['#home', '#custom'])
    wrapper.unmount()
})
