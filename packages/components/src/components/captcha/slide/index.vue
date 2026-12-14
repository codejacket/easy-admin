<script setup lang="ts">
import { $t } from '@easy/locales'
import { EIcon, EText } from '@easy/ui'
import { useEventListener } from '@vueuse/core'
import { ref, computed, type CSSProperties } from 'vue'
import { useI18n } from 'vue-i18n'

import RefreshButton from '../../button/refresh-button/index.vue'
import type { CaptchaEmits } from '../index'
import { useCaptcha } from '../use-captcha'
import type { CaptchaSlideProps } from './index'

const props = withDefaults(defineProps<CaptchaSlideProps>(), {
  appendToBody: true,
  autoClose: true,
  autoRefresh: true,
})

const emit = defineEmits<CaptchaEmits>()

const { t } = useI18n()

const visible = ref(false)
const { loading, verifying, result, data, getData, validateData, resetData } = useCaptcha(props, {
  uuid: '',
  img: '',
  width: 350,
  height: 200,
  block: '',
  blockWidth: 50,
  blockHeight: 50,
  y: 0,
})

const isMouseDown = ref(false)
const originX = ref(0)
const x = ref(0)
const timestamp = ref(0)

const clickable = computed(() => !verifying.value && result.value === void 0)
const imgStyle = computed(
  (): CSSProperties => ({
    width: `${data.value.width}px`,
    height: `${data.value.height}px`,
  }),
)
const blockStyle = computed((): CSSProperties => {
  return {
    width: `${data.value.blockWidth}px`,
    height: `${data.value.blockHeight}px`,
    transform: `translate(${x.value}px, ${data.value.y}px)`,
    transition: isMouseDown.value ? '' : 'transform .2s',
  }
})
const trackStyle = computed(() => {
  return {
    width: `${x.value + 64 * 0.5}px`,
    transition: isMouseDown.value ? '' : 'width .2s',
  }
})

useEventListener(document, 'mousemove', handleMousemove)
useEventListener(document, 'mouseup', handleMouseup)

async function test() {
  if (!visible.value) {
    visible.value = true
    resetData()
    originX.value = 0
    x.value = 0
    timestamp.value = 0
    await getData()
  } else if (!verifying.value && !result.value) {
    await getData()
  }
}

async function validate() {
  const valid = await validateData({
    uuid: data.value.uuid,
    x: x.value,
    timestamp: timestamp.value,
  })
  if (valid) {
    emit('success')
    if (props.autoClose) {
      // 自动关闭验证码
      setTimeout(() => {
        visible.value = false
      }, 1000)
    }
  } else {
    emit('error')
    if (props.autoRefresh) {
      // 自动刷新验证码
      setTimeout(() => {
        test()
      }, 1000)
    }
  }
  return valid
}

function clickOverlay(e: MouseEvent) {
  if ((e.target as HTMLElement).className === 'el-overlay') {
    visible.value = false
  }
}

function handleMousedown(e: MouseEvent) {
  e.preventDefault()
  if (clickable.value) {
    isMouseDown.value = true
    originX.value = e.clientX
    timestamp.value = Date.now()
  }
}

function handleMousemove(e: MouseEvent) {
  if (!isMouseDown.value) return false
  let moveX = e.clientX - originX.value
  if (moveX < 0 || moveX + 34 * 2 > 350) {
    return false
  } else {
    x.value = moveX
  }
}

function handleMouseup(e: MouseEvent) {
  if (!isMouseDown.value || !clickable.value) return false
  isMouseDown.value = false
  if (e.clientX === originX.value) return false
  timestamp.value = Date.now() - timestamp.value
  validate()
}

defineExpose({ test, validate })
</script>

<template>
  <teleport :disabled="!appendToBody" to="body">
    <div v-if="visible" :class="{ 'el-overlay': appendToBody }" @click="clickOverlay">
      <div class="captcha-slide" onselectstart="return false">
        <h3 class="captcha-header">
          {{ t('captcha-title') }}
          <div class="flex">
            <refresh-button link :title="$t('common.refresh')" @click="test" />
          </div>
        </h3>
        <div v-if="loading" class="loading" :style="imgStyle">{{ $t('message.loading') }}</div>
        <div v-else class="relative">
          <img alt="captcha" class="captcha-img" draggable="false" :src="data.img" :style="imgStyle" />
          <img alt="block" class="captcha-block" draggable="false" :src="data.block" :style="blockStyle"
            @mousedown.left="handleMousedown" />
          <div v-if="result !== void 0" class="captcha-overlay">
            <div class="captcha-result">
              <e-icon :icon="result ? 'check' : 'circle-close'" />
              <span>
                {{ result ? t('validate-success') : t('validate-failed') }}
              </span>
            </div>
          </div>
        </div>
        <div class="captcha-slider">
          <div class="captcha-slider-track" :style="trackStyle"></div>
          <e-text class="captcha-slider-tips" :gradient="{ duration: 2 }" size="small" type="info">
            {{ t('captcha-slide-tip') }}
          </e-text>
          <div class="captcha-slider-block" :style="{
            transform: `translateX(${x}px)`,
            transition: isMouseDown ? '' : 'transform .2s',
          }" @mousedown.left="handleMousedown">
            <e-icon icon="arrow-right-double" />
          </div>
        </div>
      </div>
    </div>
  </teleport>
</template>

<i18n src="./locales/en.json" locale="en" lang="json" />
<i18n src="./locales/zh-CN.json" locale="zh-CN" lang="json" />

<style lang="scss" scoped>
.el-overlay {
  display: flex;
  align-items: center;
  justify-content: center;
}

.captcha-slide {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-extra-light);
  border-radius: 10px;
  box-shadow: var(--el-box-shadow-lighter);

  .captcha-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 14px;
    cursor: default;
  }

  .loading {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--el-color-info);
  }

  .captcha-img {
    display: block;
    cursor: default;
    user-select: none;
    border: none;
  }

  .captcha-block {
    position: absolute;
    top: 0;
    left: 0;
    width: 68px;
    height: 64px;
    cursor: pointer;
    user-select: none;
  }

  .captcha-overlay {
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    background: rgb(0 0 0 / 70%);

    .captcha-result {
      display: flex;
      flex-direction: column;
      gap: 5px;
      align-items: center;

      svg {
        width: 30px;
        height: 30px;
        color: #eee;
      }

      span {
        color: #eee;
      }
    }
  }

  .captcha-slider {
    position: relative;
    height: 40px;
    margin-top: 5px;
    background: rgb(128 128 128 / 10%);

    .captcha-slider-track {
      position: absolute;
      top: 0;
      left: 0;
      box-sizing: border-box;
      width: 0;
      height: 100%;
      border-radius: 4px;
    }

    .captcha-slider-tips {
      position: absolute;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      align-self: unset;
      justify-content: center;
      width: 100%;
      height: 100%;
      padding-bottom: 4px;
      color: var(--el-color-info);
      cursor: default;
      user-select: none;
    }

    .captcha-slider-block {
      position: absolute;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 64px;
      height: 34px;
      margin: 3px;
      cursor: grab;
      background: var(--el-bg-color);
      border-radius: 4px;
      box-shadow: 0 0 2px 0 rgb(0 0 0 / 20%);

      &:active {
        cursor: grabbing;
      }

      svg {
        color: var(--el-text-color-regular);
      }
    }
  }
}
</style>
