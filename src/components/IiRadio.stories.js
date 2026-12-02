import IiRadio from './IiRadio.vue'

export default {
    title: 'Components/Radio',
    component: IiRadio,
    tags: ['autodocs'],
    argTypes: {
        modelValue: { description: 'Selected value for the radio group.', table: { category: 'props' } },
        'update:modelValue': { description: 'Emitted with this radio value when selected.', control: false, table: { category: 'events' } }
    },
    parameters: { docs: { description: { component: 'A native radio using v-model and a required value. Give radios in a group the same name and each an associated label. Selection emits update:modelValue with the selected value.' } } },
    render: args => ({
        components: { IiRadio },
        setup: () => ({ args }),
        template: '<label><IiRadio v-bind="args" @update:model-value="args.modelValue = $event" /> Option A</label>'
    })
}

export const Default = { args: { modelValue: '', value: 'a', name: 'choice' } }
export const Selected = { args: { modelValue: 'a', value: 'a', name: 'choice' } }
export const Disabled = { args: { modelValue: '', value: 'a', disabled: true } }
