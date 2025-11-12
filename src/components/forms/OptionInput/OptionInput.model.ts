import type { BaseComponentProps } from '../../../types'

export interface OptionInputOption {
  value: string | number
  label?: string
  icon?: string
  disabled?: boolean
}

export interface OptionInputProps extends BaseComponentProps {
  modelValue?: string | number | Array<string | number>
  options: OptionInputOption[]
  multi?: boolean
  size?: 'small' | 'medium' | 'large'
  variant?: 'default' | 'pills' | 'buttons'
  disabled?: boolean
  label?: string
  required?: boolean
  error?: string
}

export interface OptionInputEmits {
  'update:modelValue': [value: string | number | Array<string | number>]
  change: [value: string | number | Array<string | number>]
}