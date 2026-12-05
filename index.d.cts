import type { DefineComponent, ObjectPlugin } from 'vue'

export interface Theme {
    colors: {
        text: string
        controlBorder: string
        inputBorder: string
        containerBorder: string
        selectedBorder: string
        surface: string
        badgeSurface: string
        badgeText: string
        alertBorder: string
        alertSurface: string
        alertText: string
        tooltipSurface: string
        tooltipText: string
        backdrop: string
    }
    radius: {
        control: string
        container: string
        pill: string
    }
    spacing: {
        control: string
        buttonX: string
        buttonY: string
        badgeX: string
        badgeY: string
        container: string
        dialog: string
        tabX: string
        tabY: string
        panelY: string
        listIndent: string
        paragraphGap: string
        tooltipX: string
        tooltipY: string
    }
    typography: {
        fontFamily: string
        bodySize: string
        smallSize: string
        heading1Size: string
        heading2Size: string
        heading3Size: string
        heading4Size: string
        heading5Size: string
        heading6Size: string
        normalWeight: string
        mediumWeight: string
        boldWeight: string
    }
    shadows: {
        dialog: string
    }
}

export type ThemeOverrides = { [Group in keyof Theme]?: Partial<Theme[Group]> }

export interface IiNeOptions {
    theme?: ThemeOverrides
}

export function createTheme(): Theme
export function setTheme(theme: ThemeOverrides): void
export const IiNe: ObjectPlugin<[options?: IiNeOptions]>

type ModelListener<Value> = { update(value: Value): void }['update']

export const IiAlert: DefineComponent
export const IiBadge: DefineComponent
export const IiButton: DefineComponent
export const IiCard: DefineComponent
export const IiCheckbox: DefineComponent<{
    value?: unknown
    modelValue?: boolean | unknown[]
    'onUpdate:modelValue'?: ModelListener<boolean | unknown[]>
}>
export const IiDialog: DefineComponent<{
    label: string
    modelValue?: boolean
    'onUpdate:modelValue'?: (value: boolean) => void
}>
export const IiFooter: DefineComponent
export const IiHeader: DefineComponent
export const IiHeaders: DefineComponent<{
    headingType?: '1' | '2' | '3' | '4' | '5' | '6'
}>
export const IiInput: DefineComponent<{
    modelValue?: string | number
    'onUpdate:modelValue'?: (value: string) => void
}>
export const IiList: DefineComponent<{
    listType?: 'ul' | 'ol'
    hideListStyle?: boolean
}>
export const IiNav: DefineComponent<{
    id: string
    label: string
}>
export const IiNavItem: DefineComponent<{ href?: string }>
export const IiParagraph: DefineComponent
export const IiRadio: DefineComponent<{
    value: unknown
    modelValue?: unknown
    'onUpdate:modelValue'?: ModelListener<unknown>
}>
export const IiSelect: DefineComponent<{
    modelValue?: unknown
    'onUpdate:modelValue'?: ModelListener<unknown>
}>
export interface IiTab {
    id: string
    label: string
    disabled?: boolean
}
export const IiTabs: DefineComponent<{
    id: string
    label: string
    tabs: IiTab[]
    modelValue: string
    'onUpdate:modelValue'?: (value: string) => void
}>
export const IiTextarea: DefineComponent<{
    modelValue?: string
    'onUpdate:modelValue'?: (value: string) => void
}>
export const IiTooltip: DefineComponent<{ id: string }>
