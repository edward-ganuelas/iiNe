import IiNavItem from './IiNavItem.vue'

export default {
    title: 'Components/Navigation Item',
    component: IiNavItem,
    tags: ['autodocs'],
    argTypes: {
        href: { description: 'Destination for the built-in native link.' },
        default: { description: 'Content of the native link.', control: false, table: { category: 'slots' } },
        link: { description: 'Custom link slot; bind its attrs to the link.', control: false, table: { category: 'slots' } }
    },
    parameters: {
        docs: {
            description: {
                component: 'A list item containing a native link or a custom router-aware link. Supply accessible link text. Native link attributes are forwarded; for a custom link, bind the slot attrs to your link.'
            }
        }
    },
    render: args => ({
        components: { IiNavItem },
        setup: () => ({ args }),
        template: '<ul><IiNavItem v-bind="args">About</IiNavItem></ul>'
    })
}

export const NativeLink = { args: { href: '#about' } }
export const CustomLink = {
    render: args => ({
        components: { IiNavItem },
        setup: () => ({ args }),
        template: '<ul><IiNavItem v-bind="args"><template #link="{ attrs }"><a href="#custom" v-bind="attrs">Custom link</a></template></IiNavItem></ul>'
    })
}
