import IiHeaders from './IiHeaders.vue'

export default {
    title: 'Components/Heading',
    component: IiHeaders,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: 'Renders a semantic heading from level 1 to 6. Put the heading text in the default slot and use headingType to choose the level.'
            }
        }
    },
    render: args => ({
        components: { IiHeaders },
        setup: () => ({ args }),
        template: '<IiHeaders v-bind="args">Section heading</IiHeaders>'
    })
}

export const Default = { args: { headingType: '1' } }
export const LevelTwo = { args: { headingType: '2' } }
