import IiList from './IiList.vue'

export default {
    title: 'Components/List',
    component: IiList,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: 'Renders an ordered or unordered list. Supply list items in the default slot; set hideListStyle to false to display markers.'
            }
        }
    },
    render: args => ({
        components: { IiList },
        setup: () => ({ args }),
        template: '<IiList v-bind="args"><li>First item</li><li>Second item</li></IiList>'
    })
}

export const Unordered = { args: { listType: 'ul', hideListStyle: false } }
export const Ordered = { args: { listType: 'ol', hideListStyle: false } }
export const HiddenMarkers = { args: { listType: 'ul', hideListStyle: true } }
