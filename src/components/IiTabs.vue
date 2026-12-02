<script setup>
import { nextTick, ref } from 'vue'

const props = defineProps({
    id: { type: String, required: true },
    label: { type: String, required: true },
    tabs: { type: Array, required: true }
})

const model = defineModel({ type: String, required: true })
const tablist = ref(null)

function tabId(tab) {
    return `${props.id}-tab-${tab.id}`
}

function panelId(tab) {
    return `${props.id}-panel-${tab.id}`
}

function select(tab) {
    if (!tab.disabled) model.value = tab.id
}

async function navigate(event, current) {
    const enabled = props.tabs.filter(tab => !tab.disabled)
    if (!enabled.length) return
    const index = enabled.findIndex(tab => tab.id === current.id)
    let target
    if (event.key === 'ArrowRight') target = enabled[(index + 1) % enabled.length]
    else if (event.key === 'ArrowLeft') target = enabled[(index - 1 + enabled.length) % enabled.length]
    else if (event.key === 'Home') target = enabled[0]
    else if (event.key === 'End') target = enabled[enabled.length - 1]
    else return
    event.preventDefault()
    select(target)
    await nextTick()
    const buttons = tablist.value?.querySelectorAll('[role="tab"]') || []
    for (const button of buttons) {
        if (button.id === tabId(target)) button.focus()
    }
}
</script>

<template>
    <div class="iine-theme">
        <div ref="tablist" role="tablist" :aria-label="label" class="iine-tablist flex border-b border-solid border-neutral-300">
            <button
                v-for="tab in tabs"
                :id="tabId(tab)"
                :key="tab.id"
                type="button"
                role="tab"
                :aria-controls="panelId(tab)"
                :aria-selected="model === tab.id"
                :tabindex="model === tab.id ? 0 : -1"
                :disabled="tab.disabled"
                :class="['iine-theme iine-tab border-0 border-b-2 border-solid px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50', model === tab.id ? 'border-neutral-900 font-bold' : 'border-transparent']"
                @click="select(tab)"
                @keydown="navigate($event, tab)"
            >
                {{ tab.label }}
            </button>
        </div>
        <div
            v-for="tab in tabs"
            :id="panelId(tab)"
            :key="tab.id"
            role="tabpanel"
            :aria-labelledby="tabId(tab)"
            :hidden="model !== tab.id"
            tabindex="0"
            class="iine-panel py-4"
        >
            <slot :name="tab.id" :tab="tab" />
        </div>
    </div>
</template>
