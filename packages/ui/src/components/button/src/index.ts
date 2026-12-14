import type { Nilable } from '@easy/types'
import type { IconifyIcon } from '@iconify/vue'

export interface ButtonProps {
  t?: Nilable<string>
  icon?: IconifyIcon | string
  loadingIcon?: IconifyIcon | string
  autoInsertSpace?: boolean
  noMargin?: boolean
}
