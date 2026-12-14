import type { Awaitable } from '@easy/types'

export interface DrawerProps {
  loading?: boolean
  onConfirm?: () => Awaitable<boolean | void>
}
