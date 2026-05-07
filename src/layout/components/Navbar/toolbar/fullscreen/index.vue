<script name="Fullscreen" setup>
import { useFullscreen } from '@vueuse/core'

const { isFullscreen, toggle } = useFullscreen()
</script>

<template>
  <e-icon
    class="hover-expand"
    :icon="isFullscreen ? 'fullscreen-exit' : 'fullscreen'"
    @click="toggle"
  />
</template>
