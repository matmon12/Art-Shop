<template>
  <div :class="containerKls" @mouseenter="onMouseEnter" @mouseleave="onMouseLeave">
    <!-- prepend -->
    <div v-if="$slots.prepend" class="input-group__prepend">
      <slot name="prepend" />
    </div>

    <div :class="wrapperKls" @mousedown.prevent="focus">
      <!-- prefix -->
      <span v-if="$slots.prefix || prefixIcon" class="input__prefix">
        <div class="input__prefix-inner">
          <slot name="prefix">
            <AppIcon v-if="prefixIcon" class="input__icon">
              <component :is="prefixIcon" />
            </AppIcon>
          </slot>
        </div>
      </span>

      <input
        ref="inputRef"
        class="input__inner"
        v-bind="attrs"
        :disabled="disabled"
        :type="showPassword ? (passwordVisible ? 'text' : 'password') : attrs.type"
        @input="onInput"
        @change="onChange"
      />

      <!-- suffix -->
      <span v-if="suffixVisible" class="input__suffix">
        <span class="input__suffix-inner">
          <template v-if="!showClear || !showPwdVisible || !isWordLimitVisible">
            <slot name="suffix">
              <AppIcon v-if="suffixIcon" class="input__icon">
                <component :is="suffixIcon" />
              </AppIcon>
            </slot>
          </template>
          <AppIcon v-if="showClear" class="input__icon input__clear" @click="clear">
            <component :is="clearIcon"></component>
          </AppIcon>
          <AppIcon
            v-if="showPwdVisible"
            class="input__icon input__password"
            @click="togglePasswordVisible"
          >
            <component :is="passwordIcon"></component>
          </AppIcon>
          <span v-if="isWordLimitVisible" class="input__count">
            <span class="input__count-inner"> {{ textLength }} / {{ attrs.maxlength }} </span>
          </span>
        </span>
      </span>
    </div>

    <!-- append -->
    <div v-if="$slots.append" class="input-group__append">
      <slot name="append" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { InputHTMLAttributes } from 'vue'
import { InputClasses, InputEmits, InputProps, AllowedInputHTMLAttributes } from './types'
import { isNil } from 'lodash'
import MonoIconsClose from '~icons/mono-icons/close?width=20px&height=20px'
import PhEyeSlash from '~icons/ph/eye-slash?width=20px&height=20px'
import PhEye from '~icons/ph/eye?width=20px&height=20px'

const inputRef = shallowRef<HTMLInputElement>()
const passwordVisible = ref(false)
const isHovering = ref(false)

const attrs = useAttrs() as InputHTMLAttributes
const slots = useSlots()
const { focused } = useFocus(inputRef)

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<InputProps>(), {
  variant: 'outlined',
  clearIcon: () => MonoIconsClose,
})
const props = _props as Omit<typeof _props, keyof AllowedInputHTMLAttributes>
const emits = defineEmits<InputEmits>()

const nativeInputValue = computed<string>(() =>
  isNil(props.modelValue) ? '' : String(props.modelValue),
)

const textLength = computed<number>(() => nativeInputValue.value.length)
const passwordIcon = computed<Component>(() => (passwordVisible.value ? PhEye : PhEyeSlash))

// visible
const showClear = computed(
  () =>
    props.clearable &&
    !props.disabled &&
    !!nativeInputValue.value &&
    (focused.value || isHovering.value),
)

const showPwdVisible = computed(
  () => props.showPassword && !props.disabled && !!nativeInputValue.value,
)

const isWordLimitVisible = computed<boolean>(
  () =>
    props.showWordLimit &&
    !!attrs.maxlength &&
    !props.disabled &&
    inputRef.value?.type === 'text' &&
    !props.showPassword,
)

const suffixVisible = computed<boolean>(
  () =>
    !!slots.suffix ||
    !!props.suffixIcon ||
    showClear.value ||
    showPwdVisible.value ||
    isWordLimitVisible.value,
)

const inputExceed = computed(
  () => !!isWordLimitVisible.value && textLength.value > Number(attrs.maxlength),
)

// classes
const containerKls = computed<InputClasses>(() => [
  'input',
  {
    'is--filled': props.variant === 'filled',
    'input--sm': props.size === 'sm',
    'input--lg': props.size === 'lg',
    'is--invalid': props.invalid,
    'is--disabled': props.disabled,
    'is--exceed': inputExceed.value,
    'input-group': !!slots.prepend || !!slots.append,
    'input-group--prepend': !!slots.prepend,
    'input-group--append': !!slots.append,
    'input--prefix': !!slots.prefix || !!props.prefixIcon,
    'input--suffix': suffixVisible.value,
    'input-hidden': attrs.type === 'hidden',
  },
])

const wrapperKls = computed<InputClasses>(() => [
  'input__wrapper',
  {
    'is--focus': focused.value,
  },
])

// events
const onInput = async (event: Event) => {
  let { value } = event.target as HTMLInputElement

  if (props.formatter && props.parser) {
    value = props.parser(value)
  }

  emits('update:modelValue', value)
  emits('input', value)

  // setup the value for saving formatting if value is empty ('')
  await nextTick()
  setNativeInputValue()
}

const onChange = (event: Event) => {
  let { value } = event.target as HTMLInputElement

  if (props.formatter && props.parser) {
    value = props.parser(value)
  }
  emits('change', value)
}

const onMouseEnter = (e: MouseEvent) => {
  isHovering.value = true
  emits('mouseenter', e)
}

const onMouseLeave = (e: MouseEvent) => {
  isHovering.value = false
  emits('mouseleave', e)
}

const clear = () => {
  emits('update:modelValue', '')
  emits('change', '')
  emits('clear')
  emits('input', '')
}

const togglePasswordVisible = () => {
  passwordVisible.value = !passwordVisible.value
}

const focus = () => (focused.value = true)
const blur = () => (focused.value = false)

/**
 * Устанавливает значение элемента input.
 * Если указан форматтер, то используется отформатированное значение.
 */
const setNativeInputValue = () => {
  const formattedValue = props.formatter?.(nativeInputValue.value) ?? nativeInputValue.value
  if (!inputRef.value || inputRef.value.value === formattedValue) return
  inputRef.value.value = formattedValue
}

watch(
  () => nativeInputValue.value,
  () => setNativeInputValue(),
)

onMounted(() => {
  setNativeInputValue()
})

defineExpose({ focus, blur })
</script>

<style scoped lang="scss">
.input {
  font-size: 0.875rem;
  display: inline-flex;
  flex-grow: 1;
  line-height: 1.5rem;

  &.is--invalid {
    & .input__wrapper {
      border-color: var(--input-invalid-border-color);
    }
    & .input__inner {
      &::placeholder {
        color: var(--input-invalid-placeholder-color);
      }
    }
  }

  &.is--filled {
    & .input__wrapper {
      background-color: var(--input-filled-background);
      border-color: var(--input-filled-background);
    }
    &.is--disabled .input__wrapper {
      border-color: var(--input-disabled-background);
    }
    &:not(.is--disabled) .input__wrapper {
      &:hover {
        border-color: var(--input-hover-border-color);
      }

      &.is--focus {
        border-color: var(--input-focus-border-color);
      }
    }
    & .input-group__prepend,
    .input-group__append {
      background-color: var(--input-filled-group-background);
      border: none;
    }
  }

  &.is--disabled {
    & .input__wrapper {
      cursor: not-allowed;
      background-color: var(--input-disabled-background);
      border-color: var(--input-border-color);
    }
    & .input__inner {
      cursor: not-allowed;
      color: var(--input-disabled-color);
      &::placeholder {
        color: var(--input-placeholder-color);
      }
    }
    & .input__prefix,
    .input__suffix {
      color: var(--input-disabled-color);
    }
  }

  &.input--sm {
    font-size: 0.875rem;
    & .input__wrapper {
      padding-block: 0.375rem;
      padding-inline: 0.625rem;
    }
  }

  &.input--lg {
    font-size: 1.125rem;
    & .input__wrapper {
      padding-block: 0.625rem;
      padding-inline: 0.875rem;
    }
  }
}

.input__wrapper {
  display: inline-flex;
  flex-grow: 1;
  justify-content: center;
  align-items: center;
  padding-block: 0.5rem;
  padding-inline: 0.75rem;
  background-color: var(--input-background);
  border-radius: var(--border-radius-xl);
  cursor: text;
  transition: border-color 0.3s;
  border: 1px solid var(--input-border-color);

  &:hover {
    border-color: var(--input-hover-border-color);
  }

  &.is--focus {
    border-color: var(--input-focus-border-color);
  }
}

.input__inner {
  width: 100%;
  flex-grow: 1;
  color: var(--input-color);
  font-size: inherit;
  height: 100%;

  &::placeholder {
    color: var(--input-placeholder-color);
  }
}

.input__suffix {
  display: inline-flex;
  white-space: nowrap;
  flex-shrink: 0;
  height: 100%;
  color: var(--input-icon-color);
  padding-left: 8px;

  &-inner {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
}

.input__prefix {
  display: inline-flex;
  white-space: nowrap;
  flex-shrink: 0;
  height: 100%;
  color: var(--input-icon-color);
  padding-right: 8px;

  &-inner {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
}

.input__icon {
  transition: all 0.3s;
}

.input__clear {
  cursor: pointer;
}

.input__password {
  cursor: pointer;
}

.input__count {
  height: 100%;
  display: inline-flex;
  align-items: center;

  &-inner {
    color: inherit;
    line-height: normal;
    font-size: 12px;
    transition: color 0.3s;
  }
}

.input-group {
  align-items: stretch;
}

.input-group__prepend,
.input-group__append {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--border-radius-md);
  min-height: 100%;
  padding: 0 1rem;
  white-space: nowrap;
  background-color: var(--input-group-background);
  color: var(--input-group-color);
  overflow: hidden;
}

.input-group__prepend {
  border: 1px solid var(--input-border-color);
  border-right: 0;
  border-bottom-right-radius: 0;
  border-top-right-radius: 0;
}

.input-group__append {
  border: 1px solid var(--input-border-color);
  border-left: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
}

.input-group--prepend > .input__wrapper {
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
}

.input-group--append > .input__wrapper {
  border-bottom-right-radius: 0;
  border-top-right-radius: 0;
}
</style>
