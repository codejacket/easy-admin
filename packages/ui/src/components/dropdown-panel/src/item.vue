<script setup lang="ts">
import { useNamespace } from 'element-plus'
import { computed, getCurrentInstance, inject, unref } from 'vue'

import { isArray, isFunction } from '../../../utils'
import type { DropdownOption } from '../../dropdown/src'
import { EIcon } from '../../icon/index'
import { PanelContextKey } from './constants'
import type { PanelProvider } from './index'
import useItem from './use-item'

defineOptions({
  name: 'EDropdownItem',
})

const props = withDefaults(
  defineProps<{
    option: DropdownOption
    showArrowRight?: boolean
    level: number
  }>(),
  {
    showArrowRight: false,
  },
)

const ns = useNamespace('dropdown-item')
const rootPanel = inject<PanelProvider>(PanelContextKey) as PanelProvider
const instance = getCurrentInstance()!

const value = computed(() => props.option.value)
const divided = computed(() => !!props.option.divided)
const disabled = computed(() => !!props.option.disabled)
const hasChild = computed(() => isArray(props.option.children) && props.option.children.length)
const trigger = computed(() => rootPanel.props.trigger)
const isActive = computed(() => rootPanel.openedItems.includes(unref(value)))

const { valuePath } = useItem(
  instance,
  computed(() => unref(value)),
)

function handleClick() {
  const data = {
    value: unref(value),
    valuePath: unref(valuePath),
  }
  if (!props.option?.disabled && unref(trigger) === 'hover') {
    rootPanel.handleItemClick({ ...data })
  }
  if (!props.option?.disabled && unref(trigger) === 'click' && !unref(hasChild)) {
    rootPanel.closeSubItem(data.valuePath)
    rootPanel.emitSelect({ ...data })
  }
}
</script>

<template>
  <div
    :class="[
      ns.b(),
      isActive ? ns.m('active') : '',
      divided ? ns.m('divided') : '',
      disabled ? ns.m('disabled') : '',
    ]"
    @click="handleClick"
  >
    <slot>
      <component :is="option.renderLabel(option)" v-if="isFunction(option.renderLabel)" />
      <template v-else>
        <div>
          <e-icon v-if="option.icon" :icon="option.icon" />
          <span :class="ns.e('label')">{{ option.label }}</span>
        </div>
        <e-icon v-if="showArrowRight" icon="R" style="font-size: 14px" />
      </template>
    </slot>
  </div>
</template>

<style lang="scss" scoped>
.e-dropdown-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 12px;
  margin: 0;
  color: var(--el-text-color-regular);
  border-radius: 3px;

  &:hover {
    color: var(--el-color-primary);
    background: var(--el-color-primary-light-9);
  }

  .e-dropdown-item__label {
    margin-left: 5px;
  }
}
</style>
