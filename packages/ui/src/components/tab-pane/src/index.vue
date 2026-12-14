<script setup lang="ts">
import { ElTabPane, ElScrollbar } from 'element-plus'
import { omit } from 'lodash-es'
import { computed, useAttrs, useSlots, inject } from 'vue'
import type { CSSProperties } from 'vue'

import { EIcon } from '../../icon'
import { tabsContextKey } from '../../tabs'
import type { TabPaneProps } from './index'

const props = defineProps<TabPaneProps>()

const attrs = useAttrs()
const slots = useSlots()

const tabsContext = inject(tabsContextKey)

const omitSlots = omit(slots, ['default', 'label'])

const style = computed((): CSSProperties => {
  if (tabsContext?.scrollable.value) {
    return {
      height: '100%',
    }
  }
  return {}
})

type SlotProps<U = any> = U & {
  isActive: boolean
}

function getSlotProps<U>(slotProps: U): SlotProps<U> {
  return {
    ...slotProps,
    isActive: tabsContext?.modelValue.value === attrs.name,
  }
}
</script>

<template>
  <el-tab-pane :style="style">
    <template v-for="(_, slotName) in omitSlots" #[slotName]="slotProps">
      <slot v-bind="{ ...slotProps }" :name="slotName" />
    </template>
    <template v-if="slots['label'] || icon" #label="slotProps">
      <slot v-bind="{ ...slotProps }" name="label">
        <e-icon v-if="icon" :icon="icon" style="margin-right: 5px" />
        <span>{{ attrs.label }}</span>
      </slot>
    </template>
    <template #default="slotProps">
      <el-scrollbar v-if="tabsContext?.scrollable">
        <slot v-bind="getSlotProps<typeof slotProps>(slotProps)" />
      </el-scrollbar>
      <slot v-else v-bind="getSlotProps<typeof slotProps>(slotProps)" />
    </template>
  </el-tab-pane>
</template>
