import IiParagraph from './IiParagraph.vue'

export default {
    title: 'Components/Paragraph',
    component: IiParagraph,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: 'A semantic paragraph. Provide text and inline content in its default slot.'
            }
        }
    },
    render: args => ({
        components: { IiParagraph },
        setup: () => ({ args }),
        template: '<IiParagraph v-bind="args">This is a paragraph.</IiParagraph>'
    })
}

export const Default = {}
