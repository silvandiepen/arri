<template>
  <div :class="bemm()">
    <div :class="bemm('bulbs-container')">
      <div v-for="(color, index) in colors" :key="index" :class="bemm('bulb')">
        <button :class="bemm('color-bulb')" :style="{ backgroundColor: color }" type="button" :disabled="disabled"
          @click="openColorPicker(index)">
        </button>
        <button :class="bemm('remove-btn')" type="button" :disabled="disabled" @click="removeColor(index)"
          :aria-label="removeLabel(index)">
          <Icon name="close" size="small" />
        </button>
      </div>

      <ContextPanel :config="contextPanelConfig">
        <button :class="bemm('add-btn')" type="button" :disabled="disabled" :aria-label="addLabel">
          <Icon name="plus" size="small" />
          <Tooltip>{{ description }}</Tooltip>
        </button>

        <template #content>
          <div :class="bemm('color-picker-content')">
            <div :class="bemm('color-presets')">
              <button v-for="color in presetColors" :key="color"
                :class="bemm('color-preset', ['', colors.includes(color) ? 'selected' : ''])"
                :style="{ backgroundColor: color }" type="button" @click="addPresetColor(color)"
                :aria-label="`Select color ${color}`">
              </button>
            </div>

            <div :class="bemm('custom-color')">
              <label :class="bemm('color-input-label')">
                {{ $t('generate.customColor', 'Custom Color') }}
              </label>
              <div :class="bemm('color-input-wrapper')">
                <input ref="colorInput" type="color" :class="bemm('color-input')" @input="updateCustomColor" />
                <input v-model="customColor" type="text" :class="bemm('color-hex')" placeholder="#FFFFFF"
                  @input="updateCustomColor" />
                <button
                  :class="bemm('add-custom-btn')"
                  type="button"
                  :disabled="!isValidCustomColor || colors.length >= maxColors || colors.includes(customColor)"
                  @click="addCustomColor"
                  :aria-label="`Add custom color ${customColor}`"
                >
                  <Icon name="plus" size="small" />
                </button>
              </div>
            </div>
          </div>
        </template>
      </ContextPanel>
    </div>

    <!-- Mobile Tooltip -->
    <div v-if="description && isMobile" :class="bemm('mobile-tooltip')">
      {{ description }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useBemm } from 'bemm';
import { useI18n } from 'vue-i18n';
import Icon from '../../ui/Icon/Icon.vue';
import Tooltip from '../../feedback/Tooltip/Tooltip.vue';
import ContextPanel from '../../feedback/ContextMenu/ContextPanel.vue';
import { ContextPanelPosition, ContextPanelClickMode } from '../../feedback/ContextMenu/ContextPanel.model';

interface ColorBulbsProps {
  block?: string;
  label?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  maxColors?: number;
}

const props = withDefaults(defineProps<ColorBulbsProps>(), {
  block: 'color-bulbs',
  maxColors: 4,
  label: '',
  description: '',
  required: false,
  disabled: false
});

const { t } = useI18n()
const colors = defineModel<string[]>({ required: true })

const emit = defineEmits<{
  'update:modelValue': [value: string[]]
}>();

const bemm = useBemm(props.block || 'color-bulbs')
const colorInput = ref<HTMLInputElement>()
const customColor = ref('#FFFFFF')
const editingIndex = ref<number>(-1)

// Preset colors
const presetColors = [
  // --- Grayscale ---
  '#FFFFFF', // White
  '#F5F5F5', // Light Gray
  '#CCCCCC', // Gray
  '#999999', // Medium Gray
  '#666666', // Dark Gray
  '#000000', // Black

  // --- Reds ---
  '#FFCDD2', // Light Red
  '#F44336', // Red
  '#D32F2F', // Dark Red
  '#B71C1C', // Deep Red

  // --- Oranges ---
  '#FFE0B2', // Light Orange
  '#FF9800', // Orange
  '#F57C00', // Dark Orange
  '#E65100', // Deep Orange

  // --- Yellows ---
  '#FFF9C4', // Light Yellow
  '#FFEB3B', // Yellow
  '#FBC02D', // Dark Yellow
  '#F57F17', // Deep Yellow

  // --- Greens ---
  '#C8E6C9', // Light Green
  '#4CAF50', // Green
  '#388E3C', // Dark Green
  '#1B5E20', // Deep Green

  // --- Cyans / Teals ---
  '#B2EBF2', // Light Cyan
  '#00BCD4', // Cyan
  '#0097A7', // Dark Cyan
  '#006064', // Deep Teal

  // --- Blues ---
  '#BBDEFB', // Light Blue
  '#2196F3', // Blue
  '#1976D2', // Dark Blue
  '#0D47A1', // Deep Blue

  // --- Purples ---
  '#E1BEE7', // Light Purple
  '#9C27B0', // Purple
  '#7B1FA2', // Dark Purple
  '#4A148C', // Deep Purple

  // --- Pinks ---
  '#F8BBD0', // Light Pink
  '#E91E63', // Pink
  '#C2185B', // Dark Pink
  '#880E4F', // Deep Pink

  // --- Browns ---
  '#D7CCC8', // Light Brown
  '#795548', // Brown
  '#5D4037', // Dark Brown
  '#3E2723', // Deep Brown

  // --- Neutrals / Others ---
  '#ECEFF1', // Cool Gray
  '#CFD8DC', // Blue Gray
  '#B0BEC5', // Medium Blue Gray
  '#607D8B'  // Dark Blue Gray
];

// Computed properties
const removeLabel = (index: number) => `Remove color ${index + 1}`
const addLabel = computed(() => `Add ${props.label}`)
const isMobile = computed(() => {
  if (typeof window === 'undefined') return false
  return window.innerWidth <= 480
})

const isValidCustomColor = computed(() => {
  return customColor.value.match(/^#[0-9A-F]{6}$/i)
})

// Context panel configuration
const contextPanelConfig = computed(() => ({
  id: `color-bulbs-${props.label?.replace(/\s+/g, '-').toLowerCase() || 'default'}`,
  position: ContextPanelPosition.BOTTOM_CENTER,
  clickMode: ContextPanelClickMode.SHORT,
  menu: [],
  vibrate: true,
  disabled: props.disabled || colors.value.length >= props.maxColors,
  size: 'medium' as const
}))

const openColorPicker = (index: number) => {
  editingIndex.value = index
  colorInput.value?.click()
}

const handleColorInput = (event: Event) => {
  const input = event.target as HTMLInputElement
  const color = input.value

  if (editingIndex.value === -1) {
    // Add new color
    if (colors.value.length < props.maxColors && !colors.value.includes(color)) {
      colors.value.push(color)
    }
  } else {
    // Update existing color
    updateColor(editingIndex.value, color)
  }

  // Reset for next use
  input.value = '#FFFFFF'
  editingIndex.value = -1
}

const addPresetColor = (color: string) => {
  if (colors.value.length < props.maxColors && !colors.value.includes(color)) {
    colors.value.push(color)
  }
}

const updateCustomColor = (event: Event) => {
  const input = event.target as HTMLInputElement
  customColor.value = input.value
}

const addCustomColor = () => {
  if (customColor.value.match(/^#[0-9A-F]{6}$/i)) {
    if (colors.value.length < props.maxColors && !colors.value.includes(customColor.value)) {
      colors.value.push(customColor.value)
    }
    customColor.value = '#FFFFFF'
  }
}

const updateColor = (index: number, color: string) => {
  if (index >= 0 && index < colors.value.length) {
    colors.value[index] = color
  }
}

const removeColor = (index: number) => {
  colors.value.splice(index, 1)
}
</script>

<style lang="scss">
.color-bulbs {

  --bulb-size: var(--space-l);

  margin: var(--space-s) 0;

  &__bulbs-container {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-s);
    align-items: center;
  }

  &__bulb {
    position: relative;
    display: inline-flex;
    align-items: center;
     &+&{
      margin-left: calc(var(--space) * -1);
     }
  }

  &__color-bulb {
    width: var(--bulb-size);
    height: var(--bulb-size);
    border-radius: 50%;
    border: 2px solid var(--color-accent);
    cursor: pointer;
    transition: all 0.2s ease;
    position: relative;
    overflow: hidden;

    &:hover {
      transform: scale(1.1);
      border-color: var(--color-foreground);
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  &__remove-btn {
    position: absolute;
    top: -4px;
    right: -4px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--color-error);
    color: var(--color-white);
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 1;
    }
  }

  &__bulb:hover &__remove-btn {
    opacity: 1;
  }

  &__add-btn {
    width: var(--bulb-size);
    height: var(--bulb-size);
    border-radius: 50%;
    border: 2px dashed var(--border);
    background: var(--bg);
    color: var(--text-secondary);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;

    &:hover {
      border-color: var(--color-foreground);
      color: var(--color-foreground);
      background: var(--bg-hover);
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  &__color-picker-content {
    padding: var(--space);
    min-width: 280px;
  }

  &__color-presets {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs);
    margin-bottom: var(--space);
  }

  &__color-preset {
    width: var(--bulb-size);
    height: var(--bulb-size);
    border-radius: var(--border-radius);
    border: 2px solid var(--border);
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      transform: scale(1.1);
      border-color: var(--color-foreground);
    }

    &--selected {
      border-color: var(--color-primary);
      transform: scale(1.1);
    }
  }

  &__custom-color {
    border-top: 1px solid var(--border);
    padding-top: var(--space);
  }

  &__color-input-label {
    display: block;
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--text);
    margin-bottom: var(--space-xs);
  }

  &__color-input-wrapper {
    display: flex;
    gap: var(--space-s);
    align-items: center;
  }

  &__color-input {
    width: 60px;
    height: var(--bulb-size);
    border: 2px solid var(--border);
    border-radius: var(--border-radius);
    cursor: pointer;
    padding: 0;

    &::-webkit-color-swatch-wrapper {
      padding: 0;
    }

    &::-webkit-color-swatch {
      border: none;
      border-radius: var(--border-radius);
    }
  }

  &__color-hex {
    flex: 1;
    padding: var(--space-xs);
    border: 2px solid var(--border);
    border-radius: var(--border-radius);
    font-family: monospace;
    font-size: 0.875rem;
    text-transform: uppercase;

    &:focus {
      outline: none;
      border-color: var(--color-primary);
    }
  }

  &__add-custom-btn {
    width: var(--bulb-size);
    height: var(--bulb-size);
    border-radius: var(--border-radius);
    border: 2px solid var(--border);
    background: var(--bg);
    color: var(--text-secondary);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;

    &:hover:not(:disabled) {
      border-color: var(--color-primary);
      color: var(--color-primary);
      background: var(--color-primary-10);
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  &__mobile-tooltip {
    display: none;
    font-size: 0.75rem;
    color: var(--text-secondary);
    margin-top: var(--space-s);
    text-align: center;
  }

  // Responsive adjustments
  @media (max-width: 480px) {
    &__color-bulb,
    &__add-btn {
      width: 36px;
      height: 36px;
    }

    &__mobile-tooltip {
      display: block;
    }

    &__color-picker-content {
      min-width: 260px;
    }
  }
}
</style>
