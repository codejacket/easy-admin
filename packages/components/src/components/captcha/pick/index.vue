<script setup lang="ts">
import { $t } from '@easy/locales'
import { EButton } from '@easy/ui'
import { ref, computed, type CSSProperties } from 'vue'
import { useI18n } from 'vue-i18n'

import RefreshButton from '../../button/refresh-button/index.vue'
import type { CaptchaEmits } from '../index'
import { useCaptcha } from '../use-captcha'
import type { CaptchaPickProps, CaptchaPoint } from './index'

const props = withDefaults(defineProps<CaptchaPickProps>(), {
  appendToBody: true,
  autoClose: true,
  autoRefresh: true,
})

const emit = defineEmits<CaptchaEmits>()

const { t } = useI18n()

const visible = ref<boolean>(false)
const { loading, verifying, result, data, getData, validateData, resetData } = useCaptcha(props, {
  width: 350,
  height: 200,
  img: '',
  options: [],
  uuid: '',
})

const pointSize = 20
const points = ref<CaptchaPoint[]>([])
const clickable = computed(() => !verifying.value && result.value === void 0)
const imgStyle = computed(
  (): CSSProperties => ({
    width: `${data.value.width}px`,
    height: `${data.value.height}px`,
  }),
)

async function test() {
  if (!visible.value) {
    visible.value = true
    resetData()
    points.value = []
    await getData()
  } else if (!verifying.value && !result.value) {
    await getData()
  }
}

async function validate() {
  const valid = await validateData({
    points: points.value,
    uuid: data.value.uuid,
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

function onRecord(e: MouseEvent) {
  if (points.value.length < data.value.options?.length && clickable.value) {
    points.value.push({
      x: e.offsetX,
      y: e.offsetY,
      t: Date.now(),
    })
  }
}

function onCancelRecord(index: number) {
  if (clickable.value) {
    points.value.splice(index, 1)
  }
}

defineExpose({ test, validate })
</script>

<template>
  <teleport :disabled="!appendToBody" to="body">
    <div v-if="visible" :class="{ 'el-overlay': appendToBody }" @click="clickOverlay">
      <div class="captcha-pick">
        <h3 class="flex items-center justify-between text-14px cursor-default">
          {{ t('captcha-title') }}
          <div class="flex items-center">
            <refresh-button link :title="$t('common.refresh')" @click="test" />
            <e-button $t="common.confirm" size="small" type="primary" @click="validate" />
          </div>
        </h3>
        <div v-if="loading" class="loading" :style="imgStyle">{{ $t('message.loading') }}</div>
        <div v-else class="relative">
          <img
            alt="captcha"
            class="block cursor-pointer border-none"
            :src="data.img"
            :style="imgStyle"
            @click.prevent="onRecord($event)"
          />
          <span
            v-for="(point, index) in points"
            class="point"
            :style="{
              width: `${pointSize}px`,
              height: `${pointSize}px`,
              left: `${point.x - pointSize / 2}px`,
              top: `${point.y - pointSize / 2}px`,
            }"
            @click="onCancelRecord(index)"
          >
            {{ index + 1 }}
          </span>
        </div>
        <div class="captcha-prompt">
          <template v-if="result !== void 0">
            {{ result ? t('validate-success') : t('validate-failed') }}
          </template>
          <template v-else>
            <span class="mr-4px">{{ t('success-tip') }}</span>
            <span v-for="option in data.options" :key="option" class="option">
              {{ option }}
            </span>
          </template>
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

.captcha-pick {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-extra-light);
  border-radius: 10px;
  box-shadow: var(--el-box-shadow-lighter);

  .loading {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--el-color-info);
  }

  .point {
    position: absolute;
    box-sizing: border-box;
    width: 20px;
    height: 20px;
    font-size: var(--el-font-size-small);
    font-weight: bold;
    line-height: 19px;
    color: var(--el-color-white);
    text-align: center;
    cursor: pointer;
    user-select: none;
    background-color: var(--el-color-primary);
    border: 1px solid #f2f6fc;
    border-radius: 50%;
    box-shadow: 0 0 10px var(--el-color-white);
  }

  .captcha-prompt {
    font-size: var(--el-font-size-base);
    color: var(--el-color-info);
    text-align: center;

    .option {
      margin-left: 10px;
      font-size: var(--el-font-size-medium);
      font-weight: bold;
      color: var(--el-color-error);
    }
  }
}
</style>
