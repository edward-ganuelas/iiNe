import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import IiTooltip from '@/components/IiTooltip.vue'

test('associates the tooltip with its trigger and handles keyboard focus and Escape', async () => {
    const wrapper = mount(IiTooltip, {
        attachTo: document.body,
        props: { id: 'tip' },
        attrs: { class: 'custom', 'aria-label': 'Help' },
        slots: { trigger: '?', default: 'More information' }
    })
    const trigger = wrapper.get('button')
    const tooltip = wrapper.get('[role="tooltip"]')
    expect(trigger.attributes('aria-describedby')).toBe('tip')
    expect(trigger.attributes('aria-label')).toBe('Help')
    expect(trigger.classes()).toContain('custom')
    expect(tooltip.isVisible()).toBe(false)
    await trigger.trigger('focusin')
    expect(tooltip.isVisible()).toBe(true)
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await wrapper.vm.$nextTick()
    expect(tooltip.isVisible()).toBe(false)
    await trigger.trigger('focusout')
    await trigger.trigger('focusin')
    expect(tooltip.isVisible()).toBe(true)
    wrapper.unmount()
})

test('remains open while hovered or focused and closes when both leave', async () => {
    const wrapper = mount(IiTooltip, {
        attachTo: document.body,
        props: { id: 'tip' },
        slots: { trigger: 'Help', default: 'Information' }
    })
    await wrapper.trigger('mouseenter')
    await wrapper.get('button').trigger('focusin')
    await wrapper.trigger('mouseleave')
    expect(wrapper.get('[role="tooltip"]').isVisible()).toBe(true)
    await wrapper.get('button').trigger('focusout')
    expect(wrapper.get('[role="tooltip"]').isVisible()).toBe(false)
    wrapper.unmount()
})
