
export interface ColorBulbsProps {
  block?: string;
  label?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  maxColors?: number;
  size?: 'small' | 'medium' | 'large';
}

export interface ColorBulbsEmits {
  'update:modelValue': [value: string[]];
}