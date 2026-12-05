<template>
    <header class="iine-theme iine-header">
        <div v-if="$slots.default" class="iine-header-content">
            <slot />
        </div>
        <div v-if="$slots.navigation" class="iine-header-navigation">
            <slot name="navigation" />
        </div>
    </header>
</template>
