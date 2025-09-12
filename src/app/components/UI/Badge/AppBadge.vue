<template>
  <div class="badge__wrapper">
    <span :class="badgeClasses" :style="styleOverlay">
      <slot name="value">{{ content }}</slot>
    </span>

    <slot />
  </div>
</template>

<script setup lang="ts">
import { CSSProperties } from 'vue'
import { badgeClasses, BadgeProps } from './types'
import { isEmpty, addUnit } from '@/app/utils'
import { isNumber } from '@/app/types/ts-guards'

const slots = useSlots()

const props = withDefaults(defineProps<BadgeProps>(), {
  severity: 'primary',
})

const badgeClasses = computed<badgeClasses>(() => [
  'badge',
  `badge--${props.severity}`,
  {
    'badge--sm': props.size === 'sm',
    'badge--lg': props.size === 'lg',
    'badge--circle': isCircle.value,
    'badge--dot': isDot.value,
    'badge--overlay': !!slots.default,
    'badge--bordered': props.bordered,
  },
])

const styleOverlay = computed<CSSProperties>(() => {
  if (!slots.default) return {}

  let offset = 0
  if (isDot.value) {
    offset = 0.4
  } else {
    if (props.size === 'lg') {
      offset = 0.9
    } else if (props.size === 'sm') {
      offset = 0.7
    } else {
      offset = 0.8
    }
  }
  const calc = `calc(100% - ${addUnit(offset, 'rem')})`

  const positionStyles: Record<Required<BadgeProps>['location'], CSSProperties> = {
    'bottom-right': { top: calc, left: calc },
    'bottom-left': { top: calc, right: calc },
    'top-left': { bottom: calc, right: calc },
    'top-right': { bottom: calc, left: calc },
  }

  return props.location ? positionStyles[props.location] : positionStyles['top-right']
})

const isDot = computed<boolean>(() => isEmpty(props.value) && !slots.value)

const isCircle = computed<boolean>(
  () => !isEmpty(props.value) && props.value?.toString().length === 1,
)

const content = computed<string>(() => {
  if (isDot.value) return ''
  if (isNumber(props.value) && isNumber(props.max)) {
    return props.max < props.value ? `${props.max}+` : `${props.value}`
  }
  return `${props.value}`
})
</script>

<style scoped>
.badge__wrapper {
  display: flex;
  position: relative;
}

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--border-radius-md);
  padding: 0 0.5rem;
  min-width: 1.125rem;
  height: 1.125rem;
  font-size: 0.6875rem;
  font-weight: 500;
}

.badge--bordered {
  outline: 2px solid #000;
}

.badge--sm {
  min-width: 1rem;
  height: 1rem;
  font-size: 0.5625rem;
}

.badge--lg {
  min-width: 1.5rem;
  height: 1.5rem;
  font-size: 0.875rem;
}

.badge--circle {
  border-radius: 50%;
  padding: 0;
}

.badge--dot {
  padding: 0;
  min-width: 0.5rem;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
}

.badge--overlay {
  position: absolute;
}

.badge--primary {
  color: var(--badge-primary-color);
  background-color: var(--badge-primary-back);
}

.badge--secondary {
  color: var(--badge-secondary-color);
  background-color: var(--badge-secondary-back);
}

.badge--contrast {
  color: var(--badge-contrast-color);
  background-color: var(--badge-contrast-back);
}
</style>
