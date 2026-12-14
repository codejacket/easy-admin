export type Direction = 'l' | 'r' | 't' | 'd'

export interface NoticeBarProps {
  text?: string | string[]
  height?: string
  type?: string
  plain?: boolean
  border?: boolean
  speed?: number
  direction?: Direction
  pauseOnHover?: boolean
  startContentEdge?: boolean
  alwaysScroll?: boolean
  closeable?: boolean
  icon?: string
  closeIcon?: string
}

export interface NoticeBarEmits {
  close: []
  next: []
}

export interface NoticeBarSlots {
  default?: () => any
  icon?: () => any
  'close-icon'?: () => any
}
