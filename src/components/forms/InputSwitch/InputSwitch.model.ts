export interface InputSwitchOption {
  value: string
  label: string
  badge?: string
  badgeColor?: string
}

export interface InputSwitchProps {
  options: InputSwitchOption[]
  modelValue: string
  disabled?: boolean
  size?: 'small' | 'medium' | 'large'
  variant?: 'default' | 'pills' | 'tabs'
  showBadge?: boolean
}