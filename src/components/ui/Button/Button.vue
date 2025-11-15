<template>
  <component
    :is="tagElement"
    :type="tag === 'button' ? type : undefined"
    :class="buttonClasses"
    :style="buttonStyles"
    :disabled="disabled"
    :href="tag === 'a' ? href : undefined"
    @click="handleClick"
  >
    <span :class="bemm('container')">
      <Icon v-if="icon" :class="bemm('icon')" :name="icon" />
      <span v-if="hasSlot('default')" :class="bemm('text')">
        <slot />
      </span>
      <Tooltip v-if="tooltip">{{ tooltip }}</Tooltip>
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed, useSlots } from "vue";
import { ButtonColor, ButtonVariant, ButtonSize } from "./Button.model";
import { useBemm } from "bemm";
import { RouterLink } from "vue-router";
import { Icon, Icons } from "@/components/ui/Icon";
import Tooltip from "@/components/feedback/Tooltip/Tooltip.vue";

const bemm = useBemm("button");

interface Props {
  color?: ButtonColor;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: Icons;
  iconOnly?: boolean;
  type?: "button" | "submit" | "reset";
  tag?: "button" | "a" | "router-link";
  href?: string;
  fullWidth?: boolean;
  tooltip?: string;
}

const props = withDefaults(defineProps<Props>(), {
  color: undefined,
  variant: ButtonVariant.SOLID,
  size: ButtonSize.MEDIUM,
  disabled: false,
  loading: false,
  iconOnly: false,
  type: "button",
  tag: "button",
  fullWidth: false,
  tooltip: "",
});

const tagElement = computed(() => {
  switch (props.tag) {
    case "router-link":
      return RouterLink;
    default:
      return props.tag;
  }
});

const emit = defineEmits<{
  click: [event: Event];
}>();

const slots = useSlots();

const hasSlot = (slotName: string) => {
  return !!slots[slotName];
};

const buttonClasses = computed(() =>
  bemm("", [
    "",
    props.size,
    props.variant,
    props.disabled ? "disabled" : "",
    props.loading ? "loading" : "",
    props.fullWidth ? "full-width" : "",
    props.iconOnly ? "icon-only" : "",
  ])
);

const buttonStyles = computed(() => {
  const styles: Record<string, string> = {};

  if (props.color) {
    styles["--int-button-color"] = `var(--color-${props.color})`;
    styles["--int-button-text"] = `var(--color-${props.color}-text)`;
  } else {
    styles["--int-button-color"] = `var(--color-foreground)`;
    styles["--int-button-text"] = `var(--color-background)`;
  }

  return styles;
});

const handleClick = (event: Event) => {
  if (!props.disabled && !props.loading) {
    emit("click", event);
  }
};
</script>

<style lang="scss">
// Button BEMM
.button {
  background-color: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
  white-space: nowrap;

  &__container {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-s);
    padding: var(--space-s) var(--space);
    border-radius: var(--border-radius-s);
    color: var(--button-text, var(--int-button-text));
    background-color: var(--button-color, var(--int-button-color));
  }

  &__text {
    font-family: inherit;
    font-weight: 500;
    line-height: 1;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: var(--space-s);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }

  &--icon-only .button__container {
    width: 2em;
    height: 2em;
    line-height: 2em;
    padding: 0;
  }

  // Sizes
  &--small {
    font-size: 0.75em;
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
    .button__container {
      background-color: transparent;
      border: 1px solid
        color-mix(in srgb, var(--button-color, var(--int-button-color)), transparent 50%);
      color: var(--button-color, var(--int-button-color));
    }
    &:hover {
      .button__container {
        border: 1px solid
          color-mix(in srgb, var(--button-color, var(--int-button-color)), transparent 0%);
        color: var(--button-color, var(--int-button-color));
      }
    }

    &:hover:not(.button--disabled):not(.button--loading) {
      background-color: var(--color-hover);
    }

    &:active:not(.button--disabled):not(.button--loading) {
      background-color: var(--color-active);
    }
  }

  &--ghost .button__container {
    background-color: transparent;

    color: var(--button-color, var(--int-button-text));

    &:active:not(.button--disabled):not(.button--loading),
    &:hover:not(.button--disabled):not(.button--loading) {
      background-color: color-mix(
        in srgb,
        var(--button-color, var(--int-button-color)),
        transparent 85%
      );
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
    content: "";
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
