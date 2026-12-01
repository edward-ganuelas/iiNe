<script setup>
defineProps({
    modelValue: {
        type: [String, Number],
        default: ''
    }
})

const emit = defineEmits(['update:modelValue'])

function updateValue(event) {
    if (!event.target.disabled) {
        emit('update:modelValue', event.target.value)
    }
}
</script>

<template>
    <input
        type="text"
        :value="modelValue"
        class="iine-theme iine-input iine-control rounded border border-solid border-black p-1 disabled:cursor-not-allowed disabled:opacity-50"
        @input="updateValue"
    >
</template>
