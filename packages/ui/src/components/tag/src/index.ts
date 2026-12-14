import type { Nilable } from '@easy/types'
import type { IconifyIcon } from '@iconify/vue'

export interface TagProps {
  color?: string
  effect?: 'dark' | 'light' | 'plain'
  t?: Nilable<string>
  icon?: IconifyIcon | string
}