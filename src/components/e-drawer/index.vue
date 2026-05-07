<script name="EDrawer" setup>
const modelValue = defineModel()

const props = defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
  confirm: {
    type: Function,
  },
})

const slots = useSlots()
const drawerRef = useTemplateRef('drawerRef')

const showFooter = computed(() => {
  return Boolean(props.confirm || slots.footer) && !props.loading
})

function close() {
  modelValue.value = false
}

async function handleConfirm() {
  const res = await props.confirm()
  // 若【返回false】或【抛异常】可以阻塞关闭
  if (res !== false) close()
}

const instance = getCurrentInstance()
instance.exposed = drawerRef
</script>

<template>
  <el-drawer
    class="e-drawer"
    v-model="modelValue"
    :show-close="false"
    ref="drawerRef"
    resizable
    append-to-body
  >
    <template #header="{ close, titleId, titleClass }">
      <span :id="titleId" :class="titleClass">{{ $attrs.title }}</span>
      <div class="flex gap12px">
        <e-icon icon="wrong" @click="close" />
      </div>
    </template>
    <el-scrollbar>
      <div class="p16px" v-loading="loading" element-loading-background="var(--el-dialog-bg-color)">
        <slot />
      </div>
    </el-scrollbar>
    <template v-if="showFooter" #footer>
      <slot name="footer">
        <e-button auto-insert-space @click="close" $t="common.cancel" />
        <e-button type="primary" auto-insert-space @click="handleConfirm" $t="common.confirm" />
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
