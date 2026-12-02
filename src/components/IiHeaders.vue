<script setup>
import { computed } from 'vue'

const props = defineProps({
    headingType: {
        type: String,
        default: '1',
        validator: value => ['1', '2', '3', '4', '5', '6'].includes(value)
    }
})

const heading = computed(() => `h${props.headingType}`)
const sizes = {
    '1': 'text-3xl',
    '2': 'text-2xl',
    '3': 'text-xl',
    '4': 'text-lg',
    '5': 'text-base',
    '6': 'text-base'
}
</script>

<template>
    <component :is="heading" :class="['iine-theme', 'iine-heading', 'font-bold', sizes[headingType]]">
        <slot />
    </component>
</template>
