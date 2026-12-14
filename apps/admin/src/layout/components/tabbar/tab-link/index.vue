<script setup lang="ts">
import type { TabRoute } from '@/types'

const props = defineProps<{
  route: TabRoute
  showIcon: boolean
  showClose: boolean
  loading?: boolean
  closeByMiddle?: boolean
}>()

const emits = defineEmits<{
  close: []
}>()

const innerLoading = ref(false)
let startTime = 0
let timer: ReturnType<typeof setTimeout> | null = null

const MIN_DURATION = 600

onUnmounted(clearTimer)

function clearTimer() {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
}

watch(
  () => props.loading,
  (val) => {
    clearTimer()
    if (val) {
      startTime = Date.now()
      innerLoading.value = true
    } else {
      const elapsed = Date.now() - startTime
      const remain = MIN_DURATION - elapsed

      if (remain <= 0) {
        innerLoading.value = false
      } else {
        timer = setTimeout(() => {
          innerLoading.value = false
          timer = null
        }, remain)
      }
    }
  },
  { immediate: true },
)

function close() {
  if (props.showClose) {
    emits('close')
  }
}
</script>

<template>
  <router-link
    :class="['tab', { 'is-active': route.path === $route.path }]"
    :to="route"
    @click.middle="closeByMiddle ? close() : undefined"
  >
    <e-icon v-if="innerLoading" class="is-tab-loading" icon="refresh" />
    <e-icon v-else-if="showIcon && route.meta.icon" :icon="route.meta.icon" />
    <span>{{ route.meta.title }}</span>
    <e-icon v-if="showClose" class="close-icon" icon="wrong" @click.prevent.stop="close" />
  </router-link>
</template>

<style lang="scss" scoped>
.tab {
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;

  span {
    margin: 0 6px;
    font-size: 14px;
  }

  svg {
    font-size: 12px;
    vertical-align: middle;

    &.is-tab-loading {
      animation: tab-loading 1.2s linear infinite;
    }

    &.close-icon {
      transition: all 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
    }

    @keyframes tab-loading {
      to {
        transform: rotateZ(360deg);
      }
    }
  }
}
</style>
