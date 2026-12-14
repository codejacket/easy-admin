<script setup lang="ts">
import { EIcon, EForm, EFormItem, EButton } from '@easy/ui'
import { sleep } from '@easy/utils'
import { parseUnit } from '@easy/utils'
import { useResizeObserver } from '@vueuse/core'
import { ref, useTemplateRef, useSlots, computed } from 'vue'

import RefreshButton from '../button/refresh-button/index.vue'

const collapse = defineModel<boolean>('collapse')

const props = withDefaults(
  defineProps<{
    collapseRows?: number
    showCollapse?: boolean
    onSearch?: () => any
    onReset?: () => any
  }>(),
  {
    collapseRows: 1,
  },
)

const slots = useSlots()
const formRef = useTemplateRef<any>('formRef')
const searching = ref(false)
const contentWidth = ref(0)

const visibleTotal = computed<number>(() => {
  if (collapse.value && props.showCollapse) {
    const formEl = formRef.value.$el
    const lastWidth = formEl.lastElementChild.offsetWidth
    let remainSpace = contentWidth.value * props.collapseRows
    let count = 0
    let prevMarginRight = 0
    const items = Array.from(formEl.children).slice(0, -1) as any[]
    for (const el of items) {
      const { marginLeft, marginRight } = window.getComputedStyle(el)
      const ml = Math.max(parseUnit(marginLeft), prevMarginRight)
      const mr = parseUnit(marginRight)
      remainSpace -= el.offsetWidth + ml + mr
      if (remainSpace < lastWidth) {
        break
      }
      count++
      prevMarginRight = mr
    }
    return count
  } else {
    return Infinity
  }
})

useResizeObserver(formRef, () => {
  const formEl = formRef.value?.$el
  const { paddingLeft, paddingRight } = window.getComputedStyle(formEl)
  contentWidth.value = formEl.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight)
})

async function search() {
  searching.value = true
  await Promise.all([props.onSearch?.(), sleep(500)])
  searching.value = false
}

async function reset() {
  await formRef.value?.resetFields?.()
  await props.onReset?.()
  await props.onSearch?.()
}

function renderItems() {
  return slots.default?.()?.slice?.(0, visibleTotal.value) ?? []
}
</script>

<template>
  <e-form ref="formRef" :gutter="[14, 14]" span="auto">
    <component :is="renderItems" />
    <e-form-item offset="auto">
      <e-button
        $t="common.search"
        icon="search"
        :loading="searching"
        plain
        style="margin-left: auto"
        type="primary"
        @click="search"
      />
      <refresh-button $t="common.reset" plain @click="reset" />
      <e-button v-if="showCollapse" link @click="collapse = !collapse">
        <span>{{ collapse ? '展开' : '收起' }}</span>
        <e-icon
          class="toggle-collapse"
          icon="U"
          :style="{ transform: `rotateZ(${collapse ? '180' : '0'}deg)` }"
        />
      </e-button>
    </e-form-item>
  </e-form>
</template>

<style lang="scss" scoped>
:deep(.el-form-item) {
  min-width: 300px;
  margin: 0;
}

.toggle-collapse {
  margin-left: 2px;
  transform-origin: center;
  transition: transform var(--el-transition-duration);
}
</style>
