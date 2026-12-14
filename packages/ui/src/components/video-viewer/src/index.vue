<script setup lang="ts">
import { useEventListener } from '@vueuse/core'
import { useZIndex } from 'element-plus'
import { throttle } from 'lodash-es'
import {
  effectScope,
  ref,
  shallowRef,
  computed,
  watch,
  onMounted,
  Teleport,
  type CSSProperties,
} from 'vue'

import { useNamespace } from '../../../composables'
import { keysOf } from '../../../utils'
import { EIcon } from '../../icon'
import { EVideo } from '../../video'
import { type VideoProps } from '../../video/src'
import { EVENT_CODE } from './constants'
import type {
  VideoViewerProps,
  VideoViewerMode,
  VideoViewerEmits,
  VideoViewerAction,
} from './index'

defineOptions({
  name: 'EVideoViewer',
})

const props = withDefaults(defineProps<VideoViewerProps>(), {
  urlList: () => [],
  initialIndex: 0,
  infinite: true,
  closeOnPressEscape: true,
  zoomRate: 1.2,
  minScale: 0.2,
  maxScale: 7,
})

const emit = defineEmits<VideoViewerEmits>()

const modes: Record<'CONTAIN' | 'ORIGINAL', VideoViewerMode> = {
  CONTAIN: {
    name: 'contain',
    icon: 'fullscreen',
  },
  ORIGINAL: {
    name: 'original',
    icon: 'scale-to-original',
  },
}

const ns = useNamespace('video-viewer')
const { nextZIndex } = useZIndex()
const scopeEventListener = effectScope()

const activeIndex = ref(props.initialIndex)
const mode = shallowRef<VideoViewerMode>(modes.CONTAIN)
const transform = ref({
  scale: 1,
  deg: 0,
  offsetX: 0,
  offsetY: 0,
  enableTransition: false,
})
const zIndex = ref(props.zIndex ?? nextZIndex())

const isSingle = computed(() => props.urlList.length <= 1)
const isFirst = computed(() => activeIndex.value === 0)
const isLast = computed(() => activeIndex.value === props.urlList.length - 1)
const list = computed(() => {
  return props.urlList.map((url) => {
    if (typeof url === 'string') {
      return {
        src: url,
        poster: '',
      }
    } else {
      return url
    }
  })
})

const videoProps = computed(() => list.value[activeIndex.value] as VideoProps)

const arrowPrevKls = computed(() => [
  ns.e('btn'),
  ns.e('prev'),
  ns.is('disabled', !props.infinite && isFirst.value),
])
const arrowNextKls = computed(() => [
  ns.e('btn'),
  ns.e('next'),
  ns.is('disabled', !props.infinite && isLast.value),
])
const calcStyle = computed(() => {
  const { scale, deg, offsetX, offsetY, enableTransition } = transform.value
  let translateX = offsetX / scale
  let translateY = offsetY / scale
  const radian = (deg * Math.PI) / 180
  const cosRadian = Math.cos(radian)
  const sinRadian = Math.sin(radian)
  translateX = translateX * cosRadian + translateY * sinRadian
  translateY = translateY * cosRadian - (offsetX / scale) * sinRadian

  const style: CSSProperties = {
    transform: `scale(${scale}) rotate(${deg}deg) translate(${translateX}px, ${translateY}px)`,
    transition: enableTransition ? 'transform .3s' : '',
  }
  if (mode.value.name === modes.CONTAIN.name) {
    style.maxWidth = style.maxHeight = '100%'
  }
  return style
})

function hide() {
  unregisterEventListener()
  emit('close')
}

function registerEventListener() {
  const keydownHandler = throttle((e: KeyboardEvent) => {
    switch (e.code) {
      // ESC
      case EVENT_CODE.esc:
        props.closeOnPressEscape && hide()
        break
      // SPACE
      case EVENT_CODE.space:
        toggleMode()
        break
      // LEFT_ARROW
      case EVENT_CODE.left:
        prev()
        break
      // UP_ARROW
      case EVENT_CODE.up:
        handleActions('zoomIn')
        break
      // RIGHT_ARROW
      case EVENT_CODE.right:
        next()
        break
      // DOWN_ARROW
      case EVENT_CODE.down:
        handleActions('zoomOut')
        break
    }
  })
  const mousewheelHandler = throttle((e: WheelEvent) => {
    const delta = e.deltaY || e.deltaX
    handleActions(delta < 0 ? 'zoomIn' : 'zoomOut', {
      zoomRate: props.zoomRate,
      enableTransition: false,
    })
  })

  scopeEventListener.run(() => {
    useEventListener(document, 'keydown', keydownHandler)
    useEventListener(document, 'wheel', mousewheelHandler)
  })
}

function unregisterEventListener() {
  scopeEventListener.stop()
}

function reset() {
  transform.value = {
    scale: 1,
    deg: 0,
    offsetX: 0,
    offsetY: 0,
    enableTransition: false,
  }
}

function toggleMode() {
  const modeNames = keysOf(modes)
  const modeValues = Object.values(modes)
  const currentMode = mode.value.name
  const index = modeValues.findIndex((i) => i.name === currentMode)
  const nextIndex = (index + 1) % modeNames.length
  mode.value = modes[modeNames[nextIndex]!]
  reset()
}

function setActiveItem(index: number) {
  const len = props.urlList.length
  activeIndex.value = (index + len) % len
}

function prev() {
  if (isFirst.value && !props.infinite) return
  setActiveItem(activeIndex.value - 1)
}

function next() {
  if (isLast.value && !props.infinite) return
  setActiveItem(activeIndex.value + 1)
}

function handleActions(action: VideoViewerAction, options = {}) {
  const { minScale, maxScale } = props
  const { zoomRate, rotateDeg, enableTransition } = {
    zoomRate: props.zoomRate,
    rotateDeg: 90,
    enableTransition: true,
    ...options,
  }
  switch (action) {
    case 'zoomOut':
      if (transform.value.scale > minScale) {
        transform.value.scale = Number.parseFloat((transform.value.scale / zoomRate).toFixed(3))
      }
      break
    case 'zoomIn':
      if (transform.value.scale < maxScale) {
        transform.value.scale = Number.parseFloat((transform.value.scale * zoomRate).toFixed(3))
      }
      break
    case 'clockwise':
      transform.value.deg += rotateDeg
      emit('rotate', transform.value.deg)
      break
    case 'anticlockwise':
      transform.value.deg -= rotateDeg
      emit('rotate', transform.value.deg)
      break
  }
  transform.value.enableTransition = enableTransition
}

watch(activeIndex, (val) => {
  reset()
  emit('switch', val)
})

onMounted(() => {
  registerEventListener()
})

defineExpose({
  /**
   * @description manually switch image
   */
  setActiveItem,
})
</script>

<template>
  <component :is="teleported ? Teleport : 'div'" :disabled="!teleported" to="body">
    <transition appear name="viewer-fade">
      <div ref="wrapper" :class="ns.e('wrapper')" :style="{ zIndex }" :tabindex="-1">
        <div :class="ns.e('mask')" @click.self="hideOnClickModal && hide()"></div>
        <!-- CLOSE -->
        <span :class="[ns.e('btn'), ns.e('close')]" @click="hide">
          <e-icon icon="close" />
        </span>
        <!-- ARROW -->
        <template v-if="!isSingle">
          <span :class="arrowPrevKls" @click="prev">
            <e-icon icon="L" />
          </span>
          <span :class="arrowNextKls" @click="next">
            <e-icon icon="R" />
          </span>
        </template>
        <!-- ACTIONS -->
        <div :class="[ns.e('btn'), ns.e('actions')]">
          <div :class="ns.e('actions__inner')">
            <e-icon icon="zoom-out" @click="handleActions('zoomOut')" />
            <e-icon icon="zoom-in" @click="handleActions('zoomIn')" />
            <i :class="ns.e('actions__divider')"></i>
            <e-icon :icon="mode.icon" @click="toggleMode" />
            <i :class="ns.e('actions__divider')"></i>
            <e-icon icon="refresh-left" @click="handleActions('anticlockwise')" />
            <e-icon icon="refresh-right" @click="handleActions('clockwise')" />
          </div>
        </div>
        <!-- CANVAS -->
        <div :class="ns.e('canvas')">
          <e-video :key="videoProps!.src" :style="calcStyle" v-bind="videoProps" />
        </div>
        <slot />
      </div>
    </transition>
  </component>
</template>

<style lang="scss" scoped>
@use '../../../styles/common/mixins.scss' as *;

@mixin op-icon() {
  width: 44px;
  height: 44px;
  font-size: 24px;
  color: #fff;
  background-color: var(--el-text-color-regular);
  border-color: #fff;
}

@include b(video-viewer) {
  @include e(wrapper) {
    position: fixed;
    inset: 0;

    &:focus {
      outline: none !important;
    }
  }

  @include e(btn) {
    position: absolute;
    z-index: 1;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    user-select: none;
    border-radius: 50%;
    opacity: 0.8;

    .e-icon {
      font-size: inherit;
      cursor: pointer;
    }
  }

  @include e(close) {
    top: 40px;
    right: 40px;
    width: 40px;
    height: 40px;
    font-size: 40px;

    @include op-icon();
  }

  @include e(canvas) {
    position: static;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    user-select: none;
  }

  @include e(actions) {
    bottom: 30px;
    left: 50%;
    width: 282px;
    height: 44px;
    padding: 0 23px;
    background-color: var(--el-text-color-regular);
    border-color: #fff;
    border-radius: 22px;
    transform: translateX(-50%);

    .e-video-viewer__actions__inner {
      display: flex;
      align-items: center;
      justify-content: space-around;
      width: 100%;
      height: 100%;
      font-size: 23px;
      color: #fff;
      cursor: default;
    }
  }

  @include e(prev) {
    top: 50%;
    left: 40px;
    transform: translateY(-50%);

    @include op-icon();
  }

  @include e(next) {
    top: 50%;
    right: 40px;
    text-indent: 2px;
    transform: translateY(-50%);

    @include op-icon();
  }

  @include e(mask) {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #000;
    opacity: 0.5;
  }
}

.viewer-fade-enter-active {
  animation: viewer-fade-in var(--el-transition-duration);
}

.viewer-fade-leave-active {
  animation: viewer-fade-out var(--el-transition-duration);
}

@keyframes viewer-fade-in {
  0% {
    opacity: 0;
    transform: translate3d(0, -20px, 0);
  }

  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes viewer-fade-out {
  0% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  100% {
    opacity: 0;
    transform: translate3d(0, -20px, 0);
  }
}
</style>
