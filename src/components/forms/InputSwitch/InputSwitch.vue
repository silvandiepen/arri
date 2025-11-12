<template>
  <div
    :class="[
      bemm(),
      bemm('', size),
      bemm('', variant),
      bemm('', { disabled: disabled })
    ]"
    :aria-label="ariaLabel"
    role="radiogroup"
  >
    <div
      v-for="option in options"
      :key="option.value"
      :class="bemm('option-wrapper')"
    >
      <button
        :class="bemm('option', ['',  modelValue === option.value ? 'active' : ''])"
        :disabled="disabled"
        @click="selectOption(option.value)"
        :aria-pressed="modelValue === option.value"
        :aria-label="`${option.label}${option.badge ? ` ${option.badge}` : ''}`"
      >
        <span :class="bemm('option-label')">{{ option.label }}</span>
        <span
          v-if="showBadge && option.badge"
          :class="bemm('badge', ['', modelValue == option.value ? 'active' : ''])"
          :style="badgeStyle(option.badgeColor)"
        >
          {{ option.badge }}
        </span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useBemm } from 'bemm'
import type { InputSwitchProps } from './InputSwitch.model'

const props = withDefaults(defineProps<InputSwitchProps>(), {
  disabled: false,
  size: 'medium',
  variant: 'default',
  showBadge: true
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const { bemm } = useBemm('input-switch')

const ariaLabel = computed(() => {
  return props.options.map(opt => opt.label).join(', ')
})

const badgeStyle = (color?: string) => {
  if (!color) return {}

  return {
    backgroundColor: color,
    color: getContrastColor(color)
  }
}

// Simple function to determine contrast color
const getContrastColor = (hexColor: string): string => {
  // Convert hex to RGB
  const hex = hexColor.replace('#', '')
  const r = parseInt(hex.substr(0, 2), 16)
  const g = parseInt(hex.substr(2, 2), 16)
  const b = parseInt(hex.substr(4, 2), 16)

  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255

  return luminance > 0.5 ? '#000000' : '#FFFFFF'
}

const selectOption = (value: string) => {
  if (!props.disabled) {
    emit('update:modelValue', value)
  }
}
</script>

<style lang="scss">
.input-switch {
  display: flex;
  align-items: center;
  gap: var(--space-s);

  &--small {
    gap: var(--space-xs);
  }

  &--large {
    gap: var(--space-m);
  }

  &--disabled {
    opacity: 0.5;
    pointer-events: none;
  }

  &__option-wrapper {
    position: relative;
  }

  &__option {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    padding: var(--space-s) var(--space-m);
    border: 2px solid var(--color-border);
    border-radius: var(--border-radius-l);
    background: var(--color-surface);
    color: var(--color-text);
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    position: relative;
    min-width: 80px;
    justify-content: center;

    &:hover:not(.input-switch__option--active):not(:disabled) {
      border-color: var(--color-primary);
      background: color-mix(in srgb, var(--color-primary) 5%, var(--color-surface));
    }

    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: 2px;
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }

    &--active {
      border-color: var(--color-primary);
      background: var(--color-primary);
      color: var(--color-primary-text);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .input-switch--small & {
      padding: var(--space-xs) var(--space-s);
      font-size: 0.875rem;
      min-width: 60px;
    }

    .input-switch--large & {
      padding: var(--space-m) var(--space-l);
      font-size: 1.125rem;
      min-width: 100px;
    }
  }

  &__option-label {
    position: relative;
    z-index: 1;
  }

  &__badge {
    position: absolute;
    top: -8px;
    right: -8px;
    padding: 2px 6px;
    border-radius: 10px;
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    background: var(--color-success);
    color: var(--color-success-text);
    z-index: 2;
    min-width: 20px;
    text-align: center;


    .input-switch--small & {
      top: -6px;
      right: -6px;
      padding: 1px 4px;
      font-size: 0.625rem;
      min-width: 16px;
    }

    .input-switch--large & {
      top: -10px;
      right: -10px;
      padding: 3px 8px;
      font-size: 0.75rem;
      min-width: 24px;
    }
  }

  // Variant styles
  &--pills {
    .input-switch__option {
      border-radius: 20px;
      padding: var(--space-s) var(--space-l);

      .input-switch--small & {
        border-radius: 16px;
        padding: var(--space-xs) var(--space-s);
      }

      .input-switch--large & {
        border-radius: 24px;
        padding: var(--space-m) var(--space-xl);
      }
    }
  }

  &--tabs {
    .input-switch__option {
      border: none;
      border-bottom: 2px solid var(--color-border);
      border-radius: 0;
      background: transparent;
      padding-bottom: var(--space-s);

      &:hover:not(.input-switch__option--active):not(:disabled) {
        border-bottom-color: var(--color-primary);
        background: transparent;
      }

      &--active {
        border-bottom-color: var(--color-primary);
        background: transparent;
        color: var(--color-primary);
        box-shadow: none;
      }
    }
  }
}
</style>
