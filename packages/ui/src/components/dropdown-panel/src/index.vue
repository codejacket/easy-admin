<script setup lang="ts">
import { useNamespace } from 'element-plus'
import { getCurrentInstance, ref, provide, reactive, h } from 'vue'

import type { DropdownValue, DropdownOption } from '../../dropdown/src'
import { PanelContextKey, DROPDOWN_PANEL_NAME } from './constants'
import type {
  DropdownPanelProps,
  DropdownPanelEmits,
  PanelProvider,
  SubItemReturn,
  ItemClicked,
  SubItemProvider,
} from './index'
import Item from './item.vue'
import SubItem from './sub-item.vue'

defineOptions({
  name: DROPDOWN_PANEL_NAME,
  inheritAttrs: false,
})

const props = withDefaults(defineProps<DropdownPanelProps>(), {
  options: () => [],
  showTimeout: 200,
  pure: false,
  width: '140px',
  trigger: 'hover',
})

const emit = defineEmits<DropdownPanelEmits>()

const ns = useNamespace('dropdown')
const instance = getCurrentInstance()!

const mouseInChild = ref(false)
const openedItems = ref<PanelProvider['openedItems']>([])
const activeIndex = ref<PanelProvider['activeIndex']>()
const subItemRefs = ref<Record<string, SubItemReturn>>({})

function openItem(value: DropdownValue, valuePath: DropdownValue[]) {
  if (openedItems.value.includes(value)) return
  openedItems.value.push(value)
  emit('open', value, valuePath)
}

function close(value: DropdownValue) {
  const i = openedItems.value.indexOf(value)
  if (i !== -1) {
    openedItems.value.splice(i, 1)
  }
}

function closeItem(value: DropdownValue, valuePath: DropdownValue[]) {
  close(value)
  emit('close', value, valuePath)
}

function closeSubItem(valuePath: DropdownValue[]) {
  const items = Object.values(subItemRefs.value).filter((item: SubItemReturn) =>
    valuePath.includes(item.value),
  )
  items.forEach((item: SubItemReturn) => item.hide())
}

function handleItemClick(item: ItemClicked) {
  openedItems.value = []
  activeIndex.value = item.value
  emitSelect(item)
}

function emitSelect(item: ItemClicked) {
  const { value, valuePath } = item
  emit('select', value, valuePath, { value, valuePath })
}

provide<any>(
  PanelContextKey,
  reactive({
    props,
    openedItems,
    activeIndex,
    openItem,
    closeItem,
    handleItemClick,
    closeSubItem,
    emitSelect,
  }),
)

provide<SubItemProvider>(`subItem:${instance.uid}`, {
  mouseInChild,
  level: 0,
})

defineExpose({
  close,
  openItem,
  closeItem,
})

function renderChilds(options: DropdownOption[] = [], level: number) {
  return options.map((option: DropdownOption) => {
    if (Array.isArray(option.children) && option.children.length) {
      return h(
        SubItem,
        {
          level,
          option,
          ref: (expose: any) => {
            subItemRefs['value'][option.value] = expose
          },
        },
        {
          default: () => renderChilds(option.children, level + 1),
        },
      )
    } else {
      return h(Item, { option, level })
    }
  })
}
</script>

<template>
  <div v-if="pure" :class="[ns.b('panel'), $attrs.class]">
    <component :is="() => renderChilds(options, 0)" />
  </div>
  <div v-else :class="[ns.b('panel'), $attrs.class]">
    <component :is="() => renderChilds(options, 0)" />
  </div>
</template>
