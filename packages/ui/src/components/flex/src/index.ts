export type FlexJustify = 'normal' | 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly'
export type FlexAlign = 'normal' | 'stretch' | 'center' | 'flex-start' | 'flex-end' | 'baseline'
export type FlexWrap = 'nowrap' | 'wrap' | 'wrap-reverse'

export interface FlexProps {
  inline?: boolean
  vertical?: boolean
  gap?: number | string
  flex?: string
  justify?: FlexJustify
  align?: FlexAlign
  wrap?: FlexWrap
  tag?: string
}
