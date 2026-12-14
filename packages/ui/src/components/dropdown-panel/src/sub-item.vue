<script setup lang="ts">
import { useTimeoutFn } from '@vueuse/core'
import { ElTooltip, useNamespace, type Placement } from 'element-plus'
import { computed, getCurrentInstance, inject, ref, unref, provide } from 'vue'

import { addUnit } from '../../../utils'
import type { DropdownOption } from '../../dropdown/src'
import { PanelContextKey, DROPDOWN_SUB_ITEM_NAME } from './constants'
import type { PanelProvider, SubItemProvider } from './index'
import Item from './item.vue'
import useItem from './use-item'

defineOptions({
  name: DROPDOWN_SUB_ITEM_NAME,
  inheritAttrs: false,
})

const props = defineProps<{
  option: DropdownOption
  level: number
}>()

const fallbackPlacements = [
  'right-start',
  'right',
  'right-end',
  'left-start',
  'bottom-start',
  'bottom-end',
  'top-start',
  'top-end',
] as Placement[]

const ns = useNamespace('dropdown')
const instance = getCurrentInstance()!

const value = computed(() => props.option.value)

const { valuePath, parentItem } = useItem(
  instance,
  computed(() => unref(value)),
)
const mouseInChild = ref(false)

const rootPanel = inject<PanelProvider>(PanelContextKey) as PanelProvider
const subItem = inject<SubItemProvider>(`subItem:${parentItem.value!.uid}`) as SubItemProvider

const vPopper = ref<InstanceType<typeof ElTooltip> | null>(null)

const isFirstLevel = computed(() => subItem.level === 0)
const appendToBody = computed(() => (isFirstLevel.value ? true : false))
const trigger = computed(() => rootPanel.props.trigger)

const currentPlacement = computed(() => {
  const tooltipOptions = rootPanel.props.tooltipOptions
  return isFirstLevel.value ? (tooltipOptions?.placement ?? 'right-start') : 'right-start'
})

const tooltipOptions = computed((): any => {
  const base = isFirstLevel.value ? (rootPanel.props.tooltipOptions ?? {}) : {}
  if (trigger.value === 'click') {
    return { ...base, trigger: 'click' }
  } else {
    return { ...base, visible: opened.value }
  }
})

const opened = computed(() => rootPanel.openedItems.includes(unref(value)))
const subMenuShowTimeout = computed(() => rootPanel.props.showTimeout ?? 200)
const subMenuHideTimeout = computed(() => rootPanel.props.hideTimeout ?? 200)

const panelStyle = computed(() => {
  return {
    width: addUnit(rootPanel.props.width),
  }
})

let timeout: (() => void) | undefined
function handleMouseenter(_event: MouseEvent | FocusEvent, showTimeout = subMenuShowTimeout.value) {
  if (unref(trigger) !== 'hover') return
  subItem.mouseInChild.value = true

  timeout?.()
  ;({ stop: timeout } = useTimeoutFn(() => {
    rootPanel.openItem(unref(value), valuePath.value)
  }, showTimeout))

  if (isFirstLevel.value) {
    parentItem.value.vnode.el?.dispatchEvent(new MouseEvent('mouseenter'))
  }
}

function handleMouseleave(deepDispatch = false) {
  if (unref(trigger) !== 'hover') return
  subItem.mouseInChild.value = false
  timeout?.()
  ;({ stop: timeout } = useTimeoutFn(() => {
    !mouseInChild.value && rootPanel.closeItem(unref(value), valuePath.value)
  }, subMenuHideTimeout.value))

  if (isFirstLevel.value && deepDispatch) {
    subItem.handleMouseleave?.(true)
  }
}

function hide() {
  vPopper.value?.hide?.()
}

provide<SubItemProvider>(`subItem:${instance.uid}`, {
  handleMouseleave,
  mouseInChild,
  level: subItem.level + 1,
})

defineExpose({
  hide,
  level: props.level,
  value: unref(value),
})
</script>

<template>
  <el-tooltip
    :ref="(el) => (vPopper = el as InstanceType<typeof ElTooltip>)"
    effect="light"
    :fallback-placements="fallbackPlacements"
    :gpu-acceleration="false"
    :offset="0"
    persistent
    :placement="currentPlacement"
    pure
    :show-arrow="false"
    :teleported="appendToBody"
    :transition="`${ns.namespace.value}-zoom-in-top`"
    v-bind="tooltipOptions"
  >
    <template #content>
      <ul
        :class="ns.b('list')"
        :style="panelStyle"
        @mouseenter="handleMouseenter($event, 100)"
        @mouseleave="handleMouseleave(true)"
      >
        <slot/>
      </ul>
    </template>
    <div @mouseenter="handleMouseenter" @mouseleave="handleMouseleave(true)">
      <component :is="option.renderLabel({ ...option })" v-if="option.renderLabel" />
      <item
        v-else
        :level="level"
        :option="option"
        show-arrow-right
        @mouseenter="handleMouseenter"
        @mouseleave="handleMouseleave"
      />
    </div>
  </el-tooltip>
</template>

<style lang="scss" scoped>
.e-dropdown-list {
  box-sizing: border-box;
  padding: 5px;
  overflow: hidden;
  font-size: 12px;
  font-weight: 400;
  cursor: pointer;
  list-style: none;
  background: var(--el-bg-color-overlay);
  border-radius: 4px;
  box-shadow: 0 1px 3px rgb(0 0 0 / 10%);
}
</style>
