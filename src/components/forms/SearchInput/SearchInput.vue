<template>
  <BaseInput
    v-model="modelValue"
    type="search"
    prefix-icon="search"
    :size="props.size"
    :variant="props.variant"
    :label="props.label"
    :description="props.description"
    :error="props.error"
    :disabled="props.disabled"
    :readonly="props.readonly"
    :required="props.required"
    :clearable="props.clearable"
    :clear-title="props.clearTitle"
    :placeholder="props.placeholder"
    :suffix-icon="props.suffixIcon"
    v-bind="$attrs"
    @focus="$emit('focus', $event)"
    @blur="$emit('blur', $event)"
    @input="$emit('input', $event)"
    @change="$emit('change', $event)"
    @clear="$emit('clear')"
  />
</template>

<script setup lang="ts">
import type { SearchInputProps } from './SearchInput.model'
import { BaseInput } from '../BaseInput'

defineOptions({
  inheritAttrs: false
})

const props = withDefaults(defineProps<SearchInputProps>(), {
  clearable: true,
  placeholder: 'Search...'
})

const modelValue = defineModel<string>()

defineEmits<{
  focus: [event: FocusEvent]
  blur: [event: FocusEvent] 
  input: [event: Event]
  change: [event: Event]
  clear: []
}>()
</script>
