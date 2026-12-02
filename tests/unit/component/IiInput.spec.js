import { expect, test } from 'vitest'
import { mount } from '@vue/test-utils'
import IiInput from '@/components/IiInput.vue'

test('forwards labeling and form attributes and synchronizes its value', async () => {
    const wrapper = mount(IiInput, {
        props: { modelValue: 'initial' },
        attrs: { id: 'name', name: 'name', type: 'email', 'aria-label': 'Name', class: 'custom' }
    })
    expect(wrapper.attributes()).toMatchObject({
        id: 'name', name: 'name', type: 'email', 'aria-label': 'Name'
    })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['custom', 'border']))
    await wrapper.find('input').setValue('edited')
    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['edited'])
    await wrapper.setProps({ modelValue: 'external' })
    expect(wrapper.element.value).toBe('external')
})

test('does not emit model updates when disabled', async () => {
    const wrapper = mount(IiInput, { attrs: { disabled: true } })
    wrapper.element.value = 'ignored'
    await wrapper.trigger('input')
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
})
