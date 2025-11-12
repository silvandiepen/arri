<template>
  <div class="input">

    <div :class="bemm('wrapper')">
      <label v-if="label" :for="inputId" :class="bemm('label')">
        {{ label }}
        <span v-if="required" :class="bemm('required')">*</span>
      </label>

      <div v-if="description" :class="bemm('description')">
        {{ description }}
      </div>

      <div :class="inputContainerClasses">
        <slot name="control" :id="inputId" :value="modelValue" :disabled="disabled" :handle-input="handleInput">
          <!-- Default input control -->
          <Icon v-if="prefixIcon" :name="prefixIcon" :class="bemm('icon',['','prefix'])" />

          <input
            v-bind="$attrs"
            v-model="modelValue"
            :class="inputClasses"
            :id="inputId"
            :type="type"
            :placeholder="placeholder"
            :disabled="disabled"
            :readonly="readonly"
            :required="required"
            @focus="handleFocus"
            @blur="handleBlur"
            @input="handleInput"
            @change="$emit('change', $event)"
          />

          <Icon v-if="suffixIcon" :name="suffixIcon" :class="bemm('icon',['','suffix'])" />

          <button v-if="clearable && modelValue" type="button" :class="bemm('clear')" @click="handleClear"
            :title="clearTitle">
            <Icon name="multiply" />
          </button>
        </slot>
      </div>
    </div>

    <div v-if="error && error.length" :class="bemm('errors')">
      <div v-for="err in error" :key="err" :class="bemm('error')">
        {{ err }}
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useId } from '@/utils/useId'
import { Icon } from '@/components/ui/Icon'
import type { BaseInputProps } from './BaseInput.model'
import { useBemm } from 'bemm'

const bemm = useBemm('input');

defineOptions({
  inheritAttrs: false
})

const props = withDefaults(defineProps<BaseInputProps>(), {
  type: 'text',
  size: 'medium',
  variant: 'default',
  clearTitle: 'Clear'
})

const inputId = useId('input')
const isFocused = ref(false)

const modelValue = defineModel<string>()

const emit = defineEmits<{
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  input: [event: Event]
  change: [event: Event]
  clear: []
  touched: [value: boolean]
}>()

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement | HTMLSelectElement
  modelValue.value = target.value
  emit('input', event)
}

const handleFocus = (event: FocusEvent) => {
  isFocused.value = true
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  isFocused.value = false
  emit('blur', event)
}

const inputContainerClasses = computed(() => [
  bemm('container',[
    '',
    props.size,
    props.variant,
    props.disabled ? 'disabled' : '',
    props.readonly ? 'readonly' : '',
    props.error && props.error.length ? 'error' : '',
    isFocused.value ? 'focused' : '',
    props.prefixIcon ? 'has-prefix' : '',
    props.suffixIcon ? 'has-suffix' : '',
    (props.clearable && modelValue.value) ? 'has-clear' : ''
  ])
])

const inputClasses = computed(() => [
  'input__control',
  `input--${props.size}`,
  `input--${props.variant}`
])

const handleClear = () => {
  modelValue.value = ''
  emit('clear')
}
</script>

<style lang="scss">
// Global form input CSS custom properties
:root {
  // Input sizing
  --input-height-small: 2rem;
  --input-height-medium: 2.5rem;
  --input-height-large: 3rem;

  // Input padding
  --input-padding-small: 0.5rem;
  --input-padding-medium: 0.75rem;
  --input-padding-large: 1rem;
  --input-padding: var(--input-padding-medium);

  // Input typography
  --input-font-size-small: 0.75rem;
  --input-font-size-medium: 0.875rem;
  --input-font-size-large: 1rem;
  --input-font-weight: 400;

  // Input colors
  --input-background: var(--color-background, #000000);
  --input-foreground: var(--color-foreground, #ffffff);
  --input-border: rgba(127,127,127, 0.2);
  --input-border-hover: rgba(127,127,127, 0.3);
  --input-border-focus: var(--color-primary, #3b82f6);
  --input-border-error: var(--color-error, #ef4444);
  --input-placeholder: var(--color-text-secondary, rgba(255, 255, 255, 0.5));

  // Input states
  --input-background-disabled: var(--color-accent, rgba(255, 255, 255, 0.05));
  --input-background-readonly: var(--color-accent, rgba(255, 255, 255, 0.05));
  --input-foreground-disabled: var(--color-text-secondary, rgba(255, 255, 255, 0.5));

  // Input border radius
  --input-radius: 0.5rem;
  --input-radius-small: 0.25rem;
  --input-radius-large: 0.75rem;

  // Focus ring
  --input-focus-ring: 0 0 0 2px color-mix(in srgb, var(--input-border-focus), transparent 80%);
  --input-focus-ring-error: 0 0 0 2px color-mix(in srgb, var(--input-border-error), transparent 80%);

  // Icon sizing and colors
  --input-icon-size: 1.2em;
  --input-icon-color: var(--color-text-secondary, rgba(255, 255, 255, 0.5));
  --input-icon-hover: var(--input-foreground);

  // Label and helper text
  --input-label-color: var(--input-foreground);
  --input-label-font-size: 0.875rem;
  --input-label-font-weight: 500;
  --input-description-color: var(--color-text-secondary, rgba(255, 255, 255, 0.7));
  --input-description-font-size: 0.75rem;
  --input-error-color: var(--input-border-error);
  --input-error-font-size: 0.75rem;

  // Transitions
  --input-transition: all 0.2s ease;
}

.input {
  &__wrapper {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs, 0.25rem);
  }

  &__label {
    font-size: var(--input-label-font-size);
    font-weight: var(--input-label-font-weight);
    color: var(--input-label-color);
    display: block;
  }

  &__required {
    color: var(--input-error-color);
    margin-left: 0.125rem;
  }

  &__description {
    font-size: var(--input-description-font-size);
    color: var(--input-description-color);
  }

  &__container {
    position: relative;
    display: flex;
    align-items: center;
    background: var(--input-background);
    border: 1px solid var(--input-border);
    border-radius: var(--input-radius);
    transition: var(--input-transition);
    height: var(--input-height);
    color: var(--input-foreground);
    font-size: var(--input-font-size);
    font-weight: var(--input-font-weight);

    // Size variants
    &--small {
      --input-height: var(--input-height-small);
      --input-padding: var(--input-padding-small);
      --input-font-size: var(--input-font-size-small);
      --input-radius: var(--input-radius-small);
    }

    &--medium {
      --input-height: var(--input-height-medium);
      --input-padding: var(--input-padding-medium);
      --input-font-size: var(--input-font-size-medium);
    }

    &--large {
      --input-height: var(--input-height-large);
      --input-padding: var(--input-padding-large);
      --input-font-size: var(--input-font-size-large);
      --input-radius: var(--input-radius-large);
    }

    // State modifiers
    &--disabled {
      opacity: 0.6;
      pointer-events: none;
      background: var(--input-background-disabled);
    }

    &--error {
      border-color: var(--input-border-error);
    }

    &--focused {
      border-color: var(--input-border-focus);
      box-shadow: var(--input-focus-ring);
    }

    &--ghost {
      background: transparent;
      border-color: transparent;

      &:hover:not(.input__container--disabled):not(.input__container--focused) {
        border-color: var(--input-border-hover);
      }

      &.input__container--focused {
        background: var(--input-background);
        border-color: var(--input-border-focus);
      }
    }

    // Icon modifiers
    &--has-prefix .input__control {
      padding-left: calc(var(--input-padding) * 2.5);
    }

    &--has-suffix .input__control,
    &--has-clear .input__control {
      padding-right: calc(var(--input-padding) * 2.5);
    }

    // Hover state
    &:hover:not(.input__container--disabled):not(.input__container--focused) {
      border-color: var(--input-border-hover);
    }
  }

  &__control {
    width: 100%;
    height: 100%;
    padding: 0 var(--input-padding);
    background: transparent;
    border: none;
    color: inherit;
    font-size: inherit;
    font-weight: inherit;
    outline: none;

    &::placeholder {
      color: var(--input-placeholder);
    }

    &[type="search"] {
      -webkit-appearance: none;
      -moz-appearance: none;
      appearance: none;

      &::-webkit-search-cancel-button,
      &::-webkit-search-decoration {
        display: none;
      }
    }
  }

  &__icon {
    position: absolute;
    color: var(--input-icon-color);
    pointer-events: none;
    font-size: var(--input-icon-size);

    &--prefix {
      left: var(--input-padding);
    }

    &--suffix {
      right: var(--input-padding);
    }
  }

  &__clear {
    position: absolute;
    right: var(--input-padding);
    background: none;
    border: none;
    color: var(--input-icon-color);
    cursor: pointer;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: var(--input-transition);

    &:hover {
      color: var(--input-icon-hover);
    }
  }

  &__errors {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs, 0.25rem);
  }

  &__error {
    font-size: var(--input-error-font-size);
    color: var(--input-error-color);
  }
}
</style>
