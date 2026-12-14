import type { Recordable } from '@easy/types'
import type { InjectionKey, ComputedRef, Attrs } from 'vue'

export const formContextKey: InjectionKey<FormContext> = Symbol('formContextKey')

export const defaultProps = {
  span: 24,
  offset: 0,
  push: 0,
  pull: 0,
  xs: {},
  sm: {},
  md: {},
  lg: {},
  xl: {},
  labelBold: true,
}

export interface FormContext {
  props: ComputedRef<FormProps>
  inheritProps: ComputedRef<Attrs>
  updateProps: Recordable<any>
}

export interface FormProps {
  model?: Object
  items?: any[]
  triggers?: Recordable<(value: any) => any>
  grid?: boolean
}
