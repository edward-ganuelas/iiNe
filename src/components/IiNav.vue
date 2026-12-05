<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import IiButton from './IiButton.vue'
import IiDialog from './IiDialog.vue'
import IiList from './IiList.vue'

defineProps({
    id: { type: String, required: true },
    label: { type: String, required: true }
})

const open = ref(false)
const drawerTarget = ref(null)
const navigation = ref(null)
let desktopQuery

async function onViewportChange(event) {
    if (!event.matches || !open.value) return
    open.value = false
    await nextTick()
    const target = navigation.value?.querySelector('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    if (target) target.focus()
    else navigation.value?.focus()
}

onMounted(() => {
    desktopQuery = window.matchMedia('(min-width: 1024px)')
    desktopQuery.addEventListener('change', onViewportChange)
})

onBeforeUnmount(() => {
    desktopQuery?.removeEventListener('change', onViewportChange)
})

function onItemClick(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = event.target instanceof Element && event.target.closest('a[href]')
    if (link && event.currentTarget.contains(link)) open.value = false
}
</script>

<template>
    <div class="iine-theme iine-nav">
        <slot name="brand" />
        <IiButton
            :aria-label="`Open ${label}`"
            :aria-controls="id"
            :aria-expanded="open"
            class="iine-nav-trigger"
            @click="open = true"
        >
            <svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24">
                <path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" stroke-width="2" />
            </svg>
        </IiButton>
        <IiDialog :id="id" v-model="open" :label="label" class="iine-nav-drawer">
            <IiButton :aria-label="`Close ${label}`" @click="open = false">Close</IiButton>
            <div ref="drawerTarget" />
        </IiDialog>
        <Teleport :to="drawerTarget || 'body'" :disabled="!open">
            <nav ref="navigation" :aria-label="label" class="iine-nav-menu" tabindex="-1">
                <IiList class="iine-nav-list" @click="onItemClick">
                    <slot />
                </IiList>
            </nav>
        </Teleport>
    </div>
</template>
