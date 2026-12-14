import type { VNode } from 'vue'

export type DropdownValue = string | number

export type RenderLabel = (
  option: DropdownOption
) => VNode | VNode[] | undefined

export interface DropdownOption {
  label: string
  value: DropdownValue
  icon?: string
  children?: DropdownOption[]
  disabled?: boolean
  divided?: boolean
  renderLabel?: RenderLabel
  [key: string]: unknown
}

export interface DropdownProps {
  options: DropdownOption[]
  splitButton?: boolean,
  triggerProps: Record<string, any>
}
