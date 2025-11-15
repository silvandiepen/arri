
export { Icons } from "open-icon"
export interface IconProps {
  /**
   * Icon name
   */
  name: string

  /**
   * Size variant of the icon
   * @default 'medium'
   */
  size?: 'small' | 'medium' | 'large' | 'xl'

  /**
   * Color variant of the icon
   */
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error'

  /**
   * Accessibility label for screen readers
   */
  ariaLabel?: string
}

export const IconSize = {
  SMALL: 'small',
  MEDIUM: 'medium',
  LARGE: 'large',
  XL: 'xl'
} as const;
export type IconSize = typeof IconSize[keyof typeof IconSize];

export const IconColor = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error'
} as const;
export type IconColor = typeof IconColor[keyof typeof IconColor];


