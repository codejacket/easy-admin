import { computed } from 'vue'
import type { ComponentInternalInstance, Ref } from 'vue'

import type { DropdownOption, DropdownValue } from '../../dropdown'
import { DROPDOWN_PANEL_NAME, DROPDOWN_SUB_ITEM_NAME } from './constants'

export default function useItem(
  instance: ComponentInternalInstance,
  currentValue: Ref<DropdownValue>
) {
  const parentName = DROPDOWN_PANEL_NAME
  const subItemName = DROPDOWN_SUB_ITEM_NAME
  const valuePath = computed(() => {
    let parent = instance.parent!
    const path = [currentValue.value]
    while (parent.type.name !== parentName) {
      const option = parent.props.option
      if (option) {
        path.unshift((option as DropdownOption).value)
      }
      parent = parent.parent!
    }
    return path
  })

  const parentItem = computed(() => {
    let parent = instance.parent
    while (
      parent &&
      ![parentName, subItemName].includes(parent.type.name!)
    ) {
      parent = parent.parent
    }
    return parent!
  })

  return {
    parentItem,
    valuePath,
  }
}
