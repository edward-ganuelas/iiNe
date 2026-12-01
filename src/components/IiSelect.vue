<script setup>
const model = defineModel()
</script>

<template>
    <select
        v-model="model"
        class="iine-theme iine-control rounded border border-solid border-neutral-700 p-1 disabled:cursor-not-allowed disabled:opacity-50"
    >
        <slot />
    </select>
</template>
