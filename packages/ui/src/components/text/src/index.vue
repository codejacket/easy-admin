<script setup lang="ts">
import { ElText } from 'element-plus'
import { defaults } from 'lodash-es'
import { useAttrs, computed } from 'vue'

import { useNamespace } from '../../../composables'
import type { TextProps, TextEffect } from './index'

defineOptions({
  name: 'EText',
})

const props = withDefaults(defineProps<TextProps>(), {})

const attrs = useAttrs()
const ns = useNamespace('text')

const defaultEffect = computed((): TextEffect => {
  const type = attrs.type
  return {
    from: type ? `var(--el-color-${type})` : 'var(--el-text-color-secondary)',
    to: type ? `var(--el-color-${type}-light-5)` : 'var(--el-text-color-primary)',
    rotate: '252deg',
    duration: '0s',
  }
})

const textStyle = computed(() => {
  if (props.effect) {
    if (typeof props.effect === 'string') {
      return { backgroundImage: props.effect }
    }

    const { from, to, rotate, duration } = defaults(
      typeof props.effect === 'object' ? props.effect : {},
      defaultEffect.value,
    )

    return {
      backgroundColor: `${from}`,
      backgroundImage: `linear-gradient(${typeof rotate === 'number' ? `${rotate}deg` : rotate}, ${to}, ${from})`,
      animationDuration: typeof duration === 'number' ? `${duration}s` : duration,
    }
  }
})
</script>

<template>
  <el-text
    :class="[
      ns.is('effect-text', Boolean(effect)),
      ns.is('shine-text', Boolean((effect as TextEffect)?.duration)),
    ]"
    :style="textStyle"
  >
    <slot />
  </el-text>
</template>

<style lang="scss" scoped>
.is-effect-text {
  color: transparent !important;
  background-clip: text !important;
}

.is-shine-text {
  background-repeat: no-repeat;
  background-position-x: -200%;
  background-size: 200% 100%;
  animation: shine 2s linear infinite;
}

@keyframes shine {
  0% {
    background-position: 200%;
  }

  100% {
    background-position: -200%;
  }
}
</style>
