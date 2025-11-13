import type Color from '../../../types/color'

export interface ColorPickerPopupProps {
  modelValue?: Color
  colors?: Color[]
  placeholder?: string
  size?: 'small' | 'medium' | 'large'
}

export interface ColorPickerPopupEmits {
  'update:modelValue': [value: Color]
}
