<script setup>
const model = defineModel({ type: String, default: '' })
</script>

<template>
    <textarea
        v-model="model"
        class="rounded border border-solid border-neutral-700 p-1 disabled:cursor-not-allowed disabled:opacity-50"
    />
</template>
