<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({ inheritAttrs: false })
defineProps({
    label: { type: String, required: true }
})

const model = defineModel({ type: Boolean, default: false })
const dialog = ref(null)
let invoker = null
let unmounting = false

function restoreFocus() {
    if (invoker instanceof HTMLElement && invoker.isConnected) invoker.focus()
    invoker = null
}

function syncDialog() {
    const element = dialog.value
    if (!element) return
    if (model.value && !element.open) {
        invoker = document.activeElement
        element.showModal()
    } else if (!model.value && element.open) {
        element.close()
        restoreFocus()
    }
}

function onClose() {
    if (unmounting || dialog.value?.open) return
    if (model.value) model.value = false
    restoreFocus()
}

function trapFocus(event) {
    if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        model.value = false
        return
    }
    if (event.key !== 'Tab') return
    const elements = [...dialog.value.querySelectorAll(
        'a[href], button, input:not([type="hidden"]), select, textarea, summary, audio[controls], video[controls], iframe, [contenteditable="true"], [tabindex]'
    )].filter(element => element.tabIndex >= 0 && !element.matches(':disabled') && element.getClientRects().length && !element.closest('[inert]'))
        .sort((a, b) => (a.tabIndex || Infinity) - (b.tabIndex || Infinity))
    const first = elements[0]
    const last = elements[elements.length - 1]
    if (!first) {
        event.preventDefault()
        dialog.value.focus()
    } else if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog.value)) {
        event.preventDefault()
        last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
    }
}

onMounted(syncDialog)
watch(model, syncDialog, { flush: 'post' })
onBeforeUnmount(() => {
    unmounting = true
    if (dialog.value?.open) dialog.value.close()
    restoreFocus()
})
</script>

<template>
    <Teleport to="body">
        <dialog
            ref="dialog"
            v-bind="$attrs"
            :aria-label="label"
            aria-modal="true"
            tabindex="-1"
            class="iine-theme iine-dialog rounded border border-solid border-neutral-300 bg-white p-6 shadow-lg"
            @cancel.prevent="model = false"
            @close="onClose"
            @keydown="trapFocus"
        >
            <slot />
        </dialog>
    </Teleport>
</template>
