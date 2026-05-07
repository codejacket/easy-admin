<script name="RefreshButton" setup>
import { throttle } from 'lodash-es'

const props = defineProps({
  wait: {
    type: Number,
    default: 500,
  },
})

const refreshRef = useTemplateRef('refreshRef')
const refresh = throttle(() => {
  const svg = refreshRef.value.$el.querySelector('svg')
  svg?.animate?.(
    {
      transform: 'rotate(180deg)',
    },
    {
      duration: props.wait,
      easing: 'ease-in-out',
    },
  )
}, props.wait)
</script>

<template>
  <e-button i="refresh" ref="refreshRef" @click="refresh">
    <slot v-if="!($attrs.t || $attrs.$t)" />
  </e-button>
</template>
