<template>
  <div :class="[bemm(), bemm('wrapper', [size, color, { disabled, error, focused: isFocused, checked: internalValue }] as any), props.class]">
    <label :class="bemm('label', [size, { disabled }] as any)">
      <input
        ref="inputRef"
        v-model="internalValue"
        type="checkbox"
        :disabled="disabled"
        :required="required"
        :class="bemm('input')"
        @change="handleChange"
        @focus="handleFocus"
        @blur="handleBlur"
      />
      
      <div :class="bemm('control', [size, { checked: internalValue, disabled, focused: isFocused }] as any)">
        <div :class="bemm('track', [size, color, { checked: internalValue, disabled }] as any)">
          <div :class="bemm('thumb', [size, { checked: internalValue, disabled }] as any)">
            <div v-if="showLabels" :class="bemm('thumb-label')">
              {{ internalValue ? labelOn : labelOff }}
            </div>
          </div>
          <div v-if="ripple && !disabled" :class="bemm('ripple')" />
        </div>
      </div>
      
      <div :class="bemm('content')">
        <span v-if="label" :class="bemm('text')">{{ label }}</span>
        <span v-if="required" :class="bemm('required')">*</span>
        <slot />
      </div>
    </label>
    
    <div v-if="description" :class="bemm('description')">
      {{ description }}
    </div>
    
    <div v-if="error && error.length" :class="bemm('errors')">
      <div v-for="err in Array.isArray(error) ? error : [error]" :key="err" :class="bemm('error')">
        {{ err }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useBemm } from 'bemm'
import type { ToggleProps } from './Toggle.model'

const props = withDefaults(defineProps<ToggleProps>(), {
  size: 'medium',
  color: 'primary',
  ripple: true,
  labelOn: 'ON',
  labelOff: 'OFF',
  showLabels: false
})

const modelValue = defineModel<boolean>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  change: [value: boolean]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}>()

const inputRef = ref<HTMLInputElement>()
const isFocused = ref(false)

// BEM helper
const bemm = useBemm('toggle')

const internalValue = computed({
  get: () => Boolean(modelValue.value),
  set: (value: boolean) => {
    modelValue.value = value
    emit('update:modelValue', value)
    emit('change', value)
  }
})

// No local class builders; using useBemm in template

// Event handlers
const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  internalValue.value = target.checked
}

const handleFocus = (event: FocusEvent) => {
  isFocused.value = true
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  isFocused.value = false
  emit('blur', event)
}
</script>

<style lang="scss">
// Global toggle CSS custom properties
:root {
  // Toggle sizing
  --toggle-width-small: 2.5rem;
  --toggle-height-small: 1.25rem;
  --toggle-width-medium: 3rem;
  --toggle-height-medium: 1.5rem;
  --toggle-width-large: 3.5rem;
  --toggle-height-large: 1.75rem;
  
  // Toggle thumb sizing
  --toggle-thumb-size-small: 0.75rem;
  --toggle-thumb-size-medium: 1rem;
  --toggle-thumb-size-large: 1.25rem;
  
  // Toggle colors
  --toggle-background: var(--color-accent, rgba(255, 255, 255, 0.2));
  --toggle-background-hover: var(--color-accent, rgba(255, 255, 255, 0.3));
  --toggle-background-checked: var(--color-primary, #3b82f6);
  --toggle-thumb-background: #ffffff;
  --toggle-thumb-border: var(--input-border);
  
  // Toggle color variants
  --toggle-primary-background: var(--color-primary, #3b82f6);
  --toggle-success-background: var(--color-success, #10b981);
  --toggle-warning-background: var(--color-warning, #f59e0b);
  --toggle-error-background: var(--color-error, #ef4444);
  --toggle-info-background: var(--color-info, #3b82f6);
  
  // Toggle transitions
  --toggle-transition: all 0.2s ease;
  --toggle-ripple-transition: all 0.3s ease;
}

.toggle {
  &__wrapper {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs, 0.25rem);
    
    &--disabled {
      opacity: 0.6;
      pointer-events: none;
    }
    
    &--error {
      .toggle__text {
        color: var(--input-error-color);
      }
    }
    
    &--focused {
      .toggle__track {
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--input-border-focus), transparent 80%);
      }
    }
  }

  &__label {
    display: flex;
    align-items: center;
    gap: var(--space-s, 0.75rem);
    cursor: pointer;
    user-select: none;
    
    &--disabled {
      cursor: not-allowed;
    }
  }

  &__input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
    
    &:focus-visible + .toggle__control .toggle__track {
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--input-border-focus), transparent 80%);
    }
  }

  &__control {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__track {
    position: relative;
    background: var(--toggle-background);
    border-radius: 100px;
    transition: var(--toggle-transition);
    cursor: pointer;
    
    &--small {
      width: var(--toggle-width-small);
      height: var(--toggle-height-small);
    }
    
    &--medium {
      width: var(--toggle-width-medium);
      height: var(--toggle-height-medium);
    }
    
    &--large {
      width: var(--toggle-width-large);
      height: var(--toggle-height-large);
    }
    
    &:hover:not(.toggle__track--disabled) {
      background: var(--toggle-background-hover);
    }
    
    &--checked {
      background: var(--toggle-background-checked);
      
      &.toggle__track--primary {
        background: var(--toggle-primary-background);
      }
      
      &.toggle__track--success {
        background: var(--toggle-success-background);
      }
      
      &.toggle__track--warning {
        background: var(--toggle-warning-background);
      }
      
      &.toggle__track--error {
        background: var(--toggle-error-background);
      }
      
      &.toggle__track--info {
        background: var(--toggle-info-background);
      }
    }
    
    &--disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  &__thumb {
    position: absolute;
    background: var(--toggle-thumb-background);
    border: 2px solid var(--toggle-thumb-border);
    border-radius: 50%;
    transition: var(--toggle-transition);
    display: flex;
    align-items: center;
    justify-content: center;
    top: 50%;
    transform: translateY(-50%);
    left: 2px;
    
    &--small {
      width: var(--toggle-thumb-size-small);
      height: var(--toggle-thumb-size-small);
    }
    
    &--medium {
      width: var(--toggle-thumb-size-medium);
      height: var(--toggle-thumb-size-medium);
    }
    
    &--large {
      width: var(--toggle-thumb-size-large);
      height: var(--toggle-thumb-size-large);
    }
    
    &--checked {
      left: calc(100% - var(--toggle-thumb-size-medium) - 2px);
      
      &.toggle__thumb--small {
        left: calc(100% - var(--toggle-thumb-size-small) - 2px);
      }
      
      &.toggle__thumb--large {
        left: calc(100% - var(--toggle-thumb-size-large) - 2px);
      }
    }
    
    &--disabled {
      opacity: 0.7;
    }
  }

  &__thumb-label {
    font-size: 0.625rem;
    font-weight: 600;
    color: var(--color-background, #000000);
    text-transform: uppercase;
    letter-spacing: 0.025em;
  }

  &__ripple {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: currentColor;
    opacity: 0;
    transform: translate(-50%, -50%) scale(0);
    transition: var(--toggle-ripple-transition);
    pointer-events: none;
    
    .toggle__track:hover & {
      opacity: 0.1;
      transform: translate(-50%, -50%) scale(1.5);
    }
  }

  &__content {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 0.125rem;
  }

  &__text {
    color: var(--input-foreground);
    font-size: var(--input-font-size);
    line-height: 1.4;
  }

  &__required {
    color: var(--input-error-color);
    margin-left: 0.125rem;
  }

  &__description {
    font-size: var(--input-description-font-size);
    color: var(--input-description-color);
    margin-left: calc(var(--toggle-width-medium) + var(--space-s, 0.75rem));
  }

  &__errors {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs, 0.25rem);
    margin-left: calc(var(--toggle-width-medium) + var(--space-s, 0.75rem));
  }

  &__error {
    font-size: var(--input-error-font-size);
    color: var(--input-error-color);
  }
}
</style>
