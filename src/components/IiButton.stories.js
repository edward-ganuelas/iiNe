import { fn } from '@storybook/test'
import IiButton from './IiButton.vue'

export default {
    title: 'Components/Button',
    component: IiButton,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: 'A native button. Use its default slot for its label, native attributes such as disabled and type, and the native click event. Supply an accessible name when the slot does not contain one.'
            }
        }
    },
    render: args => ({
        components: { IiButton },
        setup: () => ({ args }),
        template: '<IiButton v-bind="args">{{ args.label }}</IiButton>'
    })
}

export const Default = { args: { label: 'Save', onClick: fn() } }
export const Disabled = { args: { label: 'Save', disabled: true } }
