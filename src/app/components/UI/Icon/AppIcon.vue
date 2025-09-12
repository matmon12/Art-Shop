<template>
  <i class="icon" v-bind="$attrs" :style="style">
    <slot></slot>
  </i>
</template>

<script setup lang="ts">
import { CSSProperties } from 'vue'
import { IconProps } from './types'
import { addUnit } from '@/app/utils'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<IconProps>()

const style = computed<CSSProperties>(() => {
  const { size, color } = props
  if (!size && !color) return {}

  return {
    fontSize: addUnit(size),
    '--color': color,
  }
})
</script>

<style scoped lang="scss">
.icon {
  --color: inherit;
  color: var(--color);
  fill: currentColor;
  font-size: inherit;
  height: 1em;
  width: 1em;
  line-height: 1em;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  :deep(svg) {
    height: 1em;
    width: 1em;
  }
}
</style>
