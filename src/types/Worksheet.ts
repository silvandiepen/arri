export type PaperSize = 'A4' | 'A3' | 'Letter'
export type Orientation = 'portrait' | 'landscape'
export type FontWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 'normal' | 'bold'
export type FontStyle = 'normal' | 'italic' | 'oblique'

export interface WorksheetSettings {
  paperSize: PaperSize
  orientation: Orientation
  layoutMode: 'columns' | 'fixed'
  columns: number
  gapXmm: number
  gapYmm: number
  cardHeight: 'fit' | `${number}:${number}`
  cardFixedMm?: { w: number; h: number }
  borderStyle: 'none' | 'solid' | 'dashed' | 'dotted'
  borderWidthPt: number
  borderRadiusMm: number
  borderColor: string
  borderOpacity?: number
  defaultTextColor: string
  defaultCardFill: string
  defaultFontFamily: string
  defaultFontSize: number
  defaultFontWeight: FontWeight
  defaultFontStyle: FontStyle
  defaultLineHeight: number
  defaultLetterSpacing: number
  defaultShowCaptionBelowImage?: boolean
  marginsMm: { top: number; right: number; bottom: number; left: number }
}

export interface Card {
  id: string
  text?: string
  image?: { src: string; alt?: string; fit: 'contain' | 'cover'; scalePercent?: number; position?: 'center'|'top'|'bottom'|'left'|'right'|'top-left'|'top-right'|'bottom-left'|'bottom-right' }
  fillColor?: string
  textColor?: string
  textAlignH?: 'left'|'center'|'right'
  textAlignV?: 'top'|'middle'|'bottom'
  fontFamily?: string
  fontSize?: number
  fontWeight?: FontWeight
  fontStyle?: FontStyle
  lineHeight?: number
  letterSpacing?: number
  showCaptionBelowImage?: boolean
  caption?: string
}

export interface WorksheetState {
  settings: WorksheetSettings
  cards: Card[]
  selectedCardId?: string
  selectedCardIds?: string[]
}
