<script setup lang="ts">
import { useIntervalFn } from '@vueuse/core'

const props = defineProps<{
  src?: string
}>()

const iframeRef = useTemplateRef<HTMLIFrameElement>('iframeRef')

const loading = ref(true)

let retryCount = 0
const { resume, pause } = useIntervalFn(() => {
  if (iframeRef.value?.contentDocument?.readyState === 'complete' || retryCount > 60) {
    if (retryCount > 60) {
      EModal.message.error('加载超时')
    }
    stopLoading()
  }
  retryCount++
}, 1000)

onMounted(() => {
  resume()
})

function stopLoading() {
  loading.value = false
  pause()
}
</script>

<template>
  <div v-loading="loading" class="app-iframe">
    <iframe
      ref="iframeRef"
      class="w-full h-full border-none"
      :src="src"
      @load="stopLoading"
    ></iframe>
  </div>
</template>

<style lang="scss" scoped>
.app-iframe {
  box-sizing: border-box;
  height: var(--main-height);
  padding: 20px;
}
</style>
