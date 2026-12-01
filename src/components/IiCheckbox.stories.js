import IiCheckbox from './IiCheckbox.vue'

export default {
    title: 'Components/Checkbox',
    component: IiCheckbox,
    tags: ['autodocs'],
    argTypes: {
        modelValue: { description: 'Boolean checked state or array of selected values.', table: { category: 'props' } },
        'update:modelValue': { description: 'Emitted with the new boolean or array.', control: false, table: { category: 'events' } }
    },
    parameters: { docs: { description: { component: 'A native checkbox. Use v-model with a boolean, or an array and a value for a group. Associate a label with id or provide an accessible name. Native attributes such as name and disabled are forwarded.' } } },
    render: args => ({
        components: { IiCheckbox },
        setup: () => ({ args }),
        template: '<label><IiCheckbox v-bind="args" @update:model-value="args.modelValue = $event" /> Accept terms</label>'
    })
}

export const Default = { args: { modelValue: false, name: 'accept' } }
export const Checked = { args: { modelValue: true, name: 'accept' } }
export const Disabled = { args: { modelValue: false, disabled: true } }
