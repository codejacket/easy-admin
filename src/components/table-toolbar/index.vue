<script name="TableToolbar" setup>
import RefreshButton from '@/components/refresh-button'
import { VueDraggable } from 'vue-draggable-plus'

const showSearch = defineModel('showSearch', { type: Boolean, default: undefined })
const props = defineProps({
  print: {
    type: Function,
  },
  tableRef: {
    type: Object,
  },
  refresh: {
    type: Function,
  },
})

const columnSettingRef = useTemplateRef('columnSettingRef')
</script>

<template>
  <e-button-group class="ml-auto">
    <!-- 搜索 -->
    <el-tooltip
      :hide-after="0"
      v-if="showSearch !== undefined"
      :content="$t(showSearch ? 'common.hiddenSearchBar' : 'common.showSearchBar')"
      placement="top"
      effect="light"
    >
      <e-button :i="`zoom-${showSearch ? 'out' : 'in'}`" @click="showSearch = !showSearch" />
    </el-tooltip>
    <!-- 打印 -->
    <el-tooltip v-if="print" :content="$t('common.print')" placement="top" effect="light">
      <e-button i="printer" @click="print" />
    </el-tooltip>
    <!-- 列设置 -->
    <el-tooltip
      v-if="tableRef?.columns"
      :content="$t('common.columnSetting')"
      placement="top"
      effect="light"
    >
      <e-button ref="columnSettingRef" i="filter">
        <el-popover
          :hide-after="0"
          :popper-style="{ padding: '8px' }"
          :virtual-ref="columnSettingRef"
          ref="popoverRef"
          trigger="click"
          virtual-triggering
        >
          <el-scrollbar max-height="320px">
            <VueDraggable
              ghostClass="ghost"
              v-model="tableRef.columns"
              :animation="150"
              handle=".handle-drag"
            >
              <template v-for="column in tableRef.columns">
                <el-checkbox
                  v-show="column.label"
                  :modelValue="!column.hidden && column.hidden !== ''"
                  @change="column.hidden = !column.hidden && column.hidden !== ''"
                >
                  <e-icon class="handle-drag" icon="drag" />
                  <span class="text-ellipsis">{{ column.label }}</span>
                </el-checkbox>
              </template>
            </VueDraggable>
          </el-scrollbar>
        </el-popover>
      </e-button>
    </el-tooltip>
    <!-- 刷新 -->
    <el-tooltip v-if="refresh" :content="$t('common.refresh')" placement="top" effect="light">
      <RefreshButton i="refresh" @click="refresh" />
    </el-tooltip>
  </e-button-group>
</template>

<style lang="scss" scoped>
.el-checkbox {
  box-sizing: border-box;
  width: 100%;
  padding-left: 10px;
  margin-right: 0;
  overflow: hidden;
  border-radius: 2px;

  :deep(.el-checkbox__label) {
    display: flex;
    gap: 6px;
    overflow: hidden;

    svg {
      flex-shrink: 0;
    }
  }

  &:hover {
    background: var(--el-color-info-light-9);
  }

  &.is-checked:hover {
    background: var(--el-color-primary-light-9);
  }
}
</style>
