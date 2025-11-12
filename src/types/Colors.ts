// src/types/Color.ts
export const BaseColor = {
  RED: "#FF0000",
  GREEN: "#008000",
  BLUE: "#0000FF",
  YELLOW: "#FFFF00",
  ORANGE: "#FFA500",
  PURPLE: "#800080",
  BROWN: "#A52A2A",
  MAROON: "#800000",
  MAGENTA: "#FF00FF",
  TURQUOISE: "#40E0D0",
  CRIMSON: "#DC143C",
  PINK: "#FFC0CB",
  HOTPINK: "#FF69B4",
  CORAL: "#FF7F50",
  GOLD: "#FFD700",
  PEACH: "#FFDAB9",
  KHAKI: "#F0E68C",
  LAVENDER: "#E6E6FA",
  INDIGO: "#4B0082",
  BLACK: "#000000",
  WHITE: "#FFFFFF",
  GRAY: "#808080",
  LIME: "#00FF00",
  OLIVE: "#808000",
  AQUAMARINE: "#66CDAA",
  TEAL: "#008080",
  SKYBLUE: "#87CEEB",
  NAVY: "#000080",
  MIDNIGHT: "#191970",
  TAN: "#D2B48C",
} as const;

export type BaseColor = Lowercase<keyof typeof BaseColor>;
type BaseHex = (typeof BaseColor)[keyof typeof BaseColor];

// Token *names* (enum-ish)
export const TokenName = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  TERTIARY: 'tertiary',
  QUATERNARY: 'quaternary',
  DARK: 'dark',
  LIGHT: 'light',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
  INFO: 'info',
  BACKGROUND: 'background',
  FOREGROUND: 'foreground',
} as const;

export type TokenColor = typeof TokenName[keyof typeof TokenName];

// Token *values* (hex) — enum-ish, no mapping object needed
export const TokenValue = {
  PRIMARY: BaseColor.AQUAMARINE,
  SECONDARY: BaseColor.CORAL,
  TERTIARY: BaseColor.INDIGO,
  QUATERNARY: BaseColor.KHAKI,
  DARK: BaseColor.BLACK,
  LIGHT: BaseColor.WHITE,
  SUCCESS: BaseColor.GREEN,
  WARNING: BaseColor.ORANGE,
  ERROR: BaseColor.RED,
  INFO: BaseColor.SKYBLUE,
  // for these two you can either put hex directly or keep placeholders
  BACKGROUND: BaseColor.WHITE,
  FOREGROUND: BaseColor.BLACK,
} as const satisfies Record<keyof typeof TokenName, BaseHex>;

export const Color = {
  ...BaseColor,
  ...TokenName, // merged names for convenience (not needed if you don't use it)
} as const;

// Final union type: lowercase base keys OR token names
export type Color = BaseColor | TokenColor;

