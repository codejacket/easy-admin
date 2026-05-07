<script name="TablePage" setup>
import { useTablePage } from '@/hooks'

const props = defineProps({
  config: {
    type: Object,
    require: true,
  },
})

const tableRef = useTemplateRef('tableRef')
const formRef = useTemplateRef('formRef')

const expose = {
  ...useTablePage(props.config, formRef),
  tableRef,
  formRef,
}

defineExpose(expose)
</script>

<template>
  <div>
    <!-- 查询条件 -->
    <query-form
      v-if="$slots.query"
      v-model="expose.query.data"
      v-bind="expose.query"
      @reset="expose.pagination.currentPage = 1"
      @search="expose.getList"
    >
      <slot v-bind="expose" name="query" />
    </query-form>
    <div class="flex flex-col gap-14px p-14px">
      <div class="flex" v-if="$slots.toolbar">
        <slot v-bind="expose" name="toolbar">
          <!-- 默认的按钮 -->
          <e-button
            type="primary"
            i="plus"
            size="small"
            plain
            @click="expose.openModal"
            $t="common.add"
          />
          <e-button
            type="danger"
            i="delete"
            size="small"
            plain
            @click="expose.delItems"
            $t="common.delete"
          />
          <table-toolbar
            v-model:show-search="expose.query.show"
            :table-ref="tableRef"
            :refresh="getList"
          />
        </slot>
      </div>
      <!-- 表格 -->
      <e-table
        v-bind="expose.table"
        v-loading="expose.table.loading"
        :columns="expose.table.columns"
        ref="tableRef"
        @selection-change="expose.handleSelectionChange"
        @sort-change="expose.handleSortChange"
      >
        <slot v-bind="expose" name="table" />
      </e-table>
      <!-- 分页 -->
      <e-pagination
        v-model:currentPage="expose.pagination.currentPage"
        v-model:pageSize="expose.pagination.pageSize"
        v-bind="expose.pagination"
        @change="expose.getList"
      />
    </div>
    <!-- 弹窗 -->
    <e-dialog v-if="$slots.form" v-model="expose.modal.open" v-bind="expose.modal">
      <e-form v-model="expose.form.data" v-bind="expose.form" ref="formRef">
        <slot v-bind="expose" name="form" />
      </e-form>
    </e-dialog>
  </div>
</template>
