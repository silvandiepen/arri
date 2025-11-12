export const Size = {
  XSMALL: 'xs',
  SMALL: 's',
  MEDIUM: 'm',
  LARGE: 'l',
  XLARGE: 'xl'
}

export type Size = typeof Size[keyof typeof Size];
