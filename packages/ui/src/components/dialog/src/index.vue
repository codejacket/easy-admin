<script setup lang="ts">
import { useToggle } from '@vueuse/core'
import { ElDialog, ElScrollbar } from 'element-plus'
import { useSlots, useTemplateRef, computed, getCurrentInstance } from 'vue'

import { useNamespace } from '../../../composables'
import { addUnit } from '../../../utils'
import { EButton } from '../../button/index'
import { EIcon } from '../../icon/index'
import type { DialogProps } from './index'

defineOptions({
  name: 'EDialog',
})

const modelValue = defineModel<boolean>()
const props = withDefaults(defineProps<DialogProps>(), {
  showFullscreen: true,
  scrollable: true,
  height: () => ['200px', '600px'],
  onConfirm: () => {},
})

const ns = useNamespace('dialog')
const [fullscreen, toggle] = useToggle(false)
const slots = useSlots()
const dialogRef = useTemplateRef('dialogRef')

const showFooter = computed(() => {
  return Boolean(props.onConfirm || slots.footer) && !props.loading
})

const headerFooterHeight = computed(() => {
  const headerHeight = 48.8
  const footerHeight = 60
  return headerHeight + Number(showFooter.value) * footerHeight
})

const bodyProps = computed(() => {
  if (fullscreen.value) {
    return {
      height: `calc(100vh - ${headerFooterHeight.value}px)`,
    }
  } else {
    let height = props.height
    if (height instanceof Array) {
      return {
        minHeight: addUnit(height[0]),
        maxHeight: addUnit(height[1]),
      }
    } else {
      return {
        height,
      }
    }
  }
})

function close() {
  modelValue.value = false
}

async function handleConfirm() {
  const res = await props.onConfirm()
  // 若【返回false】或【抛异常】可以阻塞关闭
  if (res !== false) close()
}

const instance = getCurrentInstance()!
instance.exposed = dialogRef
</script>

<template>
  <el-dialog
    ref="dialogRef"
    v-model="modelValue"
    align-center
    append-to-body
    :class="ns.b()"
    draggable
    :fullscreen="fullscreen"
    :show-close="false"
  >
    <template #header="{ close, titleClass }">
      <slot name="header">
        <span :class="titleClass">{{ $attrs.title }}</span>
        <div class="flex items-center gap-3">
          <e-icon
            v-if="showFullscreen"
            :icon="fullscreen ? 'fullscreen-exit' : 'square'"
            @click="toggle()"
          />
          <e-icon icon="wrong" @click="close" />
        </div>
      </slot>
    </template>
    <el-scrollbar v-if="scrollable" v-bind="bodyProps">
      <div
        v-loading="loading"
        class="p-18px relative"
        element-loading-background="var(--el-dialog-bg-color)"
      >
        <slot />
      </div>
    </el-scrollbar>
    <div
      v-else
      v-loading="loading"
      class="p-18px relative box-border"
      element-loading-background="var(--el-dialog-bg-color)"
      :style="bodyProps"
    >
      <slot />
    </div>
    <template v-if="showFooter" #footer>
      <slot :close="close" name="footer">
        <e-button $t="e.common.cancel" @click="close" />
        <e-button $t="e.common.confirm" type="primary" @click="handleConfirm" />
      </slot>
    </template>
  </el-dialog>
</template>

<style lang="scss">
@use '../../../styles/common/mixins.scss' as *;

@include b(dialog) {
  &.el-dialog {
    interpolate-size: allow-keywords;
    padding: 0;
    transition:
      width 0.3s,
      height 0.3s;

    .el-dialog__header {
      display: flex;
      justify-content: space-between;
      padding: 12px;
      padding-left: 16px;
      background: rgb(128 128 128 / 6%);
      border-bottom: 1px solid var(--el-border-color-lighter);

      .flex {
        svg {
          color: var(--el-text-color-primary);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);

          &:hover {
            color: var(--el-color-primary);
          }
        }
      }
    }

    &.is-fullscreen {
      margin-bottom: auto;
    }

    .el-dialog__footer {
      padding: 14px;
    }
  }
}
</style>
