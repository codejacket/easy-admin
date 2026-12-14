<script setup lang="ts">
import { EIcon } from '@easy/ui'
import { ElTooltip } from '@easy/ui/element-plus'

interface LayoutOption {
  label: string
  value: string
}

const modelValue = defineModel<string>()

const props = defineProps<{
  options: LayoutOption[]
}>()
</script>

<template>
  <div class="layout-select">
    <el-tooltip
      v-for="(option, index) in options"
      :key="index"
      :content="option.label"
      placement="top"
      :show-after="300"
    >
      <div
        class="layout-select-item"
        :class="{ 'is-active': modelValue === option.value }"
        @click="modelValue = option.value"
      >
        <slot v-bind="option" name="option">
          <e-icon class="default-layout-icon" :icon="`layouts:${option.value}`" />
        </slot>
      </div>
    </el-tooltip>
  </div>
</template>

<style lang="scss" scoped>
.layout-select {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 32px;
  align-items: center;
  justify-content: center;

  .layout-select-item {
    width: 96px;
    height: 64px;
    cursor: pointer;
    border: 2px solid transparent;
    border-radius: 6px;
    box-shadow: var(--el-box-shadow-lighter);

    svg.default-layout-icon {
      width: 100%;
      height: 100%;
      box-shadow: var(--el-box-shadow-lighter);
    }

    &.is-active {
      border-color: var(--el-color-primary);
    }
  }
}
</style>
