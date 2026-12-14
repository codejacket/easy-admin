import type { InjectionKey, Ref } from 'vue'

export const rowContextKey: InjectionKey<RowContext> = Symbol('rowContextKey')

export interface RowContext {
  gutter: Ref<Array<number | undefined>>
}

export const breakpointSizes = {
  xs: 0,
  sm: 768,
  md: 992,
  lg: 1200,
  xl: 1920,
}

export type RowAlign = 'top' | 'middle' | 'bottom' | 'stretch'
export type RowJustify = 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly'

export interface RowProps {
  inline?: boolean
  gutter?: number | string | Array<number | string>
  justify?: RowJustify
  align?: RowAlign
  wrap?: boolean
  tag?: string
}
