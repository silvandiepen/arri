<template>
  <div class="pill-select">
    <div class="pill-select__options">
      <button v-for="option in (options || [])" :key="String(option.value)"
        :class="['pill-select__option', { 'pill-select__option--active': modelValue === option.value }]"
        @click="updateValue(option.value)" @mouseenter="hoveredOption = option.value"
        @mouseleave="hoveredOption = null">
        {{ isTranslationKey(option.label) ? t(option.label, option.label) : option.label }}
      </button>
    </div>

    <!-- Tooltip for hovered option -->
    <div v-if="showTooltip && hoveredOptionData?.description && hoveredOption !== null" class="pill-select__tooltip">
      {{ isTranslationKey(hoveredOptionData?.description) ? t(hoveredOptionData.description,
        hoveredOptionData.description) : hoveredOptionData.description }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

interface PillOption {
  value: string | number | boolean
  label: string
  description?: string
}

interface Props {
  modelValue: string | number | boolean
  options: PillOption[]
  showTooltip?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showTooltip: true
})

const { t } = useI18n()

const emit = defineEmits<{
  'update:modelValue': [value: string | number | boolean]
}>()

const hoveredOption = ref<string | number | boolean | null>(null)

// Helper function to check if a string is a translation key (contains dots or matches known patterns)
const isTranslationKey = (text: string): boolean => {
  return text.includes('.') || text.includes('/')
}

const hoveredOptionData = computed(() => {
  return props.options?.find(option => option.value === hoveredOption.value)
})

const updateValue = (value: string | number | boolean) => {
  emit('update:modelValue', value)
}
</script>

<style lang="scss">
.pill-select {
  position: relative;
  display: inline-block;


  &__options {
    display: flex;
    flex-wrap: nowrap;
    padding: var(--space-xs);
    // background-color: var(--color-accent);
    border-radius: var(--border-radius-l);
    border: 2px solid color-mix(in srgb, var(--color-primary), transparent 75%);
    transition: border-color 0.2s var(--bezier);

    &:hover {
      border-color: var(--color-primary);
    }
  }

  &__option {
    font-weight: bold;
    padding: var(--space-xs) var(--space-s);
    background: transparent;
    border: 2px solid transparent;
    border-radius: 9999px;
    font-size: 0.875rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
    color: var(--text);
    position: relative;
    white-space: nowrap;
    min-width: 2.25em;

    &:hover {
      border-color: var(--color-primary);
    }

    &--active {
      background: var(--color-primary);
      border-color: var(--color-primary);
      color: var(--color-primary-text);

      &:hover {
        background: var(--color-primary);
        border-color: var(--color-primary);
      }
    }
  }

  &__tooltip {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 50%;
    transform: translateX(-50%);
    background: var(--text);
    color: var(--bg);
    padding: 0.5rem 0.75rem;
    border-radius: 6px;
    font-size: 0.75rem;
    white-space: nowrap;
    z-index: 1000;
    pointer-events: none;

    &::before {
      content: '';
      position: absolute;
      top: -4px;
      left: 50%;
      transform: translateX(-50%);
      width: 0;
      height: 0;
      border-left: 4px solid transparent;
      border-right: 4px solid transparent;
      border-bottom: 4px solid var(--text);
    }
  }
}
</style>
