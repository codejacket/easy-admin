<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { computed } from 'vue'

import { useNamespace } from '../../../composables'
import type { IconProps } from './index'

defineOptions({
  name: 'EIcon',
})

const props = defineProps<IconProps>()
const ns = useNamespace('icon')

const normalizedIcon = computed(() => {
  if (typeof props.icon === 'string') {
    let parts = props.icon.split(':')
    if (parts.length === 1) {
      return `icons:${props.icon}`
    } else {
      return props.icon
    }
  } else {
    return props.icon
  }
})
</script>

<template>
  <Icon :class="ns.b()" :icon="normalizedIcon" />
</template>

<style scoped>
.e-icon {
  display: inline-block;
  overflow: hidden;
  vertical-align: -0.15em;
  outline: none;
}
</style>
