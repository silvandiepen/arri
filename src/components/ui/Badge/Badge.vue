<template>
  <span :class="badgeClasses" :style="badgeStyles">
    <Icon v-if="icon" :name="icon" :class="bemm('icon')" />
    <span v-if="hasDefault" :class="bemm('text')"><slot /></span>
  </span>
</template>

<script setup lang="ts">
import { computed, useSlots } from "vue";
import { useBemm } from "bemm";
import { Icons } from "open-icon";
import type { Color } from "@/types";
import { Icon } from "@/components/ui/Icon";

interface Props {
  color?: Color;
  variant?: "solid" | "outline" | "ghost";
  size?: "small" | "medium";
  icon?: Icons;
  pill?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "solid",
  size: "small",
  pill: true,
});

const { bemm } = useBemm("badge");
const slots = useSlots();
const hasDefault = computed(() => !!slots.default);

const badgeClasses = computed(() =>
  bemm("", ["", props.size, props.variant, props.pill ? "pill" : "", props.color || ""])
);

const badgeStyles = computed(() => {
  const styles: Record<string, string> = {};

  if (props.color) {
    if (props.variant === "solid") {
      styles["background-color"] = `var(--color-${props.color})`;
      styles["color"] = `var(--color-${props.color}-text-wcag)`;
      styles["border-color"] = `var(--color-${props.color})`;
    } else if (props.variant === "outline") {
      styles["background-color"] = "transparent";
      styles["color"] = `var(--color-${props.color})`;
      styles["border-color"] = `var(--color-${props.color})`;
    } else if (props.variant === "ghost") {
      styles["background-color"] = "transparent";
      styles["color"] = `var(--color-${props.color})`;
      styles["border-color"] = "transparent";
    }
  }
  return styles;
});
</script>

<style lang="scss">
.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  font-weight: 600;
  border: 1px solid transparent;
  line-height: 1;
  padding: var(--space-xs) var(--space-s);
  font-size: inherit;

  &--small {
    border: 1px solid blue;
    font-size: 0.875em;
  }
  &--medium {
    font-size: 1em;
  }
  &--pill {
    border-radius: var(--border-radius-xl);
  }

  &__text {
    display: flex;
    align-items: center;
  }
  &__icon {
    line-height: 0;
    width: 1 em;
    height: 1em;
  }
}
</style>
