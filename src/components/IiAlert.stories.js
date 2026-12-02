import IiAlert from './IiAlert.vue'

export default {
    title: 'Components/Alert',
    component: IiAlert,
    tags: ['autodocs'],
    parameters: { docs: { description: { component: 'An assertive alert for important, time-sensitive messages. Provide its content in the default slot. Native attributes and classes are forwarded.' } } },
    render: args => ({
        components: { IiAlert },
        setup: () => ({ args }),
        template: '<IiAlert v-bind="args">Your changes could not be saved.</IiAlert>'
    })
}

export const Default = {}
