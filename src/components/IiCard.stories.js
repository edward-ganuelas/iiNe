import IiCard from './IiCard.vue'

export default {
    title: 'Components/Card',
    component: IiCard,
    tags: ['autodocs'],
    parameters: { docs: { description: { component: 'A general content container. Place headings and content in the default slot, using appropriate semantic elements for the content.' } } },
    render: args => ({
        components: { IiCard },
        setup: () => ({ args }),
        template: '<IiCard v-bind="args"><h2>Card title</h2><p>Card content</p></IiCard>'
    })
}

export const Default = {}
