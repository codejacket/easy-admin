<script setup lang="ts">
import { EButton } from '@easy/ui'
import { sleep } from '@easy/utils'
import { ref, useTemplateRef } from 'vue'

const props = withDefaults(
  defineProps<{
    wait?: number
    onClick?: (e: MouseEvent) => any
  }>(),
  {
    wait: 500,
  },
)

const spinning = ref(false)

const refreshRef = useTemplateRef('refreshRef')

async function refresh(e: MouseEvent) {
  if (!spinning.value) {
    spinning.value = true
    const svg = refreshRef.value?.$el.querySelector('svg')
    const animation = svg.animate(
      [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
      {
        duration: props.wait,
        easing: 'linear',
        iterations: Infinity,
      },
    )

    try {
      await animation?.ready
      await Promise.all([sleep(props.wait), Promise.resolve(props?.onClick?.(e))])
    } finally {
      animation?.cancel?.()
      svg?.animate?.([{ transform: 'rotate(180deg)' }], { duration: 0, fill: 'forwards' })
      spinning.value = false
    }
  }
}
</script>

<template>
  <e-button ref="refreshRef" class="refresh-button" icon="refresh" @click="refresh" />
</template>

<style scoped lang="scss">
.refresh-button {
  :deep(svg) {
    transform-origin: center;
    transform-box: fill-box;
  }
}
</style>
