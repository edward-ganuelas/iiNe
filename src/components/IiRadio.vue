<script setup>
defineProps({
    value: { required: true }
})

const model = defineModel()
</script>

<template>
    <input
        v-model="model"
        type="radio"
        :value="value"
        class="iine-theme iine-radio border border-solid border-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
</template>
