<template>
  <div class="form-item">
    <component
      :is="props.for ? 'label' : 'div'"
      v-if="hasLabel"
      :for="props.for"
      :class="labelClasses"
    >
      <slot name="label" :label="props.label">{{ props.label }}</slot>
    </component>

    <div class="form-item__content">
      <slot />

      <transition name="zoom-in-top">
        <slot v-if="showError" name="error" :error="errorMessage">
          <small class="form-item__error">{{ errorMessage }}</small>
        </slot>
      </transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FormItemProps, FormItemsClasses } from './types'

const slots = useSlots()

const props = defineProps<FormItemProps>()

const hasLabel = computed<boolean>(() => {
  return !!(props.label || slots.label)
})

const showError = computed<boolean>(() => {
  return !!(props.errorMessage || slots.error)
})

const labelClasses = computed<FormItemsClasses>(() => [
  'form-item__label',
  {
    'is--required': props.required,
  },
])
</script>

<style scoped lang="scss">
.form-item {
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
}

.form-item__label {
  margin-bottom: 7px;
  display: flex;
  align-items: center;
  font-size: 0.875rem;
  line-height: 1;
  gap: 5px;
  color: var(--form-item-label-color);

  &.is--required::before {
    content: '*';
    color: var(--invalid-color);
  }
}

.form-item__content {
  position: relative;
}

.form-item__error {
  position: absolute;
  color: var(--invalid-color);
  left: 0;
  top: calc(100% + 3px);
  font-size: 12px;
  line-height: 1;
}
</style>
