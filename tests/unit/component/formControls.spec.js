import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import IiCheckbox from '@/components/IiCheckbox.vue'
import IiRadio from '@/components/IiRadio.vue'
import IiSelect from '@/components/IiSelect.vue'
import IiTextarea from '@/components/IiTextarea.vue'

test('checkbox synchronizes boolean values and forwards form attributes', async () => {
    const wrapper = mount(IiCheckbox, {
        props: { modelValue: false },
        attrs: { id: 'accept', name: 'accept', 'aria-label': 'Accept', class: 'custom' }
    })
    expect(wrapper.attributes()).toMatchObject({ id: 'accept', name: 'accept', 'aria-label': 'Accept' })
    expect(wrapper.classes()).toContain('custom')
    await wrapper.find('input').setValue(true)
    expect(wrapper.emitted('update:modelValue')[0]).toEqual([true])
    await wrapper.setProps({ modelValue: true })
    expect(wrapper.element.checked).toBe(true)
    await wrapper.setProps({ modelValue: false })
    expect(wrapper.element.checked).toBe(false)
})

test('checkbox supports array models', async () => {
    const wrapper = mount(IiCheckbox, { props: { modelValue: ['a'], value: 'b' } })
    await wrapper.find('input').setValue(true)
    expect(wrapper.emitted('update:modelValue')[0]).toEqual([['a', 'b']])
    await wrapper.setProps({ modelValue: ['b'] })
    expect(wrapper.element.checked).toBe(true)
})

test('radio emits its value and reflects the selected model', async () => {
    const wrapper = mount(IiRadio, {
        props: { modelValue: 'a', value: 'b' },
        attrs: { id: 'choice-b', name: 'choice', 'aria-label': 'Choice B' }
    })
    expect(wrapper.element.checked).toBe(false)
    await wrapper.find('input').setValue()
    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['b'])
    await wrapper.setProps({ modelValue: 'b' })
    expect(wrapper.element.checked).toBe(true)
    expect(wrapper.attributes('name')).toBe('choice')
})

test('select emits and reflects the chosen option', async () => {
    const wrapper = mount(IiSelect, {
        props: { modelValue: 'a' },
        attrs: { id: 'choice', name: 'choice', 'aria-label': 'Choice' },
        slots: { default: '<option value="a">A</option><option value="b">B</option>' }
    })
    await wrapper.find('select').setValue('b')
    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['b'])
    await wrapper.setProps({ modelValue: 'b' })
    await wrapper.setProps({ modelValue: 'a' })
    expect(wrapper.element.value).toBe('a')
    expect(wrapper.attributes('name')).toBe('choice')
})

test('textarea emits text and reflects external changes', async () => {
    const wrapper = mount(IiTextarea, {
        props: { modelValue: 'initial' },
        attrs: { id: 'notes', name: 'notes', 'aria-label': 'Notes' }
    })
    await wrapper.find('textarea').setValue('edited')
    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['edited'])
    await wrapper.setProps({ modelValue: 'external' })
    expect(wrapper.element.value).toBe('external')
})

test.each([
    ['checkbox', IiCheckbox, { modelValue: false }],
    ['radio', IiRadio, { modelValue: 'a', value: 'b' }],
    ['select', IiSelect, { modelValue: 'a' }],
    ['textarea', IiTextarea, { modelValue: '' }]
])('%s is disabled and does not react to user events', async (_name, component, props) => {
    const wrapper = mount(component, { props, attrs: { disabled: true } })
    await wrapper.trigger('input')
    await wrapper.trigger('change')
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
})
