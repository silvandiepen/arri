export const ButtonType = {
  BUTTON: 'button',
  SUBMIT: 'submit',
  RESET: 'reset',
} as const;

export type ButtonType = (typeof ButtonType)[keyof typeof ButtonType];



// Button variants
export const ButtonVariant = {
  SOLID: 'solid',
  OUTLINE: 'outline',
  GHOST: 'ghost',
} as const;

export type ButtonVariant = typeof ButtonVariant[keyof typeof ButtonVariant];

// Button sizes
export const ButtonSize = {
  SMALL: 'small',
  MEDIUM: 'medium',
  LARGE: 'large',
} as const;

export type ButtonSize = typeof ButtonSize[keyof typeof ButtonSize];

export { Colors as ButtonColor } from "@/types"
