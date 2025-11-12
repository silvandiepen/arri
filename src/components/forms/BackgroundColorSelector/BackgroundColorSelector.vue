<template>
  <div :class="bemm()">
    <label v-if="label" :class="bemm('label')">
      {{ label }}
      <span v-if="required" :class="bemm('required')">*</span>
    </label>

    <div :class="bemm('bulbs-container')">
      <!-- Transparent Option -->
      <button :class="bemm('bulb', ['', isTransparent ? 'selected' : ''])" type="button" :disabled="disabled"
        @click="selectTransparent">
        <div :class="bemm('color-preview', ['', 'transparent'])"> </div>
        <Tooltip>{{ $t('generate.backgroundTransparentDesc') }}</Tooltip>
      </button>

      <!-- Auto Option -->
      <button :class="bemm('bulb', ['', isAuto ? 'selected' : ''])" type="button" :disabled="disabled"
        @click="selectAuto">
        <div :class="bemm('color-preview', ['', 'auto'])">
          <div :class="bemm('auto-icon')">A</div>
        </div>
        <Tooltip>{{ $t('generate.backgroundAutoDesc') }}</Tooltip>

      </button>

      <!-- Solid Option with Context Panel -->
      <ContextPanel ref="contextPanelRef" :config="contextPanelConfig">
        <button :class="bemm('bulb', ['', isSolid ? 'selected' : ''])" type="button" :disabled="disabled"
          @click="handleSolidClick" :style="{ backgroundColor: isSolid ? solidColor : '#FFFFFF' }">
          <!-- <div
            :class="bemm('color-preview', ['','solid'])"
            :style="{ backgroundColor: isSolid ? solidColor : '#FFFFFF' }"
          ></div> -->
          <Tooltip>{{ $t('generate.backgroundSolidDesc') }}</Tooltip>

        </button>

        <template #content>
          <div :class="bemm('color-picker-content')">
            <div :class="bemm('color-presets')">
              <button v-for="color in presetColors" :key="color"
                :class="bemm('color-preset', ['', props.backgroundColor === color ? 'selected' : ''])"
                :style="{ backgroundColor: color }" type="button" @click="selectPresetColor(color)"
                :aria-label="`Select color ${color}`">
              </button>
            </div>

            <div :class="bemm('custom-color')">
              <label :class="bemm('color-input-label')">
                {{ $t('generate.customColor', 'Custom Color') }}
              </label>
              <div :class="bemm('color-input-wrapper')">
                <input v-model="customColor" type="color" :class="bemm('color-input')" @input="updateCustomColor" />
                <input v-model="customColor" type="text" :class="bemm('color-hex')" placeholder="#FFFFFF"
                  @input="updateCustomColor" />
                <button :class="bemm('add-custom-btn')" type="button" :disabled="!isValidCustomColor || !isSolid"
                  @click="addCustomColor" :aria-label="`Apply custom color ${customColor}`">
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
import { computed, ref, watch } from 'vue';
import { useBemm } from 'bemm';
import { useI18n } from 'vue-i18n';
import Icon from '../../ui/Icon/Icon.vue';
import ContextPanel from '../../feedback/ContextMenu/ContextPanel.vue';
import { ContextPanelPosition, ContextPanelClickMode } from '../../feedback/ContextMenu/ContextPanel.model';
import Tooltip from '../../feedback/Tooltip/Tooltip.vue';

interface BackgroundColorSelectorProps {
  block?: string;
  label?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  backgroundColor?: string;
  background?: 'transparent' | 'auto' | 'solid';
}

const props = withDefaults(defineProps<BackgroundColorSelectorProps>(), {
  block: 'background-color-selector',
  label: '',
  description: '',
  required: false,
  disabled: false,
  backgroundColor: '#FFFFFF',
  background: 'auto'
});

const emit = defineEmits<{
  'update:backgroundColor': [value: string]
  'update:background': [value: 'transparent' | 'auto' | 'solid']
}>()

const { t } = useI18n()
const bemm = useBemm('background-color-selector')
const customColor = ref(props.backgroundColor)
const solidColor = computed(() => props.backgroundColor)
const contextPanelRef = ref()

// Computed properties
const isTransparent = computed(() => props.background === 'transparent')
const isAuto = computed(() => props.background === 'auto')
const isSolid = computed(() => props.background === 'solid')
const isMobile = computed(() => {
  if (typeof window === 'undefined') return false
  return window.innerWidth <= 480
})

const isValidCustomColor = computed(() => {
  return customColor.value.match(/^#[0-9A-F]{6}$/i)
})

// Preset colors
const presetColors = [
  '#FFFFFF', '#000000', '#FF0000', '#00FF00', '#0000FF',
  '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#800080'
]

// Context panel configuration
const contextPanelConfig = computed(() => ({
  id: 'background-color-picker',
  position: ContextPanelPosition.BOTTOM_CENTER,
  clickMode: ContextPanelClickMode.SHORT,
  menu: [],
  vibrate: true,
  disabled: props.disabled,
  size: 'medium' as const
}))

// Methods
const selectTransparent = () => {
  emit('update:background', 'transparent')
}

const selectAuto = () => {
  emit('update:background', 'auto')
}

const selectSolid = () => {
  emit('update:background', 'solid')
}

const handleSolidClick = () => {
  if (!isSolid.value) {
    selectSolid()
  }
  // If already solid, the context panel will handle the click
}

const selectPresetColor = (color: string) => {
  emit('update:backgroundColor', color)
  customColor.value = color
  emit('update:background', 'solid')

  // Close context panel properly
  contextPanelRef.value?.close()
}

const updateCustomColor = (event: Event) => {
  const input = event.target as HTMLInputElement
  customColor.value = input.value
}

const addCustomColor = () => {
  if (customColor.value.match(/^#[0-9A-F]{6}$/i)) {
    emit('update:backgroundColor', customColor.value)
    emit('update:background', 'solid')

    // Close context panel properly
    contextPanelRef.value?.close()
  }
}

// Watch for prop changes
watch(() => props.backgroundColor, (newValue) => {
  customColor.value = newValue
})
</script>

<style lang="scss">
@use "../../../assets/styles/mixins.scss" as g;

.background-color-selector {

  --bulb-size: var(--space-l);
  margin: var(--space-s) 0;

  &__label {
    display: block;
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--text);
    margin-bottom: var(--space-xs);
  }

  &__bulbs-container {
    display: flex;
    gap: var(--space-s);
    align-items: center;
  }

  &__bulb {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-xs);
    cursor: pointer;
    transition: all 0.2s ease;
    width: var(--bulb-size);
    height: var(--bulb-size);
    border-radius: 50%;
    background-color: transparent;
    box-shadow: 0 0 0 2px var(--color-accent);
    border:none;
    padding:0;


    &:hover:not(:disabled) {
      transform: scale(1.05);
    }

    &--selected {
      transform: scale(1.1);

      box-shadow: 0 0 0 2px var(--color-foreground);
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }


  &__color-preview {
    width: var(--bulb-size);
    height: var(--bulb-size);
    border-radius: 50%;
    position: relative;
    flex-shrink:0;


    &--transparent {
      --dot-size: calc(var(--bulb-size) / 5);
      --dot-color: color-mix(in srgb, var(--color-foreground), transparent 75%);
      @include g.checkerBoard();

      &::before{
        content: "";
        width: 100%; height: 2px; background-color: var(--color-red);
        position: absolute; left: 50%; top: 50%;transform: translate(-50%,-50%) rotate(-45deg);
      }
    }

    &--auto {
      background-color: var(--color-accent);
      color: color-mix(in srgb, var(--color-foreground), transparent 75%);
    }

    &--solid {
      border: 2px solid var(--border);
    }
  }

  &__transparent-pattern {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
    background-size: 8px 8px;
    background-position: 0 0, 0 4px, 4px -4px, -4px 0px;
    opacity: 0.3;
  }

  &__auto-icon {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    font-weight: bold;
    color: var(--text-secondary);
  }

  &__color-picker-content {
    padding: var(--space);
    min-width: 280px;
  }

  &__color-presets {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: var(--space-xs);
    margin-bottom: var(--space);
  }

  &__color-preset {
    width: 40px;
    height: 40px;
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
    height: 40px;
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
    width: 40px;
    height: 40px;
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

  // Responsive adjustments
  @media (max-width: 480px) {

    &__color-preview,
    &__color-preset {
      width: 36px;
      height: 36px;
    }

    &__color-picker-content {
      min-width: 260px;
    }
  }
}
</style>
