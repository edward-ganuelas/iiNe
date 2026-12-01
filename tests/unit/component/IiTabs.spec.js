import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import IiTabs from '@/components/IiTabs.vue'

const tabs = [
    { id: 'one', label: 'One' },
    { id: 'disabled', label: 'Disabled', disabled: true },
    { id: 'two', label: 'Two' }
]

function mountTabs() {
    return mount(defineComponent({
        setup() {
            const selected = ref('one')
            return () => h(IiTabs, {
                id: 'example',
                label: 'Sections',
                tabs,
                modelValue: selected.value,
                'onUpdate:modelValue': value => { selected.value = value }
            }, {
                one: () => 'First panel',
                two: () => 'Second panel'
            })
        }
    }), { attachTo: document.body })
}

test('exposes tab relationships and shows the selected panel', async () => {
    const wrapper = mountTabs()
    const [one, disabled, two] = wrapper.findAll('[role="tab"]')
    expect(wrapper.get('[role="tablist"]').attributes('aria-label')).toBe('Sections')
    expect(one.attributes()).toMatchObject({
        id: 'example-tab-one',
        'aria-controls': 'example-panel-one',
        'aria-selected': 'true',
        tabindex: '0'
    })
    expect(disabled.attributes('disabled')).toBeDefined()
    expect(wrapper.get('#example-panel-one').attributes('aria-labelledby')).toBe('example-tab-one')
    expect(wrapper.get('#example-panel-one').isVisible()).toBe(true)
    expect(wrapper.get('#example-panel-two').isVisible()).toBe(false)
    await two.trigger('click')
    expect(two.attributes('aria-selected')).toBe('true')
    expect(wrapper.get('#example-panel-two').isVisible()).toBe(true)
    expect(wrapper.get('#example-panel-one').isVisible()).toBe(false)
    wrapper.unmount()
})

test('arrow, Home and End keys select and focus enabled tabs', async () => {
    const wrapper = mountTabs()
    const [one, , two] = wrapper.findAll('[role="tab"]')
    one.element.focus()
    await one.trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(two.element)
    expect(two.attributes('aria-selected')).toBe('true')
    await two.trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(one.element)
    await one.trigger('keydown', { key: 'End' })
    expect(document.activeElement).toBe(two.element)
    await two.trigger('keydown', { key: 'Home' })
    expect(document.activeElement).toBe(one.element)
    await one.trigger('keydown', { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(two.element)
    wrapper.unmount()
})
