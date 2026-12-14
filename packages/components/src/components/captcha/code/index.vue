<script setup lang="ts">
import { EInput } from '@easy/ui'
import { useIntervalFn } from '@vueuse/core'
import { nextTick, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import type { CaptchaEmits } from '../index'
import type { CaptchaCodeProps } from './index'

const code = defineModel<string>()
const props = withDefaults(defineProps<CaptchaCodeProps>(), {})

const emit = defineEmits<CaptchaEmits>()

const { t } = useI18n()
const data = ref({
  uuid: '',
})

const time = ref<number | null>(null)
const { pause, resume } = useIntervalFn(
  () => {
    if (time.value === null) return
    time.value--
    if (time.value === 0) {
      time.value = null
      pause()
    }
  },
  1000,
  { immediate: false },
)

async function test() {
  data.value = await props.getData()
  if (time.value === null) {
    time.value = 60
    await nextTick()
    resume()
  }
}

async function validate() {
  try {
    await props.verify({
      uuid: data.value.uuid,
      code: code.value || '',
    })
    emit('success')
    return true
  } catch {
    emit('error')
    return false
  }
}

defineExpose({ test, validate })
</script>

<template>
  <e-input v-model="code" :placeholder="t('placeholder')" prefix-icon="shield-right">
    <template #suffix>
      <span v-if="time" class="cursor-pointer">{{ t('resend-captcha', { time }) }}</span>
      <span v-else class="cursor-pointer" @click="test">{{ t('get-captcha') }}</span>
    </template>
  </e-input>
</template>

<i18n src="./locales/en.json" locale="en" lang="json" />
<i18n src="./locales/zh-CN.json" locale="zh-CN" lang="json" />
