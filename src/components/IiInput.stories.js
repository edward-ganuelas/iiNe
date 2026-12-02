import IiInput from './IiInput.vue'

export default {
    title: 'Components/Input',
    component: IiInput,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: 'A native text input using modelValue and update:modelValue (v-model). Changes emit strings. Associate a label using id or provide an accessible name with aria-label.'
            }
        }
    },
    render: args => ({
        components: { IiInput },
        setup: () => ({ args }),
        template: '<IiInput v-bind="args" @update:model-value="args.modelValue = $event" />'
    })
}

export const Text = { args: { modelValue: '', 'aria-label': 'Name', placeholder: 'Name' } }
export const Email = { args: { modelValue: '', type: 'email', 'aria-label': 'Email' } }
export const Disabled = { args: { modelValue: 'Unavailable', 'aria-label': 'Name', disabled: true } }
