<script name="ETable" setup>
import { omit, remove } from 'lodash-es'
import { add } from '@/utils'
import { createRefProxy } from '@/utils/vue'
import { tableContextKey } from './constants'
import { useDraggable } from 'vue-draggable-plus'

const expandRowKeys = defineModel('expandRowKeys', {
  type: Array,
  default: () => [],
})

const props = defineProps({
  data: {
    type: Array,
    default: () => [],
  },
  columns: {
    type: Array,
    default: () => [],
  },
  dragOptions: {
    type: Object,
    default: () => ({
      disabled: true,
    }),
  },
})

const columns = ref([])
const selections = ref([])
const attrs = useAttrs()
const tableRef = useTemplateRef('tableRef')
let draggableInstance = null

function handleExpandChange(row, expandedRows) {
  let rowKey = attrs['rowKey']
  if (rowKey) {
    if (expandedRows) {
      add(expandRowKeys.value, `${row[rowKey]}`)
    } else {
      remove(expandRowKeys.value, id => id === `${row[rowKey]}`)
    }
  }
}

function handleSelectionChange(val) {
  selections.value = val
  return val
}

function updateColumns(newColumns) {
  tableRef.value.store.states._columns.value = newColumns
    .map(col => {
      if (!col.hidden) {
        return tableRef.value.store.states._columns.value.find(c => c.columnKey === col.columnKey)
      }
    })
    .filter(Boolean)
  tableRef.value.store.updateColumns()
  tableRef.value.store.scheduleLayout()
}

provide(tableContextKey, {
  columns,
})

watch(columns, updateColumns)

watch(
  () => props.dragOptions,
  dragOptions => {
    if (draggableInstance) {
      Object.entries(dragOptions).forEach(([key, value]) => {
        draggableInstance.option(key, value)
      })
    }
  },
  { deep: true },
)

onMounted(() => {
  let el = tableRef.value.$el.querySelector('.el-table__body-wrapper table > tbody')
  draggableInstance = useDraggable(el, props.data, props.dragOptions)
  draggableInstance.start()
})

defineExpose(
  createRefProxy(tableRef, {
    columns,
  }),
)
</script>

<template>
  <el-table
    class="e-table"
    :data="data"
    :expand-row-keys="attrs['rowKey'] ? expandRowKeys : undefined"
    :tooltip-options="{ showAfter: 600 }"
    ref="tableRef"
    border
    @expand-change="handleExpandChange"
    @selection-change="handleSelectionChange"
  >
    <template #default="slotProps">
      <slot v-bind="slotProps ?? {}" name="default" />
      <template v-for="(column, index) in props.columns" :key="index">
        <e-table-column v-bind="omit(column, ['children'])">
          <template v-for="(slot, slotName) in column.children" #[slotName]="slotProps">
            <e-renderer v-if="slot" :items="slot" :item-props="slotProps" />
          </template>
        </e-table-column>
      </template>
    </template>
    <template v-for="(_, slotName) in omit($slots, 'default')" #[slotName]="slotProps">
      <slot v-bind="slotProps ?? {}" :name="slotName" />
    </template>
  </el-table>
</template>

<style lang="scss" scoped>
.e-table {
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
