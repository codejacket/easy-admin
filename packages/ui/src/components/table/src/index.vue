<script setup lang="ts" generic="T">
import { ElTable } from 'element-plus'
import { remove, merge, omit } from 'lodash-es'
import { ref, useAttrs, useTemplateRef, provide, watch, onMounted } from 'vue'
import { useDraggable, type UseDraggableReturn } from 'vue-draggable-plus'

import { addUniq, createRefProxy } from '../../../utils'
import { ERenderer } from '../../renderer'
import { ETableColumn } from '../../table-column'
import { tableContextKey, type TableProps } from './index'

defineOptions({
  name: 'ETable',
})

const props = withDefaults(defineProps<TableProps<T>>(), {
  data: () => [],
  columns: () => [],
  dragOptions: () => ({
    disabled: true,
  }),
})

const expandRowKeys = defineModel<string[]>('expandRowKeys', {
  default: () => [],
})

const columns = ref([])
const selections = ref<T[]>([])
const attrs = useAttrs()
const tableRef = useTemplateRef('tableRef')
let draggableInstance: UseDraggableReturn

function handleExpandChange(row: any, expandedRows: T[] | boolean) {
  let rowKey = attrs['rowKey'] as string
  if (rowKey) {
    if (expandedRows) {
      addUniq(expandRowKeys.value, `${row[rowKey]}`)
    } else {
      remove(expandRowKeys.value, (id) => id === `${row[rowKey]}`)
    }
  }
}

function handleSelectionChange(val: T[]) {
  selections.value = val
}

function updateColumns(newColumns: any[]) {
  if (!tableRef.value) {
    return
  }
  tableRef.value.store.states._columns.value = newColumns
    .map((col) => {
      if (!col.hidden) {
        const column = tableRef.value?.store.states._columns.value.find(
          (c) => c.columnKey === col.columnKey,
        )
        if (column) {
          return merge(column, col)
        }
      }
    })
    .filter(Boolean)
  tableRef.value.store.updateColumns()
  tableRef.value.store.scheduleLayout()
}

provide(tableContextKey, {
  columns,
})

watch(columns, updateColumns, {
  deep: true,
})

watch(
  () => props.dragOptions,
  (dragOptions) => {
    if (draggableInstance) {
      Object.entries(dragOptions).forEach(([key, value]) => {
        ;(draggableInstance as any).option(key, value)
      })
    }
  },
  { deep: true },
)

onMounted(() => {
  if (tableRef.value) {
    let el = (tableRef.value as any).$el.querySelector('.el-table__body-wrapper table > tbody')
    draggableInstance = useDraggable(el, props.data as any, props.dragOptions)
    draggableInstance.start()
  }
})

defineExpose(
  createRefProxy(tableRef, {
    columns,
    selections,
  }),
)
</script>

<template>
  <el-table
    ref="tableRef"
    border
    class="el-table"
    :data="data as any[]"
    :expand-row-keys="attrs['rowKey'] ? expandRowKeys : void 0"
    :tooltip-options="{ showAfter: 600 }"
    @expand-change="handleExpandChange"
    @selection-change="handleSelectionChange"
  >
    <template #default="slotProps">
      <slot v-bind="{ ...slotProps }" name="default"/>
      <template v-for="(column, index) in props.columns" :key="index">
        <!-- @vue-generic {T} -->
        <e-table-column v-bind="omit(column, ['children'])">
          <template v-for="(slot, slotName) in column.children" #[slotName]="slotProps">
            <e-renderer v-if="slot" :item-props="slotProps" :items="slot" />
          </template>
        </e-table-column>
      </template>
    </template>
    <template v-for="(_, slotName) in omit($slots, 'default')" #[slotName]="slotProps">
      <slot v-bind="{ ...slotProps }" :name="slotName"/>
    </template>
  </el-table>
</template>

<style scoped lang="scss">
.el-table {
  width: auto;

  :deep(.el-table__header-wrapper),
  :deep(.el-table__fixed-header-wrapper) {
    th {
      height: 40px;
      font-size: 13px;
      word-break: break-all;
      background-color: var(--el-fill-color-lighter);
    }
  }
}
</style>
