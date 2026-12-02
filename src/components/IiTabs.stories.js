import { ref } from 'vue'
import IiTabs from './IiTabs.vue'

export default {
    title: 'Components/Tabs',
    component: IiTabs,
    tags: ['autodocs'],
    argTypes: {
        modelValue: { description: 'The selected enabled tab id.', control: false, table: { category: 'props' } },
        'update:modelValue': { description: 'Emitted with the selected tab id.', control: false, table: { category: 'events' } }
    },
    parameters: { docs: { description: { component: 'Tabs use an id prefix, an accessible label, a tabs array with unique ids and labels, and a string v-model containing an enabled tab id. Provide a named slot for each tab id. Left and Right arrows select and focus the next enabled tab; Home and End select the first and last.' } } },
    render: args => ({
        components: { IiTabs },
        setup() {
            const selected = ref('overview')
            return { args, selected }
        },
        template: '<IiTabs v-bind="args" v-model="selected"><template #overview>Overview content</template><template #details>Details content</template><template #disabled>Unavailable</template></IiTabs>'
    })
}

export const Default = {
    args: {
        id: 'example',
        label: 'Example sections',
        tabs: [
            { id: 'overview', label: 'Overview' },
            { id: 'disabled', label: 'Unavailable', disabled: true },
            { id: 'details', label: 'Details' }
        ]
    }
}
