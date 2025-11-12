export interface BackgroundColorSelectorProps {
  block?: string;
  label?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  backgroundColor?: string;
  background?: 'transparent' | 'auto' | 'solid';
}

export interface BackgroundColorSelectorEmits {
  'update:backgroundColor': [value: string];
  'update:background': [value: 'transparent' | 'auto' | 'solid'];
}