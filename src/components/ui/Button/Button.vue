<template>
  <component :is="tagElement" :type="tag === 'button' ? type : undefined" :class="buttonClasses" :style="buttonStyles"
    :disabled="disabled" :href="tag === 'a' ? href : undefined" @click="handleClick">
    <Icon v-if="icon" :class="bemm('icon')" :name="icon" />
    <span v-if="hasSlot('default')" :class="bemm('text')">
      <slot />
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { Color, } from '@/types'
import { ButtonVariant, ButtonSize } from "./Button.model";
import { useBemm } from 'bemm'
import { RouterLink } from 'vue-router'
import { Icons } from 'open-icon'
import { Icon } from '@/components/ui/Icon'

const bemm = useBemm('button')

interface Props {
  color?: Color
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  loading?: boolean
  icon?: Icons
  iconOnly?: boolean
  type?: 'button' | 'submit' | 'reset'
  tag?: 'button' | 'a' | 'router-link'
  href?: string
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  color: Color.PRIMARY,
  variant: ButtonVariant.SOLID,
  size: ButtonSize.MEDIUM,
  disabled: false,
  loading: false,
  iconOnly: false,
  type: 'button',
  tag: 'button',
  fullWidth: false
})

const tagElement = computed(() => {
  switch (props.tag) {
    case 'router-link':
      return RouterLink
    default:
      return props.tag
  }
})

const emit = defineEmits<{
  click: [event: Event]
}>()

const slots = useSlots()

const hasSlot = (slotName: string) => {
  return !!slots[slotName];
}

const buttonClasses = computed(() => bemm(
  '',
  [
    props.size,
    props.variant,
    props.variant === 'solid' ? props.color : '',
    props.disabled ? 'disabled' : '',
    props.loading ? 'loading' : '',
    props.fullWidth ? 'full-width' : '',
    props.iconOnly ? 'icon-only' : ''
  ]
))

const buttonStyles = computed(() => {
  const styles: Record<string, string> = {}

  if (props.variant === 'solid') {
    styles['background-color'] = `var(--color-${props.color})`
    styles['color'] = `var(--color-${props.color}-text-wcag)`
    styles['border-color'] = `var(--color-${props.color})`
  } else if (props.variant === 'outline') {
    styles['background-color'] = 'transparent'
    styles['color'] = `var(--color-${props.color})`
    styles['border-color'] = `var(--color-${props.color})`
  } else if (props.variant === 'ghost') {
    styles['background-color'] = 'transparent'
    styles['color'] = `var(--color-${props.color})`
    styles['border-color'] = 'transparent'
  }

  return styles
})

const handleClick = (event: Event) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>


<style lang="scss">
// Button BEMM
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-s);
  font-family: inherit;
  font-weight: 500;
  line-height: 1;
  text-decoration: none;
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
  white-space: nowrap;
  padding: var(--space-s) var(--space);
  border-radius: var(--border-radius-s);

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }

  &--icon-only {
    width: 2em;
    height: 2em;
    line-height: 2em;
    padding: 0;
    border: 1px solid red;
  }

  // Sizes
  &--small {
    font-size: .75em;
  }

  &--medium {
    font-size: 1em;
  }

  &--large {
    font-size: 1.25em;
    padding: var(--space) var(--space-l);
  }

  // Variants
  &--solid {
    &:hover:not(.button--disabled):not(.button--loading) {
      filter: brightness(1.1);
    }

    &:active:not(.button--disabled):not(.button--loading) {
      filter: brightness(0.95);
    }
  }

  &--outline {
    &:hover:not(.button--disabled):not(.button--loading) {
      background-color: var(--color-hover);
    }

    &:active:not(.button--disabled):not(.button--loading) {
      background-color: var(--color-active);
    }
  }

  &--ghost {
    &:hover:not(.button--disabled):not(.button--loading) {
      background-color: var(--color-hover);
    }

    &:active:not(.button--disabled):not(.button--loading) {
      background-color: var(--color-active);
    }
  }

  // States
  &--disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &--loading {
    cursor: wait;
  }

  &--full-width {
    width: 100%;
  }

  // Loading spinner
  &--loading::before {
    content: '';
    display: inline-block;
    width: 1em;
    height: 1em;
    border: 2px solid transparent;
    border-top-color: currentColor;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
