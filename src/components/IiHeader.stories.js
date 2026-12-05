import IiHeader from './IiHeader.vue'
import IiNav from './IiNav.vue'
import IiNavItem from './IiNavItem.vue'
import IiFooter from './IiFooter.vue'

export default {
    title: 'Components/Header',
    component: IiHeader,
    tags: ['autodocs'],
    argTypes: {
        default: { description: 'General header content.', control: false, table: { category: 'slots' } },
        navigation: { description: 'Optional consumer-supplied navigation.', control: false, table: { category: 'slots' } }
    },
    parameters: {
        docs: {
            description: {
                component: 'A responsive semantic header. Place it at page level for a banner landmark. Supply an accessible label and unique ID to IiNav; the header does not create navigation automatically.'
            }
        }
    },
    render: () => ({
        components: { IiHeader, IiNav, IiNavItem },
        template: `<IiHeader>
            <a href="#home">Example site</a>
            <template #navigation>
                <IiNav id="header-story-menu" label="Main navigation">
                    <IiNavItem href="#home">Home</IiNavItem>
                    <IiNavItem href="#about">About</IiNavItem>
                </IiNav>
            </template>
        </IiHeader>`
    })
}

export const Default = {}

export const PageComposition = {
    render: () => ({
        components: { IiHeader, IiNav, IiNavItem, IiFooter },
        template: `<div>
            <IiHeader>
                <a href="#home">Example site</a>
                <template #navigation>
                    <IiNav id="page-story-menu" label="Main navigation">
                        <IiNavItem href="#home">Home</IiNavItem>
                        <IiNavItem href="#about">About</IiNavItem>
                    </IiNav>
                </template>
            </IiHeader>
            <main>Page content</main>
            <IiFooter><span>Example site</span><a href="#privacy">Privacy</a></IiFooter>
        </div>`
    })
}
