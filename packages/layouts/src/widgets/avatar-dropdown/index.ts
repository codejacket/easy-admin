import type { Awaitable } from '@easy/types'
import type { RouteLocationAsRelativeGeneric, RouteLocationAsPathGeneric } from 'vue-router'

export type DropdownOption = {
  icon?: string
  label: string
  disabled?: boolean
  divided?: boolean
  to?: string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric
  onClick?: (e: MouseEvent | TouchEvent, option: DropdownOption) => Awaitable<any>
}

export interface AvatarDropdownProps {
  avatar?: string
  label?: string
  options: DropdownOption[]
  showArrow?: boolean
}
