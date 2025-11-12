<template>
  <div :class="bemm('', { collapsed: isCollapsed })">
    <header :class="bemm('header')" @click="toggle">
      <h3 :class="bemm('title')">{{ title }}</h3>
      <div style="display: flex; align-items: center; gap: var(--space-s);">
        <Button
          v-if="showReset"
          size="small"
          variant="ghost"
          @click.stop="onReset"
          :title="resetTitle || `Reset ${title.toLowerCase()}`"
        >
          <Icon name="x" size="small" />
        </Button>
        <Icon :name="isCollapsed ? 'chevron-right' : 'chevron-down'" />
      </div>
    </header>
    <div :class="bemm('body')" v-show="!isCollapsed">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useBemm } from 'bemm'
import Button from '@/components/ui/Button/Button.vue'
import { Icon } from '@/components/ui/Icon'

interface Props {
  title: string
  collapsed?: boolean
  showReset?: boolean
  resetTitle?: string
}

const props = withDefaults(defineProps<Props>(), {
  collapsed: false,
  showReset: false
})

const emit = defineEmits<{
  reset: []
  toggle: [collapsed: boolean]
}>()

const { bemm } = useBemm('collapsible-panel')

const isCollapsed = ref(props.collapsed)

function toggle() {
  isCollapsed.value = !isCollapsed.value
  emit('toggle', isCollapsed.value)
}

function onReset() {
  emit('reset')
}
</script>

<style lang="scss">
.collapsible-panel {
  border: 1px solid color-mix(in srgb, var(--color-foreground), transparent 90%);
  border-radius: var(--border-radius);
  background: var(--color-background);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    padding: var(--space);
    border-bottom: 1px solid color-mix(in srgb, var(--color-foreground), transparent 92%);
    transition: all 0.2s ease;

    .collapsed & {
      border-bottom-color: transparent;
    }
  }

  &__title {
    font-weight: 600;
    color: var(--color-tertiary);
    margin: 0;
  }

  &__body {
    padding: var(--space);
    display: block;
  }
}
</style>