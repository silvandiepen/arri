<template>
  <div :class="bemm()">
    <label v-if="label" :class="bemm('label')">
      {{ label }}
      <span v-if="required" :class="bemm('required')">*</span>
    </label>
    
    <div v-if="description" :class="bemm('description')">{{ description }}</div>
    
    <div :class="bemm('grid')">
      <button
        v-for="color in colors"
        :key="color"
        :class="bemm('color', ['', modelValue === color ? 'selected' : ''])"
        :style="{ backgroundColor: `var(--color-${color})`, color: `var(--color-${color}-text)` }"
        :aria-label="`Select ${color} color`"
        :aria-pressed="modelValue === color"
        type="button"
        :disabled="disabled"
        @click="selectColor(color)"
      >
        <Icon v-if="modelValue === color" :class="bemm('icon')" :name="Icons.CHECK_FAT" size="small" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useBemm } from 'bemm';
import Icon from '../../ui/Icon/Icon.vue';
import { Icons } from 'open-icon';
import type { ColorPickerProps } from './ColorPicker.model';
import { BaseColor } from '@/types/Colors'

const modelValue = defineModel<string>()

const baseColorNames = Object.keys(BaseColor).map(k => k.toLowerCase())

const props = withDefaults(defineProps<ColorPickerProps>(), {
  block: 'color-picker',
  colors: () => Object.keys(BaseColor).map(k => k.toLowerCase()),
  size: 'medium',
  label: '',
  inline: false,
  disabled: false,
  description: '',
  required: false
});

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
  touched: [event: Event]
}>()

const bemm = useBemm(props.block || 'color-picker');

const colors = computed(() => (props.colors && props.colors.length ? props.colors : baseColorNames))

const selectColor = (color: string) => {
  if (!props.disabled) {
    modelValue.value = color;
    emit('change', color);
  }
};
</script>

<style lang="scss">
.color-picker {
  --color-size: calc(2em * var(--sizing, 1));

  margin: var(--space-s) 0;

  &--x-small {
    --color-scale: 0.66;
  }

  &--small {
    --color-scale: 0.75;
  }

  &--medium {
    --color-scale: 1;
  }

  &--large {
    --color-scale: 1.2;
  }


  &__grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(var(--color-size), 1fr));
    gap: var(--space-xs);
    max-width: 100%;
  }

  &__color {
    position: relative;
    width: var(--color-size);
    height: var(--color-size);
    border: 2px solid transparent;
    border-radius: var(--border-radius);
    cursor: pointer;
    transition: all 0.2s ease;
    background-color: var(--color-gray);
    overflow: hidden;

    // Center the check icon
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-white);

    // Add subtle shadow for better visibility
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

    &:hover {
      transform: scale(1.1);
      border-color: var(--color-foreground);
    }

    &--selected {
      border-color: var(--color-foreground);
      transform: scale(1.05);

      &:hover {
        transform: scale(1.1);
      }
    }

    &__icon {
      font-size: 1.5em;
    }
  }

  // Responsive adjustments
  @media (max-width: 480px) {
    &__grid {
      grid-template-columns: repeat(auto-fit, minmax(35px, 1fr));
    }

    &__color {
      width: 35px;
      height: 35px;
    }
  }
}
</style>
