<script setup lang="ts">
import { addUnit } from '@easy/utils'
import { useDraggable } from '@vueuse/core'
import { clamp } from 'lodash-es'
import { ref, computed, useTemplateRef } from 'vue'

const width = defineModel<number>('width', {
  default: 200,
})

const props = withDefaults(
  defineProps<{
    minWidth?: number
    maxWidth?: number
    showFooter?: boolean
    headerHeight?: string | number
    footerHeight?: string | number
    resizable?: boolean
    collapse?: boolean
    collapseWidth?: number
  }>(),
  {
    minWidth: 160,
    maxWidth: 360,
    showFooter: true,
    headerHeight: 50,
    footerHeight: 50,
    resizable: true,
    collapseWidth: 60,
  },
)

const widthOffset = ref()

const draggerRef = useTemplateRef('draggerRef')
const { isDragging } = useDraggable(draggerRef, {
  axis: 'x',
  preventDefault: true,
  onMove(_, e) {
    const w = widthOffset.value + e.clientX
    if (props.resizable && !props.collapse && w >= props.minWidth && w <= props.maxWidth) {
      width.value = Math.trunc(w)
    }
  },
  onStart(_, e) {
    widthOffset.value = width.value - e.clientX
  },
})

const sidebarStyle = computed(() => {
  const w = clamp(width.value, props.minWidth, props.maxWidth)
  return {
    width: addUnit(props.collapse ? props.collapseWidth : w),
    transition: isDragging.value ? 'none' : 'width 0.28s',
  }
})
</script>

<template>
  <div class="sidebar" :style="sidebarStyle">
    <div v-if="$slots.header" class="sidebar-header" :style="{ height: addUnit(headerHeight) }">
      <slot name="header" />
    </div>
    <el-scrollbar>
      <slot />
    </el-scrollbar>
    <div v-if="showFooter" class="sidebar-footer" :style="{ height: addUnit(footerHeight) }">
      <slot name="footer" />
    </div>
    <div v-if="resizable && !collapse" ref="draggerRef" class="sidebar-resize-dragger"></div>
  </div>
</template>

<style lang="scss" scoped>
.sidebar {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  border-right: 1px solid var(--el-border-color-light);
  transition: width 0.28s;

  .sidebar-header {
    flex-shrink: 0;
    width: 100%;
    height: 50px;
  }

  .sidebar-footer {
    flex-shrink: 0;
    width: 100%;
    height: 50px;
    border-top: 1px solid rgb(128 128 128 / 30%);
  }

  .el-scrollbar {
    :deep(.el-scrollbar__wrap) {
      mask: linear-gradient(
        to bottom,
        rgb(0 0 0 / 100%) 0%,
        rgb(0 0 0 / 100%) 90%,
        rgb(0 0 0 / 0%) 100%
      );
    }
  }

  .sidebar-resize-dragger {
    position: absolute;
    top: 0;
    right: 0;
    width: 16px;
    height: 100%;
    touch-action: none;
    cursor: ew-resize;
    transform: translateX(50%);

    &::before {
      position: absolute;
      left: 50%;
      width: 2px;
      height: 100%;
      content: '';
      transform: translateX(-50%);
      transition: background 0.3s;
    }

    &:hover::before {
      background: var(--el-color-primary);
    }
  }
}
</style>
