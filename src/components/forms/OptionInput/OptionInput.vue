<template>
  <div :class="[
    bemm(''),
    bemm('', size),
    bemm('', variant),
    { 'has-error': !!error, disabled, multi }
  ]">
    <label v-if="label" :class="bemm('label')">
      {{ label }}
      <span v-if="required" :class="bemm('required')">*</span>
    </label>
    
    <div :class="bemm('container')">
      <div
        v-for="option in options"
        :key="option.value"
        :class="[
          bemm('option'),
          { selected: isSelected(option.value), disabled: option.disabled || disabled }
        ]"
        @click="handleSelect(option)"
      >
        <input
          :type="multi ? 'checkbox' : 'radio'"
          :name="name"
          :value="option.value"
          :checked="isSelected(option.value)"
          :disabled="option.disabled || disabled"
          @change="handleSelect(option)"
          @focus="focusedOption = option.value"
          @blur="focusedOption = null"
        />
        
        <Icon v-if="option.icon" :name="option.icon" :class="bemm('icon')" />
        
        <span v-if="option.label" :class="bemm('text')">
          {{ option.label }}
        </span>
      </div>
    </div>
    
    <div v-if="error" :class="bemm('error')">
      {{ error }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useBemm } from 'bemm'
import Icon from '../../ui/Icon/Icon.vue'
import type { OptionInputProps, OptionInputEmits, OptionInputOption } from './OptionInput.model'

const props = withDefaults(defineProps<OptionInputProps>(), {
  multi: false,
  size: 'medium',
  variant: 'default',
  disabled: false,
  required: false
})

const emit = defineEmits<OptionInputEmits>()

const { bemm } = useBemm('option-input')
const focusedOption = ref<string | number | null>(null)

// Generate unique name for radio/checkbox grouping
const name = computed(() => `option-input-${Math.random().toString(36).slice(2)}`)

// Check if an option is selected
const isSelected = (value: string | number) => {
  if (props.multi) {
    return Array.isArray(props.modelValue) && props.modelValue.includes(value)
  }
  return props.modelValue === value
}

// Handle option selection
const handleSelect = (option: OptionInputOption) => {
  if (option.disabled || props.disabled) return

  let newValue: string | number | Array<string | number>

  if (props.multi) {
    // Handle multi-select (checkbox behavior)
    const currentValues = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    const index = currentValues.indexOf(option.value)
    
    if (index > -1) {
      // Remove value if already selected
      currentValues.splice(index, 1)
    } else {
      // Add value if not selected
      currentValues.push(option.value)
    }
    
    newValue = currentValues
  } else {
    // Handle single-select (radio behavior)
    newValue = option.value
  }

  emit('update:modelValue', newValue)
  emit('change', newValue)
}
</script>

<style lang="scss" scoped>
.option-input {
  --option-input-border: color-mix(in srgb, var(--color-foreground), transparent 85%);
  --option-input-background: var(--color-background);
  --option-input-text: var(--color-foreground);
  --option-input-selected-background: var(--color-primary);
  --option-input-selected-text: var(--color-primary-text, var(--color-light));
  --option-input-hover-background: color-mix(in srgb, var(--color-background), var(--color-primary) 10%);
  --option-input-disabled-opacity: 0.5;
  --option-input-error-border: var(--color-error);

  display: flex;
  flex-direction: column;
  gap: var(--space-s);

  &__label {
    font-weight: 500;
    font-size: 0.9rem;
    color: var(--option-input-text);
    margin-bottom: var(--space-xs);
  }

  &__required {
    color: var(--color-error);
    margin-left: var(--space-xs);
  }

  &__container {
    display: flex;
    gap: var(--space-s);
    flex-wrap: wrap;
  }

  &__option {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    padding: var(--space-s) var(--space-m);
    border: 1px solid var(--option-input-border);
    border-radius: var(--border-radius);
    background: var(--option-input-background);
    color: var(--option-input-text);
    cursor: pointer;
    transition: all 0.2s ease;
    user-select: none;

    &:hover:not(.disabled) {
      background: var(--option-input-hover-background);
      border-color: var(--color-primary);
    }

    &.selected {
      background: var(--option-input-selected-background);
      color: var(--option-input-selected-text);
      border-color: var(--color-primary);
    }

    &.disabled {
      opacity: var(--option-input-disabled-opacity);
      cursor: not-allowed;
    }

    // Hide the actual input
    input {
      position: absolute;
      opacity: 0;
      pointer-events: none;
    }
  }

  // Size variants
  &--small {
    .option-input__option {
      padding: var(--space-xs) var(--space-s);
      font-size: 0.85rem;
    }
  }

  &--large {
    .option-input__option {
      padding: var(--space-m) var(--space-l);
      font-size: 1.1rem;
    }
  }

  // Style variants
  &--pills {
    .option-input__option {
      border-radius: 999px;
    }
  }

  &--buttons {
    .option-input__option {
      padding: var(--space-s) var(--space-m);
      font-weight: 500;
      border-width: 2px;

      &:hover:not(.disabled) {
        transform: translateY(-1px);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }

      &.selected {
        box-shadow: 0 2px 12px rgba(var(--color-primary-rgb), 0.3);
      }
    }
  }

  // Error state
  &.has-error {
    .option-input__option {
      border-color: var(--option-input-error-border);

      &:hover:not(.disabled) {
        border-color: var(--color-error);
      }

      &.selected {
        border-color: var(--color-error);
        background: var(--color-error);
        color: var(--color-error-text);
      }
    }
  }

  &__icon {
    font-size: 1em;
    opacity: 0.8;
  }

  &__text {
    font-weight: 400;
    white-space: nowrap;
  }

  &__error {
    font-size: 0.8rem;
    color: var(--option-input-error-border);
    margin-top: var(--space-xs);
  }

  // Multi-select specific styles
  &.multi {
    .option-input__option.selected {
      .option-input__icon {
        opacity: 1;
      }
    }
  }

  // Focus styles
  .option-input__option:focus-within {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
}
</style>
