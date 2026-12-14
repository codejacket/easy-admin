<script setup lang="ts">
import type { SystemSize } from '@/types'

const props = withDefaults(
  defineProps<{
    is: string | Component
    title: string
    tip?: string
    size?: SystemSize
    disabled?: boolean
  }>(),
  {
    size: 'small',
  },
)
</script>

<template>
  <div class="settings-item">
    <span class="settings-title" :class="{ disabled }">
      {{ title }}
      <el-tooltip v-if="tip" :content="tip" placement="top" :show-after="500">
        <e-icon icon="circle-question-mark" />
      </el-tooltip>
    </span>
    <component :is="is" :class="{ disabled }" v-bind="$attrs" :size="size">
      <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
        <slot v-bind="{ ...slotProps }" :name="slotName" />
      </template>
    </component>
  </div>
</template>

<style lang="scss" scoped>
.settings-item {
  display: flex;
  justify-content: space-between;
  padding: 4px 8px;
  color: var(--el-text-color-regular);

  .settings-title {
    svg {
      cursor: pointer;
      opacity: 0.6;
    }

    &.disabled {
      color: var(--el-text-color-placeholder);
    }
  }

  .disabled {
    pointer-events: none;
    opacity: 0.7;
  }

  .el-segmented {
    width: 100px;
    padding: 4px;

    svg {
      color: var(--el-segmented-color);
    }

    .is-selected svg {
      color: var(--el-segmented-item-selected-color);
    }
  }

  .el-select,
  .el-input-number {
    width: 100px;
  }

  .el-input {
    width: 140px;
  }
}
</style>
