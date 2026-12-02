import IiTextarea from './IiTextarea.vue'

export default {
    title: 'Components/Textarea',
    component: IiTextarea,
    tags: ['autodocs'],
    argTypes: {
        modelValue: { description: 'Textarea text.', table: { category: 'props' } },
        'update:modelValue': { description: 'Emitted with the edited text.', control: false, table: { category: 'events' } }
    },
    parameters: { docs: { description: { component: 'A native textarea with a string v-model and update:modelValue events. Use an associated label or an accessible name; native attributes including rows, name, and disabled are forwarded.' } } },
    render: args => ({
        components: { IiTextarea },
        setup: () => ({ args }),
        template: '<label>Notes <IiTextarea v-bind="args" @update:model-value="args.modelValue = $event" /></label>'
    })
}

export const Default = { args: { modelValue: '', name: 'notes', rows: 3 } }
export const Disabled = { args: { modelValue: 'Unavailable', disabled: true } }
