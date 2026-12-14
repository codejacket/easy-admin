<script setup lang="ts" generic="T = Record<string, any>">
import { ElTableColumn } from 'element-plus'
import { omit } from 'lodash-es'
import { useId, useAttrs, useSlots, inject, reactive, computed, onMounted, watchEffect } from 'vue'

import { tableContextKey, type TableColumn } from '../../table/src'
import type { TableColumnProps } from './index'

defineOptions({
  name: 'ETableColumn',
})

const props = withDefaults(defineProps<TableColumnProps<T>>(), {})

const columnKey = useId()
const attrs = useAttrs()
const slots = useSlots()
const tableContext = inject(tableContextKey, undefined)
const column = reactive<TableColumn>({ columnKey })
const omitSlots = computed(() => (props.formatter ? omit(slots, ['default']) : slots))

onMounted(() => {
  if (tableContext?.columns) {
    tableContext.columns.value.push(column)
  }
})

type SlotProps<U = any> = Omit<U, 'row'> & {
  row: T
  formatted: any
}

function getSlotProps<U>(slotProps: any): SlotProps<U> {
  return {
    ...slotProps,
    formatted: props.formatter?.(slotProps.row),
  }
}

watchEffect(() => {
  const { type = 'default', meta } = attrs
  column.hidden = props.hidden
  column.type = type as string
  column.meta = meta
})
</script>

<template>
  <el-table-column
    v-if="!column.hidden"
    align="center"
    :column-key="column.columnKey"
    show-overflow-tooltip
  >
    <template v-if="formatter" #default="slotProps">
      <slot v-bind="getSlotProps<typeof slotProps>(slotProps)" name="default">
        {{ formatter(slotProps.row) }}
      </slot>
    </template>
    <template v-for="(_, slotName) in omitSlots" #[slotName]="slotProps">
      <slot v-bind="{ ...slotProps }" :name="slotName" />
    </template>
  </el-table-column>
</template>
