import IiNav from './IiNav.vue'
import IiNavItem from './IiNavItem.vue'

export default {
    title: 'Components/Navigation',
    component: IiNav,
    tags: ['autodocs'],
    argTypes: {
        id: { description: 'Unique, stable ID for the drawer.' },
        label: { description: 'Accessible name for the navigation and drawer.' },
        brand: { description: 'Optional branding shown beside the trigger.', control: false, table: { category: 'slots' } },
        default: { description: 'Navigation items in the drawer.', control: false, table: { category: 'slots' } }
    },
    parameters: {
        docs: {
            description: {
                component: 'A hamburger opens a modal side drawer at all viewport sizes. Escape, the close button, or an ordinary link activation closes it; focus returns to the trigger. Provide a unique id and a meaningful label. The component has no custom events.'
            }
        }
    },
    render: args => ({
        components: { IiNav, IiNavItem },
        setup: () => ({ args }),
        template: `<IiNav v-bind="args">
            <template #brand><strong>iiNe</strong></template>
            <IiNavItem href="#home">Home</IiNavItem>
            <IiNavItem><template #link="{ attrs }"><a href="#custom" v-bind="attrs">Custom link</a></template></IiNavItem>
        </IiNav>`
    })
}

export const Default = { args: { id: 'storybook-navigation', label: 'Main navigation' } }
