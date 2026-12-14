<script setup lang="ts">
import { useElementHover, useElementSize, useRafFn, watchDebounced } from '@vueuse/core'
import {
  useTemplateRef,
  ref,
  computed,
  watch,
  onMounted,
  onBeforeUnmount,
  type CSSProperties,
} from 'vue'

import { useNamespace } from '../../../composables'
import type { NoticeBarProps, NoticeBarSlots, NoticeBarEmits } from './index'

defineOptions({
  name: 'ENoticeBar',
})

const props = withDefaults(defineProps<NoticeBarProps>(), {
  height: '36px',
  type: 'warning',
  plain: true,
  border: true,
  speed: 80,
  direction: 'l',
  pauseOnHover: true,
  startContentEdge: false,
  alwaysScroll: true,
  closeable: true,
  icon: 'volume-small',
  closeIcon: 'wrong',
})

const emit = defineEmits<NoticeBarEmits>()
const slots = defineSlots<NoticeBarSlots>()

const noticeBarRef = useTemplateRef<HTMLDivElement>('noticeBarRef')
const containerRef = useTemplateRef<HTMLDivElement>('containerRef')
const contentRef = useTemplateRef<HTMLSpanElement>('contentRef')

const ns = useNamespace('notice-bar')
const { width, height } = useElementSize(containerRef)
const isHovered = useElementHover(noticeBarRef)

const containerSize = ref(0)
const contentSize = ref(0)
const currentPos = ref(0)
const currentIndex = ref(0)
const isReady = ref(false)

const textQueue = computed(() => ([] as string[]).concat(props.text ?? []))
const currentText = computed(() => textQueue.value[currentIndex.value % textQueue.value.length])
const isHorizontal = computed(() => props.direction === 'l' || props.direction === 'r')
const isPaused = computed(() => {
  // 如果未启用 alwaysScroll，且文字未超出容器，则暂停滚动
  return (
    (!props.alwaysScroll && contentSize.value <= containerSize.value) ||
    (props.pauseOnHover && isHovered.value) ||
    (!currentText.value && !slots.default)
  )
})
// 方向系数 1正向(右/下) -1反向(左/上)
const dirFactor = computed(() => 2 * Number(props.direction === 'r' || props.direction === 'd') - 1)
const leaveDistance = computed(() => (containerSize.value + contentSize.value) / 2)
const startPos = computed(() => -dirFactor.value * leaveDistance.value)

const noticeBarStyle = computed(() => {
  const { type, height, plain, border } = props
  return {
    height,
    color: plain ? `var(--el-color-${type})` : 'var(--el-color-white)',
    border: border ? `1px solid var(--el-color-${type}-light-5)` : 'none',
    '--e-notice-bar-bg-color': plain
      ? `var(--el-color-${type}-light-9)`
      : `var(--el-color-${type})`,
  }
})

const contentStyle = computed((): CSSProperties => {
  const style: CSSProperties = {
    opacity: Number(isReady.value),
    willChange: 'transform',
    transform: isHorizontal.value
      ? `translateX(${currentPos.value}px)`
      : `translateY(${currentPos.value}px)`,
  }
  if (!isHorizontal.value) {
    style.display = 'flex'
    style.flexDirection = 'column'
  }
  return style
})

let lastTimestamp = 0
const { pause, resume } = useRafFn(
  ({ timestamp }) => {
    if (!lastTimestamp) {
      lastTimestamp = timestamp
    }
    if (!isPaused.value) {
      // 循环边界检测
      if (Math.abs(currentPos.value) > leaveDistance.value) {
        currentPos.value = startPos.value
        emit('next')
        next()
      } else {
        currentPos.value += dirFactor.value * props.speed * (timestamp - lastTimestamp) * 0.001
      }
    }
    lastTimestamp = timestamp
  },
  { immediate: false },
)

watchDebounced([width, height], () => updateSizes(true), { debounce: 150 })
watch(isHorizontal, () => updateSizes(true, true))
watch(currentText, () => updateSizes(false), { flush: 'post' })

onMounted(() => {
  updateSizes(true)
  resume()
})

onBeforeUnmount(() => {
  pause()
})

defineExpose({
  next,
})

function updateSizes(startContentEdge = false, resetTimestamp = false) {
  if (containerRef.value && contentRef.value) {
    if (isHorizontal.value) {
      containerSize.value = width.value
      contentSize.value = contentRef.value.offsetWidth
    } else {
      containerSize.value = height.value
      contentSize.value = contentRef.value.offsetHeight
    }
    // 起点位置
    currentPos.value =
      startContentEdge && props.startContentEdge
        ? (dirFactor.value * Math.max(contentSize.value - containerSize.value, 0)) / 2
        : startPos.value
    // 测量完成后才显示内容
    isReady.value = true
  }
  if (resetTimestamp) {
    lastTimestamp = 0
  }
}

function next() {
  currentIndex.value = (currentIndex.value + 1) % textQueue.value.length
}
</script>

<template>
  <div ref="noticeBarRef" :class="ns.b()" :style="noticeBarStyle">
    <div :class="ns.e('icon-wrap')">
      <slot name="icon">
        <e-icon :icon="icon" />
      </slot>
    </div>
    <div ref="containerRef" :class="ns.e('container')">
      <span ref="contentRef" :class="ns.e('content')" :style="contentStyle">
        <slot :current-text="currentText"> {{ currentText }} </slot>
      </span>
    </div>
    <div v-if="closeable" :class="ns.e('icon-wrap')">
      <slot name="close-icon">
        <e-icon :icon="closeIcon" style="cursor: pointer" @click="emit('close')" />
      </slot>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.e-notice-bar {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  overflow: hidden;
  font-size: 14px;
  background-color: var(--e-notice-bar-bg-color);
  border-radius: 6px;

  .e-notice-bar__icon-wrap,
  .e-notice-bar__close-wrap {
    z-index: 10;
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 2.25rem;
    height: 100%;
    background-color: inherit;
  }

  .e-notice-bar__container {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    overflow: hidden;
    mask: linear-gradient(
      to right,
      transparent,
      var(--e-notice-bar-bg-color) 5%,
      var(--e-notice-bar-bg-color) 95%,
      transparent
    );

    .e-notice-bar__content {
      display: inline-block;
      white-space: nowrap;
      transition: opacity 500ms;
    }
  }
}
</style>
