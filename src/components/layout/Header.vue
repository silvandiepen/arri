<template>
  <header :class="bemm()">
    <div :class="bemm('container')">
      <router-link to="/" :class="bemm('logo')">
        <Logo :class="bemm('logo-image')"></Logo>
        <span :class="bemm('logo-text')">Wooff</span>
      </router-link>
      <nav :class="bemm('navigation')">
        <router-link :class="bemm('nav-link')" to="/">
          <span :class="bemm('link-text')">Overview</span>
        </router-link>
        <router-link :class="bemm('nav-link')" to="/about">
          <span :class="bemm('link-text')">About</span>
        </router-link>
      </nav>
      <div :class="bemm('actions')">
        <Button
          :class="bemm('colormode',['', modeIcon])"
          :variant="ButtonVariant.GHOST"
          :color="'primary'"
          :icon-only="true"
          :icon="modeIcon"
          @click="toggleMode"
        />
      </div>
    </div>
  </header>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useBemm } from "bemm";
import Logo from "@/components/Logo.vue";
import Button from "@/components/ui/Button/Button.vue";
import { Icons } from "open-icon";
import { ButtonVariant } from "../ui/Button";
import { useUi } from '@/utils';
const bemm = useBemm("header");

const { colorMode: mode, resolvedColorMode: resolved, toggleColorMode: toggle } = useUi();
const modeIcon = computed(() => {
  return resolved.value === 'dark' ? Icons.MOON01 : Icons.SUN;
});
function toggleMode() {
  // Toggle cycles light<->dark; if user was in system, adopt resolved then toggle
  if (mode.value === 'system') {
    mode.value = resolved.value;
  }
  toggle();
}
</script>

<style lang="scss">
.header {
  padding: var(--space);
  position: sticky;
  top: 0;
  z-index: 10;
  &__container {
    border-radius: var(--border-radius);
    padding: var(--space);
    display: flex;
    justify-content: space-between;
    background-color: color-mix(in srgb, var(--color-background), transparent 50%);
    backdrop-filter: blur(4px);
  }
  &__logo {
    display: block;
    color: currentColor;
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    text-decoration: none;
  }
  &__logo-text {
    font-size: 1.25em;
    font-weight: 900;
    transform:rotate(-2deg);
  }
  &__logo-image {
    display: block;
    width: 2em;
    color: var(--color-primary);
    height: 2em;
  }

  &__navigation {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
  }

  &__nav-link {
    color: currentColor;
    text-decoration: none;
    padding: var(--space-s) var(--space);
    border-radius: var(--border-radius);
    font-weight: 500;

    &.router-link-exact-active {
      background-color: color-mix(in srgb, var(--color-primary), transparent 25%);
      color: var(--color-primary-text);
    }
  }
  &__actions {
    display: flex;
    align-items: center;
  }

  &__colormode{
    transform: rotate(0deg);
    transition: .3s ease transform;
    &--sun {
      transform: rotate(180deg);
    }
    &:hover{
      --icon-fill: color-mix(in srgb, var(--color-primary), transparent 50%);
    }
  }
}
</style>
