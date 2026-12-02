import IiTooltip from './IiTooltip.vue'

export default {
    title: 'Components/Tooltip',
    component: IiTooltip,
    tags: ['autodocs'],
    parameters: { docs: { description: { component: 'A descriptive tooltip with a button trigger. Provide a unique id, a trigger slot for its accessible name, and descriptive content in the default slot. It appears on hover or focus and closes with Escape.' } } },
    render: args => ({
        components: { IiTooltip },
        setup: () => ({ args }),
        template: '<div class="p-12"><IiTooltip v-bind="args"><template #trigger>Help</template>More information</IiTooltip></div>'
    })
}

export const Default = { args: { id: 'help-tooltip' } }
