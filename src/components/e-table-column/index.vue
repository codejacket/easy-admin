<script name="ETableColumn" setup>
import { tableContextKey } from '@/components/e-table/constants'

const props = defineProps({
  hidden: {
    type: Boolean,
    default: false,
  },
})

const columnKey = useId()
const attrs = useAttrs()
const { columns } = inject(tableContextKey, {})
const column = reactive({ columnKey })

onMounted(() => {
  columns.value.push(column)
})

watchEffect(() => {
  column.hidden = props.hidden
  column.prop = attrs.prop
  column.label = attrs.label
  column.fixed = attrs.fixed
})
</script>

<template>
  <el-table-column
    v-if="!column.hidden"
    :column-key="column.columnKey"
    align="center"
    show-overflow-tooltip
  >
    <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
      <slot v-bind="slotProps ?? {}" :name="slotName" />
    </template>
  </el-table-column>
</template>
