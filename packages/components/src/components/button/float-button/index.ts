import type { IconProps } from '@easy/ui'

export type FloatButtonDirection = 'up' | 'down' | 'left' | 'right' | 'up-left' | 'up-right' | 'down-left' | 'down-right'
export type FloatButtonArrangement = 'linear' | 'circle' | 'semi-circle' | 'quarter-circle'
export type SubButtonProps = {
  icon: IconProps['icon']
  [key: string]: any
}

export interface FloatButtonProps {
  type?: 'primary' | 'success' | 'info' | 'warning' | 'danger'
  plain?: boolean
  shape?: 'circle' | 'square'
  trigger?: 'click' | 'hover'
  icon?: IconProps['icon']
  size?: 'small' | 'default' | 'large' | number
  subSize?: 'small' | 'default' | 'large' | number
  minGap?: number
  direction?: FloatButtonDirection
  arrangement?: FloatButtonArrangement
  subButtons?: SubButtonProps[]
}
