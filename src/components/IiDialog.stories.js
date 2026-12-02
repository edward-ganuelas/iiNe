import { ref } from 'vue'
import IiDialog from './IiDialog.vue'

export default {
    title: 'Components/Dialog',
    component: IiDialog,
    tags: ['autodocs'],
    argTypes: {
        modelValue: { description: 'Whether the dialog is open.', control: false, table: { category: 'props' } },
        'update:modelValue': { description: 'Requests a change to the open state.', control: false, table: { category: 'events' } }
    },
    parameters: { docs: { description: { component: 'A modal dialog with a required accessible label and boolean v-model. Escape requests closure, Tab stays inside, and focus returns to the opener. Put dialog content and a close control in the default slot.' } } },
    render: args => ({
        components: { IiDialog },
        setup() {
            const open = ref(false)
            return { args, open }
        },
        template: '<div><button type="button" @click="open = true">Open dialog</button><IiDialog v-bind="args" v-model="open"><p>Dialog content</p><button type="button">Confirm</button><button type="button" @click="open = false">Close</button></IiDialog></div>'
    })
}

export const Default = { args: { label: 'Example dialog' } }
