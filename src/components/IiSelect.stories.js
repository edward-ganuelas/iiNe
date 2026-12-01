import IiSelect from './IiSelect.vue'

export default {
    title: 'Components/Select',
    component: IiSelect,
    tags: ['autodocs'],
    argTypes: {
        modelValue: { description: 'Selected option value, or an array or set for multiple selection.', table: { category: 'props' } },
        'update:modelValue': { description: 'Emitted with the selected value or values.', control: false, table: { category: 'events' } }
    },
    parameters: { docs: { description: { component: 'A native select. Supply options through the default slot and use v-model to receive the selected value; multiple selection uses an array or set. Associate a label or provide an accessible name.' } } },
    render: args => ({
        components: { IiSelect },
        setup: () => ({ args }),
        template: '<label>Choice <IiSelect v-bind="args" @update:model-value="args.modelValue = $event"><option value="a">A</option><option value="b">B</option></IiSelect></label>'
    })
}

export const Default = { args: { modelValue: 'a', name: 'choice' } }
export const Disabled = { args: { modelValue: 'a', disabled: true } }
export const Multiple = { args: { modelValue: ['a'], multiple: true } }
