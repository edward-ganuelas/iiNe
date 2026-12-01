<script setup>
defineProps({
    value: { default: 'on' }
})

const model = defineModel({ type: [Boolean, Array], default: false })
</script>

<template>
    <input
        v-model="model"
        type="checkbox"
        :value="value"
        class="iine-theme iine-check rounded border border-solid border-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
</template>
