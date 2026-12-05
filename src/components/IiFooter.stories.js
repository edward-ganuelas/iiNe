import IiFooter from './IiFooter.vue'

export default {
    title: 'Components/Footer',
    component: IiFooter,
    tags: ['autodocs'],
    argTypes: {
        default: { description: 'Consumer-supplied footer content.', control: false, table: { category: 'slots' } }
    },
    parameters: {
        docs: {
            description: {
                component: 'A responsive semantic footer with consumer-supplied content. Place it at page level for a content-info landmark; nested footers retain native HTML semantics.'
            }
        }
    },
    render: () => ({
        components: { IiFooter },
        template: '<IiFooter><span>Example site</span><a href="#privacy">Privacy</a><a href="#contact">Contact</a></IiFooter>'
    })
}

export const Default = {}
