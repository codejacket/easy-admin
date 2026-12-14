<script setup lang="ts">
import { ElTabs } from 'element-plus'
import { provide, toRef } from 'vue'

import { useNamespace } from '../../../composables'
import { tabsContextKey } from './index'
import type { TabsProps } from './index'

defineOptions({
  name: 'ETabs',
})

const props = defineProps<TabsProps>()
const modelValue = defineModel<string | number>()

const ns = useNamespace('tabs')

provide(tabsContextKey, {
  modelValue,
  scrollable: toRef(props, 'scrollable'),
})
</script>

<template>
  <el-tabs v-model="modelValue" :addable="!!$slots['add-icon']" :class="ns.b()">
    <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
      <slot v-bind="{ ...slotProps }" :name="slotName" />
    </template>
  </el-tabs>
</template>

<style lang="scss" scoped>
@use '../../../styles/common/mixins.scss' as *;

@include b(tabs) {
  :deep(.el-tabs__content) {
    height: 100%;
  }

  :deep(.el-tabs__new-tab) {
    width: auto;
  }
}
</style>
