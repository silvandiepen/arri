import { BaseColors, Size } from '../../../types';

export interface ColorPickerProps {
  block?: string;
  colors?: string[];
  size?: Size;
  label?: string;
  inline?: boolean;
  disabled?: boolean;
  description?: string;
  required?: boolean;
}

export interface ColorPickerEmits {
  'update:modelValue': [value: string];
}

export const defaultColors = Object.values(BaseColors);