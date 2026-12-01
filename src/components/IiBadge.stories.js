import IiBadge from './IiBadge.vue'

export default {
    title: 'Components/Badge',
    component: IiBadge,
    tags: ['autodocs'],
    parameters: { docs: { description: { component: 'A compact inline label. Supply meaningful text in the default slot; native attributes and classes are forwarded.' } } },
    render: args => ({
        components: { IiBadge },
        setup: () => ({ args }),
        template: '<IiBadge v-bind="args">New</IiBadge>'
    })
}

export const Default = {}
