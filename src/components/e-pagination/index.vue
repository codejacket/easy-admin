<script name="EPagination" setup>
const props = defineProps({
  pageSizes: {
    type: Array,
    default: () => [10, 15, 20, 25, 30],
  },
})
</script>

<template>
  <el-pagination
    :pager-count="7"
    :page-sizes="pageSizes"
    background
    layout="sizes, ->, total, prev, pager, next, jumper"
  >
    <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
      <slot v-bind="slotProps ?? {}" :name="slotName" />
    </template>
  </el-pagination>
</template>
