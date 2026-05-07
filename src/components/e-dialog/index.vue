<script name="EDialog" setup>
import { useToggle } from '@vueuse/core'
import { toPix } from '@/utils/style'

const modelValue = defineModel()
const props = defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
  showFullscreen: {
    type: Boolean,
    default: true,
  },
  height: {
    type: [String, Number, Array],
    default: ['200px', '600px'],
  },
  confirm: {
    type: Function,
  },
})

const [fullscreen, toggle] = useToggle(false)
const slots = useSlots()
const dialogRef = useTemplateRef('dialogRef')

const showFooter = computed(() => {
  return Boolean(props.confirm || slots.footer) && !props.loading
})

const headerFooterHeight = computed(() => {
  const headerHeight = 48.8
  const footerHeight = 60
  return headerHeight + showFooter.value * footerHeight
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
        minHeight: toPix(height[0]),
        maxHeight: toPix(height[1]),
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
  const res = await props.confirm()
  // 若【返回false】或【抛异常】可以阻塞关闭
  if (res !== false) close()
}

const instance = getCurrentInstance()
instance.exposed = dialogRef
</script>

<template>
  <el-dialog
    class="e-dialog"
    v-model="modelValue"
    :show-close="false"
    :fullscreen="fullscreen"
    align-center
    append-to-body
    draggable
    ref="dialogRef"
  >
    <template #header="{ close, titleClass }">
      <span :class="titleClass">{{ $attrs.title }}</span>
      <div class="flex items-center gap12px">
        <e-icon
          v-if="showFullscreen"
          :icon="fullscreen ? 'fullscreen-exit' : 'square'"
          @click="toggle()"
        />
        <e-icon icon="wrong" @click="close" />
      </div>
    </template>
    <el-scrollbar v-bind="bodyProps">
      <div
        class="p18px relative"
        v-loading="loading"
        element-loading-background="var(--el-dialog-bg-color)"
      >
        <slot />
      </div>
    </el-scrollbar>
    <template v-if="showFooter" #footer>
      <slot name="footer">
        <e-button auto-insert-space @click="close" $t="common.cancel" />
        <e-button type="primary" auto-insert-space @click="handleConfirm" $t="common.confirm" />
      </slot>
    </template>
  </el-dialog>
</template>

<style lang="scss">
.e-dialog {
  interpolate-size: allow-keywords;
  padding: 0;
  transition:
    width 0.3s,
    height 0.3s;

  .el-dialog__header {
    display: flex;
    justify-content: space-between;
    padding: 12px;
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
</style>
