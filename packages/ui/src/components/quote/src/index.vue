<script setup lang="ts">
import { useNamespace } from '../../../composables'
import type { QuoteProps } from './index'

const props = withDefaults(defineProps<QuoteProps>(), {
  type: 'primary',
})

const colorVarMap = {
  primary: 'var(--el-color-primary)',
  success: 'var(--el-color-success)',
  info: 'var(--el-color-info)',
  warning: 'var(--el-color-warning)',
  danger: 'var(--el-color-danger)',
}

const ns = useNamespace('quote')
</script>

<template>
  <div
    :class="[ns.b(), ns.is('border', props.border)]"
    :style="{ borderLeftColor: colorVarMap[props.type] || 'var(--el-color-primary)' }"
  >
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@use '../../../styles/common/mixins.scss' as *;

@include b(quote) {
  padding: 8px 12px;
  background-color: hsl(220deg 20% 50% / 6%);
  border-left: 4px solid var(--el-color-primary);
  border-radius: 0 6px 6px 0;

  &.is-border {
    border-top: 1px solid var(--el-border-color);
    border-right: 1px solid var(--el-border-color);
    border-bottom: 1px solid var(--el-border-color);
  }
}
</style>
