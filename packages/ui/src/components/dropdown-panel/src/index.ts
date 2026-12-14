import type { UseTooltipProps } from 'element-plus'
import type { Ref } from 'vue'

import type { DropdownValue, DropdownOption } from '../../dropdown'

export interface DropdownPanelProps {
  options: DropdownOption[]
  showTimeout?: number
  hideTimeout?: number
  pure?: boolean
  tooltipOptions?: Partial<UseTooltipProps>
  width?: string | number
  trigger?: 'click' | 'hover'
}

export interface DropdownPanelEmits {
  open: [DropdownValue, DropdownValue[]]
  close: [DropdownValue, DropdownValue[]]
  select: [DropdownValue, DropdownValue[], ItemClicked]
}

export interface PanelProvider {
  openedItems: DropdownValue[]
  activeIndex?: DropdownValue
  openItem: (value: DropdownValue, valuePath: DropdownValue[]) => void
  closeItem: (value: DropdownValue, valuePath: DropdownValue[]) => void
  handleItemClick: (item: ItemClicked) => void
  closeSubItem: (valuePath: DropdownValue[]) => void
  emitSelect: (item: ItemClicked) => void
  props: DropdownPanelProps
}

export interface ItemClicked {
  value: DropdownValue
  valuePath: DropdownValue[]
}

export interface SubItemReturn {
  level: number
  value: DropdownValue
  hide: () => void
}

export interface SubItemProvider {
  mouseInChild: Ref<boolean>
  level: number
  handleMouseleave?: (deepDispatch: boolean) => void
}
