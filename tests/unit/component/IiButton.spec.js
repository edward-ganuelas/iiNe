import { expect, test, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import IiButton from '@/components/IiButton.vue'

test('forwards content, attributes, classes, and native clicks', async () => {
    const click = vi.fn()
    const wrapper = mount(IiButton, {
        attrs: { class: 'custom', 'aria-label': 'Save changes', onClick: click },
        slots: { default: 'Save' }
    })

    expect(wrapper.text()).toBe('Save')
    expect(wrapper.attributes('type')).toBe('button')
    expect(wrapper.attributes('aria-label')).toBe('Save changes')
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['custom', 'rounded-full']))
    await wrapper.trigger('click')
    expect(click).toHaveBeenCalledOnce()
})

test('disabled button does not activate', async () => {
    const click = vi.fn()
    const wrapper = mount(IiButton, { attrs: { disabled: true, onClick: click } })
    await wrapper.trigger('click')
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(click).not.toHaveBeenCalled()
})
