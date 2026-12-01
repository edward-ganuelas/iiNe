import { onBeforeUnmount, onMounted } from 'vue'
import { createTheme, IiButton, IiCard, setTheme } from '../../bundle.js'
import readme from '../../README.md?raw'

export default {
    title: 'Guides/Theming',
    tags: ['autodocs'],
    parameters: { docs: { description: { component: readme } } },
    render: () => ({
        components: { IiButton, IiCard },
        setup() {
            const names = ['--iine-colors-control-border', '--iine-radius-pill']
            const previous = new Map()
            onMounted(() => {
                for (const name of names) {
                    previous.set(name, {
                        value: document.documentElement.style.getPropertyValue(name),
                        priority: document.documentElement.style.getPropertyPriority(name)
                    })
                }
            })
            onBeforeUnmount(() => {
                for (const [name, { value, priority }] of previous) {
                    if (value) document.documentElement.style.setProperty(name, value, priority)
                    else document.documentElement.style.removeProperty(name)
                }
            })
            function customize() {
                setTheme({ colors: { controlBorder: 'var(--brand-color, #1d4ed8)' }, radius: { pill: '0.5rem' } })
            }
            function reset() {
                const baseline = createTheme()
                setTheme({
                    colors: { controlBorder: baseline.colors.controlBorder },
                    radius: { pill: baseline.radius.pill }
                })
            }
            return { customize, reset }
        },
        template: `<IiCard>
            <p>Changes apply to all iiNe components in this document.</p>
            <IiButton @click="customize">Apply example theme</IiButton>
            <IiButton @click="reset">Use baseline values</IiButton>
        </IiCard>`
    })
}

export const Interactive = {}
