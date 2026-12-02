<script setup>
defineProps({
    listType: {
        type: String,
        default: 'ul',
        validator: value => ['ul', 'ol'].includes(value)
    },
    hideListStyle: {
        type: Boolean,
        default: true
    }
})
</script>

<template>
    <component
        :is="listType"
        :class="['iine-theme iine-list ml-2 text-base font-normal', hideListStyle ? 'list-none' : listType === 'ul' ? 'list-disc' : 'list-decimal']"
    >
        <slot />
    </component>
</template>
