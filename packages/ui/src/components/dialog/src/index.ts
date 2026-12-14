import type { Awaitable } from '@easy/types'

export interface DialogProps {
  loading?: boolean
  showFullscreen?: boolean
  scrollable?: boolean
  height?: string | number | string[] | number[]
  onConfirm?: () => Awaitable<boolean | void>
}
