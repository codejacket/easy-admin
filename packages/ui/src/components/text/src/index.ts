export type TextEffect = {
  from?: string
  to?: string
  rotate?: string | number
  duration?: string | number
}

export interface TextProps {
  effect?: string | boolean | TextEffect
}
