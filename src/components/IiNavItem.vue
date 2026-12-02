<script setup>
defineOptions({ inheritAttrs: false })

defineProps({
    href: { type: String, default: undefined }
})
</script>

<template>
    <li class="iine-theme iine-nav-item">
        <slot v-if="$slots.link" name="link" :attrs="$attrs" />
        <a v-else v-bind="$attrs" :href="href" class="iine-nav-link">
            <slot />
        </a>
    </li>
</template>
