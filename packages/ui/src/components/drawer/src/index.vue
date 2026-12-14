<script setup lang="ts">
import { ElDrawer, ElScrollbar } from 'element-plus'
import { useSlots, useTemplateRef, computed, getCurrentInstance } from 'vue'

import { useNamespace } from '../../../composables'
import { EButton } from '../../button/index'
import { EIcon } from '../../icon/index'
import type { DrawerProps } from './index'

defineOptions({
  name: 'EDrawer',
})

const modelValue = defineModel<boolean>()
const props = withDefaults(defineProps<DrawerProps>(), {
  onConfirm: () => {},
})

const ns = useNamespace('drawer')
const slots = useSlots()
const drawerRef = useTemplateRef('drawerRef')

const showFooter = computed(() => {
  return Boolean(props.onConfirm || slots.footer) && !props.loading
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
instance.exposed = drawerRef
</script>

<template>
  <el-drawer
    ref="drawerRef"
    v-model="modelValue"
    append-to-body
    :class="ns.b()"
    resizable
    :show-close="false"
  >
    <template #header="{ close, titleId, titleClass }">
      <span :id="titleId" :class="titleClass">{{ $attrs.title }}</span>
      <div class="flex gap12px">
        <e-icon icon="wrong" @click="close" />
      </div>
    </template>
    <el-scrollbar>
      <div v-loading="loading" class="p16px" element-loading-background="var(--el-dialog-bg-color)">
        <slot />
      </div>
    </el-scrollbar>
    <template v-if="showFooter" #footer>
      <slot :close="close" name="footer">
        <e-button $t="e.common.cancel" @click="close" />
        <e-button $t="e.common.confirm" type="primary" @click="handleConfirm" />
      </slot>
    </template>
  </el-drawer>
</template>

<style lang="scss">
.e-drawer {
  .el-drawer__header {
    padding: 16px;
    margin-bottom: 0;
    border-bottom: 1px solid var(--el-border-color);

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

  .el-drawer__body {
    padding: 0;
  }

  .el-drawer__footer {
    padding: 16px;
    border-top: 1px solid var(--el-border-color);
  }
}
</style>
