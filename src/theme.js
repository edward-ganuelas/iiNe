const fallbacks = {
    colors: {
        text: 'revert-layer',
        controlBorder: '#404040',
        inputBorder: '#000',
        containerBorder: '#d4d4d4',
        selectedBorder: '#171717',
        surface: '#fff',
        badgeSurface: '#f5f5f5',
        badgeText: '#262626',
        alertBorder: '#0369a1',
        alertSurface: '#f0f9ff',
        alertText: '#0c4a6e',
        tooltipSurface: '#171717',
        tooltipText: '#fff',
        backdrop: 'rgb(0 0 0 / 0.5)'
    },
    radius: {
        control: '0.25rem',
        container: '0.25rem',
        pill: '9999px'
    },
    spacing: {
        control: '0.25rem',
        buttonX: '1.75rem',
        buttonY: '0.5rem',
        badgeX: '0.5rem',
        badgeY: '0.25rem',
        container: '1rem',
        dialog: '1.5rem',
        tabX: '1rem',
        tabY: '0.5rem',
        panelY: '1rem',
        listIndent: '0.5rem',
        paragraphGap: '0.25rem',
        tooltipX: '0.5rem',
        tooltipY: '0.25rem'
    },
    typography: {
        fontFamily: 'revert-layer',
        bodySize: '1rem',
        smallSize: '0.875rem',
        heading1Size: '1.875rem',
        heading2Size: '1.5rem',
        heading3Size: '1.25rem',
        heading4Size: '1.125rem',
        heading5Size: '1rem',
        heading6Size: '1rem',
        normalWeight: '400',
        mediumWeight: '500',
        boldWeight: '700'
    },
    shadows: {
        dialog: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)'
    }
}

const hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(object, key)
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value)
const kebabCase = value => value.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)

function cssProperty(group, key) {
    if (group === 'colors') return 'color'
    if (group === 'radius') return 'border-radius'
    if (group === 'spacing') return key === 'listIndent' || key === 'paragraphGap' ? 'margin' : 'padding'
    if (group === 'shadows') return 'box-shadow'
    if (key === 'fontFamily') return 'font-family'
    return key.endsWith('Weight') ? 'font-weight' : 'font-size'
}

function isValidValue(property, value, css) {
    if (typeof value !== 'string' || !value.trim()) return false
    return css.supports(property, value)
}

export function createTheme() {
    return Object.fromEntries(Object.entries(fallbacks).map(([group, values]) => [group, { ...values }]))
}

export function setTheme(theme) {
    if (typeof document === 'undefined' || !document.documentElement) {
        console.warn('[iiNe] Theme was not applied: a browser document is required.')
        return
    }
    const css = document.defaultView?.CSS
    if (!css || typeof css.supports !== 'function') {
        console.warn('[iiNe] Theme was not applied: CSS.supports is required to validate values.')
        return
    }
    if (!isObject(theme)) {
        console.warn('[iiNe] Invalid theme: expected an object.')
        return
    }
    for (const [group, values] of Object.entries(theme)) {
        if (!hasOwn(fallbacks, group)) {
            console.warn(`[iiNe] Unknown theme group: ${group}.`)
            continue
        }
        if (!isObject(values)) {
            console.warn(`[iiNe] Invalid theme group: ${group}.`)
            continue
        }
        for (const [key, value] of Object.entries(values)) {
            if (!hasOwn(fallbacks[group], key)) {
                console.warn(`[iiNe] Unknown theme token: ${group}.${key}.`)
                continue
            }
            if (!isValidValue(cssProperty(group, key), value, css)) {
                console.warn(`[iiNe] Invalid theme value: ${group}.${key}.`)
                continue
            }
            document.documentElement.style.setProperty(`--iine-${kebabCase(group)}-${kebabCase(key)}`, value.trim())
        }
    }
}

export const IiNe = {
    install(_app, options = {}) {
        if (options.theme !== undefined) setTheme(options.theme)
    }
}
