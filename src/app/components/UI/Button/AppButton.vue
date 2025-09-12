<template>
  <button :class="buttonClasses" :disabled="disabled" @click="handleClick">
    <slot>
      <AppIcon v-if="loading" class="button__loading button__icon">
        <component :is="SvgSpinners180Ring" />
      </AppIcon>
      <slot v-else name="icon">
        <AppIcon v-if="icon" class="button__icon">
          <component :is="icon" />
        </AppIcon>
      </slot>
      <span v-if="label" class="button__label">{{ label }}</span>
      <AppBadge v-if="badge" :value="badge" :severity="badgeSeverity" size="sm" />
    </slot>
  </button>
</template>

<script setup lang="ts">
import { ButtonHTMLAttributes } from 'vue'
import { ButtonProps, ButtonEmits, ButtonClasses } from './types'
import SvgSpinners180Ring from '~icons/svg-spinners/180-ring?width=20px&height=20px'

const slots = useSlots()
// only keep HTML attributes
const attrs = useAttrs() as ButtonHTMLAttributes

const emits = defineEmits<ButtonEmits>()
const _props = withDefaults(defineProps<ButtonProps>(), {
  severity: 'primary',
  variant: 'filled',
})
// only keep non-HTML attributes
const props = _props as Omit<typeof _props, keyof ButtonHTMLAttributes>

const buttonClasses = computed<ButtonClasses>(() => [
  'button',
  `button--${props.severity}`,
  `button--${props.variant}`,
  {
    'button--loading': props.loading,
    'button--rounded': props.rounded,
    'button--raised': props.raised,
    'button--icon-only': iconOnly.value,
  },
])

const disabled = computed<boolean>(
  () => !!attrs.disabled || String(attrs.disabled) === '' || props.loading,
)

const hasIcon = computed<boolean>(() => !!(props.icon || slots.icon))

const iconOnly = computed<boolean>(() => hasIcon.value && !props.label)

const handleClick = (event: MouseEvent) => {
  if (!disabled.value) {
    emits('click', event)
  }
}
</script>

<style scoped lang="scss">
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  border-radius: var(--border-radius-xl);
  transition:
    background-color 0.3s,
    color 0.3s;

  &:disabled {
    opacity: var(--disabled-opacity);
    pointer-events: none;
    cursor: default;
  }

  &__icon {
    font-size: 1.25rem;
  }
}

.button--icon-only {
  width: 2.5rem;
  gap: 0;
  padding: 0.5rem 0;
  &.button--rounded {
    border-radius: 50%;
    height: 2.5rem;
  }
}

.button--primary {
  &.button--filled {
    color: var(--button-primary-filled-color);
    background-color: var(--button-primary-filled-back);
    font-weight: 500;

    &:hover {
      background-color: var(--button-primary-filled-back-hover);
    }
  }

  &.button--outlined {
    color: var(--button-primary-outlined-color);
    border: 1px solid var(--button-primary-outlined-border-color);

    &:hover {
      background-color: var(--button-primary-outlined-back-hover);
    }
  }

  &.button--text {
    color: var(--button-primary-text-color);

    &:hover {
      color: var(--button-primary-text-color-hover);
    }
  }
}

.button--secondary {
  &.button--filled {
    color: var(--button-secondary-filled-color);
    background-color: var(--button-secondary-filled-back);

    &:hover {
      background-color: var(--button-secondary-filled-back-hover);
    }
  }

  &.button--outlined {
    color: var(--button-secondary-outlined-color);
    border: 1px solid var(--button-secondary-outlined-border-color);

    &:hover {
      background-color: var(--button-secondary-outlined-back-hover);
    }
  }
}

.button--contrast {
  &.button--filled {
    color: var(--button-contrast-filled-color);
    background-color: var(--button-contrast-filled-back);
    font-weight: 500;

    &:hover {
      background-color: var(--button-contrast-filled-back-hover);
    }
  }
}

.button--rounded {
  border-radius: var(--border-radius-full);
}

.button--raised {
  box-shadow: var(--button-raised-shadow);
}
</style>
