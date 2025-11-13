export * from "./Colors"
export * from "./Size"
export * from "./Status"
export * from "./Worksheet"
export * from "./Fonts"
export * from "./Dog"
// Compatibility exports for legacy imports
export { BaseColor as BaseColors } from './Colors'
export { Color as Colors } from './Colors'
export type { Color as ColorsType } from './Colors'
export interface BaseComponentProps {
  class?: string
  style?: string | Record<string, string>
}
