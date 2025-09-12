<template>
  <div class="tabpanels" v-bind="inheritAttrs" role="presentation">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { TabPanelsSlots } from './types'

const inheritAttrs = useAttrs()

defineSlots<TabPanelsSlots>()

defineOptions({
  inheritAttrs: false,
})
</script>

<style scoped>
.tabpanels {
  background-color: var(--tabs-tabpanel-background);
  color: var(--tabs-tabpanel-color);
  padding: 1rem 1rem;
  outline: none;
}
</style>
