<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ inheritAttrs: false })
defineProps({
    id: { type: String, required: true }
})

const hovered = ref(false)
const focused = ref(false)
const dismissed = ref(false)
const visible = computed(() => (hovered.value || focused.value) && !dismissed.value)

function resetDismissal() {
    if (!hovered.value && !focused.value) dismissed.value = false
}

function onKeydown(event) {
    if (event.key === 'Escape' && visible.value) dismissed.value = true
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
    <span
        class="iine-theme relative inline-flex"
        @mouseenter="hovered = true"
        @mouseleave="hovered = false; resetDismissal()"
        @focusin="focused = true"
        @focusout="focused = false; resetDismissal()"
    >
        <button
            v-bind="$attrs"
            type="button"
            :aria-describedby="id"
            class="iine-theme cursor-help underline decoration-dotted"
        >
            <slot name="trigger" />
        </button>
        <span
            v-show="visible"
            :id="id"
            role="tooltip"
            class="iine-theme iine-tooltip absolute bottom-full left-0 z-10 rounded bg-neutral-900 px-2 py-1 text-sm text-white"
        >
            <slot />
        </span>
    </span>
</template>
